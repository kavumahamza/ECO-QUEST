import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Action } from '../../types';
import clsx from 'clsx';

interface ActionCardProps {
  action: Action;
  onClick: () => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({ action, onClick }) => {
  // Dynamically get icon component
  const IconComponent = (Icons as any)[action.icon] || Icons.HelpCircle;

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ y: 2 }}
      onClick={onClick}
      className={clsx(
        'relative w-full p-4 rounded-2xl border-b-4 active:border-b-0 transition-all flex flex-col items-center gap-3 text-center group',
        'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 active:mt-1 active:mb-[-4px]'
      )}
    >
      <div className={clsx('p-3 rounded-xl text-white shadow-sm', action.color)}>
        <IconComponent size={32} strokeWidth={2.5} />
      </div>
      <div>
        <h3 className="font-bold text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white">{action.title}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">+{action.points} XP</p>
      </div>
    </motion.button>
  );
};
