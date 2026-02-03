import { api } from './client';
import type {
  PostListItem,
  PostDetail,
  PostListParams,
  CreatePostRequest,
  CreateCommentRequest,
} from './types';

export async function getPosts(params?: PostListParams): Promise<PostListItem[]> {
  return api.get<PostListItem[]>('/posts', { params: params ? { ...params } : undefined });
}

export async function getPost(id: number): Promise<PostDetail> {
  return api.get<PostDetail>(`/posts/${id}`);
}

export async function createPost(request: CreatePostRequest): Promise<void> {
  return api.post<void>('/posts', request);
}

export async function createComment(postId: number, request: CreateCommentRequest): Promise<void> {
  return api.post<void>(`/posts/${postId}/comments`, request);
}
