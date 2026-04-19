export const dynamic = 'force-dynamic';
import { getHotels } from '@/lib/data';
import HotelsClient from './HotelsClient';

export default async function HotelsPage() {
  const hotels = await getHotels();
  return <HotelsClient hotels={hotels} />;
}
