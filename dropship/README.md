# keeksarena 👟

Nigeria's premium shoe e-commerce platform. Built with Next.js 15, PostgreSQL, Remita payments, and dark mode.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Database**: PostgreSQL (via Prisma)
- **Auth**: NextAuth.js v5
- **Payments**: Remita (Nigerian payment gateway)
- **Styling**: Tailwind CSS + CSS variables
- **Fonts**: Poppins (display) + Space Mono (monospace)
- **State**: Zustand (cart)

---

## Quick Start

### 1. Install dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Set up PostgreSQL

**Option A — Local (requires PostgreSQL installed)**
```bash
# Create database
createdb keeksarena
```

**Option B — Free cloud (recommended)**
- [Neon](https://neon.tech) — serverless PostgreSQL, free tier
- [Supabase](https://supabase.com) — free tier
- [Railway](https://railway.app) — free tier

### 3. Configure environment
```bash
cp .env.example .env
```

Fill in `.env`:
```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/keeksarena"
NEXTAUTH_SECRET="run: openssl rand -base64 32"
NEXTAUTH_URL="http://localhost:3000"
```

### 4. Set up database + seed
```bash
npm run db:push
npm run db:seed
```

### 5. Run
```bash
npm run dev
```

Open **http://localhost:3000**

**Admin:** `admin@keeksarena.com` / `admin123`

---

## Remita Payment Setup

1. Register at [remita.net](https://remita.net)
2. Get your Merchant ID, Service Type ID, and API keys
3. Add to `.env`:
```
REMITA_MERCHANT_ID="your-id"
REMITA_SERVICE_TYPE_ID="your-service-type"
REMITA_API_KEY="your-api-key"
NEXT_PUBLIC_REMITA_PUBLIC_KEY="your-public-key"
NEXT_PUBLIC_REMITA_ENV="demo"  # change to "live" for production
```

---

## Features

- 🌙 Dark mode (auto-detects system preference)
- 🇳🇬 Naira (₦) pricing throughout
- 🚚 Free delivery on orders over ₦100,000
- 🔐 Cart requires login
- 👟 Shoe categories with brand subcategories (Nike, Adidas, Gucci, etc.)
- 🔥 Sort by highest sales
- 💳 Remita payment integration
- 📦 Order tracking
- 🎨 Interactive cursor dots on hero
- 👞 Shoe doodle backgrounds
- 📱 Mobile-first with bottom nav

## Admin Features

- Products: Add/edit/deactivate with live retail price preview
- Brand/subcategory management
- Orders: View and update status
- Revenue peak chart with monthly trends
- Profit reports with category breakdown
