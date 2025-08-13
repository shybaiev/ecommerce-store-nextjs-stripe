# E-Commerce Store (Next.js + TypeScript + Stripe Test Mode)
A portfolio-friendly e-commerce demo with **product listing**, **cart**, and **Stripe Checkout (test mode)**.

## Features
- Product catalog (static)
- Add/remove/update quantities in cart (Zustand)
- Checkout via Stripe Checkout Sessions (test mode)
- Success and cancel pages
- Tailwind CSS styling
- Deploy-ready for Vercel/Render

## Tech Stack
- Next.js 14 + React 18 + TypeScript
- Zustand (cart state)
- Tailwind CSS
- Stripe Checkout (serverless API route)

## Getting Started
```bash
npm install
cp .env.local.example .env.local
# Fill keys
npm run dev
```
Visit http://localhost:3000

## Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxx
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
## Stripe Test Cards
Use **4242 4242 4242 4242**, future expiry, any CVC, any ZIP.

## Notes
- Prices are validated server-side to avoid tampering.
- Replace placeholder images in `public/images/`.

## Deploy
- Vercel: add env vars in project settings; set site URL env to your domain.
