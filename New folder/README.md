# DropShip Pro 🚀

A production-ready full-stack drop-shipping e-commerce platform built with Next.js 15, Prisma, Stripe, and NextAuth.

## Tech Stack

- **Framework**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Database**: Prisma + SQLite (dev) / PostgreSQL (prod)
- **Authentication**: NextAuth.js v5 (Credentials + Google)
- **Payments**: Stripe Checkout + Webhooks
- **State**: Zustand (cart persistence)
- **Fonts**: Playfair Display + DM Sans

---

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo>
cd dropship-pro
npm install
```

### 2. Environment setup

```bash
cp .env.example .env
```

Edit `.env` and fill in:
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `STRIPE_SECRET_KEY` — from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — from Stripe Dashboard

### 3. Database setup

```bash
# Push schema to SQLite (local dev)
npm run db:push

# Seed with sample products + admin user
npm run db:seed
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

**Admin login**: `admin@dropship.com` / `admin123`
**Admin panel**: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Stripe Webhooks (local dev)

Install the [Stripe CLI](https://stripe.com/docs/stripe-cli), then:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook secret printed to terminal and add it to `.env`:
```
STRIPE_WEBHOOK_SECRET=whsec_...
```

---

## How Drop-Shipping Works

### Commission Calculation

Every product has:
- **Supplier Price** — what you pay the supplier (hidden from customers)
- **Commission Type** — `PERCENTAGE` or `FIXED`
- **Commission Value** — e.g. `35` (35%) or `12.00` ($12 fixed)
- **Retail Price** — auto-calculated: `supplierPrice × (1 + commission%)` or `supplierPrice + fixedAmount`

### Order Fulfillment Flow

1. Customer adds items to cart → proceeds to checkout
2. Stripe Checkout session created with verified retail prices
3. Customer pays → Stripe fires `checkout.session.completed` webhook
4. Backend fulfills order:
   - Calculates total retail, supplier cost, and profit
   - Creates `Order`, `OrderItem`, and `SupplierOrder` records
   - Generates mock tracking number
   - Logs supplier notification (replace with real API in production)
5. Customer receives order confirmation with tracking number

All prices are stored in **cents** (integers) to avoid floating-point issues.

---

## How to Add a Real Supplier API

The mock supplier notification is in `src/lib/actions/orders.ts` in the `fulfillOrder` function:

```typescript
// TODO: Replace this mock with real supplier API call
console.log(`🚚 SUPPLIER ORDER TRIGGERED`);
```

Replace with your supplier's API (e.g. AliExpress, CJ Dropshipping, Spocket):

```typescript
await fetch("https://api.your-supplier.com/orders", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${process.env.SUPPLIER_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    items: orderItems.map(item => ({
      sku: item.supplierSku, // add supplierSku to Product model
      quantity: item.quantity,
      shippingAddress: {
        name: order.shippingName,
        address1: order.shippingLine1,
        city: order.shippingCity,
        // ...
      }
    }))
  })
});
```

---

## Switching to PostgreSQL

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"  // change from "sqlite"
  url      = env("DATABASE_URL")
}
```

2. Update `.env`:
```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/dropship_pro"
```

3. Run migration:
```bash
npm run db:migrate
npm run db:seed
```

---

## Switching to Stripe Live Keys

1. In `.env`, replace test keys with live keys from Stripe Dashboard
2. Set up a live webhook endpoint at `https://yourdomain.com/api/webhooks/stripe`
3. Add the live webhook secret to your production environment

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Add all `.env` variables to Vercel's environment settings.

### Docker

```bash
docker build -t dropship-pro .
docker run -p 3000:3000 --env-file .env dropship-pro
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage (storefront)
│   ├── shop/                 # Product listing + detail
│   ├── cart/                 # Cart page
│   ├── checkout/             # Checkout + success
│   ├── track/                # Order tracking
│   ├── account/orders/       # Customer order history
│   ├── auth/                 # Login + register
│   ├── admin/                # Admin dashboard (protected)
│   │   ├── page.tsx          # Overview
│   │   ├── products/         # Product management
│   │   ├── orders/           # Order management
│   │   └── reports/          # Profit reports
│   └── api/
│       ├── auth/             # NextAuth + register
│       ├── products/         # Product API (CSV import)
│       └── webhooks/stripe/  # Stripe webhook handler
├── components/
│   ├── layout/               # Navbar, Footer
│   ├── shop/                 # ProductCard, ProductDetailClient
│   └── admin/                # AdminProductForm, CSVImport
├── lib/
│   ├── actions/              # Server actions (products, orders)
│   ├── auth.ts               # NextAuth config
│   ├── prisma.ts             # Prisma client
│   ├── stripe.ts             # Stripe client
│   └── utils.ts              # Helpers (formatPrice, calcRetailPrice…)
├── store/
│   └── cart.ts               # Zustand cart store
└── types/
    └── index.ts              # TypeScript types
```

---

## Admin Features

- **Products**: Add, edit, deactivate products with supplier price and commission
- **CSV Import**: Bulk import products via CSV file
- **Orders**: View all orders, update status (Pending → Processing → Shipped → Delivered)
- **Reports**: Revenue, supplier cost, profit, margin per order and totals

## Customer Features

- Browse products by category or search
- Product detail pages with image gallery
- Persistent cart (localStorage via Zustand)
- Stripe Checkout (test mode ready)
- Order tracking by tracking number
- Account order history (requires login)
