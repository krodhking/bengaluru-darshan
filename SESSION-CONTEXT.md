# Session Context — Bengaluru Darshan

> Last session: 2026-04-20
> Read this file first to understand the project state.

## What Is This Project?

A **South India travel guide website** called **Bengaluru Darshan** — currently in Phase 1 (content-first). The site has 19 blog posts, 14 destinations, and an About page. Cabs, Hotels, Packages, and Booking features are fully built but hidden from navigation until we have real supply partners.

## Quick Links

- **Main steering:** [STEERING.md](./STEERING.md)
- **Feature files:** STEERING-CABS.md, STEERING-HOTELS.md, STEERING-BLOGS.md, STEERING-BOOKINGS.md, STEERING-AFFILIATE.md

## Tech Stack

Next.js 14, TypeScript, Tailwind CSS 4, Supabase (DB + Storage), Lucide icons, Nodemailer

## Current Navbar

```
Home | Destinations | Blog | About
```

Hidden (code exists, commented in Navbar.tsx/Footer.tsx): Places, Hotels, Cabs, Packages

## Key Decisions Made

| Decision | Why |
|----------|-----|
| Name: Bengaluru Darshan | Indian name, "darshan" = sightseeing |
| Phase 1: Content only | No supply partners yet; build traffic first via SEO/blogs |
| Navbar: Home, Destinations, Blog, About | Places/Hotels/Cabs/Packages hidden but functional via direct URL |
| Blogs: metadata in Supabase DB, content in Supabase Storage | `.md` files in Storage bucket `blogs`, metadata in `blogs` table |
| BlogContent renderer | Custom markdown-like renderer — supports `##`, `**`, `![]()`, `>`, `-`, `---`, `{{affiliate:City}}` |
| Affiliate auto-hide | AffiliateBox returns null when `NEXT_PUBLIC_BOOKING_AID` is empty/PENDING |
| Gmail for notifications | Free, Nodemailer + Gmail SMTP. Not yet configured. |
| Author names hidden | Removed from blog UI, data stays in DB |
| Images: placeholder SVGs | In `public/images/destinations/` — replace with real `.jpg` files |

## What's Built (Complete)

- ✅ Home page — destination cards linking to blogs + latest guides from Supabase
- ✅ Destinations page — 14 destinations organized by region, linking to 19 blogs
- ✅ About page — story, values, coverage areas
- ✅ Blog listing + detail with rich markdown rendering
- ✅ 19 blog posts across temples, nature, food, heritage, travel
- ✅ Blog feedback form (star rating + comment)
- ✅ SEO meta tags on all pages (title, description, OpenGraph, Twitter cards)
- ✅ Dynamic meta for blog posts (title/excerpt from DB)
- ✅ Custom favicon (orange map pin SVG)
- ✅ Affiliate boxes in 6+ blogs (hidden until ID configured)
- ✅ Hotels page — multi-city search, autocomplete, filter chips, room types, booking modal
- ✅ Cabs page — tariff table, fare estimator, fleet cards, booking inquiry form
- ✅ Packages page with booking modal
- ✅ Booking API (`/api/bookings`) — saves to Supabase + Gmail notifications
- ✅ Places page with filtering and detail pages
- ✅ Admin dashboard (client-side only)
- ✅ Navbar + Footer (Phase 1 mode)

## What's Pending

### Before Deploy
- [ ] Upload 6 new `.md` files to Supabase Storage `blogs` bucket (batch 2)
- [ ] Run `insert-blogs-batch2.sql` in Supabase SQL Editor
- [ ] Create `blog_feedback` table in Supabase (SQL in STEERING-BLOGS.md)
- [ ] Push code to GitHub
- [ ] Deploy to Vercel

### Replace Placeholder Images
- [ ] Replace SVGs in `public/images/destinations/` with real `.jpg` photos
- [ ] Add blog cover images (update `cover_image` in Supabase `blogs` table)
- [ ] Replace Lepakshi blog images with real photos (download from Pixabay manually)

### When Ready
- [ ] Configure Gmail (GMAIL_USER, GMAIL_APP_PASSWORD) — steps in STEERING-BOOKINGS.md
- [ ] Sign up for Booking.com affiliate — steps in STEERING-AFFILIATE.md
- [ ] Set `NEXT_PUBLIC_BOOKING_AID` in `.env.local` to enable affiliate boxes
- [ ] Set up Google Search Console
- [ ] Set up Google Analytics
- [ ] Create Google My Business listing
- [ ] Write more blogs (target: 50 total)

### Phase 3 (Later)
- [ ] Uncomment Cabs/Hotels/Packages in Navbar.tsx and Footer.tsx
- [ ] Partner with local cab operators
- [ ] Connect admin dashboard to Supabase
- [ ] Payment integration (Razorpay)

## Environment Variables (.env.local)

```
NEXT_PUBLIC_SUPABASE_URL=<set>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<set>
NEXT_PUBLIC_BOOKING_AID=<pending - affiliate hidden until set>
NEXT_PUBLIC_MMT_TRACKING_ID=<pending>
GMAIL_USER=<pending>
GMAIL_APP_PASSWORD=<pending>
```

## Blog Posts (19 total)

| # | Slug | Category |
|---|------|----------|
| 1 | lepakshi-temple-guide | temples |
| 2 | must-visit-places-bangalore | travel |
| 3 | food-guide-bangalore | food |
| 4 | nandi-hills-sunrise-guide | travel |
| 5 | mysore-palace-one-day-itinerary | heritage |
| 6 | coorg-2-day-trip-plan | nature |
| 7 | best-street-food-in-bangalore | food |
| 8 | hampi-3-day-itinerary | heritage |
| 9 | chamundeshwari-temple-mysore-guide | temples |
| 10 | skandagiri-night-trek-guide | nature |
| 11 | ooty-coonoor-weekend-guide | travel |
| 12 | hidden-gems-bangalore | travel |
| 13 | chikmagalur-coffee-estate-tour | nature |
| 14 | udupi-temples-beaches-cuisine | travel |
| 15 | adiyogi-isha-yoga-center-guide | temples |
| 16 | gokarna-beach-guide | nature |
| 17 | tirupati-balaji-darshan-guide | temples |
| 18 | rameshwaram-sacred-island-guide | temples |
| 19 | pondicherry-weekend-guide | travel |

## File Structure

```
src/
├── app/
│   ├── page.tsx              # Home (destinations + latest guides)
│   ├── destinations/         # Destinations hub (14 destinations)
│   ├── about/                # About page
│   ├── blog/                 # Blog listing + [slug] detail
│   ├── places/               # Places (hidden from nav)
│   ├── hotels/               # Hotels (hidden from nav)
│   ├── cabs/                 # Cabs (hidden from nav)
│   ├── packages/             # Packages (hidden from nav)
│   ├── booking/              # Booking form (hidden from nav)
│   ├── admin/                # Admin dashboard (hidden from nav)
│   └── api/
│       ├── bookings/         # POST — save booking + send email
│       └── feedback/         # POST — save blog feedback
├── components/
│   ├── Navbar.tsx            # Home, Destinations, Blog, About
│   ├── Footer.tsx            # Explore + Popular Guides
│   ├── BlogContent.tsx       # Markdown renderer + affiliate support
│   ├── BlogFeedback.tsx      # Star rating + comment form
│   ├── AffiliateBox.tsx      # Hotel affiliate links (auto-hidden)
│   └── PackageBookButton.tsx # Package booking modal
├── content/blogs/            # Local backup of .md files + SQL inserts
├── lib/
│   ├── supabase.ts           # Supabase client
│   ├── types.ts              # All TypeScript interfaces
│   ├── data.ts               # Data fetching functions
│   └── email.ts              # Gmail notification sender
public/images/
├── destinations/             # Placeholder SVGs — replace with .jpg
├── blogs/                    # Blog images by slug
└── cabs/                     # Vehicle images
```

## How to Continue

1. Read this file + STEERING.md for full context
2. Check pending items above
3. For feature details, read the corresponding STEERING-*.md file
4. User prefers practical approach — build first, optimize later
5. Always update steering files after changes
6. Current focus: deploy site, then write more blogs for SEO
