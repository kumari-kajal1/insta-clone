import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  {
    path: '',
    redirectTo: '/feed',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES),
  },
  {
    path: 'feed',
    loadChildren: () => import('./features/feed/feed.routes').then(m => m.FEED_ROUTES),
    // canActivate: [authGuard],
  },
  {
    path: 'profile',
    loadChildren: () => import('./features/profile/profile.routes').then(m => m.PROFILE_ROUTES),
    // canActivate: [authGuard],
  },
  {
    path: 'messages',
    loadChildren: () => import('./features/messages/messages.routes').then(m => m.MESSAGES_ROUTES),
    // canActivate: [authGuard],
  },
  {
    path: 'search',
    loadChildren: () => import('./features/search/search.routes').then(m => m.SEARCH_ROUTES),
    // canActivate: [authGuard],
  },
  {
    path: '**',
    redirectTo: '/feed'
  }
];
