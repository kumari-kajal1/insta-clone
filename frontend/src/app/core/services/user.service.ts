/**
 * User Service
 * Handles user profile and relationship operations
 */

import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User, UserProfile, UpdateUserRequest } from '@shared/models/user.model';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  // Signals for reactive state
  userProfile = signal<UserProfile | null>(null);
  isLoadingProfile = signal(false);

  constructor(private http: HttpClient) {}

  /**
   * Get user profile by ID
   */
  getUserProfile(userId: string): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/${userId}`);
  }

  /**
   * Update current user profile
   */
  updateProfile(userId: string, data: UpdateUserRequest): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${userId}`, data);
  }

  /**
   * Follow a user
   */
  followUser(userId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${userId}/follow`, {});
  }

  /**
   * Unfollow a user
   */
  unfollowUser(userId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}/follow`);
  }

  /**
   * Get user's followers
   */
  getFollowers(userId: string, limit: number = 20): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/${userId}/followers`, {
      params: { limit }
    });
  }

  /**
   * Get user's following
   */
  getFollowing(userId: string, limit: number = 20): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/${userId}/following`, {
      params: { limit }
    });
  }
}
