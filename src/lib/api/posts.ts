import { api } from '@/lib/axios';
import type { NewPost, Post } from '@/types/post';

export async function fetchPosts(): Promise<Post[]> {
  const { data } = await api.get<Post[]>('/posts');
  return data;
}

export async function createPost(payload: NewPost): Promise<Post> {
  const { data } = await api.post<Post>('/posts', payload);
  return data;
}
