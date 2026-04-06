import { Component, OnInit, input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ChatService } from '../../services/chat.service';
import { AuthStore } from '../../../auth/store/auth.store';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-chat-room',
  imports: [
    FormsModule,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    TimeAgoPipe,
  ],
  templateUrl: './chat-room.html',
  styleUrl: './chat-room.scss',
})
export class ChatRoom implements OnInit {
  readonly roomId = input.required<string>();
  protected messageText = '';

  protected readonly chatService = inject(ChatService);
  protected readonly authStore = inject(AuthStore);

  ngOnInit(): void {
    this.chatService.openRoom(this.roomId());
  }

  async sendMessage(): Promise<void> {
    const text = this.messageText.trim();
    if (!text) return;
    this.messageText = '';
    await this.chatService.sendMessage(this.roomId(), text);
  }
}
