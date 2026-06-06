import { ErrorCard } from '@/components/error/error-card';

export function ApiError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : 'Something went wrong. Please try again.';
  return <ErrorCard title="Request failed" description={message} />;
}
