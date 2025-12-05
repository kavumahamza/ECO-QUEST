import React from 'react';
import { Bell, Moon, Shield, LogOut, Sun, UserPlus, Users } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Settings: React.FC = () => {
  const { theme, toggleTheme } = useStore();

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-gray-800 dark:text-white mb-8">Settings</h2>

      <div className="space-y-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-xl text-blue-500 dark:text-blue-400">
              <Bell size={24} />
            </div>
            <span className="font-bold text-gray-700 dark:text-gray-200">Notifications</span>
          </div>
          <div className="w-12 h-6 bg-green-500 rounded-full relative">
            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
          </div>
        </div>

        <div 
          className="bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          onClick={toggleTheme}
        >
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-xl text-purple-500 dark:text-purple-400">
              {theme === 'dark' ? <Moon size={24} /> : <Sun size={24} />}
            </div>
            <span className="font-bold text-gray-700 dark:text-gray-200">Dark Mode</span>
          </div>
          <div className={`w-12 h-6 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-purple-500' : 'bg-gray-200'}`}>
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${theme === 'dark' ? 'left-7' : 'left-1'}`}></div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 flex items-center justify-between cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <div className="flex items-center gap-4">
            <div className="bg-gray-100 dark:bg-gray-700 p-2 rounded-xl text-gray-500 dark:text-gray-400">
              <Shield size={24} />
            </div>
            <span className="font-bold text-gray-700 dark:text-gray-200">Privacy</span>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-400 dark:text-gray-500 uppercase mb-4 px-2">Account</h3>
          
          <div className="space-y-3">
            <button className="w-full p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left">
              <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-xl text-green-600 dark:text-green-400">
                <UserPlus size={24} />
              </div>
              <span className="font-bold text-gray-700 dark:text-gray-200">Create New Account</span>
            </button>

            <button className="w-full p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left">
              <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-xl text-orange-600 dark:text-orange-400">
                <Users size={24} />
              </div>
              <span className="font-bold text-gray-700 dark:text-gray-200">Switch Account</span>
            </button>

            <button className="w-full p-4 rounded-2xl border-2 border-red-100 dark:border-red-900/30 text-red-500 font-bold bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 flex items-center justify-center gap-2 transition-colors mt-4">
              <LogOut size={20} />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
