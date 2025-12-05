import React from 'react';
import { X, Calendar, Users, Gift, User } from 'lucide-react';
import { Event } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

interface EventDetailsModalProps {
  event: Event | null;
  onClose: () => void;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white dark:bg-gray-800 rounded-3xl p-6 max-w-md w-full shadow-2xl border-2 border-gray-100 dark:border-gray-700 relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="mb-6">
            <div className="text-xs font-extrabold uppercase tracking-wider text-blue-500 mb-2">{event.type}</div>
            <h2 className="text-2xl font-black text-gray-800 dark:text-white leading-tight mb-2">{event.title}</h2>
            <p className="text-gray-600 dark:text-gray-300 font-medium">{event.description}</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-xl text-blue-600 dark:text-blue-400">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500">Date</p>
                <p className="font-bold">{event.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
              <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-xl text-purple-600 dark:text-purple-400">
                <User size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500">Organizer</p>
                <p className="font-bold">{event.organizer || 'Community'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-gray-700 dark:text-gray-200">
              <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-xl text-green-600 dark:text-green-400">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500">Participants</p>
                <p className="font-bold">{event.participants || 0} Joined</p>
              </div>
            </div>

            {event.rewards && (
              <div className="flex items-start gap-3 text-gray-700 dark:text-gray-200">
                <div className="bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded-xl text-yellow-600 dark:text-yellow-400">
                  <Gift size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-400 dark:text-gray-500">Rewards</p>
                  <ul className="font-bold list-disc list-inside">
                    {event.rewards.map((reward, i) => (
                      <li key={i}>{reward}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <button className="w-full py-4 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-lg shadow-lg shadow-green-600/20 transition-all active:scale-95">
            Join Event
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
