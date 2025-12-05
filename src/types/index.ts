export interface Action {
  id: string;
  title: string;
  description: string;
  points: number;
  icon: string; // Lucide icon name
  color: string; // Tailwind color class for background
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  requiredPoints?: number;
  requiredStreak?: number;
  category: 'streak' | 'points' | 'action';
}

export interface User {
  username: string;
  avatar: string;
  points: number;
  streak: number;
  lastActivityDate: string | null;
  unlockedBadges: string[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  type: 'cleanup' | 'competition' | 'workshop' | 'exhibition';
  organizer?: string;
  participants?: number;
  rewards?: string[];
  image?: string;
}
