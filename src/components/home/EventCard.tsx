import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { Event } from '../../types';

interface EventCardProps {
  event: Event;
}

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border-2 border-gray-100 dark:border-gray-700 flex flex-col gap-2 hover:border-blue-200 dark:hover:border-blue-800 transition-colors cursor-pointer">
      {event.image && (
        <div className="w-full h-32 rounded-xl overflow-hidden mb-2">
          <img src={event.image} alt={event.title} className="w-full h-full object-contain bg-gray-50 dark:bg-gray-700" />
        </div>
      )}
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-gray-800 dark:text-white">{event.title}</h3>
        <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold px-2 py-1 rounded-full uppercase">
          {event.type}
        </span>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{event.description}</p>
      <div className="flex items-center gap-4 mt-2 text-xs text-gray-400 dark:text-gray-500 font-bold">
        <div className="flex items-center gap-1">
          <Calendar size={14} />
          <span>{event.date}</span>
        </div>
        {/* Placeholder for location if we had it */}
        <div className="flex items-center gap-1">
          <MapPin size={14} />
          <span>Local</span>
        </div>
      </div>
    </div>
  );
};
