# Steering File — Bengaluru Darshan

> Last updated: 2026-04-26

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
│   ├── page.tsx              # Home — destination cards + latest guides
│   ├── layout.tsx            # Root layout with Navbar + Footer + SEO
│   ├── destinations/         # Destinations hub (14 destinations)
│   ├── about/                # About page
│   ├── blog/
│   │   ├── page.tsx          # Blog listing
│   │   └── [slug]/page.tsx   # Blog detail with dynamic SEO meta
│   ├── places/               # Places listing (hidden from nav)
│   ├── hotels/               # Hotels with search/filters (hidden)
│   ├── cabs/                 # Cabs with calculator (hidden)
│   ├── packages/             # Tour packages (hidden)
│   ├── booking/              # Multi-step booking (hidden)
│   ├── admin/                # Admin dashboard (hidden)
│   ├── privacy/              # Privacy Policy page
│   ├── not-found.tsx         # Custom 404 page
│   ├── sitemap.ts            # Dynamic sitemap (auto-includes all blogs)
│   ├── robots.ts             # Robots.txt (allows crawlers, blocks admin/api)
│   └── api/
│       ├── bookings/         # POST — save booking + send email
│       └── feedback/         # POST — save blog feedback
├── components/
│   ├── Navbar.tsx            # Home, Destinations, Blog, About
│   ├── Footer.tsx            # Explore + Popular Guides
│   ├── BlogContent.tsx       # Markdown renderer + affiliate support
│   ├── BlogFeedback.tsx      # Star rating + comment form
│   ├── AffiliateBox.tsx      # Hotel affiliate links (auto-hidden until ID set)
│   └── PackageBookButton.tsx # Package booking modal
├── content/blogs/            # Primary .md blog files (local-first, fallback to Supabase Storage)
├── lib/
│   ├── supabase.ts           # Supabase client
│   ├── types.ts              # TypeScript interfaces
│   ├── data.ts               # Data fetching functions
│   └── email.ts              # Gmail notification sender
scripts/
└── compress-images.sh    # Image compression script (sharp + mozjpeg)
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
- Home page with photo hero, destination cards, feature section, latest guides (all with real images)
- Destinations hub (14 destinations linking to 19 blogs)
- About page
- Blog listing and detail with rich markdown rendering (local-first from content/blogs/, fallback to Supabase Storage)
- Blog feedback (star rating + comment)
- 19 blog posts across temples, nature, food, heritage, travel (with 91 images across 19 folders)
- SEO meta tags on all pages (including dynamic meta for blog posts)
- Custom favicon
- Affiliate boxes embedded in blogs (auto-hidden until ID configured)
- Places, Hotels, Cabs, Packages pages (hidden from nav, fully functional)
- Booking API with Gmail notifications (email not yet configured)
- Admin dashboard (client-side only)
- Navbar (Home, Destinations, Blog, About) + Footer with popular guides
- Category filter on blog listing page (Travel, Temples, Food, Nature, Heritage, Tips)
- Dynamic sitemap.xml and robots.txt for SEO
- Custom 404 page with navigation links
- Open Graph images for blog sharing (WhatsApp, Twitter, Facebook)
- Privacy Policy page and disclaimer on About page

### Not Working / Not Implemented
- **Admin is client-side only** — uses local state, not connected to Supabase
- **No authentication** — admin page is publicly accessible
- **No payment integration**
- **Not deployed yet** — runs locally only

## Booking System

All bookings (cabs, hotels, packages) go through `/api/bookings` → saves to Supabase + sends Gmail notifications. See [STEERING-BOOKINGS.md](./STEERING-BOOKINGS.md) for full details.

**⚠️ PENDING:** Gmail credentials not yet configured. Bookings save to DB but emails won't send until setup is done. Steps are in the bookings steering file.

## Design Decisions

- **Color scheme:** Orange/red gradient (`#e85d04`, `#dc2f02`) as primary
- **CSS variable `text-primary`** used throughout for brand color
- **Server components** for listing pages, **client components** for interactive parts (filtering, forms)
- **Supabase client** returns `null` if env vars are missing (graceful fallback to empty arrays)
- **Cab pricing model:** Local = 8hr/80km base package + extra km/hr. Outstation = per-km × distance (min km/day applies) + driver batta/night. One-way outstation = 1.5× multiplier. Toll/parking/permits extra.
- **Blog content loading:** Local-first — reads .md from `src/content/blogs/` first, falls back to Supabase Storage. Edit locally, upload to Supabase when ready.
- **Page heroes:** All pages (Home, Blog, Destinations, About) use real background photos with dark overlay instead of plain gradients.
- **Cover image fallback:** If `cover_image` is null in DB, auto-resolves to `/images/blogs/<folder>/cover.jpg` using slug-to-folder matching.
- **Image compression:** All images compressed with mozjpeg (quality 80) via `npm run compress-images`. Average 91% size reduction.
- **Lazy loading:** All below-the-fold images use `loading="lazy" decoding="async"`. Hero images load immediately.

## SEO

- **Sitemap** (`src/app/sitemap.ts`): Auto-generated, dynamic. Fetches all published blogs from Supabase on every request. No manual updates needed when adding new blogs. Only edit if adding new page types (e.g., making `/packages` public).
- **Robots.txt** (`src/app/robots.ts`): Allows all crawlers, blocks `/admin` and `/api/`, points to sitemap.
- **Meta tags**: Dynamic per-page titles and descriptions. Blog detail pages pull title/excerpt from Supabase.
- **Open Graph**: Blog posts include absolute-URL cover images for WhatsApp/Twitter/Facebook sharing with `summary_large_image` Twitter card.
- **After deploying**: Submit `https://your-domain.com/sitemap.xml` to Google Search Console.

## Legal

- **Disclaimer** on About page: travel info accuracy, affiliate disclosure, link to privacy policy.
- **Privacy Policy** (`/privacy`): What data is collected (feedback, bookings), how it's used, no selling/spam, user rights (access, deletion). Required under India's DPDPA 2023.
- **Affiliate disclosure**: Already in `AffiliateBox` component ("We may earn a small commission").
- **Footer**: Links to Privacy Policy.

## Environment Variables

Stored in `.env.local`:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`)
- `NEXT_PUBLIC_SITE_URL` — Your deployed URL (e.g., `https://bengalurudarshan.com`). Used by sitemap, robots.txt, and OG images. Falls back to `https://bengalurudarshan.com` if not set.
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

**Navbar:** Home | Destinations | Blog | About
**Priority:** Deploy → Write more blogs → SEO → Get organic traffic → Enable affiliates

19 blog posts across 14 destinations. Cabs/Hotels/Packages code is complete and ready — hidden from navigation. Re-enable by uncommenting lines in `Navbar.tsx` and `Footer.tsx`.

## Upcoming / Planned

1. Wire booking form to actually save to Supabase via API route
2. Add email notifications (Resend) — notify owner + send customer confirmation on booking
3. Connect admin dashboard to Supabase (real CRUD)
4. Add authentication for admin
5. Deployment

## Commands

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run lint             # ESLint
npm run compress-images  # Compress new images (mozjpeg, quality 80)
```

## Feature Steering Files

- [STEERING-CABS.md](./STEERING-CABS.md) — Cab feature: pricing model, vehicles, inquiry form
- [STEERING-HOTELS.md](./STEERING-HOTELS.md) — Hotel feature: multi-city search, filters, room types
- [STEERING-BLOGS.md](./STEERING-BLOGS.md) — Blog feature: rich content renderer, categories, Supabase Storage
- [STEERING-BOOKINGS.md](./STEERING-BOOKINGS.md) — Booking system: API, email notifications, Gmail setup
- [STEERING-AFFILIATE.md](./STEERING-AFFILIATE.md) — Affiliate marketing: Booking.com, MakeMyTrip, blog integration
