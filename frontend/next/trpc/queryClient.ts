import { QueryClient } from '@tanstack/react-query';

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 1000, // 5 seconds stale
        refetchOnWindowFocus: false,
      },
    },
  });
export type QueryClientInstance = ReturnType<typeof createQueryClient>;
