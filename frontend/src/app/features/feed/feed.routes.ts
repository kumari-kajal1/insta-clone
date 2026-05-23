import { Routes } from '@angular/router';

export const FEED_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./feed-layout/feed-layout.component').then(m => m.FeedLayoutComponent),
  },
  {
    path: 'post/:id',
    loadComponent: () => import('./post-detail/post-detail.component').then(m => m.PostDetailComponent),
  },
];
