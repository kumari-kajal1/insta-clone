/**
 * Socket Service
 * Manages WebSocket connection via Socket.io with Signals wrapper
 */

import { Injectable, signal, effect } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Message, MessageRoom } from '@shared/models/message.model';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket | null = null;

  // Signals for reactive state
  isConnected = signal(false);
  messages = signal<Message[]>([]);
  currentRoom = signal<MessageRoom | null>(null);
  usersTyping = signal<string[]>([]);
  unreadCount = signal(0);

  constructor() {
    // Auto-reconnect when online status changes
    effect(() => {
      if (this.isConnected()) {
        console.log('Socket connected');
      }
    });
  }

  /**
   * Initialize WebSocket connection
   */
  connect(userId: string): void {
    if (this.socket?.connected) return;

    this.socket = io(environment.socketUrl, {
      auth: {
        userId
      },
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    this.setupEventListeners();
  }

  /**
   * Setup Socket.io event listeners
   */
  private setupEventListeners(): void {
    if (!this.socket) return;

    // Connection events
    this.socket.on('connect', () => {
      this.isConnected.set(true);
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      this.isConnected.set(false);
      console.log('Socket disconnected');
    });

    // Message events
    this.socket.on('message:new', (message: Message) => {
      this.messages.update(msgs => [...msgs, message]);
    });

    this.socket.on('message:read', (messageId: string) => {
      this.messages.update(msgs =>
        msgs.map(msg => msg.id === messageId ? { ...msg, isRead: true } : msg)
      );
    });

    // Typing events
    this.socket.on('user:typing', (userId: string) => {
      this.usersTyping.update(users => [...new Set([...users, userId])]);
    });

    this.socket.on('user:stop-typing', (userId: string) => {
      this.usersTyping.update(users => users.filter(u => u !== userId));
    });
  }

  /**
   * Send a message
   */
  sendMessage(roomId: string, content: string): void {
    this.socket?.emit('message:send', { roomId, content });
  }

  /**
   * Mark message as read
   */
  markAsRead(messageId: string): void {
    this.socket?.emit('message:read', { messageId });
  }

  /**
   * Emit typing indicator
   */
  startTyping(roomId: string): void {
    this.socket?.emit('typing:start', { roomId });
  }

  /**
   * Stop typing indicator
   */
  stopTyping(roomId: string): void {
    this.socket?.emit('typing:stop', { roomId });
  }

  /**
   * Disconnect socket
   */
  disconnect(): void {
    this.socket?.disconnect();
  }

  /**
   * Check if socket is connected
   */
  isSocketConnected(): boolean {
    return this.isConnected();
  }
}
