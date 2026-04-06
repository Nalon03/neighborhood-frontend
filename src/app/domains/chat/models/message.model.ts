export interface Message {
  id: string;
  chatRoomId: string;
  senderId: string;
  content: string;
  sentAt: Date;
  isRead: boolean;
}

export interface ChatRoom {
  id: string;
  jobId: string;
  customerId: string;
  workerId: string;
  lastMessage: Message | null;
  updatedAt: Date;
}
