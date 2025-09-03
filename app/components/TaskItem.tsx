'use client';

import { Task, User } from '../types';
import { CheckCircle, Clock, User as UserIcon } from 'lucide-react';
import { format } from 'date-fns';

interface TaskItemProps {
  task: Task;
  assignedUser?: User;
  onStatusChange?: (taskId: string, status: Task['status']) => void;
}

export default function TaskItem({ 
  task, 
  assignedUser, 
  onStatusChange 
}: TaskItemProps) {
  const getStatusIcon = () => {
    switch (task.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'in-progress':
        return <Clock className="w-5 h-5 text-blue-400" />;
      default:
        return <div className="w-5 h-5 border-2 border-gray-400 rounded-full" />;
    }
  };

  return (
    <div className="task-item">
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            const nextStatus = task.status === 'completed' ? 'todo' : 
                             task.status === 'todo' ? 'in-progress' : 'completed';
            onStatusChange?.(task.taskId, nextStatus);
          }}
        >
          {getStatusIcon()}
        </button>
        
        <div className="flex-1">
          <h4 className={`font-medium text-white ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
            {task.title}
          </h4>
          {task.description && (
            <p className="text-sm text-white/60 mt-1">{task.description}</p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        {assignedUser && (
          <div className="flex items-center gap-2">
            <UserIcon className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/80">{assignedUser.displayName}</span>
          </div>
        )}
        
        <div className="flex flex-col items-end">
          <span className={`status-badge ${task.status}`}>
            {task.status.replace('-', ' ')}
          </span>
          <span className="text-xs text-white/50 mt-1">
            Due: {format(new Date(task.dueDate), 'MMM dd')}
          </span>
        </div>
      </div>
    </div>
  );
}
