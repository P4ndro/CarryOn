// Usage: node scripts/seed-products.mjs   (run from the project root)
// Creates sample products in your Stripe test account. Run it once.
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
);
const KEY = env.STRIPE_SECRET_KEY;
if (!KEY) throw new Error("STRIPE_SECRET_KEY missing in .env.local");

const photoUrl = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&h=1600&q=85`;

const products = [
  { name: "Classic White Tee", description: "Soft 100% cotton crew-neck t-shirt.", price: 2500, photo: "photo-1581655353564-df123a1eb820" },
  { name: "Denim Jacket", description: "Timeless medium-wash denim jacket.", price: 8900, photo: "photo-1543076447-215ad9ba6923" },
  { name: "Canvas Sneakers", description: "Lightweight everyday sneakers.", price: 6500, photo: "photo-1544441892-794166f1e3be" },
  { name: "Leather Backpack", description: "Durable backpack with a padded laptop sleeve.", price: 12900, photo: "photo-1622560480605-d83c853bc5c3" },
  { name: "Wireless Headphones", description: "Over-ear Bluetooth headphones, 30h battery.", price: 9900, photo: "photo-1618366712010-f4ae9c647dcb" },
  { name: "Minimalist Watch", description: "Stainless steel watch with a leather strap.", price: 14900, photo: "photo-1524592094714-0f0654e20314" },
];

async function stripe(path, params = {}) {
  const body = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) body.append(k, v);
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${path}: ${json.error?.message ?? res.status}`);
  return json;
}

for (const p of products) {
  const created = await stripe("products", {
    name: p.name,
    description: p.description,
    "images[0]": photoUrl(p.photo),
    "default_price_data[currency]": "usd",
    "default_price_data[unit_amount]": p.price,
  });
  console.log(`Created ${created.name} (${created.id})`);
}
console.log("Done. Refresh http://localhost:3000");
