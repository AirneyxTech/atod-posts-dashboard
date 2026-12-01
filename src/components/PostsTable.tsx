import type { Post } from '@/types/post';

const PREVIEW_LENGTH = 80;

function preview(text: string): string {
  return text.length > PREVIEW_LENGTH ? `${text.slice(0, PREVIEW_LENGTH).trimEnd()}…` : text;
}

export default function PostsTable({ posts }: { posts: Post[] }) {
  return (
    <div
      role='region'
      aria-label='Posts table, scrollable'
      tabIndex={0}
      className='overflow-x-auto rounded-lg border border-slate-200 bg-white'
    >
      <table className='w-full min-w-[640px] text-left text-sm'>
        <caption className='sr-only'>Posts from JSONPlaceholder</caption>
        <thead className='bg-slate-100 text-slate-700'>
          <tr>
            <th scope='col' className='px-4 py-3 font-semibold'>ID</th>
            <th scope='col' className='px-4 py-3 font-semibold'>User ID</th>
            <th scope='col' className='px-4 py-3 font-semibold'>Title</th>
            <th scope='col' className='px-4 py-3 font-semibold'>Body</th>
          </tr>
        </thead>
        <tbody className='divide-y divide-slate-200'>
          {posts.map((post) => (
            <tr key={post.id} className='align-top hover:bg-slate-50'>
              <td className='px-4 py-3 text-slate-600'>{post.id}</td>
              <td className='px-4 py-3 text-slate-600'>{post.userId}</td>
              <td className='px-4 py-3 font-medium text-slate-900'>{post.title}</td>
              <td className='px-4 py-3 text-slate-600'>{preview(post.body)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
