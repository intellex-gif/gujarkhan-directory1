
# Gujar Khan Directory - Production SaaS

This is a premium, revenue-focused business directory for Gujar Khan, Punjab, Pakistan.

## Features
- **Monetization:** Paid Verified Blue Ticks and Featured Listing highlights.
- **Lead Gen:** Direct inquiry forms for every business.
- **Admin Panel:** Full control over listings, reviews, and leads.
- **Trust System:** Manual verification workflow.

## Production Setup (Supabase)
1. Create a new project on [Supabase](https://supabase.com).
2. Go to the SQL Editor and run the contents of `schema.sql`.
3. Go to Settings -> API to get your `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
4. Enable Email/Password Auth in Authentication settings.

## Environment Variables
Create a `.env` file in the root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## Local Development
1. Clone the repository.
2. Run `npm install`.
3. Run `npm start`.

## Deployment (Vercel)
1. Push this code to GitHub.
2. Import project in Vercel.
3. Add Environment Variables during setup.
4. Deploy!

## Tech Stack
- Frontend: React 18, TypeScript, Tailwind CSS
- Routing: HashRouter (SPA Optimized)
- Backend: Supabase (PostgreSQL, Auth, Storage)
- Icons: FontAwesome 6
