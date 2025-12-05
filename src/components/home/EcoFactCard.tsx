import React, { useState, useEffect } from 'react';
import { Lightbulb, X } from 'lucide-react';
import { ecoFacts } from '../../data/facts';

export const EcoFactCard: React.FC = () => {
  const [fact, setFact] = useState<string>('');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const randomFact = ecoFacts[Math.floor(Math.random() * ecoFacts.length)];
    setFact(randomFact);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-100 dark:border-green-800 p-4 rounded-2xl mb-6 relative transition-colors">
      <button 
        onClick={() => setIsVisible(false)}
        className="absolute top-2 right-2 text-green-400 hover:text-green-600 dark:hover:text-green-300"
      >
        <X size={16} />
      </button>
      <div className="flex gap-3">
        <div className="bg-green-100 dark:bg-green-800 p-2 rounded-full h-fit shrink-0">
          <Lightbulb className="text-green-600 dark:text-green-300" size={20} />
        </div>
        <div>
          <h4 className="font-bold text-green-800 dark:text-green-300 text-sm uppercase mb-1">Did you know?</h4>
          <p className="text-green-700 dark:text-green-200 text-sm font-medium leading-relaxed">
            {fact}
          </p>
        </div>
      </div>
    </div>
  );
};
