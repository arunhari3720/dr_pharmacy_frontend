# Dr Pharmacy – React + Vite + Tailwind CSS source

## Included
- Responsive Home, Products and Contact pages
- Reusable Header, Footer, SectionTitle and ProductCard components
- Sample product data in `data/products.js`
- Medicine request form that opens WhatsApp with a prefilled message
- Your supplied Cloudinary logo URL used in the header and footer

## Setup
Create a React + Vite project, then install Tailwind CSS v4:

```bash
npm create vite@latest dr-pharmacy -- --template react
cd dr-pharmacy
npm install
npm install tailwindcss @tailwindcss/vite
```

Configure `vite.config.js`:

```js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Replace the generated `src` folder with this `src` folder. Keep the Vite-generated `index.html` and `package.json`.

Run:

```bash
npm run dev
```

## Important before launch
- In `pages/Contact.jsx`, replace the generic `https://wa.me/?text=` destination with your pharmacy WhatsApp number using country code (example format: `https://wa.me/91XXXXXXXXXX?text=`).
- Update sample products, contact details, address and business hours.
- The 24-hour wording is a response/availability commitment, not a guarantee that every medicine can be sourced. Verify availability and prescription requirements before confirming orders.
- This is a static frontend demo. It does not include a backend, inventory, payment gateway or real order management.
