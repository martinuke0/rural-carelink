# CareLink Rural: Home Care Matching for Underserved Communities

**Problem:** Home care workers are in severe shortage across rural America. Supply has decreased in rural areas while demand from aging populations rises. Families wait, seniors end up in facilities or without help. Turnover is high due to low pay and poor conditions.

**Solution:** Lightweight matching platform that connects certified home health aides / personal care attendants with families in rural zip codes. Simple scheduling, transparent rates, and tools that help retain workers.

## Why This Works
- Every state reports home care worker shortages (KFF data).
- Rural areas hit hardest (supply down ~10% while urban up).
- Aging in place is preferred and cheaper than institutional care.
- Bridge workforce exists — people who can transition into these roles.

## Profit Model (Practical)
- Agency model: Take 20-30% of billed hours (standard in industry).
- Or pure marketplace fee: 10-15% per booking.
- Start as coordinator: recruit aides, match to clients, handle billing.
- Target: $8k-20k MRR serving one rural region (e.g., parts of Midwest or South).

## Action Plan — Start This Week
1. **Pick a geography:** Choose a rural county or cluster with high senior population (Census data). Talk to 5 families and local agencies.
2. **Compliance:** Check state requirements for home care agencies. Many states allow private pay matching with lighter rules. Get liability insurance.
3. **Recruit supply:** Post on local Facebook, Indeed, community boards. Offer better rates or flexible hours than competitors.
4. **Deploy starter:** Vercel + Supabase. Customize for your area.
5. **First clients:** Partner with local churches, senior centers, or existing agencies that are short-staffed.
6. **Operations:** Start manual matching. Use the app for scheduling and payments (Stripe).
7. **Retention focus:** Pay aides weekly, give clear schedules, collect feedback. Cooperatives have lower turnover — learn from them.
8. **Expand:** Add adjacent counties once cash flow is positive.

## Tech Stack (KISS)
- Next.js 14
- Tailwind
- Supabase for profiles, bookings, auth
- Stripe Connect for payouts to aides
- Deploy free on Vercel

## Quick Start
```bash
npm install
npm run dev
```

## Architecture Notes
Clean, reusable structure. Add zip-code filtering, availability calendars, and background check status as next steps. Keep the core matching simple.

**Real demand, real families waiting, straightforward business.**
