import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ChatService } from '../../services/chat.service';
import { TimeAgoPipe } from '../../../../shared/pipes/time-ago.pipe';

@Component({
  selector: 'app-chat-list',
  imports: [RouterLink, MatListModule, MatIconModule, MatProgressSpinnerModule, TimeAgoPipe],
  templateUrl: './chat-list.html',
  styleUrl: './chat-list.scss',
})
export class ChatList implements OnInit {
  protected readonly chatService = inject(ChatService);

  ngOnInit(): void {
    this.chatService.loadRooms();
  }
}
