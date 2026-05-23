import { Routes } from '@angular/router';

export const MESSAGES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./inbox/inbox.component').then(m => m.InboxComponent),
  },
  {
    path: 'room/:id',
    loadComponent: () => import('./chat-room/chat-room.component').then(m => m.ChatRoomComponent),
  },
];
