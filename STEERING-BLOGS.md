# Blog Feature — Steering File

> Last updated: 2026-04-19

## Overview

The blog (`/blog`) features rich, detailed travel articles with markdown-style content, inline images, categories, and tags. Designed for long-form content about temples, places, food, and travel tips.

## Page Sections

### Blog Listing (`/blog`)
- Gradient hero header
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
| `src/app/blog/page.tsx` | Blog listing (server component) |
| `src/app/blog/[slug]/page.tsx` | Blog detail (server component) |
| `src/components/BlogContent.tsx` | Markdown-style content renderer |
| `src/lib/types.ts` | `Blog` interface |
| `src/lib/data.ts` | `getBlogs()` fetches metadata, `getBlogBySlug()` fetches metadata + .md from Storage |
| `src/content/blogs/` | Local backup of .md files (not used at runtime) |
| `public/images/blogs/` | Blog images organized by slug |

**Data architecture:**
- **Metadata** → Supabase `blogs` table (title, slug, category, tags, etc. — no content column)
- **Content** → Supabase Storage `blogs` bucket as `<slug>.md` files
- **Images** → `public/images/blogs/` (deployed with app)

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
## Heading 2
### Heading 3
**bold text**
*italic text*
![Caption text](/images/blogs/lepakshi/temple.jpg)
- List item 1
- List item 2
> Blockquote text
---
Regular paragraph text.
```

**Rendering rules:**
- Empty lines separate paragraphs
- `![alt](src)` renders as `<figure>` with image + caption
- Lists collect consecutive `- ` lines into `<ul>`
- Blockquotes collect consecutive `> ` lines
- Inline `**bold**` and `*italic*` supported within paragraphs
- `---` renders as horizontal rule

## Image Organization

```
public/images/blogs/
├── lepakshi/
│   ├── cover.jpg      (cover image)
│   ├── temple.jpg     (inline)
│   ├── nandi.jpg      (inline)
│   ├── pillar.jpg     (inline)
│   └── murals.jpg     (inline)
├── must-visit.jpg
└── food-guide.jpg
```

Convention: Each blog with multiple images gets its own subfolder named after the slug.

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
2. Upload the `.md` file to Supabase Storage → `blogs` bucket
3. Insert metadata row into `blogs` table (title, slug, excerpt, category, tags, read_time, author, published)
4. Put images in `public/images/blogs/<slug>/` and push to git
5. Reference images in content as `![caption](/images/blogs/<slug>/image.jpg)`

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

- [ ] Category filter on listing page
- [ ] Related posts at bottom of detail page
- [ ] Social sharing buttons
- [ ] Table of contents sidebar for long posts
- [ ] Search within blogs
- [ ] Pagination for listing page
- [ ] More blogs: Hampi, Coorg, Mysore Palace, Nandi Hills, etc.
