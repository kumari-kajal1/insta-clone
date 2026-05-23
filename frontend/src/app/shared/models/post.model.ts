/**
 * Post Model & Types
 */

export interface Post {
  id: string;
  authorId: string;
  caption?: string;
  imageUrl?: string;
  videoUrl?: string;
  location?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PostWithDetails extends Post {
  author: {
    id: string;
    username: string;
    profilePictureUrl?: string;
  };
  likesCount: number;
  commentsCount: number;
  isLiked?: boolean;
  hashtags: string[];
}

export interface CreatePostRequest {
  caption?: string;
  imageUrl?: string;
  videoUrl?: string;
  location?: string;
  hashtags?: string[];
}

export interface UpdatePostRequest {
  caption?: string;
  location?: string;
}
