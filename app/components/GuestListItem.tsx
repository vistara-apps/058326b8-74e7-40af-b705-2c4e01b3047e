'use client';

import { Guest } from '../types';
import { Mail, Check, X, Clock, HelpCircle } from 'lucide-react';

interface GuestListItemProps {
  guest: Guest;
  onRSVPChange?: (guestId: string, status: Guest['rsvpStatus']) => void;
}

export default function GuestListItem({ 
  guest, 
  onRSVPChange 
}: GuestListItemProps) {
  const getRSVPIcon = () => {
    switch (guest.rsvpStatus) {
      case 'yes':
        return <Check className="w-4 h-4 text-green-400" />;
      case 'no':
        return <X className="w-4 h-4 text-red-400" />;
      case 'maybe':
        return <HelpCircle className="w-4 h-4 text-yellow-400" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getRSVPText = () => {
    switch (guest.rsvpStatus) {
      case 'yes':
        return 'Attending';
      case 'no':
        return 'Not Attending';
      case 'maybe':
        return 'Maybe';
      default:
        return 'Pending';
    }
  };

  return (
    <div className="guest-list-item">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-accent/30 rounded-full flex items-center justify-center">
          <span className="text-sm font-medium text-white">
            {guest.name.charAt(0).toUpperCase()}
          </span>
        </div>
        
        <div className="flex-1">
          <h4 className="font-medium text-white">{guest.name}</h4>
          {guest.contactInfo && (
            <div className="flex items-center gap-1 mt-1">
              <Mail className="w-3 h-3 text-white/60" />
              <span className="text-xs text-white/60">{guest.contactInfo}</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {getRSVPIcon()}
        <span className={`text-sm rsvp-status ${guest.rsvpStatus}`}>
          {getRSVPText()}
        </span>
      </div>
    </div>
  );
}
