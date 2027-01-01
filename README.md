# Vimu Web Studio

A premium dark-theme, multi-page agency website starter with a client-side admin demo.

## Pages
- `/` — Home
- `/services` — Services
- `/projects` — Portfolio / projects showcase
- `/pricing` — Packages, domain + hosting inclusions, monthly maintenance
- `/about` — About Vimu Web Studio
- `/contact` — Contact details
- `/admin` (or `/control`) — Local demo admin panel (not linked from the public site)

## Run on Windows
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `vimu-web-studio` folder in VS Code.
4. Open Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000

## Admin demo
- Open http://localhost:3000/admin
- `http://localhost:3000/control` opens the same page
- Password: set `ADMIN_PASSWORD` in `.env.local` (on a host such as Vercel, add it under Environment Variables and redeploy)
- You can edit package prices, monthly maintenance pricing, and add/edit/delete portfolio projects.

## Pricing information currently shown
- Starter: LKR 15,000
- Professional: LKR 25,000
- Premium: LKR 35,000+
- Package prices include an initial standard domain registration allowance (around LKR 4,000–5,000) and first-year hosting allowance (around LKR 4,000).
- Monthly website maintenance: LKR 5,000–15,000 depending on the amount of work required.
- Premium domains, higher hosting plans, paid third-party services and renewals may cost extra; confirm the exact scope and quote with the customer.

## Important before publishing
Projects, packages and maintenance prices are stored in Supabase. Run `supabase/setup.sql` once and set the variables in `env-template.txt` inside `.env.local`. Use a strong `ADMIN_PASSWORD`.

## Contact details to update
The WhatsApp number and email address in `/contact` are sample values. Replace them with your official business contact details before publishing.

## Portfolio
The projects page uses sample preview images and an Open Kitchen demo link. Replace the sample images and placeholder project links with your actual screenshots and live project URLs before publishing. The Vimu Web Studio logo is included as the header mark and browser favicon.
