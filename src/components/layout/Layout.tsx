import React from 'react';
import { BottomNav } from './BottomNav';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-sans transition-colors duration-200">
      <BottomNav />
      <main className="md:pl-64 pt-20 md:pt-0 min-h-screen max-w-7xl mx-auto">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};
