'use client';

import { ReactNode } from 'react';

interface FrameContainerProps {
  children: ReactNode;
  variant?: 'default';
  className?: string;
}

export default function FrameContainer({ 
  children, 
  variant = 'default',
  className = '' 
}: FrameContainerProps) {
  return (
    <div className={`frame-container ${className}`}>
      {children}
    </div>
  );
}
