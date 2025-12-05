import React from 'react';
import { User } from '../../types';

interface ProfileHeaderProps {
  user: User;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ user }) => {
  return (
    <div className="flex flex-col items-center mb-8">
      <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-lg overflow-hidden bg-blue-100 dark:bg-blue-900 mb-4">
        <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
      </div>
      <h2 className="text-2xl font-extrabold text-gray-800 dark:text-white">{user.username}</h2>
      <p className="text-gray-500 dark:text-gray-400 font-medium">Joined 2025</p>
      
      <div className="flex gap-8 mt-6">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{user.streak}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-bold uppercase">Day Streak</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{user.points}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-bold uppercase">Total XP</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800 dark:text-white">{user.unlockedBadges.length}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 font-bold uppercase">Badges</p>
        </div>
      </div>
    </div>
  );
};
