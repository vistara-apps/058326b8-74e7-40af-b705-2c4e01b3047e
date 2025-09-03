'use client';

import { Event } from '../types';
import { Calendar, MapPin, Users } from 'lucide-react';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
  variant?: 'compact' | 'detailed';
  onClick?: () => void;
}

export default function EventCard({ 
  event, 
  variant = 'detailed',
  onClick 
}: EventCardProps) {
  return (
    <div 
      className={`event-card ${variant} cursor-pointer transition-all duration-200 hover:scale-[1.02]`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-md">
        <h3 className="text-lg font-semibold text-white">{event.name}</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          <span className="text-xs text-white/70">Active</span>
        </div>
      </div>
      
      {variant === 'detailed' && (
        <p className="text-white/80 text-sm mb-lg">{event.description}</p>
      )}
      
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-white/70 text-sm">
          <Calendar className="w-4 h-4" />
          <span>{format(new Date(event.date), 'MMM dd, yyyy')}</span>
        </div>
        
        <div className="flex items-center gap-2 text-white/70 text-sm">
          <MapPin className="w-4 h-4" />
          <span>{event.location}</span>
        </div>
        
        <div className="flex items-center gap-2 text-white/70 text-sm">
          <Users className="w-4 h-4" />
          <span>{event.collaboratorIds.length + 1} collaborators</span>
        </div>
      </div>
      
      {variant === 'detailed' && (
        <div className="mt-lg pt-md border-t border-white/10">
          <div className="flex justify-between items-center">
            <div className="flex -space-x-2">
              {Array.from({ length: Math.min(3, event.collaboratorIds.length + 1) }).map((_, i) => (
                <div key={i} className="w-8 h-8 bg-accent/30 rounded-full border-2 border-white/20"></div>
              ))}
            </div>
            <span className="text-xs text-accent font-medium">View Details →</span>
          </div>
        </div>
      )}
    </div>
  );
}
