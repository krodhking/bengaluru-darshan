# Affiliate Marketing — Steering File

> Last updated: 2026-04-26

## Overview

Affiliate links are embedded inside blog posts to earn commission when readers book hotels through our links. The user sees a helpful "Find hotels" box; behind the scenes, it's a tracked referral link.

## How It Works

1. Reader visits a blog post (e.g. "Coorg 2-Day Trip Plan")
2. Near the accommodation section, they see an `AffiliateBox` with Booking.com and MakeMyTrip buttons
3. Clicking opens the partner site with the destination pre-filled
4. If the reader books, we earn a commission (3-7% depending on partner)
5. No extra cost to the reader

## Files

| File | Purpose |
|------|---------|
| `src/components/AffiliateBox.tsx` | Reusable affiliate box component |
| `src/components/BlogContent.tsx` | Renders `{{affiliate:Destination}}` syntax |
| `.env.local` | Stores affiliate IDs |

## AffiliateBox Component

Renders a branded box with:
- Orange border/background
- Heading: "Plan Your Stay in {destination}"
- Booking.com button (blue, `#003580`)
- MakeMyTrip button (red, `#eb2026`)
- Disclosure text: "We may earn a small commission..."

Links include:
- Affiliate tracking ID
- Destination pre-filled
- Optional check-in/check-out dates

## Blog Markdown Syntax

Add this line anywhere in a `.md` blog file:

```
{{affiliate:Coorg}}
```

The `BlogContent` renderer detects this pattern and renders an `AffiliateBox` with the destination.

## Blogs with Affiliate Boxes (11)

| Blog | Destination | Placement |
|------|-------------|-----------|
| Lepakshi Temple Guide | Lepakshi | Before practical info |
| Coorg 2-Day Trip Plan | Coorg | Before accommodation tips |
| Hampi 3-Day Itinerary | Hampi | Before where to stay |
| Ooty-Coonoor Weekend Guide | Ooty | Before where to stay |
| Chikmagalur Coffee Estate Tour | Chikmagalur | Before budget tips |
| Gokarna Beach Guide | Gokarna | Before budget tips |
| Tirupati Balaji Darshan Guide | Tirupati | Before closing thoughts |
| Rameshwaram Sacred Island Guide | Rameshwaram | Before closing thoughts |
| Pondicherry Weekend Guide | Pondicherry | Before closing thoughts |
| Udupi: Temples, Beaches & Cuisine | Udupi | Before closing thoughts |
| Adiyogi & Isha Yoga Center | Coimbatore | Before closing thoughts |

## Affiliate Partners

### Booking.com (Primary)
- **Commission:** 25-40% of their commission (~3-5% of booking value)
- **Approval:** Almost instant, 1-2 days
- **Sign up:** [booking.com/affiliate-program](https://www.booking.com/affiliate-program/)
- **Env var:** `NEXT_PUBLIC_BOOKING_AID`
- **Link format:** `https://www.booking.com/searchresults.html?aid=YOUR_ID&ss=Destination`

### MakeMyTrip (via CueLinks/vCommission)
- **Commission:** 3-6% per booking
- **Approval:** 3-7 days via affiliate network
- **Sign up:** [cuelinks.com](https://www.cuelinks.com) or [vcommission.com](https://www.vcommission.com)
- **Env var:** `NEXT_PUBLIC_MMT_TRACKING_ID`

### Future Partners
- **Agoda** — 5-7%, easy approval, good for international travelers
- **Goibibo** — available via same affiliate networks as MMT

## Environment Variables

```
NEXT_PUBLIC_BOOKING_AID=          # Booking.com affiliate ID
NEXT_PUBLIC_MMT_TRACKING_ID=      # MakeMyTrip tracking ID
```

⚠️ **PENDING:** Both IDs not yet configured. AffiliateBox component **auto-hides** when `NEXT_PUBLIC_BOOKING_AID` is empty or "PENDING". No code changes needed to enable — just set the env var and redeploy.

## Setup Steps (When Ready)

1. Sign up at [booking.com/affiliate-program](https://www.booking.com/affiliate-program/)
2. Get your `aid` number from the dashboard
3. Sign up at [cuelinks.com](https://www.cuelinks.com), apply for MakeMyTrip program
4. Get your tracking ID
5. Add both to `.env.local`
6. Redeploy

## Adding Affiliate to a New Blog

1. Write the blog `.md` file as usual
2. Add `{{affiliate:CityName}}` near the accommodation/stay section
3. Upload to Supabase Storage
4. Done — the component auto-generates correct links

## TODO

- [ ] Sign up for Booking.com affiliate
- [ ] Sign up for CueLinks (MakeMyTrip access)
- [ ] Add affiliate IDs to `.env.local`
- [ ] Add Agoda as third partner
- [ ] Track click-through rates (add analytics)
- [ ] A/B test affiliate box placement for better conversion
