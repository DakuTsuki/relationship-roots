
## Goal
Apply the brand-strategist rewrite across the home page (and matching About + Books repositioning), add YouTube/Facebook/Instagram/TikTok links to the footer, and add the newly uploaded video to the Resources page alongside the existing one.

## 1. Home page rewrite (`src/routes/index.tsx`)
Keep the existing section shells; swap copy and add two new sections.

- **Hero**
  - H1: "Healthy Relationships Don't Happen By Accident. They Are Built With Wisdom."
  - Sub: "Life & Relationship Matters helps individuals, couples, and families build healthier relationships, make wiser decisions, and create a more fulfilling life through practical teaching, honest conversations, and proven relationship frameworks."
  - Tagline line: "Because every healthy relationship begins with one wise decision."
  - CTAs: "Explore The Relationship Roadmap™" + "Book Praise To Speak"
- **Intro block** (replaces "Welcome"): "Relationships Are Built, Not Found." + supporting paragraph.
- **Vision & Mission**
  - Vision: "To raise a generation of people who build healthier relationships, make wiser decisions, and create families that flourish for generations."
  - Mission: "To equip individuals, couples, and communities with practical wisdom, transformational teaching, and proven relationship frameworks that inspire lasting growth in love, marriage, and life."
- **Services** heading → "How We Help You Grow"; refresh each service blurb per the strategist copy (update `SERVICES` in `src/lib/site-data.ts`).
- **Roadmap teaser** reframed as the signature IP:
  - Heading: "The Relationship Roadmap™ — One Framework. Six Essential Stages. A Lifetime Of Better Decisions."
  - Intro paragraph positioning it as *one journey* before listing the six books.
  - Each stage card gets its one-line promise (Prepare/Discern/Decide/Communicate/Heal/Build) from the strategist doc.
  - CTA: "Begin Your Relationship Journey".
- **Who We Serve** heading → "There Is A Wise Next Step For Every Relationship Season" with the six audience descriptors (Singles, Dating, Engaged, Married, Healing, Organisations) — richer than the current chip list.
- **Why Choose Us** heading → "Why People Choose Life & Relationship Matters" with the five reframed pillars (Wisdom Before Emotion, Practical Not Theoretical, Honest Conversations, Values Driven, Transformation Focused). Update `WHY_US`.
- **Founder** section rewritten to the "Meet Praise Iworima — Relationship Educator | Author | Speaker" version.
- **New: Speaking section** ("Bring Life & Relationship Matters To Your Audience") with topic list, suitable-for list, and "Book A Speaking Engagement" CTA → /contact.
- **New: Lead magnet block** ("Start Your Relationship Growth Journey Today") above footer with the checklist and email capture (reuses the existing newsletter form styling).
- **Final CTA** → "Your Next Wise Decision Could Change Your Relationship Story." with three buttons: Explore the Books / Book Coaching / Invite Praise To Speak.

## 2. About page (`src/routes/about.tsx`)
Replace bio with the new "Meet Praise Iworima" copy; update the Vision/Mission cards to match the new statements; add "Brand Promise: Every healthy relationship begins with one wise decision." as a highlighted line.

## 3. Books page repositioning (`src/routes/books.tsx`)
Add a hero block above the grid that sells the roadmap first, books second: heading "One Roadmap. Six Books. A Lifetime of Wiser Decisions." with a short paragraph, then the existing filter + grid. Books are framed as chapters of the journey rather than a catalog.

## 4. Social links (`src/components/site/SiteLayout.tsx`)
Footer currently only has Instagram/Facebook/YouTube icons pointing at `#`. Add TikTok (lucide has no TikTok icon — use a small inline SVG) and wire real URLs. **I need the four handles/URLs from you** (YouTube, Facebook, Instagram, TikTok); if you'd like, I can ship with `https://youtube.com/@lifeandrelationshipmatters` style placeholders and you can swap them later.

## 5. Second video (Resources page — `src/routes/resources.tsx`)
- Upload `user-uploads://VID-20260721-WA0100.mp4` via `lovable-assets` so it's served from CDN (avoids the 10MB repo cap that forced compression last time; keeps original quality).
- Add a second `<video>` next to the existing one inside the featured video block, or convert that block into a two-up grid ("Meet Praise" + "The Relationship Roadmap™" — labels tbd based on the clip). Both use `object-contain` so nothing is cropped.

## Files touched
- `src/routes/index.tsx` (major rewrite + two new sections)
- `src/routes/about.tsx` (bio + vision/mission + brand promise)
- `src/routes/books.tsx` (roadmap-first hero)
- `src/lib/site-data.ts` (`SERVICES`, `WHY_US`, `AUDIENCES` descriptions)
- `src/components/site/SiteLayout.tsx` (social icons + TikTok SVG + URLs)
- `src/routes/resources.tsx` (second video)
- `src/assets/videos/relationship-matters-2.mp4.asset.json` (new CDN pointer)

## Open question
Please share the actual YouTube, Facebook, Instagram, and TikTok URLs (or confirm you want placeholders for now).
