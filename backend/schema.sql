CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  encrypted_yw_id TEXT UNIQUE NOT NULL,
  username TEXT NOT NULL,
  avatar TEXT,
  points INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  last_activity_date TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  date TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL,
  organizer TEXT,
  participants INTEGER DEFAULT 0,
  rewards TEXT
);

CREATE TABLE IF NOT EXISTS user_events (
  user_id INTEGER NOT NULL,
  event_id INTEGER NOT NULL,
  joined_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, event_id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE IF NOT EXISTS user_badges (
  user_id INTEGER NOT NULL,
  badge_id TEXT NOT NULL,
  unlocked_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, badge_id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Seed Events
INSERT OR IGNORE INTO events (title, date, description, type, organizer, participants, rewards) VALUES 
('🏖️ Beach Treasure Hunt', '2025-12-01', 'Help us find and remove plastic "monsters" from the beach!', 'cleanup', 'Ocean Savers', 120, '["500 XP", "Reusable Water Bottle", "Ocean Hero Badge"]'),
('🏫 Green School Race', '2025-11-30', 'Which class can save the most energy? Win a pizza party!', 'competition', 'Green High School', 350, '["1000 XP", "Pizza Party", "Energy Saver Badge"]'),
('🎨 Trash to Treasure', '2025-12-05', 'Turn old bottles into cool art projects!', 'workshop', 'Art for Earth', 45, '["300 XP", "Art Supplies Kit", "Creator Badge"]'),
('🌳 Forest Friends', '2025-12-10', 'Plant a tree and name it! Watch it grow with us.', 'cleanup', 'City Parks Dept', 80, '["800 XP", "Tree Certificate", "Planter Badge"]');
