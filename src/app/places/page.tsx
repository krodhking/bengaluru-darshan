export const dynamic = 'force-dynamic';
import { getPlaces } from '@/lib/data';
import PlacesClient from './PlacesClient';

export default async function PlacesPage() {
  const places = await getPlaces();
  return <PlacesClient places={places} />;
}
