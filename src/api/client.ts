const API_URL = 'https://backend.youware.com/api';

export const api = {
  async getUser() {
    const res = await fetch(`${API_URL}/user`);
    if (!res.ok) throw new Error('Failed to fetch user');
    return res.json();
  },

  async getEvents() {
    const res = await fetch(`${API_URL}/events`);
    if (!res.ok) throw new Error(`Failed to fetch events: ${res.status} ${res.statusText}`);
    return res.json();
  },

  async joinEvent(eventId: string) {
    const res = await fetch(`${API_URL}/events/${eventId}/join`, {
      method: 'POST',
    });
    if (!res.ok) throw new Error('Failed to join event');
    return res.json();
  },

  async getLeaderboard() {
    const res = await fetch(`${API_URL}/leaderboard`);
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Failed to fetch leaderboard: ${res.status} ${res.statusText} - ${errorText}`);
    }
    return res.json();
  },

  async completeAction(points: number, actionId: string) {
    const res = await fetch(`${API_URL}/user/action`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ points, actionId }),
    });
    if (!res.ok) throw new Error('Failed to complete action');
    return res.json();
  }
};
