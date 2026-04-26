# Bengaluru Darshan

A travel guide website for South India, built with Next.js 14, TypeScript, Tailwind CSS 4, and Supabase.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |
| `npm run compress-images` | Compress new images (mozjpeg, quality 80) |

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React
- **Email:** Nodemailer (Gmail SMTP)

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
├── components/           # Shared React components
├── content/blogs/        # Blog .md files (local-first source)
└── lib/                  # Supabase client, types, data fetching
public/images/
├── blogs/                # Blog images (cover + section per slug)
├── destinations/         # Destination hero images
└── cabs/                 # Vehicle images
scripts/
└── compress-images.sh    # Image compression (sharp + mozjpeg)
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_SITE_URL=https://bengalurudarshan.com
GMAIL_USER=your_gmail@gmail.com
GMAIL_APP_PASSWORD=your_app_password
```

## Adding a New Blog

1. Write content as `<slug>.md` in `src/content/blogs/`
2. Add images to `public/images/blogs/<slug>/` (cover.jpg + section images)
3. Run `npm run compress-images` to optimize
4. Insert metadata row into Supabase `blogs` table
5. Upload `.md` to Supabase Storage when ready for production

## Image Workflow

All images are compressed with mozjpeg at quality 80 (~91% size reduction).

1. Download from Unsplash/Pexels
2. Drop into the correct `public/images/` folder
3. Run `npm run compress-images`
4. See `public/images/blogs/README.md` for the full image guide

## Steering Files

Detailed documentation for each feature:

- [STEERING.md](./STEERING.md) — Main project overview and architecture
- [STEERING-BLOGS.md](./STEERING-BLOGS.md) — Blog feature and content renderer
- [STEERING-HOTELS.md](./STEERING-HOTELS.md) — Hotel search and filters
- [STEERING-CABS.md](./STEERING-CABS.md) — Cab pricing and booking
- [STEERING-BOOKINGS.md](./STEERING-BOOKINGS.md) — Booking API and email
- [STEERING-AFFILIATE.md](./STEERING-AFFILIATE.md) — Affiliate marketing

git config --global user.email "your-email@example.com"
git commit --author="krodhking <mehtavijay145@gmail.com>" -m "Updating git user and email"                                                                                                                              
