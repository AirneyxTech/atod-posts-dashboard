import Button from './Button';

export function LoadingState() {
  return (
    <div
      role='status'
      className='flex flex-col items-center rounded-lg border border-slate-200 bg-white p-10'
    >
      <div
        aria-hidden='true'
        className='h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600'
      />
      <p className='mt-3 text-sm text-slate-600'>Loading posts…</p>
    </div>
  );
}

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  retrying: boolean;
}

export function ErrorState({ message, onRetry, retrying }: ErrorStateProps) {
  return (
    <div
      role='alert'
      className='flex flex-col items-center rounded-lg border border-red-200 bg-red-50 p-8 text-center'
    >
      <p className='font-semibold text-red-800'>Could not load posts</p>
      <p className='mt-1 text-sm text-red-700'>{message}</p>
      <Button className='mt-4' onClick={onRetry} disabled={retrying}>
        {retrying ? 'Retrying…' : 'Try again'}
      </Button>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className='rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center'>
      <p className='font-semibold text-slate-800'>{title}</p>
      <p className='mt-1 text-sm text-slate-600'>{description}</p>
    </div>
  );
}
