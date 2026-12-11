# CarryOn

An online store built with Next.js. Products and payments are managed in Stripe, and the storefront shows them with a fast, responsive design.

![CarryOn home page hero](docs/screenshots/home-hero.png)

![CarryOn product row](docs/screenshots/home-products.png)

## Features

- Product catalog loaded live from Stripe
- Search and sorting (price, name)
- Product pages with quantity controls
- Shopping cart saved in the browser
- Wishlist saved in the browser
- Secure checkout through Stripe Checkout
- Responsive layout with a mobile tab bar and smooth animations

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) and React 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Zustand](https://zustand-demo.pmnd.rs/) for cart and wishlist state
- [Stripe](https://stripe.com/) for products and payments

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.18 or newer
- A [Stripe](https://stripe.com/) account (test mode is fine)

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your Stripe test key:

```bash
cp .env.example .env.local
```

```env
STRIPE_SECRET_KEY=sk_test_your_key_here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Get your test key at https://dashboard.stripe.com/test/apikeys. Never commit `.env.local`.

### 3. Add products in Stripe

In the [Stripe dashboard](https://dashboard.stripe.com/test/products), add products with a name, description, image and a one-time price. The store reads them automatically.

Or create a few sample products automatically (run once):

```bash
node scripts/seed-products.mjs
```

### 4. Run the app

```bash
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Create a production build    |
| `npm start`     | Run the production build     |
| `npm run lint`  | Lint the code                |

## Testing payments

Use Stripe's test card in checkout:

- Card number: `4242 4242 4242 4242`
- Any future expiry date and any 3-digit CVC

## Project structure

```
app/          Pages and routes (home, products, checkout, wishlist, success)
components/   UI components
lib/          Stripe client and helpers
store/        Cart and wishlist state
scripts/      One-off helper scripts (sample products)
docs/         README screenshots
```
