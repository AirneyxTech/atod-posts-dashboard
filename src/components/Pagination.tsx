import Button from './Button';

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return (
    <nav
      aria-label='Pagination'
      className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'
    >
      <p className='text-sm text-slate-600' aria-live='polite'>
        Showing {start}–{end} of {totalItems} posts
      </p>
      <div className='flex items-center gap-2'>
        <Button variant='secondary' onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
          Previous
        </Button>
        <span className='text-sm text-slate-700'>
          Page {page} of {totalPages}
        </span>
        <Button
          variant='secondary'
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          Next
        </Button>
      </div>
    </nav>
  );
}
