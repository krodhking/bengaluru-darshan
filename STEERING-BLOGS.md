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
| `src/content/blogs/index.ts` | Blog metadata (title, slug, category, etc.) |
| `src/content/blogs/<slug>.md` | Blog content as markdown files |
| `src/lib/types.ts` | `Blog` interface |
| `src/lib/data.ts` | `getBlogs()` reads index, `getBlogBySlug()` reads .md file |
| `public/images/blogs/` | Blog images organized by slug |

**No Supabase dependency** — blogs are entirely file-based. Metadata in TypeScript, content in markdown, images in public folder.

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

## Current Blogs (3)

| Title | Slug | Category | Read Time |
|-------|------|----------|-----------|
| Lepakshi Temple Guide | lepakshi-temple-guide | temples | 12 min |
| 10 Must-Visit Places in Bangalore | must-visit-places-bangalore | travel | 8 min |
| Food Lover's Guide to Bangalore | food-guide-bangalore | food | 7 min |

## Adding a New Blog

1. Add metadata entry in `src/content/blogs/index.ts`
2. Create `src/content/blogs/<slug>.md` with markdown content
3. Put images in `public/images/blogs/<slug>/`
4. Reference images in content as `![caption](/images/blogs/<slug>/image.jpg)`
5. Push to git — no database changes needed

## TODO

- [ ] Category filter on listing page
- [ ] Related posts at bottom of detail page
- [ ] Social sharing buttons
- [ ] Table of contents sidebar for long posts
- [ ] Search within blogs
- [ ] Pagination for listing page
- [ ] More blogs: Hampi, Coorg, Mysore Palace, Nandi Hills, etc.
