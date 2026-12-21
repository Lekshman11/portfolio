# Lekshman S. — Portfolio V2

A static Next.js App Router portfolio with TypeScript, Tailwind CSS, local Inter fonts and a short GSAP entrance. Portrait-free editorial landing, animated system flow, alternating project layouts and native vertical scrolling; dedicated project archive, filters, engineering, about and six project case studies.

## Run locally
- Install Node.js 20.9+.
- `npm ci`
- `npm run dev`
- `npm run build` for a static export in `out/`; `npm start` to serve that export.
- Deploy using a static host (or Next.js on Vercel). No tokens or environment variables required.

## Content
- Edit `data/projects.ts`, `data/case-studies.ts`, `data/evidence.ts`, `data/contact.ts`.
- Replace the downloadable PDF at `public/assets/Lekshman_S_Resume.pdf`. Optional: regenerate with `python scripts/create-resume.py` (requires ReportLab).
- Product previews are rendered in HTML/CSS and clearly labeled as illustrative, not screenshots. Replace them with verified project screenshots when available. The queue demo uses synthetic client-side state, not live patient data.
- SmartFood and CloudVault links/status require further confirmation; CloudVault credits its upstream repository. Selected leadership, credentials and presentation milestones were reviewed against the LinkedIn profile and posts; links are provided where available.

## Deploy the final portfolio to Vercel
1. Extract the source ZIP, create a new GitHub repository (private initially if you prefer), and push the extracted files. Do not commit `node_modules`, `.next`, `out`, or environment files.
2. Import the GitHub repository into Vercel. Choose the Next.js framework preset and use the default build command (`npm run build`). The project already uses static export.
3. Set the optional `NEXT_PUBLIC_SITE_URL` environment variable to the final HTTPS site origin, without a trailing path. This tells Next.js which origin to use for social preview images. Rebuild after setting it or changing domains.
4. Review the deployed site on desktop and on your phone, then share your link. No backend environment variables, database credentials or paid service are required.
5. To update content, edit the source, commit and push, and let the host build the update.

The current ChatGPT Sites preview is owner-private. Publishing to GitHub or Vercel is a separate step. Check the résumé/contact details before making the portfolio public.

After building, run `python scripts/check-export.py` to check exported internal paths and anchor links (Python 3 optional).
