import { HydrationBoundary, QueryClientProvider } from '@tanstack/react-query';
import { lazy, Suspense } from 'react';
import { createQueryClient } from '@/utils/queryClient.js';

const ReactQueryDevtools = import.meta.env.DEV
  ? lazy(() => import('@tanstack/react-query-devtools').then((module) => ({ default: module.ReactQueryDevtools })))
  : null;

let browserQueryClient;

const getBrowserQueryClient = () => {
  if (!browserQueryClient) browserQueryClient = createQueryClient();
  return browserQueryClient;
};

export default function QueryProvider({ children, client, dehydratedState }) {
  const queryClient = client || getBrowserQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <HydrationBoundary state={dehydratedState}>
        {children}
      </HydrationBoundary>
      {ReactQueryDevtools && (
        <Suspense fallback={null}>
          <ReactQueryDevtools initialIsOpen={false} />
        </Suspense>
      )}
    </QueryClientProvider>
  );
}
