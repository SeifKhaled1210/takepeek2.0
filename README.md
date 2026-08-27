# TakePeek Design — store website

A static site: plain HTML, CSS and JavaScript. No build step, no dependencies, no server code. Open `index.html` in a browser and it runs.

```
site/
├── index.html          header, footer, page shell
├── css/
│   ├── tokens.css      design system colours, type and spacing (do not edit unless re-branding)
│   └── site.css        layout and animation
├── js/
│   ├── content.js      ← ALL TEXT, PRODUCTS AND PRICES LIVE HERE
│   └── app.js          rendering, cart, routing
└── assets/             logo files and favicon
```

## Editing the site

Almost everything you will want to change is in **`js/content.js`**, in plain readable sections:

| I want to… | Where |
| --- | --- |
| Change a headline or any sentence | `home`, `about`, `cart`, `checkout`, `confirmation` |
| Add, remove or reprice a product | `products` (copy a whole `{ … }` line to add one) |
| Change which tools are featured on the home page | `home.featuredIds` |
| Change the category filter buttons | `productsPage.filters` |
| Add or remove a payment method | `payments` |
| Change the brand red, tax rate, currency | `brand` |
| Start in dark or light mode | `brand.defaultTheme` — `'system'`, `'light'` or `'dark'` |
| Turn off the scrolling strip or crosshair cursor | `showMarquee`, `cursorReticle` |

Header and footer wording is in `index.html`. Colours, type sizes and spacing are in `css/site.css` and `css/tokens.css`.

Rules for editing `content.js`: keep the quotes, the commas and the braces. If the page goes blank after an edit, you removed one of them — undo and try again.

## Publishing on GitHub Pages

1. Create a new repository on GitHub, e.g. `takepeek-store`.
2. Upload the **contents of this `site` folder** to the repository root (so `index.html` sits at the top level). Either drag the files into GitHub's web uploader, or from a terminal:

   ```bash
   cd site
   git init
   git add .
   git commit -m "TakePeek store"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/takepeek-store.git
   git push -u origin main
   ```

3. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. Wait about a minute. The site is live at `https://YOUR-NAME.github.io/takepeek-store/`.

A custom domain goes in the same Pages settings screen.

## What works and what does not

Working: browsing, category filters, add to cart, quantity changes, cart totals with tax, checkout form validation, payment method selection, order confirmation with an order number. The cart survives a page reload. Dark/light preference is remembered.

Not working: real payments. The checkout is a front-end demonstration — no money moves and no card data is transmitted or stored anywhere. To take real payments, connect a hosted checkout (Stripe Checkout, PayPal Buttons, Paddle or similar) at the `place-order` handler in `js/app.js`. That step needs a payment account, and card fields must be handled by the provider's own hosted form, never by this page.

Also placeholder: product names, blurbs, prices, the About Us copy and the team names.
