import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { Event } from '../../types';
import clsx from 'clsx';

interface MiniEventCardProps {
  event: Event;
  onClick: () => void;
}

export const MiniEventCard: React.FC<MiniEventCardProps> = ({ event, onClick }) => {
  // Darker, richer color palettes for better contrast
  const colorStyles = event.type === 'cleanup' 
    ? 'bg-gradient-to-br from-blue-600 to-blue-800 border-blue-700 text-white' 
    : event.type === 'competition' 
    ? 'bg-gradient-to-br from-green-600 to-emerald-800 border-green-700 text-white' 
    : 'bg-gradient-to-br from-purple-600 to-indigo-800 border-purple-700 text-white';

  return (
    <div 
      onClick={onClick}
      className={clsx(
      'p-4 rounded-3xl border-b-8 transition-all cursor-pointer hover:scale-[1.02] active:scale-95 active:border-b-0 active:translate-y-2 shadow-lg',
      colorStyles
    )}>
      <div className="bg-black/20 backdrop-blur-sm text-xs font-extrabold uppercase tracking-wider mb-2 px-3 py-1 rounded-full w-fit">
        {event.type}
      </div>
      <h3 className="font-black text-xl mb-2 leading-tight drop-shadow-sm">{event.title}</h3>
      <p className="text-sm font-bold opacity-90 mb-4 leading-snug text-gray-100">{event.description}</p>
      
      <div className="flex items-center justify-between text-xs font-bold bg-black/20 p-2 rounded-xl text-gray-200">
        <div className="flex items-center gap-2">
          <Calendar size={14} />
          <span>{event.date}</span>
        </div>
        <div className="bg-white/10 hover:bg-white/20 text-white rounded-full p-1 transition-colors">
          <ArrowRight size={14} />
        </div>
      </div>
    </div>
  );
};
