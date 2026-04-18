import Link from 'next/link';
import { Star, MapPin, Clock, IndianRupee, ArrowLeft } from 'lucide-react';
import type { Place } from '@/lib/types';

const places: Place[] = [
  { id: '1', name: 'Lalbagh Botanical Garden', description: 'A sprawling 240-acre garden with rare plants, a stunning glass house, and a beautiful lake. One of Bangalore\'s most iconic green spaces, perfect for morning walks and nature lovers. The garden was originally commissioned by Hyder Ali in 1760 and later developed by his son Tipu Sultan. It houses over 1,800 species of plants and a magnificent glass house modeled after London\'s Crystal Palace. The annual flower shows held here attract visitors from across the country.', image_url: null, category: 'park', location: 'Mavalli, Bangalore', entry_fee: 25, timings: '6:00 AM - 7:00 PM', rating: 4.5, created_at: '' },
  { id: '2', name: 'ISKCON Temple', description: 'A magnificent temple dedicated to Lord Krishna, featuring stunning architecture, spiritual ambiance, and delicious prasadam. Built on Hare Krishna Hill, this temple is one of the largest ISKCON temples in the world. The temple complex includes a Vedic museum, an open-air theatre, and a gift shop. The evening aarti ceremony is a mesmerizing experience with devotional music and beautifully lit surroundings.', image_url: null, category: 'temple', location: 'Rajajinagar, Bangalore', entry_fee: 0, timings: '4:15 AM - 1:00 PM, 4:00 PM - 8:30 PM', rating: 4.7, created_at: '' },
  { id: '3', name: 'Bangalore Palace', description: 'A royal palace inspired by England\'s Windsor Castle, featuring Tudor-style architecture, elegant woodcarvings, and beautiful gardens spread across 45,000 sq ft. Built in 1887, the palace showcases a blend of Tudor and Scottish Gothic architecture. The interiors are adorned with elegant woodcarvings, floral motifs, and cornices. The palace grounds host major concerts and cultural events throughout the year.', image_url: null, category: 'palace', location: 'Vasanth Nagar, Bangalore', entry_fee: 230, timings: '10:00 AM - 5:30 PM', rating: 4.2, created_at: '' },
  { id: '4', name: 'Cubbon Park', description: 'A lush green park in the heart of the city spanning 300 acres, home to the State Library, museums, and a variety of flora and fauna. Established in 1870 by Sir Mark Cubbon, this park is a green oasis amidst the urban jungle. It features bamboo groves, towering trees, and colorful flower beds. The park also houses the Attara Kacheri (High Court), the Government Museum, and the Venkatappa Art Gallery.', image_url: null, category: 'park', location: 'Kasturba Road, Bangalore', entry_fee: 0, timings: '6:00 AM - 6:00 PM', rating: 4.4, created_at: '' },
  { id: '5', name: 'KR Market', description: 'One of the oldest and largest markets in Bangalore, famous for fresh flowers, fruits, vegetables, and spices. A vibrant sensory experience that has been the commercial heart of the city for over a century. The flower market section is particularly stunning, with mountains of marigolds, roses, and jasmine creating a riot of colors and fragrances.', image_url: null, category: 'market', location: 'Kalasipalya, Bangalore', entry_fee: 0, timings: '5:00 AM - 9:00 PM', rating: 4.0, created_at: '' },
  { id: '6', name: 'Ulsoor Lake', description: 'A picturesque lake in the heart of the city offering boating facilities and serene walking paths. Ideal for a peaceful evening outing. Built by Sir Lewin Bentham Bowring in the 19th century, this lake spans about 50 acres and has several small islands. The surrounding promenade is popular with joggers and families.', image_url: null, category: 'lake', location: 'Ulsoor, Bangalore', entry_fee: 0, timings: '6:00 AM - 8:00 PM', rating: 4.1, created_at: '' },
  { id: '7', name: 'Bull Temple', description: 'An ancient temple housing one of the largest Nandi statues in the world, carved from a single granite boulder. A remarkable piece of Dravidian architecture built by Kempe Gowda in the 16th century. The monolithic Nandi statue is 15 feet high and 20 feet long. Legend has it that the statue continues to grow in size, and a metal trident was placed on its head to stop the growth.', image_url: null, category: 'temple', location: 'Basavanagudi, Bangalore', entry_fee: 0, timings: '6:00 AM - 8:00 PM', rating: 4.3, created_at: '' },
  { id: '8', name: 'Tipu Sultan\'s Summer Palace', description: 'An ornate Indo-Islamic palace built entirely in teak, once the summer retreat of Tipu Sultan. Features beautiful frescoes, arches, and balconies. Known as "Rash-e-Jannat" (Envy of Heaven), this two-story structure showcases exquisite craftsmanship with its intricately carved pillars and painted walls depicting floral motifs and historical scenes.', image_url: null, category: 'palace', location: 'Albert Victor Road, Bangalore', entry_fee: 15, timings: '8:30 AM - 5:30 PM', rating: 4.0, created_at: '' },
];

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
  const place = places.find(p => p.id === id);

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
