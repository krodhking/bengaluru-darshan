# Hotel Feature — Steering File

> Last updated: 2026-04-26

## Overview

The hotel page (`/hotels`) lets users search hotels by city or name, browse popular destinations, filter by star rating / price / property type, and view room types with pricing. Covers 9 cities across South India.

## Page Sections (top to bottom)

1. **Hero + Search Bar** — gradient header with autocomplete search (substring matching on cities + hotel names)
2. **Popular Destinations** — clickable grid of 9 destinations with emoji, tag, hotel count (hidden when any filter is active)
3. **Active Filter Chips** — orange chips with ✕ to remove individual filters, plus "Clear all" link
4. **Filter Buttons** — star rating (3/4/5★), price range (4 brackets), property type (Hotel/Resort)
5. **Hotel Cards** — property badge, stars, city, description, price, amenities, expandable room types
6. **Error State** — "We're updating our hotel listings" if data is incomplete (missing city/property_type)
7. **Empty State** — "No hotels found" with clear-all-filters button

## Files

| File | Purpose |
|------|---------|
| `src/app/hotels/page.tsx` | Server component, fetches all hotels |
| `src/app/hotels/HotelsClient.tsx` | Client component — search, filters, chips, cards |
| `src/lib/types.ts` | `Hotel` and `RoomType` interfaces |
| `src/lib/data.ts` | `getHotels()` — explicit column select |
| `supabase/schema.sql` | Table schema + seed data (22 hotels) |

## Database: `hotels` Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| name | TEXT | Hotel display name |
| description | TEXT | Short description |
| image_url | TEXT | Image path (nullable) |
| city | TEXT | City name — used for location filtering |
| property_type | TEXT | hotel, resort, homestay, villa, lodge |
| star_rating | INTEGER | 1–5 stars |
| price_per_night | NUMERIC | Starting price (cheapest room) |
| amenities | TEXT[] | Array of amenity names |
| room_types | JSONB | Array of `{name, price, capacity}` |
| location | TEXT | Full address |
| contact | TEXT | Phone number |

**Important:** If `city` or `property_type` columns are missing/null, the page shows an error state. After adding columns, run `NOTIFY pgrst, 'reload schema';` to refresh Supabase API cache.

## Search & Autocomplete

- Uses `String.includes()` for **substring matching** — typing "oo" matches "Ooty", "coo" matches "Coorg"
- `useMemo` recalculates on every keystroke
- Dropdown shows two sections: **Destinations** (with emoji/tag) and **Hotels** (max 3)
- Selecting a destination sets `selectedCity` filter; selecting a hotel sets `searchQuery`
- Search bar stays clean — city selection doesn't fill the search box

## Filter System

All filtering is **client-side** (all hotels fetched at once from Supabase).

**Active filter chips:** Each active filter shows as an orange chip with ✕ button:
- `📍 Mysore ✕` — city filter
- `4★ Rating ✕` — star filter
- `₹2,500 – ₹6,000 ✕` — price range
- `Resort ✕` — property type

**Filter logic:**
- **City:** exact match on `h.city`
- **Star:** exact match on `h.star_rating`
- **Price range:** Budget (<₹2,500), Mid (₹2,500–6,000), Premium (₹6,000–15,000), Luxury (>₹15,000)
- **Property type:** exact match on `h.property_type`
- **Search text** (when no city selected): substring match on name, city, or location

## Room Types

Each hotel has a `room_types` JSONB array:
```json
[
  {"name": "Deluxe Room", "price": 12000, "capacity": 2},
  {"name": "Premium Suite", "price": 22000, "capacity": 2}
]
```
Displayed as an expandable section on each card — click "2 room types" to toggle.

## Data Validation

Hotels with missing `city` or `property_type` are filtered into `validHotels`. If ALL hotels are invalid, shows a user-friendly error page with "Try Again" button. No silent fallbacks.

## Destinations Covered (9 cities, 22 hotels in seed data)

| City | Hotels | Category |
|------|--------|----------|
| Bangalore | 4 | Tech Hub & Gardens |
| Mysore | 3 | Palace City |
| Coorg | 3 | Scotland of India (resorts) |
| Ooty | 2 | Queen of Hills |
| Mangalore | 2 | Coastal Paradise |
| Hampi | 2 | Ancient Ruins |
| Tirupati | 2 | Temple Town |
| Udupi | 1 | Temples & Beaches |
| Rameshwaram | 2 | Sacred Island |

## Supabase Migration (for existing DBs)

If hotels table already exists without new columns:
```sql
ALTER TABLE hotels ADD COLUMN city TEXT DEFAULT 'Bangalore';
ALTER TABLE hotels ADD COLUMN property_type TEXT DEFAULT 'hotel';
ALTER TABLE hotels ADD COLUMN room_types JSONB DEFAULT '[]';
UPDATE hotels SET room_types = jsonb_build_array(
  jsonb_build_object('name', 'Standard Room', 'price', price_per_night, 'capacity', 2)
);
NOTIFY pgrst, 'reload schema';
```

## TODO

- [ ] Add hotel images (currently placeholder emoji)
- [ ] Connect "Book Now" to booking flow
- [ ] Add check-in/check-out date picker
- [ ] Add more destinations (Chikmagalur, Wayanad, Pondicherry, Gokarna)
- [ ] Add user reviews/ratings
- [ ] Add sorting (price low→high, rating, popularity)
- [ ] Hotel detail page with full info, gallery, map
