'use client';

import { useState, useMemo } from 'react';
import { Star, MapPin, Wifi, Car, Coffee, Dumbbell, Wind, Search, X, Users, ChevronDown, ChevronUp, Building2, TreePine, Home, Waves } from 'lucide-react';
import type { Hotel } from '@/lib/types';

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-3 h-3" />, Parking: <Car className="w-3 h-3" />,
  Restaurant: <Coffee className="w-3 h-3" />, Gym: <Dumbbell className="w-3 h-3" />,
  AC: <Wind className="w-3 h-3" />, Pool: <Waves className="w-3 h-3" />,
};

const propertyIcons: Record<string, React.ReactNode> = {
  hotel: <Building2 className="w-4 h-4" />, resort: <TreePine className="w-4 h-4" />,
  homestay: <Home className="w-4 h-4" />, villa: <Home className="w-4 h-4" />,
  lodge: <Building2 className="w-4 h-4" />,
};

const popularDestinations = [
  { name: 'Bangalore', tag: 'Tech Hub & Gardens', emoji: '🏙️' },
  { name: 'Mysore', tag: 'Palace City', emoji: '🏰' },
  { name: 'Coorg', tag: 'Scotland of India', emoji: '🌿' },
  { name: 'Ooty', tag: 'Queen of Hills', emoji: '⛰️' },
  { name: 'Mangalore', tag: 'Coastal Paradise', emoji: '🏖️' },
  { name: 'Hampi', tag: 'Ancient Ruins', emoji: '🛕' },
  { name: 'Tirupati', tag: 'Temple Town', emoji: '🙏' },
  { name: 'Udupi', tag: 'Temples & Beaches', emoji: '🌊' },
  { name: 'Rameshwaram', tag: 'Sacred Island', emoji: '🕉️' },
];

type PriceRange = 'all' | 'budget' | 'mid' | 'premium' | 'luxury';
const priceRanges: { key: PriceRange; label: string; min: number; max: number }[] = [
  { key: 'all', label: 'All Prices', min: 0, max: Infinity },
  { key: 'budget', label: 'Under ₹2,500', min: 0, max: 2500 },
  { key: 'mid', label: '₹2,500 – ₹6,000', min: 2500, max: 6000 },
  { key: 'premium', label: '₹6,000 – ₹15,000', min: 6000, max: 15000 },
  { key: 'luxury', label: 'Above ₹15,000', min: 15000, max: Infinity },
];

export default function HotelsClient({ hotels }: { hotels: Hotel[] }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [starFilter, setStarFilter] = useState(0);
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [propertyFilter, setPropertyFilter] = useState('');
  const [expandedHotel, setExpandedHotel] = useState<string | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [bookingHotel, setBookingHotel] = useState<Hotel | null>(null);
  const [bookForm, setBookForm] = useState({ name: '', email: '', phone: '', checkIn: '', checkOut: '', guests: 1, room: '', notes: '' });
  const [bookSubmitting, setBookSubmitting] = useState(false);
  const [bookSubmitted, setBookSubmitted] = useState(false);

  const handleHotelBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingHotel) return;
    setBookSubmitting(true);
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingType: 'hotel',
          customerName: bookForm.name,
          customerEmail: bookForm.email,
          customerPhone: bookForm.phone,
          details: {
            'Hotel': bookingHotel.name,
            'City': bookingHotel.city,
            'Room Type': bookForm.room || 'Standard',
            'Check-in': bookForm.checkIn,
            'Check-out': bookForm.checkOut,
            'Guests': String(bookForm.guests),
            'Notes': bookForm.notes || 'None',
            date: bookForm.checkIn,
            numGuests: String(bookForm.guests),
            referenceId: bookingHotel.id,
          },
          totalAmount: bookingHotel.price_per_night,
        }),
      });
      setBookSubmitted(true);
    } catch { /* ignore */ }
    setBookSubmitting(false);
  };

  // Validate hotel data — filter out incomplete records
  const hasDataIssue = hotels.length > 0 && hotels.some(h => !h.city || !h.property_type);
  const validHotels = hotels.filter(h => h.city && h.property_type);

  if (hasDataIssue && validHotels.length === 0) {
    console.log('Hotel data issue. Sample:', JSON.stringify(hotels[0]));
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center">
          <span className="text-5xl">🔧</span>
          <h2 className="text-xl font-bold text-gray-800 mt-4">We&apos;re updating our hotel listings</h2>
          <p className="text-gray-500 mt-2">Sorry for the inconvenience. Please check back in a few minutes.</p>
          <p className="text-xs text-gray-300 mt-4">Debug: {hotels.length} hotels loaded, city={String(hotels[0]?.city)}, type={String(hotels[0]?.property_type)}</p>
          <button onClick={() => window.location.reload()} className="mt-6 bg-[#e85d04] text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition">
            Try Again
          </button>
        </div>
      </main>
    );
  }

  const cities = useMemo(() => [...new Set(validHotels.map(h => h.city))].sort(), [validHotels]);

  const suggestions = useMemo(() => {
    if (!searchQuery.trim()) return { cities: [], hotels: [] };
    const q = searchQuery.toLowerCase();
    const cityMatches = popularDestinations.filter(d => d.name.toLowerCase().includes(q));
    const hotelMatches = validHotels.filter(h => h.name.toLowerCase().includes(q)).slice(0, 3);
    return { cities: cityMatches, hotels: hotelMatches };
  }, [searchQuery, validHotels]);

  const filtered = useMemo(() => {
    const range = priceRanges.find(r => r.key === priceRange)!;
    return validHotels.filter(h => {
      if (selectedCity && h.city !== selectedCity) return false;
      if (starFilter && h.star_rating !== starFilter) return false;
      if (propertyFilter && h.property_type !== propertyFilter) return false;
      if (h.price_per_night < range.min || h.price_per_night >= range.max) return false;
      if (searchQuery && !selectedCity) {
        const q = searchQuery.toLowerCase();
        return h.name.toLowerCase().includes(q) || h.city.toLowerCase().includes(q) || h.location?.toLowerCase().includes(q);
      }
      return true;
    });
  }, [validHotels, selectedCity, starFilter, priceRange, propertyFilter, searchQuery]);

  const selectCity = (city: string) => {
    setSelectedCity(city);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSelectedCity('');
    setShowSuggestions(false);
  };

  const clearAll = () => {
    clearSearch();
    setStarFilter(0);
    setPriceRange('all');
    setPropertyFilter('');
  };

  const activeFilters: { label: string; onRemove: () => void }[] = [];
  if (selectedCity) activeFilters.push({ label: `📍 ${selectedCity}`, onRemove: () => setSelectedCity('') });
  if (starFilter) activeFilters.push({ label: `${starFilter}★ Rating`, onRemove: () => setStarFilter(0) });
  if (priceRange !== 'all') activeFilters.push({ label: priceRanges.find(r => r.key === priceRange)!.label, onRemove: () => setPriceRange('all') });
  if (propertyFilter) activeFilters.push({ label: propertyFilter.charAt(0).toUpperCase() + propertyFilter.slice(1), onRemove: () => setPropertyFilter('') });

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#e85d04] via-[#dc2f02] to-[#9d0208] text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold">Find Your Perfect Stay</h1>
          <p className="mt-2 text-orange-100">Hotels, resorts & homestays across South India</p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input type="text" placeholder="Search by city or hotel name..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setSelectedCity(''); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-12 pr-10 py-3 rounded-xl text-gray-800 text-base focus:outline-none focus:ring-2 focus:ring-white/50 shadow-lg" />
              {searchQuery && (
                <button onClick={() => { setSearchQuery(''); setShowSuggestions(false); }} className="absolute right-3 top-3.5">
                  <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>

            {/* Suggestions Dropdown */}
            {showSuggestions && searchQuery && (suggestions.cities?.length > 0 || suggestions.hotels?.length > 0) && (
              <div className="absolute top-full mt-1 w-full bg-white rounded-xl shadow-xl z-20 overflow-hidden text-left">
                {suggestions.cities?.length > 0 && (
                  <div className="p-2">
                    <p className="text-xs font-medium text-gray-400 px-2 mb-1">Destinations</p>
                    {suggestions.cities.map(d => (
                      <button key={d.name} onClick={() => selectCity(d.name)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-orange-50 transition text-sm">
                        <span className="text-lg">{d.emoji}</span>
                        <div>
                          <span className="font-medium text-gray-800">{d.name}</span>
                          <span className="text-gray-400 ml-2">{d.tag}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
                {suggestions.hotels?.length > 0 && (
                  <div className="p-2 border-t">
                    <p className="text-xs font-medium text-gray-400 px-2 mb-1">Hotels</p>
                    {suggestions.hotels.map(h => (
                      <button key={h.id} onClick={() => { setSearchQuery(h.name); setSelectedCity(''); setShowSuggestions(false); }}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-orange-50 transition text-sm">
                        <Building2 className="w-4 h-4 text-gray-400" />
                        <div>
                          <span className="font-medium text-gray-800">{h.name}</span>
                          <span className="text-gray-400 ml-2">{h.city}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      {!selectedCity && !searchQuery && (
        <section className="max-w-6xl mx-auto px-4 py-10">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Popular Destinations</h2>
          <div className="flex flex-wrap gap-3">
            {popularDestinations.map(d => {
              const count = validHotels.filter(h => h.city === d.name).length;
              return (
                <button key={d.name} onClick={() => selectCity(d.name)}
                  className="flex items-center gap-2 bg-white border rounded-xl px-4 py-3 hover:border-[#e85d04] hover:shadow-md transition group">
                  <span className="text-2xl">{d.emoji}</span>
                  <div className="text-left">
                    <p className="font-semibold text-gray-800 text-sm group-hover:text-[#e85d04]">{d.name}</p>
                    <p className="text-xs text-gray-400">{d.tag} · {count} hotel{count !== 1 ? 's' : ''}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Filters + Results */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        {/* Active Filter Chips */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-sm text-gray-400">Active filters:</span>
            {activeFilters.map(f => (
              <span key={f.label} className="inline-flex items-center gap-1.5 bg-orange-50 text-[#e85d04] border border-orange-200 px-3 py-1 rounded-full text-sm font-medium">
                {f.label}
                <button onClick={f.onRemove} className="hover:bg-orange-100 rounded-full p-0.5">
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
            <button onClick={clearAll} className="text-xs text-gray-400 hover:text-gray-600 underline ml-1">Clear all</button>
          </div>
        )}

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-6">
          {/* Star filter */}
          {[3, 4, 5].map(s => (
            <button key={s} onClick={() => setStarFilter(s === starFilter ? 0 : s)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition border ${starFilter === s ? 'bg-[#e85d04] text-white border-[#e85d04]' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
              {s}★
            </button>
          ))}
          <span className="w-px h-8 bg-gray-200 self-center" />
          {priceRanges.filter(r => r.key !== 'all').map(r => (
            <button key={r.key} onClick={() => setPriceRange(r.key === priceRange ? 'all' : r.key)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition border ${priceRange === r.key ? 'bg-[#e85d04] text-white border-[#e85d04]' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
              {r.label}
            </button>
          ))}
          <span className="w-px h-8 bg-gray-200 self-center" />
          {['hotel', 'resort'].map(t => (
            <button key={t} onClick={() => setPropertyFilter(t === propertyFilter ? '' : t)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition border flex items-center gap-1 ${propertyFilter === t ? 'bg-[#e85d04] text-white border-[#e85d04]' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
              {propertyIcons[t]} {t.charAt(0).toUpperCase() + t.slice(1)}s
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-400 mb-4">{filtered.length} hotel{filtered.length !== 1 ? 's' : ''} found</p>

        {/* Hotel Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(hotel => (
            <div key={hotel.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className="h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                {hotel.image_url ? (
                  <img src={hotel.image_url} alt={hotel.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-5xl opacity-30">🏨</span>
                )}
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                  {propertyIcons[hotel.property_type]}
                  {hotel.property_type.charAt(0).toUpperCase() + hotel.property_type.slice(1)}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{hotel.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: hotel.star_rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">·</span>
                  <span className="text-xs text-gray-500 flex items-center gap-0.5">
                    <MapPin className="w-3 h-3" />{hotel.city}
                  </span>
                </div>
                {hotel.description && (
                  <p className="text-sm text-gray-500 mt-2 line-clamp-2">{hotel.description}</p>
                )}
                <p className="mt-3 text-xl font-bold text-[#e85d04]">
                  ₹{hotel.price_per_night.toLocaleString('en-IN')}
                  <span className="text-sm font-normal text-gray-400"> /night</span>
                </p>

                {/* Amenities */}
                <div className="flex flex-wrap gap-1 mt-3">
                  {hotel.amenities.slice(0, 5).map(a => (
                    <span key={a} className="inline-flex items-center gap-1 text-xs bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full">
                      {amenityIcons[a] || null}{a}
                    </span>
                  ))}
                  {hotel.amenities.length > 5 && (
                    <span className="text-xs text-gray-400 px-1">+{hotel.amenities.length - 5}</span>
                  )}
                </div>

                {/* Room Types Toggle */}
                {hotel.room_types?.length > 0 && (
                  <div className="mt-3">
                    <button onClick={() => setExpandedHotel(expandedHotel === hotel.id ? null : hotel.id)}
                      className="flex items-center gap-1 text-sm text-[#e85d04] font-medium hover:underline">
                      {expandedHotel === hotel.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      {hotel.room_types.length} room type{hotel.room_types.length > 1 ? 's' : ''}
                    </button>
                    {expandedHotel === hotel.id && (
                      <div className="mt-2 space-y-2">
                        {hotel.room_types.map((room, i) => (
                          <div key={i} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2 text-sm">
                            <div>
                              <span className="font-medium text-gray-700">{room.name}</span>
                              <span className="text-gray-400 ml-2 flex items-center gap-0.5 inline-flex">
                                <Users className="w-3 h-3" />{room.capacity}
                              </span>
                            </div>
                            <span className="font-semibold text-gray-800">₹{room.price.toLocaleString('en-IN')}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <button onClick={() => { setBookingHotel(hotel); setBookSubmitted(false); setBookForm({ name: '', email: '', phone: '', checkIn: '', checkOut: '', guests: 1, room: '', notes: '' }); }}
                  className="w-full mt-4 bg-[#e85d04] text-white py-2 rounded-lg font-medium hover:bg-orange-700 transition text-sm">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <span className="text-5xl">🔍</span>
            <p className="mt-4 text-gray-500">No hotels found matching your filters.</p>
            <button onClick={clearAll}
              className="mt-2 text-[#e85d04] font-medium hover:underline">Clear all filters</button>
          </div>
        )}
      </section>

      {/* Booking Modal */}
      {bookingHotel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Book {bookingHotel.name}</h3>
                <p className="text-sm text-gray-400">{bookingHotel.city} · From ₹{bookingHotel.price_per_night.toLocaleString('en-IN')}/night</p>
              </div>
              <button onClick={() => setBookingHotel(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            {bookSubmitted ? (
              <div className="p-8 text-center">
                <span className="text-4xl">✅</span>
                <h3 className="text-lg font-bold mt-3">Booking Submitted!</h3>
                <p className="text-gray-500 text-sm mt-1">We&apos;ll confirm your booking within 30 minutes.</p>
                <button onClick={() => setBookingHotel(null)} className="mt-4 bg-[#e85d04] text-white px-6 py-2 rounded-lg text-sm">Close</button>
              </div>
            ) : (
              <form onSubmit={handleHotelBook} className="p-5 space-y-3">
                <input type="text" placeholder="Full Name *" required value={bookForm.name} onChange={e => setBookForm({ ...bookForm, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="email" placeholder="Email" value={bookForm.email} onChange={e => setBookForm({ ...bookForm, email: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  <input type="tel" placeholder="Phone *" required value={bookForm.phone} onChange={e => setBookForm({ ...bookForm, phone: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Check-in *</label>
                    <input type="date" required value={bookForm.checkIn} onChange={e => setBookForm({ ...bookForm, checkIn: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Check-out *</label>
                    <input type="date" required value={bookForm.checkOut} onChange={e => setBookForm({ ...bookForm, checkOut: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                </div>
                {bookingHotel.room_types?.length > 0 && (
                  <select value={bookForm.room} onChange={e => setBookForm({ ...bookForm, room: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]">
                    <option value="">Select Room Type</option>
                    {bookingHotel.room_types.map((r, i) => (
                      <option key={i} value={r.name}>{r.name} - ₹{r.price.toLocaleString('en-IN')} ({r.capacity} guests)</option>
                    ))}
                  </select>
                )}
                <input type="number" min={1} placeholder="Guests" value={bookForm.guests} onChange={e => setBookForm({ ...bookForm, guests: +e.target.value || 1 })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                <textarea placeholder="Special requests..." rows={2} value={bookForm.notes} onChange={e => setBookForm({ ...bookForm, notes: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                <button type="submit" disabled={bookSubmitting} className="w-full bg-[#e85d04] text-white py-2.5 rounded-lg font-medium hover:bg-orange-700 transition disabled:opacity-50">
                  {bookSubmitting ? 'Submitting...' : 'Confirm Booking'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
