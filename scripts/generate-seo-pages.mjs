import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://viratee-1v5w.vercel.app';
const ORG_ID = `${SITE_URL}/#organization`;
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

const IMAGES = {
  heroCake:
    'https://lh3.googleusercontent.com/aida/ALJJyrDV2q3oa60CE4Qz6PnjU1Z7Fv61Pbvqsf8Q547Eq6GgQSqkDnfopLJxlSWD8pFuhsInkRx0QK-s5KFXRuKFN52yHxMtBsLl86eNv9guw3-tLXgs5G6fsjWx-17F34YFGqX5YTofL_l52MBhDBebgk2gSfumjMoVe4sGeSlqV4E9p16X2TUv4tTaaFlKnAkpk9icZfby0-93xZ4rskZ5U8LD8hD4gC6Wej26GC5QU18En5yz_yOPK5crwJPGJLwX',
  signatureEntremet:
    'https://lh3.googleusercontent.com/aida/ALJJyrB1clMT-VXDqQZaJ2P9RY4JpS2hfXoqp_N7uEkk0lgmLFNIynSnLlndvifURWUpIvz8ZCkib46n8Yoy3yqthZn17D0j-DUnpWh0Ss47gNWqwKBZ_Ot2ohzVKgC2oovnEm1EYDkDaB0dgUuA4dBV_ZjdBIDdE68sgBBaIQsNht3LXQwfwt6YuTH-jdPAY_-8QOmQP6dak2O7O3dgvdECdJJW6MPbfCHEXXtPb7XPfkQV5Na7QBoyioN4Ym2P7A',
  blogChocolate:
    'https://lh3.googleusercontent.com/aida/ALJJyrDd_y8hwRET-2AwahFYspa0el69Ds0udDKtw3L_OrhnNmWWr-pIS3vsjAfy5McABgiqqEoCca9Sfztm6ImRYuM7ClDVoT4IEEJzI0ag9-6e77d3mdERMZiVL4oLKCUyS8Z4eSX4frO0_ijnKZPTrKddJ7Tq075pYx8uzoPAumivjLy0hSrg_HK6Cee-O6gqKAnxKoUjv_788bujMq0wjhHNVD1_DCi59jokouRXBlS99igQbT7HsmYs-ELzhVvztyiUVQ',
  blogBrownie:
    'https://lh3.googleusercontent.com/aida/ALJJyrDD-hTo1eQb1RHCCen1e7bmFShKHrIHk5TbsKOZrAZc_TdbfSS4y0BcvnpX0dfDu0eXE8fjbWQ3tsyeZo4ONfV4LVrBcVxraRayqqbhdi-8Iq0ifE4YnFTK3YbMs54gbfQzVlEU9depqS6pCYAvSkCEppx6CxmELqHRWYGa_Hxa-cU7YZ35i0S14TvKkXU9jR32wTDI9M9clMIhr5hD6k-EzNB6g1z1W2_CBdAM8iTxKC4M3im8RvnEaGFQgBUbwA',
  blogCelebration:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3g6vEaSwdFb8os71Tav1nlksN4X7o3LZlM1vsZd27tOOjdcjCIxhXLQLSXn4GNChHM590PhnSSwdRA-AHbaFTLEGhvYG9B0C6xwsf5SlQbs2e8N7cKdpPPsNU8y6z_OvEEkTgW2O4BYWDnVNCMf8foy0mXpFGkKju8V05le_uO5AYrX-QcCQ32d-ZBBeO7aJ8Dbz5iAxzn3H3kA_0xM0eE_Yg-sTuSz83FiaO4GD9fUsn6O2eG8FZWuiiAEogVm4',
};

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Crumb & Co.',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: IMAGES.heroCake,
  },
  description:
    'Artisan bakery crafting Belgian chocolate cakes, cheesecakes, fudgy brownies, pastries, and celebration hampers in Bandra West, Mumbai.',
  email: 'hello@crumbandco.demo',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '14 Willow Bakery Lane, Bandra West',
    addressLocality: 'Mumbai',
    addressRegion: 'MH',
    postalCode: '400050',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'hello@crumbandco.demo',
    areaServed: 'IN',
    availableLanguage: 'English',
  },
};

const MENU_ITEMS = [
  { name: 'Belgian Chocolate Truffle Cake', category: 'Cakes', price: 1250, diet: 'Eggless', desc: 'Velvety 70% dark chocolate ganache layered over moist Dutch-cocoa sponge.' },
  { name: 'Red Velvet Cheesecake', category: 'Cheesecakes', price: 980, diet: 'Eggless', desc: 'Crimson cocoa velvet sponge crowned with whipped Madagascar vanilla cream cheese.' },
  { name: 'Chocolate Fudge Brownie', category: 'Brownies', price: 240, diet: 'Eggless', desc: 'Crackly-top dark chocolate brownie with a molten fudge centre and sea salt.' },
  { name: 'Raspberry Dark Chocolate Cake', category: 'Cakes', price: 1450, diet: 'Classic', desc: 'Intense dark chocolate sponge layered with house-simmered ruby raspberry compote.' },
  { name: 'Lotus Biscoff Cheesecake', category: 'Cheesecakes', price: 1120, diet: 'Eggless', desc: 'Baked spiced-caramel cheesecake finished with warm Biscoff spread and cookie crumble.' },
  { name: 'Classic Butter Croissant', category: 'Pastries', price: 195, diet: 'Eggless', desc: '27-layer laminated French-butter pastry baked to a crisp, golden honeycomb.' },
  { name: 'Chocolate Chip Cookies (Box of 4)', category: 'Cookies', price: 320, diet: 'Eggless', desc: 'Thick bakery cookies studded with melted dark chocolate chunks and sea salt.' },
  { name: 'Strawberry Velvet Cupcake', category: 'Cupcakes', price: 180, diet: 'Eggless', desc: 'Fluffy vanilla bean sponge topped with whipped fresh strawberry buttercream.' },
  { name: 'Ruby Noir Signature Entremet', category: 'Cakes', price: 1650, diet: 'Classic', desc: 'Mirror-glazed berry mousse dome over crisp hazelnut praline feuilletine.' },
  { name: 'Roasted Walnut Espresso Brownie', category: 'Brownies', price: 270, diet: 'Eggless', desc: 'Rich espresso-infused fudge brownie studded with toasted Kashmir walnuts.' },
  { name: 'Pain au Chocolat', category: 'Pastries', price: 230, diet: 'Eggless', desc: 'Flaky croissant dough wrapped around two batons of 70% dark chocolate.' },
  { name: 'Double Cocoa Sea Salt Cookies', category: 'Cookies', price: 340, diet: 'Eggless', desc: 'Fudgy Dutch-cocoa cookies folded with white and dark chocolate chips.' },
  { name: 'Salted Caramel Cocoa Cupcake', category: 'Cupcakes', price: 190, diet: 'Eggless', desc: 'Dark cocoa cupcake filled with liquid caramel and caramelised frosting.' },
  { name: 'Belgian Ganache Brioche Donut', category: 'Donuts', price: 175, diet: 'Eggless', desc: 'Pillow-soft brioche ring dipped in glossy dark chocolate and pistachios.' },
  { name: 'Raspberry Rose Glazed Donut', category: 'Donuts', price: 185, diet: 'Eggless', desc: 'Hand-glazed berry icing finished with crushed Iranian pistachios.' },
  { name: 'Artisan Cocoa Truffle Box (12 pcs)', category: 'Chocolates', price: 890, diet: 'Eggless', desc: 'Hand-rolled dark ganache truffles dusted in bittersweet cocoa and espresso.' },
  { name: 'Hazelnut Praline Bonbons (9 pcs)', category: 'Chocolates', price: 780, diet: 'Eggless', desc: 'Crisp chocolate shells filled with silky roasted Piedmont hazelnut praline.' },
  { name: '36-Hour Country Sourdough Boule', category: 'Breads', price: 290, diet: 'Eggless', desc: 'Naturally leavened artisan boule with caramelized crust and open crumb.' },
  { name: 'Golden Butter Brioche Loaf', category: 'Breads', price: 310, diet: 'Classic', desc: 'Featherlight, rich French brioche loaf ideal for weekend French toast.' },
  { name: 'Classic Espresso Tiramisu Jar', category: 'Desserts', price: 360, diet: 'Eggless', desc: 'House-baked savoiardi soaked in Arabica espresso with mascarpone cream.' },
  { name: 'Vanilla Bean Berry Jar', category: 'Desserts', price: 320, diet: 'Eggless', desc: 'Silky Madagascar vanilla cream layered with tart cherry-raspberry compote.' },
  { name: 'Belgian Dark Chocolate Iced Mocha', category: 'Beverages', price: 260, diet: 'Eggless', desc: 'Double-shot house espresso shaken with melted dark chocolate and cold milk.' },
  { name: 'Velvet Spiced Hot Chocolate', category: 'Beverages', price: 250, diet: 'Eggless', desc: 'Thick European-style melted couverture hot chocolate with cinnamon warmth.' },
  { name: 'Grand Celebration Gift Hamper', category: 'Hampers', price: 2450, diet: 'Eggless', desc: 'Signature burgundy ribbon box with brownies, cookies, truffles, and mini cake.' },
];

const ARTICLES = [
  {
    slug: '5-desserts-every-chocolate-lover-must-try',
    title: '5 Desserts Every Chocolate Lover Must Try',
    seoTitle: '5 Chocolate Desserts to Try | Crumb & Co.',
    seoDescription:
      'Discover five must-try chocolate desserts from Crumb & Co., from velvety Belgian truffle cake to raspberry dark chocolate layers and truffles.',
    category: 'Dessert Stories',
    date: 'Dec 12, 2026',
    isoDate: '2026-12-12T09:00:00+05:30',
    readTime: '4 min read',
    author: 'Chef Aarav Mehta',
    image: IMAGES.blogChocolate,
    imageAlt: 'Five artisan chocolate desserts arranged on warm cream linen',
    excerpt:
      'From velvety Belgian truffle ganache to tart raspberry dark chocolate layers, explore our five most-ordered cocoa creations.',
    body: [
      'Great chocolate desserts are rarely about sweetness alone. At Crumb & Co., we build every cocoa recipe around contrast: the bitter snap of 70% single-origin Belgian couverture balanced against silky cultured cream, bright fruit acidity, or a whisper of flaky sea salt.',
      'Our Belgian Chocolate Truffle Cake remains the undisputed favourite for good reason. Warm ganache is emulsified slowly in small copper bowls before being swept between three plush layers of Dutch-process cocoa sponge. It is completely eggless, yet cuts with the dense, satin richness of a classic European torte.',
      'If you love fruit with cocoa, our Raspberry Dark Chocolate Cake pairs deep roasted chocolate notes with house-simmered ruby berry compote. The gentle tartness lifts every bite, making it a favourite for dinner parties and anniversary tables.',
      'For moments that call for drama, the Ruby Noir Signature Entremet layers mirror-glazed berry mousse over crisp hazelnut praline feuilletine. Each forkful moves from glossy glaze to airy mousse to delicate crunch.',
      'Finally, round out your tasting box with our Roasted Walnut Espresso Brownie and our hand-rolled Artisan Cocoa Truffle Box. Together, these five creations showcase the full range of our pastry kitchen—from fudgy everyday comfort to celebration centrepieces.',
    ],
    chefTip:
      'Bring refrigerated chocolate cakes to cool room temperature for 25 minutes before slicing—dip your knife in warm water and wipe dry between cuts for bakery-clean layers.',
    keywords: 'chocolate desserts, Belgian chocolate truffle cake, raspberry dark chocolate cake, artisan bakery journal',
  },
  {
    slug: 'art-of-baking-the-perfect-brownie',
    title: 'The Art of Baking the Perfect Brownie',
    seoTitle: 'Baking the Perfect Brownie | Crumb & Co.',
    seoDescription:
      'Learn how browned butter, dissolved sugar, and exact oven timing create a glossy crackly top and rich fudgy centre in every brownie batch.',
    category: 'Baking Tips',
    date: 'Dec 05, 2026',
    isoDate: '2026-12-05T09:00:00+05:30',
    readTime: '5 min read',
    author: 'Chef Meera Rao',
    image: IMAGES.blogBrownie,
    imageAlt: 'Freshly baked dark chocolate fudge brownies cooling on a brass rack',
    excerpt:
      'Learn how browned butter, whipped sugar, and exact oven timing create that signature crackly top and fudgy centre.',
    body: [
      'The difference between a cakey square and a truly unforgettable fudge brownie lives in two quiet decisions: how patiently you dissolve your sugar and how early you pull the tray from the oven. Over-baking by even four minutes turns a molten heart dry and crumbly.',
      'At Crumb & Co., every batch begins by browning cultured butter gently until the milk solids turn golden and smell deeply toasted and nutty. We then pour that warm butter straight over finely chopped 70% dark chocolate so the couverture melts smoothly without scorching delicate aromatics.',
      'A pinch of freshly brewed Arabica espresso and flaky sea salt amplify the roasted cocoa without making the batter taste strongly of coffee. If you prefer texture, toasted Kashmir walnuts fold in beautifully at the very end alongside minimal sifted flour.',
      'The iconic paper-thin shiny crust comes from whisking sugar thoroughly so it forms a fine meringue-like skin as soon as the batter meets steady oven heat. Resist the urge to open the oven door during the first twenty minutes while that delicate surface sets.',
      'We pull every tray the moment the outer edges firm up while the centre still carries a gentle wobble. Residual heat finishes cooking the interior cleanly on the rack, giving you dense ribbons of fudge in every square.',
    ],
    chefTip:
      'Chill baked brownies overnight before slicing. Cooling sets the cocoa butter cleanly and concentrates both the espresso and toasted-butter notes.',
    keywords: 'perfect fudge brownie, how to bake brownies, crackly brownie top, bakery baking tips',
  },
  {
    slug: 'how-to-choose-the-perfect-celebration-cake',
    title: 'How to Choose the Perfect Celebration Cake',
    seoTitle: 'Choosing a Celebration Cake | Crumb & Co.',
    seoDescription:
      'Match sponge flavours, guest counts, and eggless cake options with our practical guide to ordering birthday and milestone celebration cakes.',
    category: 'Celebrations',
    date: 'Nov 28, 2026',
    isoDate: '2026-11-28T09:00:00+05:30',
    readTime: '3 min read',
    author: 'Chef Aarav Mehta',
    image: IMAGES.blogCelebration,
    imageAlt: 'Two-tier celebration cake adorned with fresh berries and cream frosting',
    excerpt:
      'A practical guide to matching sponge flavours, guest counts, and eggless options for birthdays and milestone gatherings.',
    body: [
      'Choosing a centrepiece cake starts with the table and time of day around it. For daytime garden brunches, bridal showers, and family birthdays, bright profiles like Strawberry Velvet or Red Velvet Cheesecake feel light, fragrant, and welcoming after a generous meal.',
      'For evening milestones, candlelit anniversaries, or dinner parties served with coffee, lean into deeper, richer flavours such as Belgian Chocolate Truffle, Lotus Biscoff Cheesecake, or our mirror-glazed Ruby Noir Signature Entremet.',
      'Portion planning keeps hosting stress-free. As a reliable rule of thumb, allow 100g to 125g per guest for rich truffle cakes or baked cheesecakes. A classic 1kg cake comfortably serves eight to ten generous slices, while gatherings of twenty or more shine with two complementary flavours side by side.',
      'Dietary inclusivity matters on every celebration table. Almost every cake, brownie, and cheesecake on our menu is clearly marked Eggless so everyone can share the exact same dessert without settling for a separate slice.',
      'When transporting your cake home, place the box flat on the vehicle floor rather than a tilted car seat, keep air conditioning running lightly, and refrigerate promptly until thirty minutes before serving.',
    ],
    chefTip:
      'Pair one rich dark chocolate cake with a lighter fruit tart or box of assorted cookies when hosting 12 or more guests with mixed tastes.',
    keywords: 'celebration cake guide, eggless birthday cakes, cake portion sizing, Crumb and Co cakes',
  },
];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function countWords(parts) {
  return parts.join(' ').trim().split(/\s+/).filter(Boolean).length;
}

function sharedHeader() {
  return `
  <header>
    <a href="/">Crumb &amp; Co.</a>
    <nav aria-label="Primary navigation">
      <a href="/">Home</a>
      <a href="/menu">Menu</a>
      <a href="/#our-story">Our Story</a>
      <a href="/#blogs">Blogs</a>
      <a href="/#contact-footer">Contact</a>
    </nav>
  </header>`;
}

function sharedFooter() {
  return `
  <footer id="contact-footer">
    <p>Crumb &amp; Co. — A Little Sweetness. A Lot of Love.</p>
    <p>14 Willow Bakery Lane, Bandra West, Mumbai 400050 · Daily: 9:00 AM – 10:00 PM · hello@crumbandco.demo</p>
    <nav aria-label="Footer links">
      <a href="/">Home</a>
      <a href="/menu">Menu &amp; Catalogue</a>
      ${ARTICLES.map((a) => `<a href="/blog/${a.slug}">${escapeHtml(a.title)}</a>`).join('\n      ')}
    </nav>
    <p>© 2026 Crumb &amp; Co. — The Art of Indulgence.</p>
  </footer>`;
}

function renderDocument({
  title,
  description,
  canonicalUrl,
  ogType,
  ogImage,
  keywords,
  articleMeta,
  jsonLd,
  bodyContent,
}) {
  const metaLines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:site_name" content="Crumb &amp; Co." />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
  ];

  if (keywords) {
    metaLines.push(`<meta name="keywords" content="${escapeHtml(keywords)}" />`);
  }
  if (articleMeta) {
    metaLines.push(
      `<meta property="article:published_time" content="${escapeHtml(articleMeta.publishedTime)}" />`,
      `<meta property="article:modified_time" content="${escapeHtml(articleMeta.publishedTime)}" />`,
      `<meta property="article:author" content="${escapeHtml(articleMeta.author)}" />`,
      `<meta property="article:section" content="${escapeHtml(articleMeta.section)}" />`
    );
  }

  metaLines.push(
    `<script id="page-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );

  // Extract asset scripts/styles from built Vite index.html
  const headAssets = [];
  for (const match of BASE_HTML.matchAll(/<script\s+type="module"[^>]*><\/script>|<link\s+rel="modulepreload"[^>]*>|<link\s+rel="stylesheet"[^>]*>|<link\s+rel="preconnect"[^>]*>/g)) {
    headAssets.push(match[0]);
  }

  return `<!doctype html>
<html lang="en" class="scroll-smooth">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="google-site-verification" content="jFM_Tb2y9AA0IWlnKVEzcz9qKJqbRqrFt73WU-4m3KQ" />
    ${metaLines.join('\n    ')}
    ${headAssets.join('\n    ')}
  </head>
  <body>
    <div id="root">${bodyContent}</div>
  </body>
</html>
`;
}

function writePage(relativePath, html) {
  const fullPath = path.join(DIST_DIR, relativePath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, html, 'utf8');
}

// 1. HOME (/)
{
  const bestSellers = MENU_ITEMS.slice(0, 8);
  const body = `
  ${sharedHeader()}
  <main id="top">
    <section>
      <p>Small-Batch Artisan Patisserie</p>
      <h1>Life Is Better With A Little Cake.</h1>
      <p>Handcrafted desserts, unforgettable flavours, and moments worth celebrating. Baked fresh each morning in Bandra West, Mumbai with single-origin 70% Belgian couverture, pure cultured butter, Madagascar vanilla bean, and warm patisserie soul.</p>
      <a href="/menu">Explore Our Menu</a>
      <a href="/#our-story">Discover Our Story</a>
    </section>
    <section id="best-sellers">
      <h2>Our Best Sellers</h2>
      <p>Discover eight signature creations loved by our patrons every week. Every sponge, ganache, and caramel is prepared in small batches, with clearly marked eggless choices across our entire patisserie menu.</p>
      <ul>
        ${bestSellers.map((p) => `<li><strong>${escapeHtml(p.name)}</strong> (${p.diet}, ₹${p.price}) — ${escapeHtml(p.desc)}</li>`).join('\n        ')}
      </ul>
      <a href="/menu">View Full 24-Item Menu</a>
    </section>
    <section id="our-story">
      <h2>Baked With Love. Made To Be Remembered.</h2>
      <p>Born from a love for unhurried mornings and rich cocoa aromas, Crumb &amp; Co. pairs timeless vintage patisserie techniques with bold modern flavours. Whether it is a late-night study treat, a family Sunday table, or a grand celebration centrepiece, every bite is crafted to feel personal.</p>
      <p>Led by Chef Aarav Mehta and our pastry team, we focus on balanced sweetness, crisp laminated pastry layers, slow-simmered berry compotes, and velvety chocolate ganache. Orders over ₹1,000 include complimentary chilled delivery in Mumbai.</p>
    </section>
    <section id="signature">
      <h2>The Signature Collection</h2>
      <p>Mirror-glazed entremets, ruby berry compotes, and gold-leaf chocolate sculptures crafted for unforgettable evenings and milestone gifting. Explore the Ruby Noir Signature Entremet and our Grand Truffle Box in our online menu.</p>
      <a href="/menu">Discover The Collection</a>
    </section>
    <section id="blogs">
      <h2>The Crumb &amp; Co. Journal</h2>
      <p>Notes, recipes, and practical baking advice from our pastry kitchen.</p>
      ${ARTICLES.map(
        (a) => `<article>
        <h3><a href="/blog/${a.slug}">${escapeHtml(a.title)}</a></h3>
        <p>${escapeHtml(a.category)} · <time datetime="${a.isoDate}">${escapeHtml(a.date)}</time></p>
        <p>${escapeHtml(a.excerpt)}</p>
        <a href="/blog/${a.slug}">Read More</a>
      </article>`
      ).join('\n      ')}
    </section>
  </main>
  ${sharedFooter()}`;

  writePage(
    'index.html',
    renderDocument({
      title: 'Crumb & Co. — Artisan Bakery & Desserts',
      description:
        'Order handcrafted Belgian chocolate cakes, cheesecakes, fudge brownies, pastries, and celebration hampers baked fresh daily by Crumb & Co.',
      canonicalUrl: `${SITE_URL}/`,
      ogType: 'website',
      ogImage: IMAGES.heroCake,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'Bakery',
            name: 'Crumb & Co.',
            url: `${SITE_URL}/`,
            image: IMAGES.heroCake,
            priceRange: '₹₹',
            openingHours: 'Mo-Su 09:00-22:00',
            servesCuisine: 'Bakery, Patisserie, Desserts',
            address: ORGANIZATION_SCHEMA.address,
          },
          {
            '@type': 'WebSite',
            name: 'Crumb & Co.',
            url: `${SITE_URL}/`,
            publisher: { '@id': ORG_ID },
          },
        ],
      },
      bodyContent: body,
    })
  );
}

// 2. MENU (/menu)
{
  const body = `
  ${sharedHeader()}
  <main id="catalogue">
    <nav aria-label="Breadcrumb">
      <a href="/">Home</a> / <span>Menu &amp; Catalogue</span>
    </nav>
    <h1>The Patisserie Catalogue</h1>
    <p>Browse all 24 handcrafted cakes, brownies, cheesecakes, croissants, cookies, donuts, chocolates, sourdough loaves, jarred desserts, beverages, and festive hampers baked fresh every morning at Crumb &amp; Co. Eggless creations are clearly marked across every category, and prices are listed in Indian Rupees (INR).</p>
    <section>
      <h2>All 24 Handcrafted Creations</h2>
      <ul>
        ${MENU_ITEMS.map((item) => `<li><strong>${escapeHtml(item.name)}</strong> — ${escapeHtml(item.category)} · ${item.diet} · ₹${item.price}. ${escapeHtml(item.desc)}</li>`).join('\n        ')}
      </ul>
    </section>
    <section>
      <h2>From Our Baking Journal</h2>
      <ul>
        ${ARTICLES.map((a) => `<li><a href="/blog/${a.slug}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.excerpt)}</li>`).join('\n        ')}
      </ul>
    </section>
  </main>
  ${sharedFooter()}`;

  writePage(
    'menu/index.html',
    renderDocument({
      title: 'Menu & Catalogue | Crumb & Co. Bakery',
      description:
        'Browse 24 freshly baked Belgian chocolate cakes, cheesecakes, fudge brownies, croissants, cookies, and festive gift hampers in INR.',
      canonicalUrl: `${SITE_URL}/menu`,
      ogType: 'website',
      ogImage: IMAGES.signatureEntremet,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'ItemList',
            name: 'Crumb & Co. Bakery Catalogue',
            url: `${SITE_URL}/menu`,
            numberOfItems: MENU_ITEMS.length,
            itemListElement: MENU_ITEMS.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.name,
              description: item.desc,
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Menu', item: `${SITE_URL}/menu` },
            ],
          },
        ],
      },
      bodyContent: body,
    })
  );
}

// 3. BLOG ARTICLES (/blog/:slug)
for (const article of ARTICLES) {
  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;
  const related = ARTICLES.filter((a) => a.slug !== article.slug);
  const wordCount = countWords([...article.body, article.chefTip]);

  const body = `
  ${sharedHeader()}
  <main>
    <nav aria-label="Breadcrumb">
      <a href="/">Home</a> / <a href="/#blogs">Blogs</a> / <span>${escapeHtml(article.title)}</span>
    </nav>
    <article>
      <p>${escapeHtml(article.category)} · <time datetime="${article.isoDate}">${escapeHtml(article.date)}</time> · ${escapeHtml(article.readTime)}</p>
      <h1>${escapeHtml(article.title)}</h1>
      <p>By ${escapeHtml(article.author)}</p>
      <p>${escapeHtml(article.excerpt)}</p>
      <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" />
      ${article.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n      ')}
      <section>
        <h2>Baker's Note</h2>
        <p>${escapeHtml(article.chefTip)}</p>
      </section>
      <p><a href="/menu">Explore Our Full Bakery Menu</a> · <a href="/">Return Home</a></p>
    </article>
    <section>
      <h2>More From The Crumb &amp; Co. Journal</h2>
      ${related
        .map(
          (r) => `<article>
        <h3><a href="/blog/${r.slug}">${escapeHtml(r.title)}</a></h3>
        <p>${escapeHtml(r.category)} · <time datetime="${r.isoDate}">${escapeHtml(r.date)}</time></p>
        <p>${escapeHtml(r.excerpt)}</p>
        <a href="/blog/${r.slug}">Read More</a>
      </article>`
        )
        .join('\n      ')}
    </section>
  </main>
  ${sharedFooter()}`;

  writePage(
    `blog/${article.slug}/index.html`,
    renderDocument({
      title: article.seoTitle,
      description: article.seoDescription,
      canonicalUrl,
      ogType: 'article',
      ogImage: article.image,
      keywords: article.keywords,
      articleMeta: {
        publishedTime: article.isoDate,
        author: article.author,
        section: article.category,
      },
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          ORGANIZATION_SCHEMA,
          {
            '@type': 'Article',
            headline: article.title,
            description: article.seoDescription,
            image: [article.image],
            datePublished: article.isoDate,
            dateModified: article.isoDate,
            wordCount,
            author: {
              '@type': 'Person',
              name: article.author,
            },
            publisher: { '@id': ORG_ID },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': canonicalUrl,
            },
            articleSection: article.category,
            keywords: article.keywords,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/#blogs` },
              { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
            ],
          },
        ],
      },
      bodyContent: body,
    })
  );
}

console.log(`Generated static SEO HTML pages for 5 routes in ${DIST_DIR}`);
