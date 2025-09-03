export interface Event {
  eventId: string;
  name: string;
  description: string;
  date: string;
  location: string;
  ownerId: string;
  collaboratorIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  taskId: string;
  eventId: string;
  title: string;
  description: string;
  assignedUserId: string;
  dueDate: string;
  status: 'todo' | 'in-progress' | 'completed';
  createdAt: string;
  updatedAt: string;
}

export interface Guest {
  guestId: string;
  eventId: string;
  name: string;
  contactInfo: string;
  rsvpStatus: 'yes' | 'no' | 'maybe' | 'pending';
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  userId: string;
  farcasterId?: string;
  displayName: string;
  profilePicUrl?: string;
  createdAt: string;
}

export interface EventAsset {
  assetId: string;
  eventId: string;
  fileName: string;
  fileUrl: string;
  uploadedByUserId: string;
  storageType: 'ipfs' | 'cloud';
  createdAt: string;
}
