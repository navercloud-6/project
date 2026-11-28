import { createTRPCClient, httpLink } from '@trpc/client';
import type { inferRouterOutputs } from '@trpc/server';
import type { AppRouter } from './trpc';

export type Outputs = inferRouterOutputs<AppRouter>;
export const rpc = createTRPCClient<AppRouter>({
  links: [httpLink({ url: '/api/trpc' })],
});
