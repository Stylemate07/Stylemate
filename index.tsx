<!DOCTYPE html>
<html lang="en-AU">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>STYLEMATE — Find your look</title>
  <meta name="description" content="Discover outfits that feel like you. Explore style edits, shop the look at your favourite stores and get outfit ideas." />
  
  <!-- Open Graph / Social Media Meta Tags -->
  <meta property="og:title" content="STYLEMATE — Find your look" />
  <meta property="og:description" content="Discover outfits that feel like you. Explore style edits, shop the look at your favourite stores and get outfit ideas." />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://unsplash.com" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://unsplash.com" />

  <!-- Google Fonts for Editorial Look -->
  <link rel="preconnect" href="https://googleapis.com">
  <link rel="preconnect" href="https://gstatic.com" crossorigin>
  <link href="https://googleapis.com" rel="stylesheet">

  <style>
    :root {
      --bg: #faf9f6;
      --surface: #ffffff;
      --surface-alt: #f2f0ea;
      --text: #1c1c1a;
      --muted: #68675f;
      --accent: #2c2d27;
      --border: #e5e2d9;
      --serif: 'Cormorant Garamond', Georgia, serif;
      --sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: var(--sans);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    img {
      max-width: 100%;
      display: block;
    }

    .wrap {
      max-width: 1180px;
      margin: 0 auto;
      padding: 0 24px;
    }

    /* Topline & Header */
    .topline {
      background: var(--accent);
      color: #f4f3ef;
      text-align: center;
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 8px 16px;
    }

    header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(250, 249, 246, 0.92);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px 32px;
    }

    .logo {
      font-family: var(--serif);
      font-size: 26px;
      font-weight: 600;
      letter-spacing: 0.06em;
    }

    .logo span {
      font-weight: 400;
      font-style: italic;
    }

    nav {
      display: flex;
      gap: 28px;
      font-size: 13px;
      font-weight: 500;
    }

    nav a:hover {
      opacity: 0.65;
    }

    .header-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .pill {
      border: 1px solid var(--text);
      padding: 7px 16px;
      border-radius: 99px;
      font-size: 12px;
      font-weight: 500;
      transition: background 0.2s, color 0.2s;
    }

    .pill:hover {
      background: var(--text);
      color: var(--bg);
    }

    .menu {
      display: none;
      background: none;
      border: none;
      font-size: 22px;
      cursor: pointer;
      color: var(--text);
    }

    /* Buttons & Typography */
    .eyebrow {
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: var(--muted);
      font-weight: 600;
    }

    .btn {
      display: inline-block;
      background: var(--accent);
      color: #ffffff;
      padding: 13px 26px;
      font-size: 13px;
      font-weight: 500;
      border: 1px solid var(--accent);
      cursor: pointer;
      transition: opacity 0.2s;
      font-family: var(--sans);
    }

    .btn:hover {
      opacity: 0.88;
    }

    .btn.outline {
      background: transparent;
      color: var(--text);
    }

    .btn.outline:hover {
      background: var(--surface-alt);
    }

    /* Hero */
    .hero {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 78vh;
      border-bottom: 1px solid var(--border);
    }

    .hero-copy {
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 64px 8%;
    }

    .hero-copy h1 {
      font-family: var(--serif);
      font-size: clamp(46px, 5.5vw, 72px);
      font-weight: 400;
      line-height: 1.02;
      margin: 16px 0 20px;
    }

    .hero-copy p {
      color: var(--muted);
      font-size: 15px;
      max-width: 440px;
      margin-bottom: 32px;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .hero-art {
      position: relative;
      overflow: hidden;
      background: var(--surface-alt);
    }

    .hero-art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .hero-tag {
      position: absolute;
      bottom: 24px;
      right: 24px;
      background: rgba(255, 255, 255, 0.9);
      padding: 8px 16px;
      font-size: 12px;
      letter-spacing: 0.04em;
    }

    /* Ticker */
    .ticker {
      background: var(--surface-alt);
      border-bottom: 1px solid var(--border);
      padding: 12px 16px;
      text-align: center;
      font-size: 11px;
      letter-spacing: 0.14em;
      color: var(--muted);
      overflow: hidden;
      white-space: nowrap;
    }

    .ticker span {
      margin: 0 12px;
    }

    /* Sections */
    section {
      padding: 84px 0;
    }

    .section-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-bottom: 40px;
      flex-wrap: wrap;
    }

    .section-head h2 {
      font-family: var(--serif);
      font-size: clamp(34px, 4vw, 48px);
      font-weight: 400;
      line-height: 1.1;
      margin-top: 8px;
    }

    .section-head p {
      max-width: 400px;
      font-size: 14px;
      color: var(--muted);
    }

    /* Category Grid */
    .category-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .category {
      position: relative;
      display: block;
      aspect-ratio: 3 / 4;
      overflow: hidden;
      background: var(--surface-alt);
    }

    .category img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    .category:hover img {
      transform: scale(1.04);
    }

    .category b {
      position: absolute;
      bottom: 16px;
      left: 16px;
      background: var(--surface);
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 500;
    }

    /* Shop Section */
    .shop {
      background: var(--surface);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 32px;
    }

    .filter {
      background: transparent;
      border: 1px solid var(--border);
      padding: 8px 18px;
      font-size: 13px;
      cursor: pointer;
      font-family: var(--sans);
      color: var(--text);
      transition: all 0.2s;
    }

    .filter.active, .filter:hover {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }

    .product-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    .product {
      border: 1px solid var(--border);
      background: var(--bg);
      display: flex;
      flex-direction: column;
    }

    .product-photo {
      position: relative;
      aspect-ratio: 3 / 4;
      overflow: hidden;
    }

    .product-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .tag {
      position: absolute;
      top: 12px;
      left: 12px;
      background: var(--surface);
      font-size: 11px;
      padding: 4px 10px;
      font-weight: 500;
    }

    .save {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--surface);
      border: 1px solid var(--border);
      cursor: pointer;
      font-size: 16px;
      display: grid;
      place-items: center;
    }

    .product-info {
      padding: 18px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .brand {
      font-size: 11px;
      color: var(--muted);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    .product-info h3 {
      font-family: var(--serif);
      font-size: 22px;
      font-weight: 400;
      margin: 4px 0 8px;
    }

    .product-meta {
      font-size: 12px;
      color: var(--muted);
      margin-bottom: 16px;
      display: flex;
      flex-direction: column;
    }

    .shop-btn {
      margin-top: auto;
      display: inline-block;
      font-size: 12px;
      font-weight: 600;
      padding-top: 12px;
      border-top: 1px solid var(--border);
    }

    .disclosure {
      margin-top: 32px;
      font-size: 12px;
      color: var(--muted);
    }

    /* AI Stylist */
    .stylist-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: center;
    }

    .stylist-grid h2 {
      font-family: var(--serif);
      font-size: clamp(36px, 4vw, 50px);
      font-weight: 400;
      margin: 12px 0 16px;
    }

    .stylist-grid p {
      color: var(--muted);
      font-size: 14px;
      margin-bottom: 24px;
      max-width: 440px;
    }

    .text-link {
      font-size: 13px;
      font-weight: 600;
      border-bottom: 1px solid var(--text);
      padding-bottom: 2px;
    }

    .stylist-panel {
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 32px;
    }

    .field {
      margin-bottom: 16px;
    }

    .field label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      margin-bottom: 6px;
    }

    .field select {
      width: 100%;
      padding: 11px 12px;
      border: 1px solid var(--border);
      background: var(--bg);
      font-family: var(--sans);
      font-size: 13px;
      color: var(--text);
    }

    .result {
      margin-top: 20px;
      padding: 18px;
      background: var(--surface-alt);
      border: 1px solid var(--border);
      font-size: 13px;
      line-height: 1.65;
    }

    .result .shop-btn {
      display: block;
      margin: 12px 0 8px;
      border-top: none;
      padding-top: 0;
    }

    .result small {
      display: block;
      font-size: 11px;
      color: var(--muted);
    }

    /* Wardrobe */
    .wardrobe {
      background: var(--surface-alt);
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }

    .wardrobe-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: center;
    }

    .wardrobe-card {
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 32px;
    }

    .wardrobe-card h3 {
      font-family: var(--serif);
      font-size: 28px;
      font-weight: 400;
      margin: 8px 0 10px;
    }

    .wardrobe-card p {
      font-size: 13px;
      color: var(--muted);
      margin-bottom: 20px;
    }

    .uploadbox {
      border: 1px dashed var(--border);
      padding: 24px;
      text-align: center;
      background: var(--bg);
    }

    .preview {
      max-height: 220px;
      margin-top: 16px;
      border: 1px solid var(--border);
    }

    /* Membership */
    .plans {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .plan {
      background: var(--surface);
      border: 1px solid var(--border);
      padding: 32px;
      display: flex;
      flex-direction: column;
    }

    .plan.featured {
      background: var(--surface-alt);
      border-color: var(--accent);
    }

    .plan h3 {
      font-family: var(--serif);
      font-size: 30px;
      font-weight: 400;
      margin: 8px 0;
    }

    .price {
      font-size: 22px;
      font-weight: 600;
      margin-bottom: 14px;
    }

    .plan p {
      font-size: 13px;
      color: var(--muted);
      margin-bottom: 24px;
      flex: 1;
    }

    /* Footer */
    footer {
      background: var(--accent);
      color: #e6e4dd;
      padding: 56px 0 36px;
    }

    .footer-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 24px;
      padding-bottom: 32px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    }

    .footer-brand {
      font-family: var(--serif);
      font-size: 26px;
      letter-spacing: 0.06em;
    }

    .footer-brand small {
      display: block;
      font-family: var(--sans);
      font-size: 10px;
      letter-spacing: 0.14em;
      opacity: 0.7;
      margin-top: 4px;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      font-size: 13px;
    }

    .fineprint {
      margin-top: 24px;
      font-size: 11px;
      opacity: 0.7;
      line-height: 1.7;
    }

    /* Toast Notice */
    .notice {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: var(--accent);
      color: #fff;
      padding: 12px 20px;
      font-size: 13px;
      z-index: 100;
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }

    /* Responsive */
    @media (max-width: 900px) {
      .hero, .stylist-grid, .wardrobe-grid {
        grid-template-columns: 1fr;
      }
      .hero-art {
        min-height: 420px;
      }
      .category-grid, .product-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .plans {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      header {
        padding: 14px 20px;
      }
      nav {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--bg);
        flex-direction: column;
        padding: 20px;
        border-bottom: 1px solid var(--border);
        gap: 16px;
      }
      nav.open {
        display: flex;
      }
      .menu {
        display: block;
      }
      .category-grid, .product-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>

  <div class="topline">
    A little inspiration. A lot more confidence. &nbsp; — &nbsp; Welcome to STYLEMATE
  </div>

  <header id="top">
    <a class="logo" href="#top">STYLE<span>MATE</span></a>
    <nav id="nav">
      <a href="#discover">Discover</a>
      <a href="#shop">Shop the edit</a>
      <a href="#stylist">AI stylist</a>
      <a href="#wardrobe">My wardrobe</a>
    </nav>
    <div class="header-right">
      <a class="pill" href="#membership">Membership</a>
      <button class="menu" id="menuBtn" aria-label="Open menu" aria-expanded="false">☰</button>
    </div>
  </header>

  <main>
    <section class="hero" style="padding: 0;">
      <div class="hero-copy">
        <div class="eyebrow">Your style, your rules</div>
        <h1>
          Find the look.<br />
          <i>Feel the you.</i>
        </h1>
        <p>
          Discover outfits that feel like you. Explore the latest edits, find your colours and
          get a little help putting it all together.
        </p>
        <div class="actions">
          <a class="btn" href="#shop">Explore the edit</a>
          <a class="btn outline" href="#stylist">Meet your stylist</a>
        </div>
      </div>
      <div class="hero-art">
        <img
          src="https://unsplash.com"
          alt="Fashion editorial street style"
          fetchpriority="high"
        />
        <div class="hero-tag">Style starts with you.</div>
      </div>
    </section>

    <div class="ticker">
      <span>DISCOVER YOUR STYLE</span> ✳ <span>WEAR WHAT FEELS RIGHT</span> ✳
      <span>MAKE EVERYDAY YOUR RUNWAY</span> ✳ <span>DISCOVER YOUR STYLE</span>
    </div>

    <section id="discover">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">The style directory</div>
            <h2>What are you feeling?</h2>
          </div>
          <p>
            Start with a mood. Find pieces and outfit ideas that match the way you want to show up.
          </p>
        </div>
        <div class="category-grid" id="categoryGrid"></div>
      </div>
    </section>

    <section class="shop" id="shop">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">The STYLEMATE edit</div>
            <h2>Pieces worth a look.</h2>
          </div>
          <p>
            A hand-picked collection of looks. Each one opens a store where you can find similar pieces.
          </p>
        </div>
        <div class="filters" id="filters"></div>
        <div class="product-grid" id="products"></div>
        <p class="disclosure">
          Shop links open the stores' own websites in a new tab. STYLEMATE is not connected to
          these stores and does not currently earn a commission from them. If that changes,
          affiliate links will be disclosed clearly here.
        </p>
      </div>
    </section>

    <section class="stylist" id="stylist">
      <div class="wrap stylist-grid">
        <div>
          <div class="eyebrow">Your personal style assistant</div>
          <h2>Not sure what to wear?</h2>
          <p>
            Tell STYLEMATE the occasion and the vibe. Get a quick outfit direction to help you
            put a look together. This V1 generator is a styling demo; photo-based AI analysis
            will be connected in a later production release.
          </p>
          <a class="text-link" href="#wardrobe">Build your wardrobe →</a>
        </div>
        <div class="stylist-panel">
          <div class="eyebrow">Outfit generator · preview</div>
          <div class="field" style="margin-top: 17px;">
            <label for="occasion">What's the occasion?</label>
            <select id="occasion"></select>
          </div>
          <div class="field">
            <label for="vibe">Choose your vibe</label>
            <select id="vibe"></select>
          </div>
          <div class="field">
            <label for="colour">Colour mood</label>
            <select id="colour"></select>
          </div>
          <button class="btn" style="width: 100%;" id="generateBtn">Create my outfit idea</button>
          <div aria-live="polite" id="stylistResult"></div>
        </div>
      </div>
    </section>

    <section id="wardrobe" class="wardrobe">
      <div class="wrap wardrobe-grid">
        <div>
          <div class="eyebrow">Your own style space</div>
          <h2 style="font: normal 46px/1.05 var(--serif); margin: 14px 0;">
            Your wardrobe,<br />
            <i>all in one place.</i>
          </h2>
          <p style="font-size: 13px; line-height: 1.8; color: #68675f; max-width: 430px; margin-bottom: 16px;">
            Start collecting outfit inspiration and keep a simple list of your favourite
            pieces. Your saved items stay in this browser on this device.
          </p>
          <div id="savedList" style="font-size: 12px; line-height: 2; color: #5e6057;"></div>
        </div>
        <div class="wardrobe-card">
          <div>
            <div class="eyebrow">Wardrobe upload · preview</div>
            <h3>Bring your look into the mix.</h3>
            <p>
              Upload a photo to preview it here. This demo does not send your photo to a server
              or analyse it.
            </p>
          </div>
          <div class="uploadbox">
            <input type="file" id="photoInput" accept="image/*" aria-label="Upload an outfit photo" />
            <br />
            <img id="photoPreview" class="preview" style="display: none;" alt="Your uploaded outfit preview" />
          </div>
        </div>
      </div>
    </section>

    <section class="membership" id="membership">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">More style, more you</div>
            <h2>Find your level.</h2>
          </div>
          <p>Start free, or join a paid plan through our secure Payhip checkout.</p>
        </div>
        <div class="plans">
          <div class="plan">
            <div class="eyebrow">Start here</div>
            <h3>Free</h3>
            <div class="price">A$0</div>
            <p>
              Explore style edits, try the outfit idea generator and save inspiration on your device.
            </p>
            <a class="btn outline" href="#shop" style="text-align: center;">Explore free</a>
          </div>
          <div class="plan featured">
            <div class="eyebrow" style="color: #5f6157;">For your everyday</div>
            <h3>Style Plus</h3>
            <div class="price">A$9.99/month</div>
            <p style="color: #4b4d44;">
              Unlimited AI outfit ideas, personalised style boards, wardrobe tools and
              member-only fashion content.
            </p>
            <a class="btn" style="text-align: center;" href="https://payhip.com" target="_blank" rel="noopener noreferrer">
              Join Style Plus
            </a>
          </div>
          <div class="plan">
            <div class="eyebrow">The full experience</div>
            <h3>Style Pro</h3>
            <div class="price">A$19.99/month</div>
            <p>
              Everything in Style Plus plus premium AI styling, wardrobe organisation and
              exclusive recommendations.
            </p>
            <a class="btn outline" style="text-align: center;" href="https://payhip.com" target="_blank" rel="noopener noreferrer">
              Join Style Pro
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="wrap">
      <div class="footer-top">
        <div class="footer-brand">
          STYLEMATE<small>YOUR STYLE. YOUR CONFIDENCE.</small>
        </div>
        <div class="footer-links">
          <a href="#discover">Discover</a>
          <a href="#shop">Shop</a>
          <a href="#stylist">Stylist</a>
          <a href="#membership">Membership</a>
          <a href="mailto:hello@stylemate.example">Contact</a>
        </div>
      </div>
      <div class="fineprint">
        © <span id="year"></span> STYLEMATE. All rights reserved. Shop links lead to
        independent stores; STYLEMATE is not affiliated with them. AI photo analysis and
        accounts have not yet been connected. Affiliate relationships will be disclosed clearly
        where applicable.
      </div>
    </div>
  </footer>

  <div class="notice" id="notice" role="status" style="display: none;"></div>

  <script>
    // Data matching your @/lib/retailers module
    const CATEGORIES = ["Streetwear", "Minimal", "Everyday", "Smart casual"];
    const RETAILERS = {
      Streetwear: { name: "Culture Kings", url: "https://culturekings.com.au" },
      Minimal: { name: "COS", url: "https://cos.com" },
      Everyday: { name: "UNIQLO", url: "https://uniqlo.com" },
      "Smart casual": { name: "Country Road", url: "https://countryroad.com.au" }
    };

    const img = (id) => `https://unsplash.com{id}?auto=format&fit=crop&w=700&q=80`;

    const CATEGORY_IMAGES = {
      Streetwear: { src: img("1523398002811-999ca8dec234"), alt: "Streetwear style" },
      Minimal: { src: img("1483985988355-763728e1935b"), alt: "Minimal fashion" },
      Everyday: { src: img("1490481651871-ab68de25d43d"), alt: "Everyday fashion" },
      "Smart casual": { src: img("1487222477894-8943e31ef7b2"), alt: "Smart casual fashion" }
    };

    const PRODUCTS = [
      {
        name: "Relaxed streetwear look",
        category: "Streetwear",
        tag: "Style pick",
        src: img("1529139574466-a303027c1d8b"),
        alt: "Relaxed streetwear outfit"
      },
      {
        name: "Neutral minimal outfit",
        category: "Minimal",
        tag: "Editor's pick",
        src: img("1539109136881-3be0616acf4b"),
        alt: "Minimal neutral outfit"
      },
      {
        name: "Everyday essentials",
        category: "Everyday",
        tag: "Everyday",
        src: img("1490481651871-ab68de25d43d"),
        alt: "Everyday wardrobe inspiration"
      },
      {
        name: "Smart casual edit",
        category: "Smart casual",
        tag: "New mood",
        src: img("1487222477894-8943e31ef7b2"),
        alt: "Smart casual outfit"
      }
    ];

    const OCCASIONS = ["Everyday", "Going out", "School or uni", "Dinner", "Special event"];
    const VIBES = [
      { value: "Minimal", label: "Clean & minimal", shop: "Minimal" },
      { value: "Streetwear", label: "Streetwear", shop: "Streetwear" },
      { value: "Smart casual", label: "Smart casual", shop: "Smart casual" },
      { value: "Relaxed", label: "Relaxed", shop: "Everyday" }
    ];
    const COLOURS = ["Neutrals", "Black & white", "Earth tones", "Colour pop", "Monochrome"];

    const OUTFITS = {
      Streetwear: "Try relaxed-fit trousers or cargos, a clean graphic tee or hoodie, and fresh sneakers.",
      Minimal: "Build around a well-fitted basic top, straight-leg trousers, simple shoes and one understated accessory.",
      "Smart casual": "Pair tailored trousers with a neat shirt or knit, clean shoes and a simple layer.",
      Relaxed: "Go for comfortable denim or relaxed pants, a simple top and versatile sneakers."
    };

    const PALETTES = {
      Neutrals: "Build with cream, grey, black and soft neutrals.",
      "Black & white": "Keep it crisp with black, white and grey.",
      "Earth tones": "Try olive, cream, tan and chocolate.",
      "Colour pop": "Keep most pieces neutral and add one standout colour.",
      Monochrome: "Use different shades and textures of one colour."
    };

    // State
    const SAVED_KEY = "stylemate_saved";
    let activeFilter = "All";
    let saved = [];
    let noticeTimer;

    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
      if (Array.isArray(stored)) saved = stored.filter((x) => typeof x === "string");
    } catch (e) {}

    // Toast Notification
    function notify(msg) {
      const el = document.getElementById("notice");
      el.textContent = msg;
      el.style.display = "block";
      clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => {
        el.style.display = "none";
      }, 3200);
    }

    // Render Categories
    function renderCategories() {
      const grid = document.getElementById("categoryGrid");
      grid.innerHTML = CATEGORIES.map((c) => `
        <a class="category" href="#shop" data-cat="${c}">
          <img src="${CATEGORY_IMAGES[c].src}" alt="${CATEGORY_IMAGES[c].alt}" loading="lazy" />
          <b>${c}</b>
        </a>
      `).join("");

      grid.querySelectorAll(".category").forEach((link) => {
        link.addEventListener("click", () => {
          activeFilter = link.dataset.cat;
          renderFilters();
          renderProducts();
        });
      });
    }

    // Render Filter Buttons
    function renderFilters() {
      const container = document.getElementById("filters");
      const allCats = ["All", ...CATEGORIES];
      container.innerHTML = allCats.map((c) => `
        <button class="filter ${activeFilter === c ? "active" : ""}" aria-pressed="${activeFilter === c}" data-filter="${c}">
          ${c === "All" ? "All pieces" : c}
        </button>
      `).join("");

      container.querySelectorAll(".filter").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilter = btn.dataset.filter;
          renderFilters();
          renderProducts();
        });
      });
    }

    // Render Products
    function renderProducts() {
      const grid = document.getElementById("products");
      const filtered = PRODUCTS.filter((p) => activeFilter === "All" || p.category === activeFilter);
      
      grid.innerHTML = filtered.map((p) => {
        const shop = RETAILERS[p.category];
        const isSaved = saved.includes(p.name);
        return `
          <article class="product">
            <div class="product-photo">
              <a href="${shop.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.name}: open ${shop.name}">
                <img src="${p.src}" alt="${p.alt}" loading="lazy" />
              </a>
              <span class="tag">${p.tag}</span>
              <button class="save" data-name="${p.name}" aria-label="${isSaved ? "Remove " + p.name : "Save " + p.name}" aria-pressed="${isSaved}">
                ${isSaved ? "♥" : "♡"}
              </button>
            </div>
            <div class="product-info">
              <div class="brand">${p.category} · ${shop.name}</div>
              <h3>${p.name}</h3>
              <div class="product-meta">
                <span>Explore similar pieces</span>
                <span>at ${shop.name}</span>
              </div>
              <a class="shop-btn" href="${shop.url}" target="_blank" rel="noopener noreferrer">
                Explore ${shop.name} ↗
              </a>
            </div>
          </article>
        `;
      }).join("");

      grid.querySelectorAll(".save").forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.name;
          if (saved.includes(name)) {
            saved = saved.filter((x) => x !== name);
            notify("Removed from your saved styles.");
          } else {
            saved = [...saved, name];
            notify("Saved to your style list.");
          }
          localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
          renderProducts();
          renderSavedList();
        });
      });
    }

    // Render Saved List
    function renderSavedList() {
      const list = document.getElementById("savedList");
      list.textContent = saved.length
        ? saved.map((x) => "♥  " + x).join("  ·  ")
        : "No saved pieces yet. Tap a heart on a style you like.";
    }

    // Setup Stylist Dropdowns & Logic
    function initStylist() {
      const occSel = document.getElementById("occasion");
      const vibeSel = document.getElementById("vibe");
      const colSel = document.getElementById("colour");

      occSel.innerHTML = OCCASIONS.map((o) => `<option value="${o}">${o}</option>`).join("");
      vibeSel.innerHTML = VIBES.map((v) => `<option value="${v.value}">${v.label}</option>`).join("");
      colSel.innerHTML = COLOURS.map((c) => `<option value="${c}">${c}</option>`).join("");

      document.getElementById("generateBtn").addEventListener("click", () => {
        const occasion = occSel.value;
        const vibeVal = vibeSel.value;
        const colour = colSel.value;
        const vObj = VIBES.find((x) => x.value === vibeVal);
        const shop = RETAILERS[vObj ? vObj.shop : "Everyday"];

        document.getElementById("stylistResult").innerHTML = `
          <div class="result" style="display: block;">
            <strong>Your ${occasion.toLowerCase()} look</strong><br />
            ${OUTFITS[vibeVal] || ""}<br />
            ${PALETTES[colour] || ""}
            <a class="shop-btn" style="font-family: var(--sans);" href="${shop.url}" target="_blank" rel="noopener noreferrer">
              Shop this look at ${shop.name} ↗
            </a>
            <small>
              Style direction generated in your browser. These are general ideas, not product-specific recommendations.
            </small>
          </div>
        `;
      });
    }

    // Photo Upload Preview
    document.getElementById("photoInput").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      if (!f.type.startsWith("image/")) {
        notify("Please choose an image file.");
        return;
      }
      const preview = document.getElementById("photoPreview");
      preview.src = URL.createObjectURL(f);
      preview.style.display = "inline-block";
      notify("Photo preview loaded on this device.");
    });

    // Mobile Menu Toggle
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("nav");
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen);
      menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Initialize Page
    document.getElementById("year").textContent = new Date().getFullYear();
    renderCategories();
    renderFilters();
    renderProducts();
    renderSavedList();
    initStylist();
  </script>
</body>
</html>
