import DigitalSignageSystem from '../DigitalSignageSystem';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

export default function DigitalSignageSystemExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background p-4">
        <DigitalSignageSystem />
      </div>
    </QueryClientProvider>
  );
}