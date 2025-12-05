import React from 'react';
import { Flame, Star } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const StreakHeader: React.FC = () => {
  const { user } = useStore();

  return (
    <div className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 mb-6 shadow-sm transition-colors duration-200">
      <div className="flex items-center gap-3">
        <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-full">
          <Flame className="text-orange-500 fill-orange-500" size={24} />
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Streak</p>
          <p className="text-xl font-extrabold text-gray-800 dark:text-white">{user.streak} Days</p>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-wider">Total XP</p>
          <p className="text-xl font-extrabold text-yellow-500">{user.points}</p>
        </div>
        <div className="bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-full">
          <Star className="text-yellow-500 fill-yellow-500" size={24} />
        </div>
      </div>
    </div>
  );
};
