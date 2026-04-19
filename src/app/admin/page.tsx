'use client';

import { useState } from 'react';
import { LayoutDashboard, MapPin, Building2, Car, Package, FileText, CalendarCheck, Plus, Pencil, Trash2, X } from 'lucide-react';
import type { Place, Hotel, Cab, Package as Pkg, Blog, Booking } from '@/lib/types';

type Section = 'dashboard' | 'places' | 'hotels' | 'cabs' | 'packages' | 'blogs' | 'bookings';

const nav: { key: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'places', label: 'Places', icon: MapPin },
  { key: 'hotels', label: 'Hotels', icon: Building2 },
  { key: 'cabs', label: 'Cabs', icon: Car },
  { key: 'packages', label: 'Packages', icon: Package },
  { key: 'blogs', label: 'Blogs', icon: FileText },
  { key: 'bookings', label: 'Bookings', icon: CalendarCheck },
];

const uid = () => crypto.randomUUID();
const now = () => new Date().toISOString();

const initPlaces: Place[] = [
  { id: uid(), name: 'Lalbagh Botanical Garden', description: 'Historic garden', image_url: null, category: 'park', location: 'Lalbagh', entry_fee: 25, timings: '6AM-7PM', rating: 4.5, created_at: now() },
  { id: uid(), name: 'Bangalore Palace', description: 'Tudor-style palace', image_url: null, category: 'palace', location: 'Vasanth Nagar', entry_fee: 230, timings: '10AM-5:30PM', rating: 4.2, created_at: now() },
];
const initHotels: Hotel[] = [
  { id: uid(), name: 'Taj West End', description: 'Luxury heritage hotel', image_url: null, city: 'Bangalore', property_type: 'hotel', star_rating: 5, price_per_night: 8000, amenities: ['pool', 'spa', 'wifi'], room_types: [{ name: 'Deluxe', price: 8000, capacity: 2 }], location: 'Race Course Rd', contact: null, created_at: now() },
  { id: uid(), name: 'Lemon Tree Premier', description: 'Business hotel', image_url: null, city: 'Bangalore', property_type: 'hotel', star_rating: 4, price_per_night: 4000, amenities: ['wifi', 'gym'], room_types: [{ name: 'Superior', price: 4000, capacity: 2 }], location: 'Whitefield', contact: null, created_at: now() },
];
const initCabs: Cab[] = [
  { id: uid(), vehicle_type: 'sedan', name: 'Swift Dzire', capacity: 4, price_per_km: 12, price_per_day: 2400, min_km_per_day: 250, driver_batta: 400, local_8hr_80km: 1800, local_extra_km: 12, local_extra_hr: 150, image_url: null, available: true, created_at: now() },
  { id: uid(), vehicle_type: 'suv', name: 'Toyota Innova', capacity: 7, price_per_km: 16, price_per_day: 3500, min_km_per_day: 250, driver_batta: 500, local_8hr_80km: 2800, local_extra_km: 16, local_extra_hr: 200, image_url: null, available: true, created_at: now() },
];
const initPackages: Pkg[] = [
  { id: uid(), name: 'Heritage Walk', description: '1-day heritage tour', image_url: null, duration: '1 day', price: 1500, includes_hotel: false, includes_cab: true, places: ['Bangalore Palace', 'Vidhana Soudha'], itinerary: [{ day: 1, title: 'Heritage Day', activities: ['Palace visit', 'Soudha photo stop'] }], created_at: now() },
];
const initBlogs: Blog[] = [
  { id: uid(), title: 'Must-Visit Places in Bangalore', slug: 'must-visit-places', content: 'Explore the best of Bangalore...', excerpt: 'Top places to visit', cover_image: null, image_url: null, category: 'travel', tags: ['Bangalore'], read_time: 5, author: 'Admin', published: true, created_at: now() },
];
const initBookings: Booking[] = [
  { id: uid(), customer_name: 'Rahul Sharma', email: 'rahul@example.com', phone: '9876543210', booking_type: 'package', reference_id: 'BLR-ABC123', booking_date: '2026-05-01', num_guests: 2, total_amount: 3000, status: 'confirmed', notes: null, created_at: now() },
];

export default function AdminPage() {
  const [section, setSection] = useState<Section>('dashboard');
  const [places, setPlaces] = useState(initPlaces);
  const [hotels, setHotels] = useState(initHotels);
  const [cabs, setCabs] = useState(initCabs);
  const [packages, setPackages] = useState(initPackages);
  const [blogs, setBlogs] = useState(initBlogs);
  const [bookings, setBookings] = useState(initBookings);
  const [modal, setModal] = useState<{ mode: 'add' | 'edit' | 'delete'; item?: Record<string, unknown> } | null>(null);

  const stats = [
    { label: 'Places', count: places.length, icon: MapPin },
    { label: 'Hotels', count: hotels.length, icon: Building2 },
    { label: 'Cabs', count: cabs.length, icon: Car },
    { label: 'Packages', count: packages.length, icon: Package },
    { label: 'Bookings', count: bookings.length, icon: CalendarCheck },
  ];

  // Generic CRUD helpers
  const handleSave = (data: Record<string, unknown>) => {
    const isEdit = modal?.mode === 'edit';
    const id = isEdit ? (data.id as string) : uid();
    const entry = { ...data, id, created_at: isEdit ? (data.created_at as string) : now() };

    const update = <T extends { id: string }>(list: T[], setList: (l: T[]) => void) => {
      if (isEdit) setList(list.map(i => (i.id === id ? (entry as unknown as T) : i)));
      else setList([...list, entry as unknown as T]);
    };

    if (section === 'places') update(places, setPlaces);
    else if (section === 'hotels') update(hotels, setHotels);
    else if (section === 'cabs') update(cabs, setCabs);
    else if (section === 'packages') update(packages, setPackages);
    else if (section === 'blogs') update(blogs, setBlogs);
    else if (section === 'bookings') update(bookings, setBookings);
    setModal(null);
  };

  const handleDelete = (id: string) => {
    if (section === 'places') setPlaces(p => p.filter(i => i.id !== id));
    else if (section === 'hotels') setHotels(h => h.filter(i => i.id !== id));
    else if (section === 'cabs') setCabs(c => c.filter(i => i.id !== id));
    else if (section === 'packages') setPackages(p => p.filter(i => i.id !== id));
    else if (section === 'blogs') setBlogs(b => b.filter(i => i.id !== id));
    else if (section === 'bookings') setBookings(b => b.filter(i => i.id !== id));
    setModal(null);
  };

  return (
    <div className="flex min-h-[calc(100vh-65px)]">
      {/* Sidebar */}
      <aside className="w-56 bg-white border-r shrink-0">
        <nav className="p-3 space-y-1">
          {nav.map(n => (
            <button key={n.key} onClick={() => setSection(n.key)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${section === n.key ? 'bg-orange-50 text-orange-600' : 'text-gray-600 hover:bg-gray-50'}`}>
              <n.icon className="w-4 h-4" /> {n.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {section === 'dashboard' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {stats.map(s => (
                <div key={s.label} className="bg-white rounded-xl border p-5">
                  <s.icon className="w-8 h-8 text-orange-500 mb-2" />
                  <p className="text-2xl font-bold text-gray-800">{s.count}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {section !== 'dashboard' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 capitalize">{section}</h2>
              <button onClick={() => setModal({ mode: 'add' })}
                className="flex items-center gap-1 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-orange-600">
                <Plus className="w-4 h-4" /> Add New
              </button>
            </div>
            <DataTable section={section} data={
              (section === 'places' ? places : section === 'hotels' ? hotels : section === 'cabs' ? cabs :
              section === 'packages' ? packages : section === 'blogs' ? blogs : bookings) as unknown as Record<string, unknown>[]
            } onEdit={item => setModal({ mode: 'edit', item: item as Record<string, unknown> })}
              onDelete={item => setModal({ mode: 'delete', item: item as Record<string, unknown> })} />
          </div>
        )}

        {/* Modal */}
        {modal && modal.mode !== 'delete' && (
          <Modal title={`${modal.mode === 'add' ? 'Add' : 'Edit'} ${section.slice(0, -1)}`} onClose={() => setModal(null)}>
            <EntityForm section={section} initial={modal.item} onSave={handleSave} onCancel={() => setModal(null)} />
          </Modal>
        )}
        {modal?.mode === 'delete' && (
          <Modal title="Confirm Delete" onClose={() => setModal(null)}>
            <p className="text-gray-600 mb-6">Are you sure you want to delete this item? This cannot be undone.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setModal(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
              <button onClick={() => handleDelete(modal.item?.id as string)} className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600">Delete</button>
            </div>
          </Modal>
        )}
      </main>
    </div>
  );
}

/* ---- Sub-components ---- */

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between p-5 border-b">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400 hover:text-gray-600" /></button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

const columns: Record<string, string[]> = {
  places: ['name', 'category', 'location', 'entry_fee', 'rating'],
  hotels: ['name', 'star_rating', 'price_per_night', 'location'],
  cabs: ['name', 'vehicle_type', 'capacity', 'price_per_day', 'available'],
  packages: ['name', 'duration', 'price', 'includes_hotel', 'includes_cab'],
  blogs: ['title', 'author', 'published'],
  bookings: ['customer_name', 'booking_type', 'booking_date', 'total_amount', 'status'],
};

function DataTable({ section, data, onEdit, onDelete }: { section: Section; data: Record<string, unknown>[]; onEdit: (item: Record<string, unknown>) => void; onDelete: (item: Record<string, unknown>) => void }) {
  const cols = columns[section] ?? [];
  return (
    <div className="bg-white rounded-xl border overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b bg-gray-50">
            {cols.map(c => <th key={c} className="text-left px-4 py-3 font-medium text-gray-600 capitalize">{c.replace(/_/g, ' ')}</th>)}
            <th className="px-4 py-3 text-right font-medium text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i} className="border-b last:border-0 hover:bg-gray-50">
              {cols.map(c => (
                <td key={c} className="px-4 py-3 text-gray-700">
                  {typeof row[c] === 'boolean' ? (row[c] ? '✓' : '✗') : String(row[c] ?? '—')}
                </td>
              ))}
              <td className="px-4 py-3 text-right space-x-2">
                <button onClick={() => onEdit(row)} className="text-orange-500 hover:text-orange-700"><Pencil className="w-4 h-4 inline" /></button>
                <button onClick={() => onDelete(row)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4 inline" /></button>
              </td>
            </tr>
          ))}
          {data.length === 0 && <tr><td colSpan={cols.length + 1} className="px-4 py-8 text-center text-gray-400">No items yet</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

const formFields: Record<string, { name: string; type?: string; options?: string[] }[]> = {
  places: [
    { name: 'name' }, { name: 'description' }, { name: 'location' },
    { name: 'category', type: 'select', options: ['temple', 'park', 'palace', 'market', 'lake'] },
    { name: 'entry_fee', type: 'number' }, { name: 'timings' }, { name: 'rating', type: 'number' },
  ],
  hotels: [
    { name: 'name' }, { name: 'description' }, { name: 'location' },
    { name: 'star_rating', type: 'select', options: ['1', '2', '3', '4', '5'] },
    { name: 'price_per_night', type: 'number' }, { name: 'contact' },
  ],
  cabs: [
    { name: 'name' },
    { name: 'vehicle_type', type: 'select', options: ['sedan', 'suv', 'hatchback', 'tempo_traveller', 'bus'] },
    { name: 'capacity', type: 'number' }, { name: 'price_per_km', type: 'number' }, { name: 'price_per_day', type: 'number' },
    { name: 'available', type: 'select', options: ['true', 'false'] },
  ],
  packages: [
    { name: 'name' }, { name: 'description' }, { name: 'duration' }, { name: 'price', type: 'number' },
    { name: 'includes_hotel', type: 'select', options: ['true', 'false'] },
    { name: 'includes_cab', type: 'select', options: ['true', 'false'] },
  ],
  blogs: [
    { name: 'title' }, { name: 'slug' }, { name: 'excerpt' }, { name: 'content', type: 'textarea' },
    { name: 'author' }, { name: 'published', type: 'select', options: ['true', 'false'] },
  ],
  bookings: [
    { name: 'customer_name' }, { name: 'email' }, { name: 'phone' },
    { name: 'booking_type', type: 'select', options: ['package', 'hotel', 'cab'] },
    { name: 'reference_id' }, { name: 'booking_date', type: 'date' },
    { name: 'num_guests', type: 'number' }, { name: 'total_amount', type: 'number' },
    { name: 'status', type: 'select', options: ['pending', 'confirmed', 'cancelled'] },
  ],
};

function EntityForm({ section, initial, onSave, onCancel }: { section: Section; initial?: Record<string, unknown>; onSave: (data: Record<string, unknown>) => void; onCancel: () => void }) {
  const fields = formFields[section] ?? [];
  const [data, setData] = useState<Record<string, unknown>>(() => {
    if (initial) return { ...initial };
    const d: Record<string, unknown> = {};
    fields.forEach(f => { d[f.name] = f.type === 'number' ? 0 : ''; });
    return d;
  });

  const set = (k: string, v: string) => {
    const field = fields.find(f => f.name === k);
    if (field?.type === 'number') setData(d => ({ ...d, [k]: Number(v) || 0 }));
    else if (field?.options?.includes('true')) setData(d => ({ ...d, [k]: v === 'true' }));
    else setData(d => ({ ...d, [k]: v }));
  };

  return (
    <form onSubmit={e => { e.preventDefault(); onSave(data); }} className="space-y-4">
      {fields.map(f => (
        <div key={f.name}>
          <label className="block text-sm font-medium text-gray-600 mb-1 capitalize">{f.name.replace(/_/g, ' ')}</label>
          {f.type === 'select' ? (
            <select value={String(data[f.name] ?? '')} onChange={e => set(f.name, e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
              {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          ) : f.type === 'textarea' ? (
            <textarea value={String(data[f.name] ?? '')} onChange={e => set(f.name, e.target.value)} rows={3}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
          ) : (
            <input type={f.type ?? 'text'} value={String(data[f.name] ?? '')} onChange={e => set(f.name, e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
          )}
        </div>
      ))}
      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm hover:bg-orange-600">Save</button>
      </div>
    </form>
  );
}
