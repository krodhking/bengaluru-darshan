# TODO — Bengaluru Darshan

> Last updated: 2026-04-20

---

## 🚀 BEFORE DEPLOY (Do These First)

### 1. Upload Blog Files to Supabase Storage
- [ ] Go to Supabase Dashboard → Storage → `blogs` bucket
- [ ] Upload these 6 new `.md` files from `src/content/blogs/`:
  - `udupi-temples-beaches-cuisine.md`
  - `adiyogi-isha-yoga-center-guide.md`
  - `gokarna-beach-guide.md`
  - `tirupati-balaji-darshan-guide.md`
  - `rameshwaram-sacred-island-guide.md`
  - `pondicherry-weekend-guide.md`

### 2. Run Blog SQL Insert
- [ ] Go to Supabase Dashboard → SQL Editor
- [ ] Copy contents of `src/content/blogs/insert-blogs-batch2.sql`
- [ ] Run it — adds 6 new blog metadata rows

### 3. Create Feedback Table
- [ ] Run this in Supabase SQL Editor:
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

### 4. Push Code to GitHub
- [ ] `git add .`
- [ ] `git commit -m "feat: pre-launch ready with 19 blogs, destinations, SEO"`
- [ ] `git push -u origin main`

### 5. Deploy to Vercel
- [ ] Go to [vercel.com](https://vercel.com) → Sign in with `krodhking` GitHub
- [ ] Click "Add New Project" → Select `bengaluru-darshan`
- [ ] Add environment variables:
  - `NEXT_PUBLIC_SUPABASE_URL` → copy from `.env.local`
  - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` → copy from `.env.local`
- [ ] Click Deploy
- [ ] Wait 1-2 minutes → site is live at `bengaluru-darshan.vercel.app`

---

## 🖼️ IMAGES (Replace Placeholders)

### Destination Images
Replace SVG placeholders in `public/images/destinations/` with real `.jpg` photos.
Recommended size: **1200×600px** or wider, landscape orientation.

- [ ] `bangalore.svg` → Replace with Bangalore skyline/Vidhana Soudha photo
- [ ] `mysore.svg` → Replace with Mysore Palace photo
- [ ] `coorg.svg` → Replace with Coorg hills/coffee plantation photo
- [ ] `hampi.svg` → Replace with Hampi stone chariot/ruins photo
- [ ] `ooty.svg` → Replace with Ooty tea gardens/Nilgiri hills photo
- [ ] `chikmagalur.svg` → Replace with coffee estate/Mullayanagiri photo
- [ ] `lepakshi.svg` → Replace with Lepakshi Nandi bull/temple photo
- [ ] `nandi-hills.svg` → Replace with Nandi Hills sunrise photo
- [ ] `gokarna.svg` → Replace with Om Beach/Gokarna beach photo
- [ ] `udupi.svg` → Replace with St. Mary's Island/Krishna Temple photo
- [ ] `tirupati.svg` → Replace with Tirumala temple/gopuram photo
- [ ] `rameshwaram.svg` → Replace with Pamban Bridge/temple corridor photo
- [ ] `pondicherry.svg` → Replace with French Quarter yellow buildings photo
- [ ] `adiyogi.svg` → Replace with Adiyogi statue photo

**After replacing:** Update file extension in code from `.svg` to `.jpg`:
- `src/app/page.tsx` — home page destination cards
- `src/app/destinations/page.tsx` — destinations page

**Where to find free images:**
- [Pixabay](https://pixabay.com) — search by place name, free download
- [Pexels](https://pexels.com) — same, free
- [Unsplash](https://unsplash.com) — same, free
- Google Images → filter by "Creative Commons" license

### Blog Cover Images
- [ ] For each blog, add a cover image to Supabase `blogs` table:
  - Go to Table Editor → `blogs` → edit row → set `cover_image` to `/images/blogs/<slug>/cover.jpg`
  - Drop the image file in `public/images/blogs/<slug>/cover.jpg`

### Lepakshi Blog Images (Currently Stock Photos)
- [ ] Download real Lepakshi photos from Pixabay (search "Lepakshi")
- [ ] Replace files in `public/images/blogs/lepakshi/`:
  - `cover.jpg` — Nandi bull or temple exterior
  - `temple.jpg` — Veerabhadra temple
  - `nandi.jpg` — Giant Nandi bull
  - `pillar.jpg` — Hanging pillar
  - `murals.jpg` — Ceiling paintings

---

## 📊 GOOGLE ANALYTICS

- [ ] Go to [analytics.google.com](https://analytics.google.com)
- [ ] Click "Start measuring" → Create account name: "Bengaluru Darshan"
- [ ] Create property → Property name: "Bengaluru Darshan"
- [ ] Choose "Web" platform
- [ ] Enter your site URL (e.g. `bengaluru-darshan.vercel.app`)
- [ ] Copy the **Measurement ID** (looks like `G-XXXXXXXXXX`)
- [ ] Add to `.env.local`: `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
- [ ] Add same to Vercel environment variables and redeploy

---

## 🔍 GOOGLE SEARCH CONSOLE (SEO)

- [ ] Go to [search.google.com/search-console](https://search.google.com/search-console)
- [ ] Click "Add property" → Enter your site URL
- [ ] Verify ownership (Vercel makes this easy — use HTML tag method)
- [ ] Submit sitemap: `https://your-domain/sitemap.xml` (Next.js generates this)
- [ ] Wait 2-3 days for Google to start indexing your pages

---

## 📧 GMAIL NOTIFICATIONS (For Bookings)

- [ ] Log in to the Gmail account you want to send from
- [ ] Go to https://myaccount.google.com/security
- [ ] Enable **2-Step Verification**
- [ ] Go to https://myaccount.google.com/apppasswords
- [ ] Select "Other" → name it "Bengaluru Darshan" → Generate
- [ ] Copy the 16-character password (remove spaces)
- [ ] Add to `.env.local`:
  ```
  GMAIL_USER=your-gmail@gmail.com
  GMAIL_APP_PASSWORD=abcdefghijklmnop
  ```
- [ ] Add same to Vercel environment variables and redeploy

---

## 🤝 AFFILIATE MARKETING

### Booking.com (Do First)
- [ ] Go to [booking.com/affiliate-program](https://www.booking.com/affiliate-program/)
- [ ] Sign up with your site URL
- [ ] Wait 1-2 days for approval
- [ ] Copy your `aid` number from the dashboard
- [ ] Add to `.env.local`: `NEXT_PUBLIC_BOOKING_AID=your_aid`
- [ ] Affiliate boxes auto-appear in blogs — no code change needed

### MakeMyTrip (via CueLinks)
- [ ] Go to [cuelinks.com](https://www.cuelinks.com) → Sign up
- [ ] Apply for MakeMyTrip/Goibibo program
- [ ] Wait 3-7 days for approval
- [ ] Get tracking ID
- [ ] Add to `.env.local`: `NEXT_PUBLIC_MMT_TRACKING_ID=your_id`

---

## 📝 CONTENT (Ongoing)

### Write More Blogs (Target: 50 total, currently 19)
- [ ] Shivanasamudra Falls day trip
- [ ] Dharmasthala Temple guide
- [ ] Kukke Subramanya Temple
- [ ] Sringeri Sharada Peetham
- [ ] Bangalore nightlife guide
- [ ] Bangalore for first-time visitors
- [ ] Wayanad weekend guide
- [ ] Kabini safari guide
- [ ] Sakleshpur trek guide
- [ ] Belur & Halebidu temples
- [ ] Badami caves guide
- [ ] Mangalore food trail
- [ ] Kodaikanal weekend guide
- [ ] Munnar tea gardens guide
- [ ] Alleppey houseboat guide

### For Each New Blog:
1. Write `<slug>.md` file
2. Upload to Supabase Storage `blogs` bucket
3. Insert metadata row in `blogs` table
4. Add images to `public/images/blogs/<slug>/`
5. Add destination to `src/app/destinations/page.tsx` if new city
6. Add `{{affiliate:City}}` near accommodation section

---

## 📱 SOCIAL MEDIA

- [ ] Create Instagram page: @bengalurudarshan
- [ ] Create Google My Business listing
- [ ] Post first 5 reels (use blog content as script)
- [ ] Add Instagram link to About page and Footer

---

## 🔮 PHASE 3 (Later — When You Have Partners)

- [ ] Uncomment Cabs/Hotels/Packages in `src/components/Navbar.tsx`
- [ ] Uncomment same in `src/components/Footer.tsx`
- [ ] Partner with 2-3 local cab operators
- [ ] Connect admin dashboard to Supabase
- [ ] Add authentication for admin
- [ ] Payment integration (Razorpay)
- [ ] Hotel images from partners
