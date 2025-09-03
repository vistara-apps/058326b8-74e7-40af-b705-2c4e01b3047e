'use client';

import { useState, useEffect } from 'react';
import { Event, Task, Guest, User } from '../types';
import EventCard from './EventCard';
import TaskItem from './TaskItem';
import GuestListItem from './GuestListItem';
import AddIconButton from './AddIconButton';
import PrimaryButton from './PrimaryButton';
import { Plus, Calendar, Users, CheckSquare, FileText } from 'lucide-react';

export default function Dashboard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [users] = useState<User[]>([
    { userId: '1', displayName: 'Alice Johnson', farcasterId: 'alice', createdAt: '2024-01-01' },
    { userId: '2', displayName: 'Bob Smith', farcasterId: 'bob', createdAt: '2024-01-01' },
    { userId: '3', displayName: 'Carol Williams', farcasterId: 'carol', createdAt: '2024-01-01' },
  ]);

  // Mock data for demo
  useEffect(() => {
    const mockEvents: Event[] = [
      {
        eventId: '1',
        name: 'Team Building Retreat',
        description: 'A weekend retreat to strengthen team bonds and plan for Q2',
        date: '2024-03-15',
        location: 'Mountain Lodge, Colorado',
        ownerId: '1',
        collaboratorIds: ['2', '3'],
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15'
      },
      {
        eventId: '2',
        name: 'Product Launch Event',
        description: 'Launching our new Base Mini App with the community',
        date: '2024-04-20',
        location: 'Downtown Convention Center',
        ownerId: '1',
        collaboratorIds: ['2'],
        createdAt: '2024-01-20',
        updatedAt: '2024-01-20'
      }
    ];

    const mockTasks: Task[] = [
      {
        taskId: '1',
        eventId: '1',
        title: 'Book venue and accommodations',
        description: 'Research and book the mountain lodge for 20 people',
        assignedUserId: '2',
        dueDate: '2024-02-15',
        status: 'completed',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-16'
      },
      {
        taskId: '2',
        eventId: '1',
        title: 'Plan team activities',
        description: 'Organize hiking, team challenges, and workshop sessions',
        assignedUserId: '3',
        dueDate: '2024-02-28',
        status: 'in-progress',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-20'
      },
      {
        taskId: '3',
        eventId: '1',
        title: 'Coordinate transportation',
        description: 'Arrange shuttle service from airport to lodge',
        assignedUserId: '1',
        dueDate: '2024-03-01',
        status: 'todo',
        createdAt: '2024-01-15',
        updatedAt: '2024-01-15'
      }
    ];

    const mockGuests: Guest[] = [
      {
        guestId: '1',
        eventId: '1',
        name: 'John Doe',
        contactInfo: 'john@company.com',
        rsvpStatus: 'yes',
        notes: 'Vegetarian meal preference',
        createdAt: '2024-01-16',
        updatedAt: '2024-01-16'
      },
      {
        guestId: '2',
        eventId: '1',
        name: 'Jane Smith',
        contactInfo: 'jane@company.com',
        rsvpStatus: 'maybe',
        notes: 'Waiting for schedule confirmation',
        createdAt: '2024-01-16',
        updatedAt: '2024-01-18'
      },
      {
        guestId: '3',
        eventId: '1',
        name: 'Mike Johnson',
        contactInfo: 'mike@company.com',
        rsvpStatus: 'pending',
        notes: '',
        createdAt: '2024-01-17',
        updatedAt: '2024-01-17'
      }
    ];

    setEvents(mockEvents);
    setTasks(mockTasks);
    setGuests(mockGuests);
    setSelectedEventId('1');
  }, []);

  const selectedEvent = events.find(e => e.eventId === selectedEventId);
  const eventTasks = tasks.filter(t => t.eventId === selectedEventId);
  const eventGuests = guests.filter(g => g.eventId === selectedEventId);

  const handleTaskStatusChange = (taskId: string, status: Task['status']) => {
    setTasks(prev => prev.map(task => 
      task.taskId === taskId ? { ...task, status } : task
    ));
  };

  const handleRSVPChange = (guestId: string, status: Guest['rsvpStatus']) => {
    setGuests(prev => prev.map(guest => 
      guest.guestId === guestId ? { ...guest, rsvpStatus: status } : guest
    ));
  };

  const completedTasks = eventTasks.filter(t => t.status === 'completed').length;
  const totalTasks = eventTasks.length;
  const confirmedGuests = eventGuests.filter(g => g.rsvpStatus === 'yes').length;
  const totalGuests = eventGuests.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-dark via-purple-mid to-purple-light">
      {/* Header */}
      <div className="bg-white/5 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-white">EventFlow</h1>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <span className="text-white/80 text-sm">Collaborative Event Planning</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <PrimaryButton>
                <Plus className="w-4 h-4 mr-2" />
                New Event
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Events List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">Your Events</h2>
              <AddIconButton />
            </div>
            
            <div className="space-y-4">
              {events.map(event => (
                <EventCard
                  key={event.eventId}
                  event={event}
                  variant="compact"
                  onClick={() => setSelectedEventId(event.eventId)}
                />
              ))}
            </div>
          </div>

          {/* Middle Column - Event Details & Tasks */}
          <div className="space-y-6">
            {selectedEvent && (
              <>
                {/* Event Overview */}
                <div className="event-card">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-accent/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Calendar className="w-8 h-8 text-accent" />
                    </div>
                    <h2 className="text-xl font-semibold text-white mb-2">{selectedEvent.name}</h2>
                    <p className="text-white/70">{selectedEvent.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent">{completedTasks}/{totalTasks}</div>
                      <div className="text-sm text-white/70">Tasks Done</div>
                    </div>
                    <div className="bg-white/5 rounded-lg p-4">
                      <div className="text-2xl font-bold text-accent">{confirmedGuests}</div>
                      <div className="text-sm text-white/70">Confirmed</div>
                    </div>
                  </div>
                </div>

                {/* Tasks Section */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <CheckSquare className="w-5 h-5" />
                      Tasks
                    </h3>
                    <AddIconButton variant="card" />
                  </div>
                  
                  <div className="space-y-3">
                    {eventTasks.map(task => (
                      <TaskItem
                        key={task.taskId}
                        task={task}
                        assignedUser={users.find(u => u.userId === task.assignedUserId)}
                        onStatusChange={handleTaskStatusChange}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Column - Guest List & Stats */}
          <div className="space-y-6">
            {selectedEvent && (
              <>
                {/* Guest List */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                      <Users className="w-5 h-5" />
                      Guest List
                    </h3>
                    <AddIconButton variant="card" />
                  </div>
                  
                  <div className="space-y-3">
                    {eventGuests.map(guest => (
                      <GuestListItem
                        key={guest.guestId}
                        guest={guest}
                        onRSVPChange={handleRSVPChange}
                      />
                    ))}
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="event-card">
                  <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-white/70">Total Invited</span>
                      <span className="text-white font-medium">{totalGuests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Confirmed</span>
                      <span className="text-green-400 font-medium">{confirmedGuests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Maybe</span>
                      <span className="text-yellow-400 font-medium">
                        {eventGuests.filter(g => g.rsvpStatus === 'maybe').length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/70">Declined</span>
                      <span className="text-red-400 font-medium">
                        {eventGuests.filter(g => g.rsvpStatus === 'no').length}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="event-card">
                  <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Recent Activity
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <div className="text-sm">
                        <span className="text-white">Bob completed</span>
                        <span className="text-accent"> "Book venue"</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <div className="text-sm">
                        <span className="text-white">Carol updated</span>
                        <span className="text-accent"> "Plan activities"</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <div className="text-sm">
                        <span className="text-white">Jane RSVP'd</span>
                        <span className="text-accent"> "Maybe"</span>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
