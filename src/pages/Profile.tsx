import React, { useEffect } from 'react';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { BadgeGrid } from '../components/profile/BadgeGrid';
import { useStore } from '../store/useStore';
import { badges } from '../data/badges';

export const Profile: React.FC = () => {
  const { user, checkBadges } = useStore();

  // Check and award badges when profile page loads
  useEffect(() => {
    checkBadges();
  }, [checkBadges]);

  return (
    <div>
      <ProfileHeader user={user} />
      
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 border-2 border-gray-100 dark:border-gray-700 shadow-sm transition-colors">
        <h3 className="text-xl font-extrabold text-gray-800 dark:text-white mb-6">Badges</h3>
        <BadgeGrid badges={badges} unlockedIds={user.unlockedBadges} />
      </div>
    </div>
  );
};
