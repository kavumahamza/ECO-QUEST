import React, { useState } from 'react';
import { StreakHeader } from '../components/home/StreakHeader';
import { ActionCard } from '../components/home/ActionCard';
import { MiniEventCard } from '../components/home/MiniEventCard';
import { EcoFactCard } from '../components/home/EcoFactCard';
import { EventDetailsModal } from '../components/home/EventDetailsModal';
import { actions } from '../data/actions';
import { mockEvents } from '../data/events';
import { useStore } from '../store/useStore';
import { Event } from '../types';

export const Home: React.FC = () => {
  const { events, completeAction } = useStore();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  // Merge API events with mock events, avoiding duplicates by ID
  const displayEvents = [
    ...events,
    ...mockEvents.filter(m => !events.find(e => e.id === m.id))
  ];

  const handleActionClick = (actionId: string, points: number) => {
    completeAction(actionId, points);
  };

  return (
    <div className="space-y-6">
      <section>
        <StreakHeader />
        <EcoFactCard />
      </section>

      {/* Events Section - Horizontal Scrollable */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl font-extrabold text-gray-800 dark:text-white">Events</h2>
          <span className="bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">New</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {displayEvents.map((event) => (
            <div key={event.id} className="flex-shrink-0 w-72">
              <MiniEventCard 
                event={event} 
                onClick={() => setSelectedEvent(event)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Daily Actions Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-extrabold text-gray-800 dark:text-white">Daily Actions</h2>
          <span className="text-sm font-bold text-blue-500 cursor-pointer hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300">View All</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {actions.map((action) => (
            <ActionCard
              key={action.id}
              action={action}
              onClick={() => handleActionClick(action.id, action.points)}
            />
          ))}
        </div>
      </section>

      <EventDetailsModal 
        event={selectedEvent} 
        onClose={() => setSelectedEvent(null)} 
      />
    </div>
  );
};
