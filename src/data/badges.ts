import { Badge } from '../types';

export const badges: Badge[] = [
  // Streak Badges
  { id: 'streak-3', name: '3 Day Streak', description: 'Maintain a 3-day streak', icon: 'Flame', requiredStreak: 3, category: 'streak' },
  { id: 'streak-7', name: 'Week Warrior', description: 'Maintain a 7-day streak', icon: 'Flame', requiredStreak: 7, category: 'streak' },
  { id: 'streak-14', name: 'Fortnight', description: 'Maintain a 14-day streak', icon: 'Flame', requiredStreak: 14, category: 'streak' },
  { id: 'streak-30', name: 'Monthly Master', description: 'Maintain a 30-day streak', icon: 'Flame', requiredStreak: 30, category: 'streak' },
  { id: 'streak-100', name: 'Century', description: 'Maintain a 100-day streak', icon: 'Flame', requiredStreak: 100, category: 'streak' },
  
  // Point Badges
  { id: 'points-100', name: 'Novice', description: 'Earn 100 points', icon: 'Star', requiredPoints: 100, category: 'points' },
  { id: 'points-500', name: 'Apprentice', description: 'Earn 500 points', icon: 'Star', requiredPoints: 500, category: 'points' },
  { id: 'points-1000', name: 'Expert', description: 'Earn 1000 points', icon: 'Star', requiredPoints: 1000, category: 'points' },
  { id: 'points-5000', name: 'Master', description: 'Earn 5000 points', icon: 'Star', requiredPoints: 5000, category: 'points' },
  { id: 'points-10000', name: 'Legend', description: 'Earn 10000 points', icon: 'Star', requiredPoints: 10000, category: 'points' },
  
  // Action Badges
  { id: 'plastic-free', name: 'Plastic Free', description: 'Refuse plastic 10 times', icon: 'Ban', category: 'action' },
  { id: 'recycler', name: 'Recycler', description: 'Recycle 10 times', icon: 'Recycle', category: 'action' },
  { id: 'water-saver', name: 'Water Saver', description: 'Save water 10 times', icon: 'Droplets', category: 'action' },
  { id: 'energy-hero', name: 'Energy Hero', description: 'Save energy 10 times', icon: 'Zap', category: 'action' },
  { id: 'commuter', name: 'Green Commuter', description: 'Use public transport 10 times', icon: 'Bus', category: 'action' },
  
  // More Badges to reach ~35
  { id: 'early-bird', name: 'Early Bird', description: 'Complete an action before 8am', icon: 'Sunrise', category: 'action' },
  { id: 'night-owl', name: 'Night Owl', description: 'Complete an action after 8pm', icon: 'Moon', category: 'action' },
  { id: 'weekend-warrior', name: 'Weekend Warrior', description: 'Complete actions on Saturday and Sunday', icon: 'Calendar', category: 'action' },
  { id: 'social-butterfly', name: 'Social Butterfly', description: 'Add 5 friends', icon: 'Users', category: 'action' },
  { id: 'event-goer', name: 'Event Goer', description: 'Attend 1 event', icon: 'Ticket', category: 'action' },
  
  ...Array.from({ length: 15 }).map((_, i) => ({
    id: `badge-extra-${i}`,
    name: `Eco Scout ${i + 1}`,
    description: 'Keep up the good work!',
    icon: 'Award',
    category: 'action' as const,
  })),
];
