# LeadGen Pro

A premium B2B Lead Generation tool that instantly maps operational areas and identifies high-value businesses lacking a digital footprint. Built to help marketing and web development agencies secure clients who critically need websites.

## Demo Search Results
![LeadGen Pro Dallas Plumber Results](./public/screenshot.png)

## Tech Stack
- **Frontend**: Next.js 14, React, Tailwind CSS, shadcn/ui
- **Backend**: Next.js Server Actions, Node.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Clerk
- **Data Source**: OpenStreetMap (Overpass API)
- **Deployment**: Vercel

## Key Features
- **Targeted Lead Extraction**: Finds local businesses specifically lacking a website or digital presence using the OpenStreetMap Overpass API (saving thousands on Google Maps API fees).
- **Granular Data**: Extracts business names, detailed addresses, phone numbers, and emails.
- **Instant CRM Capture**: Securely save hot leads to your personal Supabase database with a single click.
- **Premium UI**: Professionally designed, luxurious dark glassmorphism interface.

## Getting Started Locally
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Configure your `.env.local` with your Clerk and Supabase keys.
4. Run `npm run dev` and navigate to `http://localhost:3000`.
