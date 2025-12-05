import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Trophy, User, Settings } from 'lucide-react';
import clsx from 'clsx';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { to: '/profile', icon: User, label: 'Profile' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

import logo from '../../assets/logo.png';

export const BottomNav: React.FC = () => {
  return (
    <>
      {/* Mobile Top Nav */}
      <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3 flex justify-between items-center md:hidden z-50 transition-colors duration-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-green-500 bg-white flex items-center justify-center">
            <img src={logo} alt="EcoQuest Logo" className="w-full h-full object-contain p-0.5" />
          </div>
          <div className="flex flex-col">
            <div className="text-lg font-extrabold text-green-500 tracking-tighter leading-none">EcoQuest</div>
            <div className="text-[10px] font-bold text-blue-500 uppercase tracking-wide leading-none">Small Actions, Big Changes</div>
          </div>
        </div>
        <div className="flex gap-6">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center justify-center p-2 rounded-xl transition-all',
                  isActive ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
                )
              }
              title={label}
            >
              <Icon size={24} strokeWidth={2.5} />
              <span className="sr-only">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Desktop Side Nav (Full Sidebar) */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 py-8 px-4 items-center z-50 transition-colors duration-200">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-green-500 shadow-lg hover:scale-105 transition-transform cursor-pointer bg-white mb-3 flex items-center justify-center">
            <img src={logo} alt="EcoQuest Logo" className="w-full h-full object-contain p-1" />
          </div>
          <h1 className="text-2xl font-extrabold text-green-500 tracking-tighter leading-tight">EcoQuest</h1>
          <p className="text-xs font-bold text-blue-500 uppercase tracking-widest mt-1">Small Actions<br/>Big Changes</p>
        </div>
        
        <div className="flex flex-col gap-2 w-full">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold',
                  isActive
                    ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500'
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200'
                )
              }
            >
              <Icon size={24} strokeWidth={2.5} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};
