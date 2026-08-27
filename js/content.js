/* ============================================================
   TAKEPEEK — EDIT EVERYTHING HERE
   ------------------------------------------------------------
   This is the only file you need to touch to change the site.
   Text between 'single quotes' is what visitors read.
   Keep the quotes, the commas and the braces exactly where they are.
   ============================================================ */

window.TAKEPEEK = {

  /* ---------- 1. BRAND ---------- */
  brand: {
    nameLight: 'TAKE',            // light-weight half of the wordmark
    nameBold: 'PEEK',             // bold half
    version: '2.0',               // small red badge next to the wordmark
    tagline: 'TakePeek Design. Precision tools for design and front-end work.',
    accent: '#ec3013',            // brand red — change to re-skin the whole site
    defaultTheme: 'system',       // 'system' | 'light' | 'dark'
    currency: '$',
    vatRate: 0.12,                // 0 = no tax line
    footerNote: '© 2026 TAKEPEEK DESIGN'
  },

  /* ---------- 2. HOME PAGE ---------- */
  home: {
    kicker: 'TAKEPEEK DESIGN · TOOL STORE',
    // Each line of the big headline. The last line is red.
    headline: ['TOOLS FOR', 'PEOPLE WHO', 'LOOK CLOSER.'],
    intro: 'A small catalogue of precision tools for measuring, inspecting and exporting design work. One-time purchase, free updates, no subscription.',
    primaryCta: 'BROWSE ALL TOOLS',
    secondaryCta: 'ABOUT THE STUDIO',
    plateLabel: 'RETICLE MARK · LIVE',
    // Three facts under the hero
    stats: [
      { big: '12', small: 'TOOLS IN THE CATALOGUE' },
      { big: 'ONE', small: 'TIME PURCHASE, NO SUBSCRIPTION' },
      { big: 'FREE', small: 'UPDATES FOR THE LIFE OF THE TOOL' }
    ],
    featuredTitle: 'Featured tools',
    // Which products to feature, by id (see section 4)
    featuredIds: ['ret', 'peek', 'stack'],
    paymentsTitle: 'Payment methods',
    paymentsBlurb: 'Checkout is handled at the last step. Licences are issued to your email immediately after payment clears.',
    // The red poster at the bottom
    poster: ['BUY ONCE.', 'KEEP LOOKING.'],
    posterCta: 'OPEN THE CATALOGUE'
  },

  /* ---------- 3. SCROLLING TEXT STRIP ---------- */
  marqueeExtras: ['ONE-TIME PURCHASE', 'FREE UPDATES'],
  showMarquee: true,
  cursorReticle: true,            // false = normal mouse cursor

  /* ---------- 4. PRODUCTS ----------
     Add, remove or reorder freely. Copy a whole { ... } block to add one.
     id      — short unique code, used by featuredIds above
     category— must also appear in the filters list (section 5)
  */
  products: [
    { id: 'ret',   sku: 'TP-01', name: 'Reticle',  category: 'OVERLAYS',   price: 24, blurb: 'Crosshair and grid overlay that sits above any window while you align.' },
    { id: 'slit',  sku: 'TP-02', name: 'Slit',     category: 'UTILITIES',  price: 18, blurb: 'Region capture with pixel-exact edges and a repeatable crop memory.' },
    { id: 'peek',  sku: 'TP-03', name: 'Peek',     category: 'INSPECTORS', price: 32, blurb: 'Contrast auditor that reads any pair on screen and reports the ratio.' },
    { id: 'cal',   sku: 'TP-04', name: 'Caliper',  category: 'INSPECTORS', price: 28, blurb: 'Measures spacing between rendered elements without opening devtools.' },
    { id: 'plumb', sku: 'TP-05', name: 'Plumb',    category: 'KITS',       price: 16, blurb: 'Baseline grid kit with ready modular scales for print and screen.' },
    { id: 'frame', sku: 'TP-06', name: 'Frame',    category: 'KITS',       price: 22, blurb: 'Device frames drawn as flat geometry, no gradients, no gloss.' },
    { id: 'reg',   sku: 'TP-07', name: 'Register', category: 'KITS',       price: 34, blurb: 'Builds tonal ramps in OKLCH on a shared perceptual lightness scale.' },
    { id: 'kern',  sku: 'TP-08', name: 'Kern',     category: 'UTILITIES',  price: 19, blurb: 'Type scale generator with tracking presets for display sizes.' },
    { id: 'bleed', sku: 'TP-09', name: 'Bleed',    category: 'UTILITIES',  price: 26, blurb: 'Export preset suite: one action, every size and format you ship.' },
    { id: 'trace', sku: 'TP-10', name: 'Trace',    category: 'INSPECTORS', price: 38, blurb: 'Layout diff between two builds, reported as a list of moved edges.' },
    { id: 'gauge', sku: 'TP-11', name: 'Gauge',    category: 'INSPECTORS', price: 44, blurb: 'Performance probe for paint, layout and font loading on real pages.' },
    { id: 'stack', sku: 'TP-12', name: 'Stack',    category: 'OVERLAYS',   price: 52, blurb: 'Component auditor that maps every instance and flags the drifted ones.' }
  ],

  /* ---------- 5. PRODUCTS PAGE ---------- */
  productsPage: {
    kicker: 'CATALOGUE',
    title: 'Products',
    filters: ['ALL', 'OVERLAYS', 'INSPECTORS', 'KITS', 'UTILITIES']
  },

  /* ---------- 6. ABOUT US ---------- */
  about: {
    kicker: 'ABOUT US',
    headline: ['TakePeek Design', 'builds instruments.'],
    leftTitle: 'What we make',
    leftParagraphs: [
      'Placeholder copy. TakePeek Design makes small, single-purpose tools for designers and front-end engineers: overlays, inspectors, auditors and export utilities. Each one does one job and gets out of the way.',
      'Replace this section with your own story — founding, location and team.'
    ],
    rightTitle: 'How we work',
    principles: [
      'One tool, one job. Nothing in the catalogue tries to be a suite.',
      'Flat interfaces. No decoration that does not carry information.',
      'A tool you bought stays yours, at the version you paid for and every version after.',
      'Support answers come from the people who wrote the code.'
    ],
    team: [
      { name: 'Placeholder Name', role: 'DESIGN' },
      { name: 'Placeholder Name', role: 'ENGINEERING' },
      { name: 'Placeholder Name', role: 'SUPPORT' }
    ],
    cta: 'SEE WHAT WE SELL'
  },

  /* ---------- 7. PAYMENT METHODS ----------
     'checkout: true' puts the method in the checkout radio list.
     Methods with checkout:false only appear as badges.
     note — small grey text beside the label
     detail — sentence shown under the radio when selected
              (use 'CARD_FIELDS' to show the card number / expiry / CVC inputs)
  */
  payments: [
    { label: 'VISA / MASTERCARD', note: '3-D SECURE',        checkout: true,  detail: 'CARD_FIELDS' },
    { label: 'PAYPAL',            note: 'BUYER PROTECTION',  checkout: true,  detail: 'You will be redirected to PayPal to approve the payment, then returned here to confirm the order.' },
    { label: 'CRYPTO',            note: 'BTC · ETH · USDC',  checkout: true,  detail: 'A wallet address and exact amount are generated on the next step. Licences are issued after one network confirmation.' },
    { label: 'INVOICE',           note: 'TEAMS OF 5+',       checkout: false, detail: '' }
  ],

  /* ---------- 8. CART & CHECKOUT WORDING ---------- */
  cart: {
    kicker: 'STEP 1 OF 3',
    title: 'Cart',
    emptyText: 'Nothing in the cart yet.',
    emptyCta: 'BROWSE PRODUCTS',
    summaryTitle: 'Summary',
    checkoutCta: 'CHECKOUT →',
    keepShopping: 'KEEP SHOPPING'
  },
  checkout: {
    kicker: 'STEP 2 OF 3',
    title: 'Checkout',
    placeOrder: 'PLACE ORDER',
    okHint: 'Licences are emailed on payment.',
    blockedHint: 'Add a name and a valid email to continue.',
    backToCart: '← BACK TO CART'
  },
  confirmation: {
    kicker: 'STEP 3 OF 3 · CONFIRMED',
    title: 'Order received.',
    // {email} is replaced with what the buyer typed
    body: 'Licence keys and download links are on their way to {email}. Keep the order number for support requests.',
    cta: 'BACK TO THE STORE'
  }
};
