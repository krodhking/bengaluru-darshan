export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Star, MapPin, Clock, IndianRupee, ArrowLeft } from 'lucide-react';
import { getPlace } from '@/lib/data';

const categoryColors: Record<string, string> = {
  temple: 'bg-red-100 text-red-700',
  park: 'bg-green-100 text-green-700',
  palace: 'bg-purple-100 text-purple-700',
  market: 'bg-yellow-100 text-yellow-700',
  lake: 'bg-blue-100 text-blue-700',
};

const placeholderColors: Record<string, string> = {
  temple: 'bg-red-200',
  park: 'bg-green-200',
  palace: 'bg-purple-200',
  market: 'bg-yellow-200',
  lake: 'bg-blue-200',
};

export default async function PlaceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const place = await getPlace(id);

  if (!place) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Place not found</h1>
          <Link href="/places" className="text-[#e85d04] hover:underline">← Back to Places</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className={`h-72 ${placeholderColors[place.category]} flex items-center justify-center`}>
        <MapPin className="w-20 h-20 text-white/40" />
      </div>

      <section className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/places" className="inline-flex items-center gap-1 text-[#e85d04] hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Places
        </Link>

        <div className="flex items-center gap-3 mb-4">
          <h1 className="text-3xl font-bold">{place.name}</h1>
          <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[place.category]}`}>
            {place.category}
          </span>
        </div>

        <div className="flex items-center gap-1 text-yellow-500 mb-6">
          <Star className="w-5 h-5 fill-yellow-400" />
          <span className="font-medium">{place.rating}</span>
          <span className="text-gray-400 text-sm">/ 5</span>
        </div>

        <p className="text-gray-700 leading-relaxed mb-8">{place.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-orange-50 rounded-xl p-4 text-center">
            <Clock className="w-6 h-6 text-[#e85d04] mx-auto mb-2" />
            <h3 className="font-semibold text-sm text-gray-500">Timings</h3>
            <p className="text-sm mt-1">{place.timings}</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 text-center">
            <IndianRupee className="w-6 h-6 text-[#e85d04] mx-auto mb-2" />
            <h3 className="font-semibold text-sm text-gray-500">Entry Fee</h3>
            <p className="text-sm mt-1">{place.entry_fee === 0 ? 'Free Entry' : `₹${place.entry_fee}`}</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 text-center">
            <MapPin className="w-6 h-6 text-[#e85d04] mx-auto mb-2" />
            <h3 className="font-semibold text-sm text-gray-500">Location</h3>
            <p className="text-sm mt-1">{place.location}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
