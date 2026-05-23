/**
 * Core API Response Types
 */

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: {
    code: string;
    message: string;
    details?: string[];
  };
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination?: {
    cursor: string;
    hasMore: boolean;
    limit: number;
  };
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    username: string;
  };
  accessToken: string;
  refreshToken?: string;
}
