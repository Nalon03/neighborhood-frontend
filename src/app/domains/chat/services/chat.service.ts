import { Injectable, inject } from '@angular/core';
import { ChatStore } from '../store/chat.store';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private readonly store = inject(ChatStore);

  readonly rooms = this.store.rooms;
  readonly activeRoomMessages = this.store.activeRoomMessages;
  readonly unreadCount = this.store.unreadCount;
  readonly loading = this.store.loading;

  async loadRooms(): Promise<void> {
    this.store.setLoading(true);
    try {
      // TODO: fetch chat rooms from Supabase for current user
    } finally {
      this.store.setLoading(false);
    }
  }

  async openRoom(roomId: string): Promise<void> {
    this.store.setLoading(true);
    try {
      // TODO: fetch messages for this room; subscribe to Supabase realtime channel
      this.store.markRoomAsRead(roomId);
    } finally {
      this.store.setLoading(false);
    }
  }

  async sendMessage(_roomId: string, _content: string): Promise<void> {
    // TODO: insert message into Supabase; realtime subscription updates local store
  }
}
