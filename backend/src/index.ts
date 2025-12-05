export interface Env {
  DB: D1Database;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // CORS Headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Encrypted-Yw-ID, X-Is-Login',
    };

    if (method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // User Auth
    const encryptedYwId = request.headers.get('X-Encrypted-Yw-ID');
    const isLogin = request.headers.get('X-Is-Login') === '1';

    // Helper to get user or create if not exists
    async function getUser(ywId: string) {
      const stmt = env.DB.prepare('SELECT * FROM users WHERE encrypted_yw_id = ?');
      let user = await stmt.bind(ywId).first();
      
      if (!user) {
        // Create new user
        const insert = env.DB.prepare('INSERT INTO users (encrypted_yw_id, username, avatar) VALUES (?, ?, ?)');
        await insert.bind(ywId, 'EcoWarrior', 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + ywId).run();
        user = await stmt.bind(ywId).first();
      }
      return user;
    }

    try {
      // API Routes
      if (path === '/api/user' && method === 'GET') {
        if (!encryptedYwId) return new Response('Unauthorized', { status: 401, headers: corsHeaders });
        const user = await getUser(encryptedYwId);
        
        // Get badges
        const badgesStmt = env.DB.prepare('SELECT badge_id FROM user_badges WHERE user_id = ?');
        const { results: badges } = await badgesStmt.bind(user.id).all();
        
        return new Response(JSON.stringify({ ...user, unlockedBadges: badges.map(b => b.badge_id) }), {
          headers: { 'Content-Type': 'application/json', ...corsHeaders }
        });
      }

      if (path === '/api/user/action' && method === 'POST') {
        if (!encryptedYwId) return new Response('Unauthorized', { status: 401, headers: corsHeaders });
        const user: any = await getUser(encryptedYwId);
        const body: any = await request.json();
        const { points, actionId } = body;

        // Update user
        const update = env.DB.prepare('UPDATE users SET points = points + ?, streak = streak + 1, last_activity_date = date("now") WHERE id = ?');
        await update.bind(points, user.id).run();

        return new Response(JSON.stringify({ success: true }), { headers: { 'Content-Type': 'application/json', ...corsHeaders } });
      }

      if (path === '/api/events' && method === 'GET') {
        try {
          const { results } = await env.DB.prepare('SELECT * FROM events').all();
          // Parse rewards JSON
          const events = results.map((e: any) => {
            try {
              return {
                ...e,
                rewards: e.rewards ? JSON.parse(e.rewards) : []
              };
            } catch (err) {
              console.error(`Failed to parse rewards for event ${e.id}:`, err);
              return { ...e, rewards: [] };
            }
          });
          return new Response(JSON.stringify(events), { headers: { 'Content-Type': 'application/json', ...corsHeaders } });
        } catch (err) {
          console.error('Database error fetching events:', err);
          throw err;
        }
      }

      if (path.match(/\/api\/events\/\d+\/join/) && method === 'POST') {
        if (!encryptedYwId) return new Response('Unauthorized', { status: 401, headers: corsHeaders });
        const user: any = await getUser(encryptedYwId);
        const eventId = path.split('/')[3];

        // Check if already joined
        const check = env.DB.prepare('SELECT * FROM user_events WHERE user_id = ? AND event_id = ?');
        const existing = await check.bind(user.id, eventId).first();

        if (existing) {
          return new Response(JSON.stringify({ message: 'Already joined' }), { headers: { 'Content-Type': 'application/json', ...corsHeaders } });
        }

        // Join
        const join = env.DB.prepare('INSERT INTO user_events (user_id, event_id) VALUES (?, ?)');
        await join.bind(user.id, eventId).run();

        // Update participants count
        const updateCount = env.DB.prepare('UPDATE events SET participants = participants + 1 WHERE id = ?');
        await updateCount.bind(eventId).run();

        return new Response(JSON.stringify({ success: true }), { headers: { 'Content-Type': 'application/json', ...corsHeaders } });
      }

      if (path === '/api/leaderboard' && method === 'GET') {
        const { results } = await env.DB.prepare('SELECT username, avatar, points as xp FROM users ORDER BY points DESC LIMIT 10').all();
        // Add rank
        const leaderboard = results.map((u, i) => ({ ...u, rank: i + 1 }));
        return new Response(JSON.stringify(leaderboard), { headers: { 'Content-Type': 'application/json', ...corsHeaders } });
      }

      return new Response('Not Found', { status: 404, headers: corsHeaders });

    } catch (error: any) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: { 'Content-Type': 'application/json', ...corsHeaders } });
    }
  }
};
