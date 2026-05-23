/**
 * Comment Model & Types
 */

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  parentCommentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CommentWithAuthor extends Comment {
  author: {
    id: string;
    username: string;
    profilePictureUrl?: string;
  };
  replies?: CommentWithAuthor[];
}

export interface CreateCommentRequest {
  content: string;
  parentCommentId?: string;
}
