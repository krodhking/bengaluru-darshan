import { Clock, Hotel, Car, UtensilsCrossed, MapPin } from 'lucide-react';
import type { Package } from '@/lib/types';

const packages: Package[] = [
  {
    id: '1', name: 'Heritage Walk', description: 'Explore the rich history and culture of Bangalore with guided walks through heritage sites, ancient temples, and colonial-era buildings.', image_url: null, duration: '1 Day', price: 2500,
    includes_hotel: false, includes_cab: true, places: ['Bangalore Palace', 'Tipu Sultan Palace', 'Bull Temple'],
    itinerary: [{ day: 1, title: 'Heritage Exploration', activities: ['Visit Bangalore Palace', 'Explore Tipu Sultan\'s Summer Palace', 'Lunch at traditional restaurant', 'Bull Temple & Dodda Ganesha Temple', 'Evening at Lalbagh'] }],
    created_at: '',
  },
  {
    id: '2', name: 'Weekend Getaway', description: 'A perfect two-day escape covering Bangalore\'s top attractions, gardens, and culinary hotspots with comfortable hotel stay.', image_url: null, duration: '2 Days / 1 Night', price: 6500,
    includes_hotel: true, includes_cab: true, places: ['Lalbagh', 'Cubbon Park', 'MG Road', 'Bangalore Palace'],
    itinerary: [
      { day: 1, title: 'City Highlights', activities: ['Pickup from airport/station', 'Lalbagh Botanical Garden', 'Lunch at MTR', 'Cubbon Park & Museum', 'MG Road shopping', 'Check-in hotel'] },
      { day: 2, title: 'Culture & Cuisine', activities: ['Breakfast at hotel', 'Bangalore Palace tour', 'ISKCON Temple visit', 'Lunch at Vidyarthi Bhavan', 'KR Market walk', 'Drop to airport/station'] },
    ],
    created_at: '',
  },
  {
    id: '3', name: 'Complete Explorer', description: 'The ultimate Bangalore experience — three days covering every major attraction, local cuisine, shopping districts, and hidden gems.', image_url: null, duration: '3 Days / 2 Nights', price: 12000,
    includes_hotel: true, includes_cab: true, places: ['Lalbagh', 'Cubbon Park', 'Bangalore Palace', 'Nandi Hills', 'Wonderla'],
    itinerary: [
      { day: 1, title: 'Welcome to Bangalore', activities: ['Airport pickup', 'Lalbagh Botanical Garden', 'Lunch at Mavalli Tiffin Rooms', 'Cubbon Park', 'MG Road & Brigade Road', 'Dinner at Koshy\'s'] },
      { day: 2, title: 'Heritage & Spirituality', activities: ['Nandi Hills sunrise trip', 'Breakfast at hilltop', 'ISKCON Temple', 'Bangalore Palace', 'Bull Temple', 'Evening at UB City Mall'] },
      { day: 3, title: 'Fun & Farewell', activities: ['Wonderla Amusement Park (half day)', 'Lunch at park', 'KR Market flower market', 'Tipu Sultan Palace', 'Farewell dinner', 'Airport drop'] },
    ],
    created_at: '',
  },
  {
    id: '4', name: 'Food Trail', description: 'A culinary journey through Bangalore\'s legendary eateries, street food stalls, and craft breweries. Perfect for food enthusiasts.', image_url: null, duration: '1 Day', price: 3000,
    includes_hotel: false, includes_cab: true, places: ['VV Puram Food Street', 'KR Market', 'Indiranagar'],
    itinerary: [{ day: 1, title: 'Taste of Bangalore', activities: ['Breakfast at Vidyarthi Bhavan (iconic dosa)', 'KR Market spice tour', 'Lunch at Nagarjuna (Andhra meals)', 'VV Puram Food Street walk', 'Craft brewery tour in Indiranagar', 'Dinner at Toit Brewpub'] }],
    created_at: '',
  },
];

const bgColors = ['bg-orange-200', 'bg-blue-200', 'bg-green-200', 'bg-pink-200'];

export default function PackagesPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-[#e85d04] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Tour Packages</h1>
        <p className="mt-2 text-orange-100">Curated experiences for every kind of traveler</p>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {packages.map((pkg, i) => (
          <div key={pkg.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
            <div className="md:flex">
              <div className={`md:w-1/3 h-56 md:h-auto ${bgColors[i % bgColors.length]} flex items-center justify-center`}>
                <MapPin className="w-16 h-16 text-white/40" />
              </div>
              <div className="p-6 md:w-2/3">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{pkg.name}</h2>
                  <span className="bg-[#e85d04] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />{pkg.duration}
                  </span>
                </div>
                <p className="text-3xl font-bold text-[#e85d04] mb-3">₹{pkg.price.toLocaleString()}<span className="text-sm font-normal text-gray-500">/person</span></p>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>

                <div className="flex gap-4 mb-4">
                  {pkg.includes_hotel && <span className="flex items-center gap-1 text-sm text-gray-600"><Hotel className="w-4 h-4 text-[#e85d04]" />Hotel</span>}
                  {pkg.includes_cab && <span className="flex items-center gap-1 text-sm text-gray-600"><Car className="w-4 h-4 text-[#e85d04]" />Cab</span>}
                  <span className="flex items-center gap-1 text-sm text-gray-600"><UtensilsCrossed className="w-4 h-4 text-[#e85d04]" />Meals</span>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-sm mb-2">Itinerary</h3>
                  {pkg.itinerary.map(day => (
                    <div key={day.day} className="mb-2 last:mb-0">
                      <p className="text-sm font-medium text-[#e85d04]">Day {day.day}: {day.title}</p>
                      <p className="text-xs text-gray-500">{day.activities.join(' → ')}</p>
                    </div>
                  ))}
                </div>

                <button className="bg-[#e85d04] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition">
                  Book This Package
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
