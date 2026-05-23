/**
 * Auth Service
 * Handles user authentication, token management, and user state
 */

import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { User } from '@shared/models/user.model';
import { AuthResponse } from '@shared/models/api.model';
import { environment } from '@environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  
  // Signals for reactive state
  currentUser = signal<User | null>(null);
  isAuthenticated = signal(false);
  isLoading = signal(false);

  constructor(private http: HttpClient) {
    this.initializeAuthState();
  }

  /**
   * Initialize authentication state from stored token
   */
  private initializeAuthState(): void {
    // TODO: Check if token exists in localStorage
    // TODO: If exists, validate with backend
  }

  /**
   * Signup new user
   */
  signup(email: string, username: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/signup`, {
      email,
      username,
      password
    });
  }

  /**
   * Login user
   */
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, {
      email,
      password
    });
  }

  /**
   * Logout user
   */
  logout(): Observable<any> {
    return this.http.post(`${this.apiUrl}/logout`, {});
  }

  /**
   * Refresh access token
   */
  refreshToken(): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/refresh`, {});
  }

  /**
   * Get current user from token claims
   */
  getCurrentUser(): User | null {
    return this.currentUser();
  }

  /**
   * Set current user and update signal
   */
  setCurrentUser(user: User): void {
    this.currentUser.set(user);
    this.isAuthenticated.set(true);
  }

  /**
   * Clear authentication state
   */
  clearAuthState(): void {
    this.currentUser.set(null);
    this.isAuthenticated.set(false);
  }
}
