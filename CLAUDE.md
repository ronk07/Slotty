# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Slottie is a SaaS application that helps wellness clinics turn last-minute appointment cancellations into revenue by instantly marketing open time slots at dynamic discounts to nearby customers. The application is built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Supabase.

## Development Commands

```bash
# Development
npm install          # Install dependencies
npm run dev          # Start development server (http://localhost:3000)

# Build and deployment
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
```

## Architecture Overview

### Authentication Flow
- Currently in **testing mode** with authentication bypassed
- See `src/app/dashboard/layout.tsx:18-49` for auth logic
- To enable real authentication: Uncomment the real auth code and comment out the bypass
- Uses Supabase Auth with session management and protected routes

### Database Architecture
- **Multi-tenant design**: All tables reference `clinic_id` for data isolation
- **Row Level Security (RLS)**: Enforced at database level via Supabase policies
- **Schema location**: `src/lib/supabase-schema.sql`
- **Key relationships**:
  - `clinics` → `appointments`, `customers`, `rules`, `analytics` (one-to-many)
  - `appointments` ↔ `messages` (one-to-many)
  - `customers` ↔ `messages` (one-to-many)

### Data Flow Pattern
1. **Webhook ingestion** (planned): Calendar services → API routes → Supabase
2. **Automation engine** (planned): Cron/webhook triggers → rules evaluation → message dispatch
3. **Analytics aggregation** (planned): Daily jobs → analytics table

### Type System
- TypeScript types defined in `src/types/index.ts`
- Database types duplicated in `src/lib/supabase.ts` for Supabase client
- Keep these in sync when modifying schema

### UI Component Structure
- **Base components**: `src/components/ui/*` (ShadCN UI components)
- **Dashboard components**: `src/components/dashboard/*` (header, sidebar)
- **Page components**: `src/app/**/page.tsx` (business logic)
- Uses Tailwind CSS with custom color system via CSS variables

### Color Theme System
- Color definitions: `src/app/globals.css` using CSS variables
- Theme colors: Dark brown (#4A2C2A) and beige (#D4A574)
- Access via Tailwind classes: `bg-primary`, `text-secondary`, etc.
- Dark mode support configured via `darkMode: ["class"]` in tailwind config

## Current State vs. Production Goals

### Mock Data vs. Real Data
Currently, all dashboard pages display **mock/placeholder data**. To implement real functionality:

1. **Create API routes** in `src/app/api/*` for:
   - `/api/appointments` - CRUD operations
   - `/api/customers` - Customer management
   - `/api/rules` - Automation rules
   - `/api/analytics` - Analytics queries
   - `/api/messages` - Send SMS/email offers
   - `/api/webhooks` - Receive calendar system webhooks

2. **Replace mock data** with Supabase queries using the client from `src/lib/supabase.ts`

3. **Implement external integrations**:
   - Twilio for SMS (env: `TWILIO_*`)
   - SendGrid for email (env: `SENDGRID_API_KEY`)
   - Stripe for billing (env: `STRIPE_*`)
   - Calendar APIs (Acuity, MindBody, Square)

### Database Setup Required
1. Create Supabase project
2. Run SQL from `src/lib/supabase-schema.sql`
3. Configure environment variables from `.env.example`
4. Update `src/lib/supabase.ts` with real credentials

## Key Implementation Patterns

### Adding New Dashboard Pages
1. Create page in `src/app/dashboard/*/page.tsx`
2. Add route to sidebar in `src/components/dashboard/sidebar.tsx`
3. Use `'use client'` directive if using React hooks
4. Follow existing pattern: stat cards → data table/chart → action buttons

### Creating API Routes
```typescript
// src/app/api/example/route.ts
import { supabase } from '@/lib/supabase'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  // 1. Get session from Supabase auth
  // 2. Extract clinic_id from session
  // 3. Query with RLS automatically enforced
  // 4. Return JSON response
}
```

### Working with Supabase
- Client is pre-configured in `src/lib/supabase.ts`
- RLS policies automatically filter data by clinic
- Always include `clinic_id` in INSERT/UPDATE operations
- Use typed queries with `Database` type

### Styling Guidelines
- Use Tailwind utility classes exclusively
- Leverage design tokens: `bg-background`, `text-foreground`, etc.
- Responsive breakpoints: mobile-first, then `lg:` for desktop
- Card pattern: `<Card><CardHeader><CardContent>` from ShadCN UI

## Environment Configuration

Required environment variables (see `.env.example`):
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe public key
- `STRIPE_SECRET_KEY` - Stripe secret key (server-side only)
- `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_PHONE_NUMBER` - SMS
- `SENDGRID_API_KEY` - Email sending
- `NEXT_PUBLIC_APP_URL` - Application base URL

## Important Implementation Notes

### Dynamic Discount Logic (Not Yet Implemented)
The core business logic for calculating discounts based on time-to-appointment should:
1. Fetch active rules for the clinic from `rules` table
2. Calculate hours until appointment
3. Find matching rule by `time_threshold`
4. Apply `discount_percent` to appointment `price`
5. Store discount in `appointments.discount`

### Geolocation Features (Not Yet Implemented)
Customer proximity targeting requires:
1. Store customer coordinates in `customers.location_lat/lng`
2. Calculate distance using Haversine formula
3. Filter customers within configurable radius
4. Prioritize nearby customers for offers

### Message Dispatch System (Not Yet Implemented)
When sending offers:
1. Create entry in `messages` table
2. Call Twilio API for SMS or SendGrid API for email
3. Track delivery status
4. Handle rate limiting and retries
5. Log all communications for compliance

## Files to Reference

- Database schema: `src/lib/supabase-schema.sql`
- Type definitions: `src/types/index.ts` and `src/lib/supabase.ts`
- Auth logic: `src/app/dashboard/layout.tsx`
- Setup instructions: `SETUP.md` (comprehensive implementation guide)
- Color theme: `src/app/globals.css`
