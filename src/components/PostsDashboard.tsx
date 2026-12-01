'use client';

import { useMemo, useState, type ReactNode } from 'react';
import Button from './Button';
import CreatePostForm from './CreatePostForm';
import Modal from './Modal';
import Pagination from './Pagination';
import PostsTable from './PostsTable';
import { EmptyState, ErrorState, LoadingState } from './StateMessages';
import { usePosts } from '@/hooks/usePosts';
import { getErrorMessage } from '@/lib/errors';
import type { Post } from '@/types/post';

const PAGE_SIZE = 10;
const NO_POSTS: Post[] = [];

export default function PostsDashboard() {
  const { data, isPending, isError, error, refetch, isFetching } = usePosts();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isModalOpen, setModalOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const allPosts = data ?? NO_POSTS;

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query ? allPosts.filter((post) => post.title.toLowerCase().includes(query)) : allPosts;
  }, [allPosts, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagePosts = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function handleCreated() {
    setModalOpen(false);
    setSearch('');
    setPage(1);
    setNotice('Post created successfully. It now appears at the top of the table.');
  }

  let content: ReactNode;
  if (isPending) {
    content = <LoadingState />;
  } else if (isError) {
    content = (
      <ErrorState
        message={getErrorMessage(error)}
        onRetry={() => {
          void refetch();
        }}
        retrying={isFetching}
      />
    );
  } else if (allPosts.length === 0) {
    content = <EmptyState title='No posts yet' description='Create a post to get started.' />;
  } else if (filtered.length === 0) {
    content = (
      <EmptyState
        title='No matching posts'
        description={`No post titles contain “${search.trim()}”.`}
      />
    );
  } else {
    content = (
      <>
        <PostsTable posts={pagePosts} />
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          totalItems={filtered.length}
          pageSize={PAGE_SIZE}
          onPageChange={setPage}
        />
      </>
    );
  }

  return (
    <div>
      <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
        <div>
          <h1 className='text-2xl font-bold text-slate-900'>Posts</h1>
          <p className='text-sm text-slate-600'>
            Browse posts from JSONPlaceholder and create new ones.
          </p>
        </div>
        <Button onClick={() => setModalOpen(true)}>Create post</Button>
      </div>

      {notice && (
        <div
          role='status'
          className='mt-4 flex items-start justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800'
        >
          <p>{notice}</p>
          <button type='button' onClick={() => setNotice(null)} className='font-medium underline'>
            Dismiss
          </button>
        </div>
      )}

      <div className='mt-6'>
        <label htmlFor='post-search' className='block text-sm font-medium text-slate-700'>
          Search by title
        </label>
        <input
          id='post-search'
          type='search'
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder='Type to filter posts'
          className='mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm sm:max-w-sm'
        />
      </div>

      <section aria-label='Posts list' className='mt-4 space-y-4'>
        {content}
      </section>

      <Modal isOpen={isModalOpen} title='Create post' onClose={() => setModalOpen(false)}>
        <CreatePostForm onCancel={() => setModalOpen(false)} onCreated={handleCreated} />
      </Modal>
    </div>
  );
}
