import React, { useState, useEffect } from 'react';
import { Users, Globe, Medal } from 'lucide-react';
import clsx from 'clsx';
import { useStore } from '../store/useStore';
import { Podium } from '../components/leaderboard/Podium';
import { mockLeaderboard } from '../data/leaderboard';

export const Leaderboard: React.FC = () => {
  const { leaderboard, fetchLeaderboard, user } = useStore();
  const [activeTab, setActiveTab] = useState<'global' | 'friends'>('global');
  
  // Use mock data for now to show more users as requested, 
  // merging with real data if available or falling back to mock
  // Ensure we don't duplicate the current user if they are already in mock data
  const realUsers = leaderboard.length > 0 ? leaderboard : [];
  
  // Filter out mock users that might conflict with real users (by username)
  const uniqueMockUsers = mockLeaderboard.filter(
    mockUser => !realUsers.some(realUser => realUser.username === mockUser.username)
  );
  
  const displayLeaderboard = [...realUsers, ...uniqueMockUsers];
  
  // Sort by XP just in case
  const sortedLeaderboard = [...displayLeaderboard].sort((a, b) => b.xp - a.xp).map((u, i) => ({...u, rank: i + 1}));
  
  const topThree = sortedLeaderboard.slice(0, 3);
  const restOfLeaderboard = sortedLeaderboard.slice(3);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const getRankIcon = (rank: number) => {
    // Top 3 are handled by Podium, but just in case we need icons elsewhere
    if (rank === 1) return <Medal size={24} className="text-yellow-400 fill-yellow-400 drop-shadow-sm" />;
    if (rank === 2) return <Medal size={24} className="text-gray-300 fill-gray-300 drop-shadow-sm" />;
    if (rank === 3) return <Medal size={24} className="text-amber-600 fill-amber-600 drop-shadow-sm" />;
    return <span className="font-bold text-gray-400 dark:text-gray-500 w-6 text-center">{rank}</span>;
  };

  return (
    <div className="pb-20">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-extrabold text-gray-800 dark:text-white">Leaderboard</h2>
        <p className="text-gray-500 dark:text-gray-400 font-medium">Top Eco Warriors this week</p>
      </div>

      <div className="flex justify-center mb-6">
        <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-xl flex">
          <button
            onClick={() => setActiveTab('global')}
            className={clsx(
              'px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2',
              activeTab === 'global'
                ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            )}
          >
            <Globe size={16} />
            Global
          </button>
          <button
            onClick={() => setActiveTab('friends')}
            className={clsx(
              'px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2',
              activeTab === 'friends'
                ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            )}
          >
            <Users size={16} />
            Friends
          </button>
        </div>
      </div>

      {/* Podium for Top 3 */}
      {activeTab === 'global' && <Podium topThree={topThree} />}

      <div className="bg-white dark:bg-gray-800 rounded-2xl border-2 border-gray-100 dark:border-gray-700 overflow-hidden transition-colors">
        {(activeTab === 'global' ? restOfLeaderboard : []).map((u) => (
          <div 
            key={u.username}
            className={clsx(
              'flex items-center p-4 border-b border-gray-100 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors',
              u.username === user.username ? 'bg-vivid-blue/10 dark:bg-vivid-blue/20' : ''
            )}
          >
            <div className="w-10 flex justify-center">
              {getRankIcon(u.rank)}
            </div>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 dark:bg-gray-700 mx-4 border-2 border-white dark:border-gray-600">
              <img src={u.avatar} alt={u.username} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className={clsx(
                "font-bold",
                u.username === user.username ? 'text-vivid-blue' : 'text-gray-800 dark:text-white'
              )}>
                {u.username}
              </h3>
            </div>
            <div className="font-bold text-neon-green drop-shadow-sm">{u.xp} XP</div>
          </div>
        ))}
        
        {activeTab === 'friends' && (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                <Users size={48} className="mx-auto mb-4 opacity-50" />
                <p>Add friends to see them here!</p>
            </div>
        )}
      </div>
    </div>
  );
};
