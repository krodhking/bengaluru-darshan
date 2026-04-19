# Steering File — Bengaluru Darshan

> Last updated: 2026-04-18

## Project Overview

A **Bangalore tourism website** where users can explore places, hotels, cabs, and tour packages — and book them. Built as a personal/small-business site (not multi-tenant).

**Live URL:** http://localhost:3000 (dev)

## Tech Stack

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Framework   | Next.js 14 (App Router)             |
| Language    | TypeScript                          |
| UI          | Tailwind CSS 4, Lucide React icons  |
| Database    | Supabase (PostgreSQL)               |
| Auth        | None yet                            |
| Hosting     | Not deployed yet                    |
| Email/Notif | Not implemented yet                 |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home — hero, featured places, packages, CTA
│   ├── layout.tsx            # Root layout with Navbar + Footer
│   ├── places/
│   │   ├── page.tsx          # Places listing (server component)
│   │   ├── PlacesClient.tsx  # Client-side filtering
│   │   └── [id]/page.tsx     # Place detail page
│   ├── hotels/
│   │   ├── page.tsx          # Hotels listing
│   │   └── HotelsClient.tsx  # Client-side filtering
│   ├── cabs/
│   │   ├── page.tsx          # Cabs listing
│   │   └── CabsClient.tsx    # Client-side filtering
│   ├── packages/page.tsx     # Tour packages listing
│   ├── blog/
│   │   ├── page.tsx          # Blog listing
│   │   └── [slug]/page.tsx   # Blog detail
│   ├── booking/page.tsx      # Multi-step booking form (client component)
│   └── admin/
│       ├── layout.tsx        # Admin layout
│       └── page.tsx          # Admin dashboard with CRUD for all entities
├── components/
│   ├── Navbar.tsx            # Sticky nav with mobile menu
│   └── Footer.tsx            # Site footer
├── lib/
│   ├── supabase.ts           # Supabase client init
│   ├── types.ts              # TypeScript interfaces for all entities
│   └── data.ts               # Data fetching functions (Supabase queries)
supabase/
└── schema.sql                # Full DB schema + seed data
```

## Database Tables

| Table      | Purpose                                    |
|------------|--------------------------------------------|
| places     | Tourist spots (temple, park, palace, etc.)  |
| hotels     | Hotels with star ratings and amenities      |
| cabs       | Vehicles for hire (sedan, SUV, bus, etc.)   |
| packages   | Tour packages with itineraries              |
| blogs      | Blog posts with slug-based routing          |
| bookings   | Customer bookings (package/hotel/cab)       |

Schema is in `supabase/schema.sql` with sample data included.

## Current State & Known Issues

### Working
- Home page with hero, featured places, packages, features sections
- Places, Hotels, Cabs, Packages listing pages with client-side filtering
- Place detail page
- Blog listing and detail pages
- Multi-step booking form UI (3 steps: type → details → confirm)
- Admin dashboard with CRUD modals for all entities
- Supabase integration for data fetching (places, hotels, cabs, packages, blogs)
- Navbar with mobile responsive menu
- Footer

### Not Working / Not Implemented
- **Admin is client-side only** — uses local state, not connected to Supabase
- **No authentication** — admin page is publicly accessible
- **No image uploads** — all image_url fields are placeholder paths
- **No payment integration**
- **Not deployed** — runs locally only

## Booking System

All bookings (cabs, hotels, packages) go through `/api/bookings` → saves to Supabase + sends Gmail notifications. See [STEERING-BOOKINGS.md](./STEERING-BOOKINGS.md) for full details.

**⚠️ PENDING:** Gmail credentials not yet configured. Bookings save to DB but emails won't send until setup is done. Steps are in the bookings steering file.

## Design Decisions

- **Color scheme:** Orange/red gradient (`#e85d04`, `#dc2f02`) as primary
- **CSS variable `text-primary`** used throughout for brand color
- **Server components** for listing pages, **client components** for interactive parts (filtering, forms)
- **Supabase client** returns `null` if env vars are missing (graceful fallback to empty arrays)
- **Cab pricing model:** Local = 8hr/80km base package + extra km/hr. Outstation = per-km × distance (min km/day applies) + driver batta/night. One-way outstation = 1.5× multiplier. Toll/parking/permits extra.

## Environment Variables

Stored in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
- `GMAIL_USER` — Gmail address for booking notifications
- `GMAIL_APP_PASSWORD` — Gmail app password (Settings → Security → App Passwords)

## Business Plan & Roadmap

### Phase 1: Content First (Current)
- Focus on writing 30-50 quality blog posts (SEO traffic)
- Navbar shows only: Home, Places, Blog
- Cabs, Hotels, Packages, Booking pages are built but hidden from nav
- Deploy site on Vercel
- Set up Google Search Console for indexing
- Create Google My Business listing
- Start Instagram page with travel content

### Phase 2: Monetize with Affiliates
- Sign up for Booking.com affiliate (easy approval)
- Sign up for CueLinks (MakeMyTrip/Goibibo access)
- Add affiliate IDs to env vars — links are already embedded in blogs
- Track which blogs drive the most hotel clicks
- Add affiliate boxes to all destination blogs

### Phase 3: Full Booking Platform
- Uncomment Cabs, Hotels, Packages in navbar
- Partner with 2-3 local cab operators
- Set up Gmail notifications for bookings
- Add payment integration (Razorpay)
- Connect admin dashboard to Supabase for managing bookings

## Current Phase: Phase 1 — Content First

**Priority:** Write blogs → Deploy → SEO → Get organic traffic

Cabs/Hotels/Packages code is complete and ready — just hidden from navigation. All features can be re-enabled by uncommenting lines in `Navbar.tsx` and `Footer.tsx`.

## Upcoming / Planned

1. Wire booking form to actually save to Supabase via API route
2. Add email notifications (Resend) — notify owner + send customer confirmation on booking
3. Connect admin dashboard to Supabase (real CRUD)
4. Add authentication for admin
5. Image upload support (Supabase Storage)
6. Deployment

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run lint     # ESLint
```

## Feature Steering Files

- [STEERING-CABS.md](./STEERING-CABS.md) — Cab feature: pricing model, vehicles, inquiry form
- [STEERING-HOTELS.md](./STEERING-HOTELS.md) — Hotel feature: multi-city search, filters, room types
- [STEERING-BLOGS.md](./STEERING-BLOGS.md) — Blog feature: rich content renderer, categories, Supabase Storage
- [STEERING-BOOKINGS.md](./STEERING-BOOKINGS.md) — Booking system: API, email notifications, Gmail setup
- [STEERING-AFFILIATE.md](./STEERING-AFFILIATE.md) — Affiliate marketing: Booking.com, MakeMyTrip, blog integration
