import React from 'react';
import { User } from '../../types';
import { motion } from 'framer-motion';
import { Crown } from 'lucide-react';

interface PodiumProps {
  topThree: (User & { rank: number; xp: number })[];
}

export const Podium: React.FC<PodiumProps> = ({ topThree }) => {
  const [first, second, third] = topThree;

  return (
    <div className="flex justify-center items-end gap-4 mb-12 mt-8 h-64">
      {/* Second Place */}
      {second && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-2">
            <div className="w-16 h-16 rounded-full border-4 border-gray-300 overflow-hidden bg-gray-200">
              <img src={second.avatar} alt={second.username} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gray-300 text-gray-800 text-xs font-bold px-2 py-0.5 rounded-full">
              2nd
            </div>
          </div>
          <div className="text-center mb-2">
            <p className="font-bold text-gray-700 dark:text-gray-300 text-sm">{second.username}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{second.xp} XP</p>
          </div>
          <div className="w-20 h-32 bg-gradient-to-t from-gray-400 to-gray-300 rounded-t-lg shadow-lg flex items-end justify-center pb-4">
            <span className="text-4xl font-black text-white opacity-50">2</span>
          </div>
        </motion.div>
      )}

      {/* First Place */}
      {first && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center z-10"
        >
          <div className="relative mb-2">
            <Crown className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-yellow-400 fill-yellow-400 drop-shadow-lg animate-bounce" size={32} />
            <div className="w-20 h-20 rounded-full border-4 border-yellow-400 overflow-hidden bg-yellow-100 shadow-yellow-400/50 shadow-lg">
              <img src={first.avatar} alt={first.username} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">
              1st
            </div>
          </div>
          <div className="text-center mb-2">
            <p className="font-bold text-gray-800 dark:text-white">{first.username}</p>
            <p className="text-sm text-yellow-600 dark:text-yellow-400 font-bold">{first.xp} XP</p>
          </div>
          <div className="w-24 h-40 bg-gradient-to-t from-yellow-500 to-yellow-300 rounded-t-lg shadow-xl flex items-end justify-center pb-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-white/20 skew-y-12 transform origin-bottom-left"></div>
            <span className="text-5xl font-black text-white opacity-70 relative z-10">1</span>
          </div>
        </motion.div>
      )}

      {/* Third Place */}
      {third && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-2">
            <div className="w-16 h-16 rounded-full border-4 border-amber-600 overflow-hidden bg-amber-100">
              <img src={third.avatar} alt={third.username} className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-amber-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              3rd
            </div>
          </div>
          <div className="text-center mb-2">
            <p className="font-bold text-gray-700 dark:text-gray-300 text-sm">{third.username}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{third.xp} XP</p>
          </div>
          <div className="w-20 h-24 bg-gradient-to-t from-amber-700 to-amber-500 rounded-t-lg shadow-lg flex items-end justify-center pb-4">
            <span className="text-4xl font-black text-white opacity-50">3</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};
