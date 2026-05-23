/**
 * Message Model & Types
 */

export interface Message {
  id: string;
  roomId: string;
  senderId: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface MessageRoom {
  id: string;
  user1Id: string;
  user2Id: string;
  createdAt: string;
  updatedAt: string;
}

export interface MessageWithSender extends Message {
  sender: {
    id: string;
    username: string;
    profilePictureUrl?: string;
  };
}

export interface CreateMessageRequest {
  roomId: string;
  content: string;
}
