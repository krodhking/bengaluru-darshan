# Blog Feature — Steering File

> Last updated: 2026-04-26

## Overview

The blog (`/blog`) features rich, detailed travel articles with markdown-style content, inline images, categories, and tags. Designed for long-form content about temples, places, food, and travel tips.

## Page Sections

### Blog Listing (`/blog`)
- Photo hero header (Mysore background with dark overlay)
- Category filter bar: All, Travel, Temples, Food, Nature, Heritage, Tips (client-side filtering)
- Card grid with cover images, category badges, author, date, read time
- Hover effects with "Read →" indicator
- Empty state for no posts

### Blog Detail (`/blog/[slug]`)
- Full-width cover image with gradient overlay and title
- Category badge, author, date, read time meta bar
- Tags as chips
- Rich content rendered via `BlogContent` component
- Back to Blog link

## Files

| File | Purpose |
|------|---------|
| `src/app/blog/page.tsx` | Blog listing (server component, fetches data) |
| `src/app/blog/BlogListClient.tsx` | Blog listing UI with category filter (client component) |
| `src/app/blog/[slug]/page.tsx` | Blog detail (server component) |
| `src/components/BlogContent.tsx` | Markdown-style content renderer |
| `src/lib/types.ts` | `Blog` interface |
| `src/lib/data.ts` | `getBlogs()` fetches metadata, `getBlogBySlug()` fetches metadata + .md from Storage |
| `src/content/blogs/` | Primary .md blog files (local-first source, fallback to Supabase Storage) |
| `public/images/blogs/` | Blog images organized by slug |

**Data architecture:**
- **Metadata** → Supabase `blogs` table (title, slug, category, tags, etc.)
- **Content** → Local-first from `src/content/blogs/<slug>.md`, fallback to Supabase Storage `blogs` bucket
- **Images** → `public/images/blogs/<slug>/` (cover.jpg + section images per blog)
- **Image guide** → `public/images/blogs/README.md` lists all images with search descriptions

## Database: `blogs` Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| title | TEXT | Blog title |
| slug | TEXT | URL slug (unique) |
| content | TEXT | Markdown-style content (see syntax below) |
| excerpt | TEXT | Short description for listing cards |
| cover_image | TEXT | Cover image path (shown in hero) |
| image_url | TEXT | Fallback image (legacy) |
| category | TEXT | travel, temples, food, nature, heritage, tips |
| tags | TEXT[] | Array of tag strings |
| read_time | INTEGER | Estimated minutes to read |
| author | TEXT | Author name |
| published | BOOLEAN | Show/hide on site |

## Content Syntax (BlogContent renderer)

The `content` field uses a simple markdown-like syntax:

```
# Heading 1 (renders as h2)
## Heading 2
### Heading 3
**bold text**
*italic text*
![Caption text](/images/blogs/lepakshi/temple.jpg)
- List item 1
- List item 2
> Blockquote text
| Col 1 | Col 2 |
|-------|-------|
| data  | data  |
{{affiliate:Destination}}
---
Regular paragraph text.
```

**Rendering rules:**
- Empty lines separate paragraphs
- `# Heading` renders as `<h2>` (same as `##`, since page already has h1 in hero)
- `![alt](src)` renders as `<figure>` with image + caption, lazy-loaded
- `| col | col |` renders as styled `<table>` with headers and alternating rows
- `{{affiliate:Dest}}` renders an `AffiliateBox` component
- Lists collect consecutive `- ` lines into `<ul>`
- Blockquotes collect consecutive `> ` lines
- Inline `**bold**` and `*italic*` supported within paragraphs
- `---` renders as horizontal rule

## Image Organization

Each blog has its own folder under `public/images/blogs/<slug>/` containing:
- `cover.jpg` — hero background image behind the blog title
- 3-5 section images (descriptive kebab-case names)

```
public/images/blogs/
├── README.md              (master guide: all needed images with search descriptions)
├── lepakshi/              (cover.jpg, temple.jpg, nandi.jpg, pillar.jpg, murals.jpg, jatayu.jpg)
├── food-guide/            (cover.jpg, breakfast-spread.jpg, andhra-meals.jpg, vv-puram-street.jpg, craft-beer.jpg)
├── nandi-hills/           (cover.jpg, sunrise-view.jpg, tipu-palace.jpg, cycling-uphill.jpg, bhoga-temple.jpg)
├── mysore/                (cover.jpg, palace-facade.jpg, chamundi-hills.jpg, devaraja-market.jpg, mylari-dosa.jpg, brindavan-gardens.jpg)
├── coorg/                 (cover.jpg, abbey-falls.jpg, rajas-seat-sunset.jpg, talakaveri-sunrise.jpg, coffee-plantation.jpg, dubare-elephants.jpg)
├── best-street-food/      (cover.jpg, vv-puram-stalls.jpg, biryani-plate.jpg, butter-dosa.jpg, filter-coffee.jpg)
├── hampi/                 (cover.jpg, virupaksha-temple.jpg, stone-chariot.jpg, elephant-stables.jpg, coracle-ride.jpg)
├── chamundeshwari/        (cover.jpg, hill-steps.jpg, nandi-statue.jpg, hilltop-view.jpg, dasara-palace.jpg)
├── skandagiri/            (cover.jpg, night-trail.jpg, rocky-trail.jpg, summit-sunrise.jpg, trek-gear.jpg)
├── ooty/                  (cover.jpg, botanical-garden.jpg, tea-gardens.jpg, toy-train.jpg, dolphins-nose.jpg)
├── hidden-gems/           (cover.jpg, bugle-rock.jpg, hesaraghatta-grasslands.jpg, thottikallu-falls.jpg, nrityagram-dance.jpg)
├── chikmagalur/           (cover.jpg, coffee-cherries.jpg, mullayanagiri-peak.jpg, hebbe-falls.jpg, estate-homestay.jpg)
├── udupi/                 (cover.jpg, krishna-temple.jpg, malpe-beach.jpg, st-marys-island.jpg, masala-dosa.jpg)
├── adiyogi/               (cover.jpg, dhyanalinga.jpg, isha-campus.jpg, velliangiri-mountains.jpg)
├── gokarna/               (cover.jpg, om-beach.jpg, half-moon-beach.jpg, cliff-trek.jpg, mahabaleshwar-temple.jpg)
├── tirupati/              (cover.jpg, darshan-queue.jpg, tirupati-laddu.jpg, seven-hills.jpg)
├── rameshwaram/           (cover.jpg, sacred-wells.jpg, pamban-bridge.jpg, dhanushkodi-ruins.jpg, kalam-memorial.jpg)
└── pondicherry/           (cover.jpg, french-quarter.jpg, promenade-sunrise.jpg, matrimandir.jpg, cafe-breakfast.jpg)
```

**Total: 91 images across 19 folders.** All images are real photos (not placeholders).

## Current Blogs (19)

| Title | Slug | Category | Read Time |
|-------|------|----------|-----------|
| Lepakshi Temple Guide | lepakshi-temple-guide | temples | 15 min |
| 10 Must-Visit Places in Bangalore | must-visit-places-bangalore | travel | 8 min |
| Food Lover's Guide to Bangalore | food-guide-bangalore | food | 7 min |
| Nandi Hills Sunrise Guide | nandi-hills-sunrise-guide | travel | 10 min |
| Mysore Palace One-Day Itinerary | mysore-palace-one-day-itinerary | heritage | 10 min |
| Coorg 2-Day Trip Plan | coorg-2-day-trip-plan | nature | 10 min |
| Best Street Food in Bangalore | best-street-food-in-bangalore | food | 10 min |
| Hampi 3-Day Itinerary | hampi-3-day-itinerary | heritage | 12 min |
| Chamundeshwari Temple Mysore | chamundeshwari-temple-mysore-guide | temples | 10 min |
| Skandagiri Night Trek Guide | skandagiri-night-trek-guide | nature | 10 min |
| Ooty-Coonoor Weekend Guide | ooty-coonoor-weekend-guide | travel | 10 min |
| Hidden Gems in Bangalore | hidden-gems-bangalore | travel | 10 min |
| Chikmagalur Coffee Estate Tour | chikmagalur-coffee-estate-tour | nature | 12 min |
| Udupi: Temples, Beaches & Cuisine | udupi-temples-beaches-cuisine | travel | 12 min |
| Adiyogi & Isha Yoga Center | adiyogi-isha-yoga-center-guide | temples | 12 min |
| Gokarna Beach Guide | gokarna-beach-guide | nature | 12 min |
| Tirupati Balaji Darshan Guide | tirupati-balaji-darshan-guide | temples | 12 min |
| Rameshwaram Sacred Island Guide | rameshwaram-sacred-island-guide | temples | 12 min |
| Pondicherry Weekend Guide | pondicherry-weekend-guide | travel | 12 min |

## Adding a New Blog

1. Write content as a `<slug>.md` file using the markdown syntax above
2. Save the .md file to `src/content/blogs/<slug>.md` (used locally, upload to Supabase Storage when ready)
3. Upload the `.md` file to Supabase Storage → `blogs` bucket
4. Insert metadata row into `blogs` table (title, slug, excerpt, category, tags, read_time, author, published)
5. Create folder `public/images/blogs/<slug>/` with cover.jpg + 3-5 section images
6. Reference images in content as `![caption](/images/blogs/<slug>/image.jpg)`

## Blog Feedback

Each blog post has a feedback form at the bottom (star rating + optional comment).

**Files:**
- `src/components/BlogFeedback.tsx` — Star rating (hover + click), comment, name, submit
- `src/app/api/feedback/route.ts` — POST handler, saves to Supabase

**Database: `blog_feedback` table:**
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| blog_slug | TEXT | Which blog post |
| rating | INTEGER | 1-5 stars |
| comment | TEXT | Optional feedback text |
| name | TEXT | Optional reviewer name |
| created_at | TIMESTAMPTZ | When submitted |

**Supabase migration:**
```sql
CREATE TABLE blog_feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  blog_slug TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

## TODO

- [ ] Related posts at bottom of detail page
- [ ] Social sharing buttons
- [ ] Table of contents sidebar for long posts
- [ ] Search within blogs
- [ ] Pagination for listing page
