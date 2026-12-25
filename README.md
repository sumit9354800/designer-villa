# Designer Villa website (Next.js)

Next.js App Router, React, TypeScript and Tailwind CSS. Every page is static, so it loads fast and Google can read it.

## Run

Needs Node.js 20.9 or newer.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build
    npm start        # run the production build

## Put it online

Push this folder to GitHub and import it at vercel.com. No settings are needed except one environment variable:

    NEXT_PUBLIC_SITE_URL=https://your-domain.com

It makes the picture show when a link is shared on WhatsApp.

## Update the shop

Everything is in `data/boutique.ts`: phone, address, timings, Instagram, Maps link, outfits, prices and banners.

- Put photos in `assets/` (portrait, 3:4, WebP or JPG) and import them at the top of that file.
- `price: null` shows "Ask price".
- `sample: true` marks placeholder outfits with a generated photo and a made-up price. Replace these before going live.

The home page hero, occasions and silk colours are in `data/looks.ts`. The hero models are cut-out photos (`assets/cut_*.webp`, transparent background).

The bag sends the order to the shop on WhatsApp. No payment is taken on the site.

## Pages

| Address | Screen |
| --- | --- |
| `/` | Home |
| `/shop`, `/shop/sarees`, `/shop/suits` ... | Collections |
| `/colour/red`, `/colour/blue` ... | Outfits by colour |
| `/outfit/...` | One outfit |
| `/search`, `/saved`, `/bag`, `/visit` | Search, saved, bag, shop details |

Phones and tablets get the app-style layout with bottom tabs. Screens from 1024px get the desktop layout.
