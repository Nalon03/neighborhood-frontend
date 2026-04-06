import { Injectable, computed, signal } from '@angular/core';
import { ChatRoom, Message } from '../models/message.model';

@Injectable({ providedIn: 'root' })
export class ChatStore {
  private readonly _rooms = signal<ChatRoom[]>([]);
  private readonly _activeRoom = signal<ChatRoom | null>(null);
  private readonly _messages = signal<Message[]>([]);
  private readonly _loading = signal(false);

  readonly rooms = this._rooms.asReadonly();
  readonly activeRoom = this._activeRoom.asReadonly();
  readonly messages = this._messages.asReadonly();
  readonly loading = this._loading.asReadonly();

  readonly unreadCount = computed(() => this._messages().filter(m => !m.isRead).length);

  readonly activeRoomMessages = computed(() => {
    const room = this._activeRoom();
    return room ? this._messages().filter(m => m.chatRoomId === room.id) : [];
  });

  setRooms(rooms: ChatRoom[]): void {
    this._rooms.set(rooms);
  }

  setActiveRoom(room: ChatRoom | null): void {
    this._activeRoom.set(room);
  }

  setMessages(messages: Message[]): void {
    this._messages.set(messages);
  }

  addMessage(message: Message): void {
    this._messages.update(msgs => [...msgs, message]);
  }

  markRoomAsRead(roomId: string): void {
    this._messages.update(msgs =>
      msgs.map(m => (m.chatRoomId === roomId ? { ...m, isRead: true } : m)),
    );
  }

  setLoading(loading: boolean): void {
    this._loading.set(loading);
  }
}
