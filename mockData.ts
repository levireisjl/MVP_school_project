
import { Role, User, Announcement, Class, Club, Message, Channel } from './types.ts';

export const currentUser: User = {
  id: 'u1',
  name: 'Alex Johnson',
  email: 'alex.j@university.edu',
  avatar: 'https://picsum.photos/seed/alex/100/100',
  role: Role.STUDENT
};

export const teacherUser: User = {
  id: 'u2',
  name: 'Prof. Sarah Smith',
  email: 's.smith@university.edu',
  avatar: 'https://picsum.photos/seed/sarah/100/100',
  role: Role.TEACHER
};

export const classes: Class[] = [
  { id: 'c1', name: 'Advanced Mathematics II', code: 'MATH-202', teacherId: 'u2', schedule: 'Mon/Wed 10:00 AM', studentCount: 45, description: 'Calculus and linear algebra fundamentals.' },
  { id: 'c2', name: 'World History', code: 'HIST-101', teacherId: 'u3', schedule: 'Tue/Thu 2:00 PM', studentCount: 120, description: 'From industrial revolution to modern era.' },
  { id: 'c3', name: 'Computer Science 101', code: 'CS-101', teacherId: 'u4', schedule: 'Fri 1:00 PM', studentCount: 80, description: 'Introduction to programming with Python.' }
];

export const clubs: Club[] = [
  { id: 'cl1', name: 'Robotics Team', description: 'Building autonomous vehicles and competitive battle bots.', memberCount: 25, tags: ['STEM', 'Competition'], bannerUrl: 'https://picsum.photos/seed/robot/400/200' },
  { id: 'cl2', name: 'Drama Society', description: 'Producing three major stage plays every academic year.', memberCount: 50, tags: ['Arts', 'Performance'], bannerUrl: 'https://picsum.photos/seed/drama/400/200' },
  { id: 'cl3', name: 'Eco Warriors', description: 'Sustainable living and campus gardening initiatives.', memberCount: 15, tags: ['Environment', 'Service'], bannerUrl: 'https://picsum.photos/seed/eco/400/200' }
];

export const announcements: Announcement[] = [
  { id: 'a1', title: 'Midterm Schedule Update', content: 'The MATH-202 midterm has been moved to Oct 15th.', authorId: 'u2', authorName: 'Prof. Sarah Smith', timestamp: '2023-10-01T10:00:00Z', category: 'URGENT', classId: 'c1' },
  { id: 'a2', title: 'Library Hours Extended', content: 'Finals season is coming. Library now open until 2 AM.', authorId: 'admin1', authorName: 'Registrar', timestamp: '2023-10-02T14:30:00Z', category: 'GENERAL' }
];

export const channels: Channel[] = [
  { id: 'ch1', name: 'General Support', type: 'CLASS', relatedId: 'c1' },
  { id: 'ch2', name: 'Project Group 1', type: 'CLASS', relatedId: 'c1' },
  { id: 'ch3', name: 'Club Announcements', type: 'CLUB', relatedId: 'cl1' }
];

export const mockMessages: Message[] = [
  { id: 'm1', senderId: 'u2', senderName: 'Prof. Sarah Smith', senderAvatar: 'https://picsum.photos/seed/sarah/50/50', content: 'Hello everyone! Please check the new reading list.', timestamp: '2023-10-01T10:05:00Z', channelId: 'ch1' },
  { id: 'm2', senderId: 'u1', senderName: 'Alex Johnson', senderAvatar: 'https://picsum.photos/seed/alex/50/50', content: 'Got it, thank you Professor!', timestamp: '2023-10-01T10:10:00Z', channelId: 'ch1' }
];
