# A1VEEE Wallpaper

A Next.js starter for a mobile wallpaper library designed around daily Parts, categories, search, individual wallpaper pages, downloads, SEO-ready metadata, and an admin placeholder.

## Run locally

1. Install Node.js 20+.
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:3000`

## Before production

- Replace demo Unsplash images with wallpapers you own or are licensed to distribute.
- Replace the placeholder contact email.
- Write your final Privacy Policy and Terms of Use.
- Connect a database and object storage for real uploads.
- Protect `/admin` with authentication.
- Add sitemap/robots and structured metadata.
- Add your Google AdSense code only after approval and according to Google's current policies.
- Configure `public/ads.txt` with the exact line supplied by AdSense after approval.

## Suggested production architecture

Next.js frontend + database (e.g. PostgreSQL/Supabase) + object storage/CDN + authenticated admin panel. Keep original image files out of the database; store URLs and metadata instead.

The included download link uses the browser's handling of the image URL. For production, implement a server/CDN download endpoint if you need reliable Content-Disposition, ZIP packs, access control, or image transformations.
