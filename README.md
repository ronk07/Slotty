# Slottie - Dynamic Last-Minute Booking System

Turn last-minute appointment cancellations into revenue for wellness clinics by instantly marketing open time slots at dynamic discounts to nearby customers.

## Features

- **Dynamic Pricing** - Adjusting discounts based on time-to-appointment and demand
- **Local Outreach** - Messaging nearby or waitlisted clients
- **Automation** - Zero manual effort for staff
- **Analytics Dashboard** - Track revenue recovered and conversion rates
- **Multi-Integration Support** - Works with Acuity, MindBody, Square, and more

## Tech Stack

- **Frontend:** Next.js 14 + TypeScript + Tailwind CSS + ShadCN UI
- **Backend:** Node.js + Supabase (Postgres + Auth)
- **Integrations:** Twilio (SMS), SendGrid (Email), Stripe (Billing)
- **Analytics:** Recharts
- **Deployment:** Vercel

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/       # React components
│   ├── ui/          # ShadCN UI components
│   └── dashboard/   # Dashboard-specific components
├── lib/             # Utility functions and configurations
└── types/           # TypeScript type definitions
```

## Environment Variables

See `.env.example` for required environment variables.

## License

MIT
