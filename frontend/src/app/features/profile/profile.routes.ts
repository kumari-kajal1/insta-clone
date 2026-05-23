import { Routes } from '@angular/router';

export const PROFILE_ROUTES: Routes = [
  {
    path: ':id',
    loadComponent: () => import('./profile-view/profile-view.component').then(m => m.ProfileViewComponent),
  },
  {
    path: 'edit/:id',
    loadComponent: () => import('./edit-profile/edit-profile.component').then(m => m.EditProfileComponent),
  },
  {
    path: ':id/followers',
    loadComponent: () => import('./followers/followers.component').then(m => m.FollowersComponent),
  },
  {
    path: ':id/following',
    loadComponent: () => import('./following/following.component').then(m => m.FollowingComponent),
  },
];
