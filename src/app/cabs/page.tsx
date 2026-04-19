export const dynamic = 'force-dynamic';
import { getCabs } from '@/lib/data';
import CabsClient from './CabsClient';

export default async function CabsPage() {
  const cabs = await getCabs();
  return <CabsClient cabs={cabs} />;
}
