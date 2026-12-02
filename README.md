# SchemeMate AI – Public Starter v1

A responsive public website for discovering a curated set of Indian Central and Tamil Nadu government schemes.

## Included
- Responsive landing page and scheme catalogue
- 38 curated scheme records in `data/schemes.json`
- Search and category/government-level filters
- Indicative profile-based scheme matching
- Scheme details and document checklist
- Official portal links
- Netlify serverless matching function
- SEO metadata, robots.txt and sitemap.xml
- Optional Supabase SQL schema with Row Level Security enabled

## Important accuracy and safety notes
- This is an independent information tool, not a government website.
- Scheme eligibility, benefits, deadlines and availability can change. The catalogue is a curated starter dataset, not a live government feed.
- The matcher is an indicative category/profile relevance filter, NOT a verified eligibility engine and NOT an official approval.
- The site does not submit government applications or store Aadhaar/bank details.
- Check every scheme against its official portal before publishing widely. Remove or update any entry that is no longer active.
- Do not expose Supabase service-role keys in frontend code.

## Deploy to Netlify
1. Extract this ZIP.
2. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
3. In Netlify choose **Add new project → Import an existing project → GitHub**.
4. Select the repository. Build command may be left blank (or `npm run build`); publish directory is `.`.
5. Deploy. Netlify detects `netlify/functions/match.js`.
6. Test the homepage, catalogue search and the profile matcher.

## Connect Supabase (optional next step)
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Import the approved scheme rows into `public.schemes` after checking official scheme details.
4. If you later add database reads, call Supabase only from a server-side function or use the anon key with the provided RLS policy. Never put the service-role key in `app.js`.
5. This starter currently uses the local curated JSON catalogue; Supabase is NOT connected yet.

## Google Search visibility
1. Replace `YOUR-DOMAIN-HERE` in `index.html` canonical URL, `robots.txt`, and `sitemap.xml` with the final deployed domain.
2. In Google Search Console add the Netlify domain (or preferably a custom domain) and verify ownership.
3. Submit `/sitemap.xml` and request indexing of the homepage.
4. Indexing and ranking are controlled by Google and are not guaranteed or immediate.

## Local testing
Use a static server for the frontend. To test the Netlify function locally:
- Install Node.js
- Run `npm install`
- Run `npx netlify dev`
- Open the local URL shown by Netlify CLI.

## Project structure
- `index.html`, `styles.css`, `app.js`
- `data/schemes.json`
- `netlify/functions/match.js`
- `supabase/schema.sql`
- `netlify.toml`, `robots.txt`, `sitemap.xml`
