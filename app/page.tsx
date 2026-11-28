import { QueryProvider } from '@/components/query-provider';
import Tourpass from '@/components/tourpass';
import { capabilities, naverMapClientId } from '@/lib/server';
import { places } from '@/lib/domain/catalog';
export default function Page() {
  return (
    <QueryProvider>
      <Tourpass
        places={places}
        capabilities={capabilities()}
        naverMapClientId={naverMapClientId()}
      />
    </QueryProvider>
  );
}
export const dynamic = 'force-dynamic';
