'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from '@/lib/api/posts';
import type { Post } from '@/types/post';

export const POSTS_QUERY_KEY = ['posts'] as const;

export function usePosts() {
  return useQuery<Post[], Error>({
    queryKey: POSTS_QUERY_KEY,
    queryFn: fetchPosts,
    // JSONPlaceholder does not save new posts, so a refetch would wipe the
    // post we add to the cache. Keep the cached list fresh instead.
    staleTime: Infinity,
    retry: 1,
  });
}
