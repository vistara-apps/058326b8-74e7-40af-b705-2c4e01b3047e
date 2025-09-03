'use client';

import { Plus } from 'lucide-react';

interface AddIconButtonProps {
  onClick?: () => void;
  variant?: 'card' | 'toolbar';
  className?: string;
}

export default function AddIconButton({ 
  onClick, 
  variant = 'toolbar',
  className = ''
}: AddIconButtonProps) {
  return (
    <button
      className={`add-icon-button ${variant} ${className}`}
      onClick={onClick}
    >
      <Plus className="w-4 h-4" />
    </button>
  );
}
