# OhSEWDear

Handmade children's clothing, accessories, and home pieces by Sarah Manas.
The site is a static boutique: browse finished pieces, buy one with a Stripe
payment link, or send a custom-order idea through the Interest/Idea Form.

**Live app**: https://ohsew-darling-gallery.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4ffad449-ce18-4eec-b637-524157b90b9e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Managing the shop

The site is hosted on GitHub Pages, so there is no server behind it and the
product file **is** the inventory.

- **Add or change a piece**: edit `src/data/products.json`. The shape of one
  entry is documented at the top of `src/lib/shop.ts` — name, price, category,
  photos, quantity, availability, and the Stripe payment link for that piece.
  Commit the change and GitHub Pages rebuilds the site.
- **Reusable product page**: every catalog entry automatically uses
  `src/components/product-page-template.tsx`. No separate page design is needed:
  the photos sit beside the name, description, details, price, and Buy Now button.
  Photos zoom on desktop hover and open a scrollable enlarged view on tap.
  Send the name, price, category, description, photos, and Stripe link in chat
  to add another product using this template.
- **Photos**: drop the image in, then add its key to `src/lib/images.ts` and
  reference that key from the product entry.
- **Sold out**: set `"quantity": 0` (or `"status": "sold-out"`). The piece stays
  visible with a Sold Out badge and its Buy Now button is disabled.
- **Hide without deleting**: set `"status": "hidden"`.
- **Prices and payment links are never invented**: a piece with no price, no
  photo, or no Stripe link is kept off the storefront instead of showing a
  broken card.

What GitHub Pages cannot do: a password-protected `/admin` dashboard, automatic
stock updates from Stripe webhooks, or any other server-side work. Those need a
host that runs a server.

Custom orders go to the Interest/Idea Form at
`src/routes/made-to-order/interest-form.tsx`, which posts to Formspree through
`FORM_ENDPOINT` at the top of that file.

## Static build and GitHub Pages

Use Node.js 22.12 or newer, then run `npm install` and `npm run build`.
The deployable static folder is **`dist/client/`**, containing `index.html`,
JavaScript/CSS, the existing images, `CNAME`, and `.nojekyll`.
Upload only this folder; `dist/server/` is temporary build tooling for generating
the SPA shell and is not used by the GitHub Pages site. Nitro and Cloudflare are
disabled for local and GitHub builds. Lovable's own publishing environment keeps
its required deployment adapter enabled so the existing `.lovable.app` site can
still load; this does not change the static GitHub Pages output.

The asset base is `/`, for a custom domain hosted at its root. Each route has a
copy of the same SPA shell at `<route>/index.html`, so direct visits and refreshes
work on a plain static server without rewrites. Every non-hidden product gets its
own entry file too, so a shared product link opens directly. `404.html` provides
GitHub Pages' fallback. The included Pages workflow uploads `dist/client/`.

Routes: `/`, `/shop`, `/shop/girls`, `/shop/girls/dresses`,
`/shop/boys/one-piece`, `/shop/accessories/bows`, `/shop/misc/quilts`,
`/made-to-order`, `/made-to-order/interest-form`, `/contact`, and
`/product/<piece>`.

To check locally without a server runtime:

```sh
python3 -m http.server 4173 --directory dist/client
```

A static server may add a trailing slash to directory URLs; the client router
still renders the same routes.

The build downloads the existing image assets, so it requires network access
to their current Lovable host. After building, the images are served locally
from the static folder and do not require Lovable's asset proxy.

Contact submissions are browser-only JSON POSTs. The form's success and error
messages are unchanged. Client-side page metadata remains, but static HTML only
contains the shared shell metadata until JavaScript runs; non-JavaScript
crawlers do not receive each page's rendered content.
