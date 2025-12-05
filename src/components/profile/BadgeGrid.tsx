import React from 'react';
import * as Icons from 'lucide-react';
import { Badge } from '../../types';
import clsx from 'clsx';

interface BadgeGridProps {
  badges: Badge[];
  unlockedIds: string[];
}

export const BadgeGrid: React.FC<BadgeGridProps> = ({ badges, unlockedIds }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {badges.map((badge) => {
        const isUnlocked = unlockedIds.includes(badge.id);
        const IconComponent = (Icons as any)[badge.icon] || Icons.Award;

        return (
          <div
            key={badge.id}
            className={clsx(
              'flex flex-col items-center p-4 rounded-2xl border-2 transition-all text-center h-full',
              isUnlocked
                ? 'bg-yellow-50 dark:bg-yellow-900/10 border-yellow-200 dark:border-yellow-700'
                : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
            )}
          >
            <div className={clsx(
              'p-3 rounded-full mb-3',
              isUnlocked
                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500'
            )}>
              <IconComponent size={32} strokeWidth={2.5} />
            </div>
            
            <h4 className={clsx(
              'font-bold text-sm mb-1',
              isUnlocked ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
            )}>
              {badge.name}
            </h4>
            
            <p className="text-xs text-gray-500 dark:text-gray-500 font-medium leading-tight">
              {badge.description}
            </p>
            
            {!isUnlocked && (
              <div className="mt-3 text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-md">
                Locked
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
