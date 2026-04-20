# Session Context — Bengaluru Darshan

> Last session: 2026-04-19
> Read this file first to understand the project state.

## What Is This Project?

A **Bangalore tourism website** called **Bengaluru Darshan** — currently in Phase 1 (content-first). The site has blog posts about travel destinations, places to visit, and trip guides. Cabs, Hotels, Packages, and Booking features are fully built but hidden from navigation until we have real supply partners.

## Quick Links

- **Main steering:** [STEERING.md](./STEERING.md) — project overview, tech stack, structure
- **Feature files:** STEERING-CABS.md, STEERING-HOTELS.md, STEERING-BLOGS.md, STEERING-BOOKINGS.md, STEERING-AFFILIATE.md
- **Tech:** Next.js 14, TypeScript, Tailwind CSS 4, Supabase, Lucide icons

## Key Decisions Made

| Decision | Why |
|----------|-----|
| Name: Bengaluru Darshan | Indian name, "darshan" = sightseeing, instantly recognizable |
| Phase 1: Content only | No supply partners yet; build traffic first via SEO/blogs |
| Navbar: Home, Destinations, Blog, About | Places/Hotels/Cabs/Packages hidden but functional via direct URL |
| Blogs in Supabase Storage | Metadata in `blogs` table, `.md` files in Storage bucket `blogs` |
| BlogContent renderer | Custom markdown-like renderer — no external library. Supports `##`, `**`, `![]()`, `>`, `-`, `---`, `{{affiliate:City}}` |
| Gmail for notifications | Free, no third-party signup. Nodemailer + Gmail SMTP |
| Affiliate via Booking.com + MMT | Embedded in blogs as `{{affiliate:City}}`. IDs pending |
| Supabase env var name | Uses `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (not `ANON_KEY`) — handled in `supabase.ts` with fallback |
| Hidden features | Cabs/Hotels/Packages hidden via commented lines in Navbar.tsx and Footer.tsx. Code fully functional via direct URL |

## What's Built (Complete)

- ✅ Home page (content-focused, links to blog + destinations)
- ✅ Destinations page — hub organized by city, links to related blogs
- ✅ About page — story, values, coverage areas
- ✅ Places page with filtering and detail pages (hidden from nav)
- ✅ Hotels page — multi-city search, autocomplete, filter chips, room types, booking modal
- ✅ Cabs page — tariff table, fare estimator, fleet cards, booking inquiry form
- ✅ Packages page with booking modal
- ✅ Blog listing + detail with rich markdown rendering
- ✅ 13 blog posts (Lepakshi, Nandi Hills, Mysore, Coorg, Hampi, Ooty, Chikmagalur, etc.)
- ✅ Blog feedback form (star rating + comment on every blog post)
- ✅ Booking API (`/api/bookings`) — saves to Supabase + Gmail notifications
- ✅ Affiliate boxes in 6 blog posts
- ✅ Admin dashboard (client-side only, not connected to Supabase)
- ✅ Navbar + Footer (Phase 1 mode)

## What's Pending

### Immediate (Before Launch)
- [ ] Deploy to Vercel
- [ ] Set up Google Search Console
- [ ] Write more blogs (target: 30-50 total, currently 13)
- [ ] Upload updated `.md` files to Supabase Storage (6 blogs have new `{{affiliate:}}` tags)
- [ ] Add real Lepakshi images (download manually from Pixabay — automated download blocked)

### When Ready
- [ ] Configure Gmail credentials (GMAIL_USER, GMAIL_APP_PASSWORD) — steps in STEERING-BOOKINGS.md
- [ ] Sign up for Booking.com affiliate — steps in STEERING-AFFILIATE.md
- [ ] Sign up for CueLinks (MakeMyTrip) — steps in STEERING-AFFILIATE.md
- [ ] Add affiliate IDs to .env.local

### Phase 3 (Later)
- [ ] Uncomment Cabs/Hotels/Packages in Navbar.tsx and Footer.tsx
- [ ] Partner with local cab operators
- [ ] Connect admin dashboard to Supabase
- [ ] Add authentication for admin
- [ ] Payment integration (Razorpay)
- [ ] Hotel images

## Known Issues

1. **Hotel page shows error** if Supabase `hotels` table is missing `city`/`property_type` columns. Fix: run ALTER TABLE (see STEERING-HOTELS.md migration section)
2. **Blog listing may not update** after adding new blogs — try hard refresh or restart dev server. Debug endpoint: `/api/debug-blogs`
3. **Supabase schema cache** — after adding columns, run `NOTIFY pgrst, 'reload schema';` in SQL Editor
4. **Lepakshi images** are stock photos, not real Lepakshi — need manual download from Pixabay

## Environment Variables (.env.local)

```
NEXT_PUBLIC_SUPABASE_URL=<set>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<set>
NEXT_PUBLIC_BOOKING_AID=<pending>
NEXT_PUBLIC_MMT_TRACKING_ID=<pending>
GMAIL_USER=<pending>
GMAIL_APP_PASSWORD=<pending>
```

## File Structure Quick Reference

```
src/
├── app/
│   ├── page.tsx              # Home (content-focused)
│   ├── places/               # Places listing + detail
│   ├── hotels/               # Hotels with search/filters (hidden from nav)
│   ├── cabs/                 # Cabs with calculator (hidden from nav)
│   ├── packages/             # Tour packages (hidden from nav)
│   ├── booking/              # Multi-step booking (hidden from nav)
│   ├── blog/                 # Blog listing + [slug] detail
│   ├── admin/                # Admin dashboard (hidden from nav)
│   └── api/
│       ├── bookings/         # POST — save booking + send email
│       └── debug-blogs/      # GET — debug blog data (remove before prod)
├── components/
│   ├── Navbar.tsx            # Phase 1: Home, Places, Blog only
│   ├── Footer.tsx            # Phase 1: no contact, popular guides instead
│   ├── BlogContent.tsx       # Markdown renderer + affiliate support
│   ├── AffiliateBox.tsx      # Hotel affiliate links component
│   └── PackageBookButton.tsx # Package booking modal
├── content/blogs/            # Local backup of .md files + SQL
├── lib/
│   ├── supabase.ts           # Supabase client (handles both env var names)
│   ├── types.ts              # All TypeScript interfaces
│   ├── data.ts               # Data fetching functions
│   └── email.ts              # Gmail notification sender
```

## How to Continue

1. Read this file + STEERING.md for full context
2. Check what's pending above
3. For any feature details, read the corresponding STEERING-*.md file
4. The user prefers practical, no-nonsense approach — build first, optimize later
5. Always update steering files after making changes
6. User wants to focus on blogs/content before enabling booking features
