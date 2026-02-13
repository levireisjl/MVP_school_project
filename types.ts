
export enum Role {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  bio?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  timestamp: string;
  category: 'URGENT' | 'GENERAL' | 'EVENT';
  classId?: string;
}

export interface Class {
  id: string;
  name: string;
  code: string;
  teacherId: string;
  schedule: string;
  studentCount: number;
  description: string;
}

export interface Club {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  tags: string[];
  bannerUrl: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  channelId: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'CLASS' | 'CLUB' | 'DM';
  relatedId: string; // classId or clubId or otherUserId
}
