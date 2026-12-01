'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createPost } from '@/lib/api/posts';
import type { NewPost, Post } from '@/types/post';
import { POSTS_QUERY_KEY } from './usePosts';

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation<Post, Error, NewPost>({
    mutationFn: createPost,
    onSuccess: (created) => {
      // The API always answers with id 101, so give the new post a unique id
      // locally and put it at the top of the cached list.
      queryClient.setQueryData<Post[]>(POSTS_QUERY_KEY, (old = []) => {
        const nextId = old.reduce((max, post) => Math.max(max, post.id), 0) + 1;
        return [{ ...created, id: nextId }, ...old];
      });
    },
  });
}
