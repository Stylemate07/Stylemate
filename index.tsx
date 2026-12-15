import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { CATEGORIES, RETAILERS, type Category } from "@/lib/retailers";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85";
const TITLE = "STYLEMATE — Find your look";
const DESCRIPTION =
  "Discover outfits that feel like you. Explore style edits, shop the look at your favourite stores and get outfit ideas.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
  }),
  component: Index,
});

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`;

const CATEGORY_IMAGES: Record<Category, { src: string; alt: string }> = {
  Streetwear: { src: img("1523398002811-999ca8dec234"), alt: "Streetwear style" },
  Minimal: { src: img("1483985988355-763728e1935b"), alt: "Minimal fashion" },
  Everyday: { src: img("1490481651871-ab68de25d43d"), alt: "Everyday fashion" },
  "Smart casual": { src: img("1487222477894-8943e31ef7b2"), alt: "Smart casual fashion" },
};

const PRODUCTS: { name: string; category: Category; tag: string; src: string; alt: string }[] = [
  {
    name: "Relaxed streetwear look",
    category: "Streetwear",
    tag: "Style pick",
    src: img("1529139574466-a303027c1d8b"),
    alt: "Relaxed streetwear outfit",
  },
  {
    name: "Neutral minimal outfit",
    category: "Minimal",
    tag: "Editor's pick",
    src: img("1539109136881-3be0616acf4b"),
    alt: "Minimal neutral outfit",
  },
  {
    name: "Everyday essentials",
    category: "Everyday",
    tag: "Everyday",
    src: img("1490481651871-ab68de25d43d"),
    alt: "Everyday wardrobe inspiration",
  },
  {
    name: "Smart casual edit",
    category: "Smart casual",
    tag: "New mood",
    src: img("1487222477894-8943e31ef7b2"),
    alt: "Smart casual outfit",
  },
];

const OCCASIONS = ["Everyday", "Going out", "School or uni", "Dinner", "Special event"];
const VIBES: { value: string; label: string; shop: Category }[] = [
  { value: "Minimal", label: "Clean & minimal", shop: "Minimal" },
  { value: "Streetwear", label: "Streetwear", shop: "Streetwear" },
  { value: "Smart casual", label: "Smart casual", shop: "Smart casual" },
  { value: "Relaxed", label: "Relaxed", shop: "Everyday" },
];
const COLOURS = ["Neutrals", "Black & white", "Earth tones", "Colour pop", "Monochrome"];

const OUTFITS: Record<string, string> = {
  Streetwear:
    "Try relaxed-fit trousers or cargos, a clean graphic tee or hoodie, and fresh sneakers.",
  Minimal:
    "Build around a well-fitted basic top, straight-leg trousers, simple shoes and one understated accessory.",
  "Smart casual":
    "Pair tailored trousers with a neat shirt or knit, clean shoes and a simple layer.",
  Relaxed: "Go for comfortable denim or relaxed pants, a simple top and versatile sneakers.",
};
const PALETTES: Record<string, string> = {
  Neutrals: "Build with cream, grey, black and soft neutrals.",
  "Black & white": "Keep it crisp with black, white and grey.",
  "Earth tones": "Try olive, cream, tan and chocolate.",
  "Colour pop": "Keep most pieces neutral and add one standout colour.",
  Monochrome: "Use different shades and textures of one colour.",
};

const SAVED_KEY = "stylemate_saved";

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [occasion, setOccasion] = useState("Everyday");
  const [vibe, setVibe] = useState("Minimal");
  const [colour, setColour] = useState("Neutrals");
  const [result, setResult] = useState<{
    occasion: string;
    outfit: string;
    palette: string;
    shop: Category;
  } | null>(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(SAVED_KEY) ?? "[]");
      if (Array.isArray(stored)) setSaved(stored.filter((x) => typeof x === "string"));
    } catch {
      // nothing saved yet
    }
  }, []);

  const notify = (msg: string) => {
    setNotice(msg);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 3200);
  };

  const toggleSave = (name: string) => {
    const next = saved.includes(name) ? saved.filter((x) => x !== name) : [...saved, name];
    setSaved(next);
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    notify(saved.includes(name) ? "Removed from your saved styles." : "Saved to your style list.");
  };

  const generate = () => {
    const v = VIBES.find((x) => x.value === vibe);
    setResult({
      occasion,
      outfit: OUTFITS[vibe] ?? "",
      palette: PALETTES[colour] ?? "",
      shop: v?.shop ?? "Everyday",
    });
  };

  const onPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      notify("Please choose an image file.");
      return;
    }
    setPreview(URL.createObjectURL(f));
    notify("Photo preview loaded on this device.");
  };

  const closeMenu = () => setMenuOpen(false);
  const resultShop = result ? RETAILERS[result.shop] : null;

  return (
    <>
      <div className="topline">
        A little inspiration. A lot more confidence. &nbsp; — &nbsp; Welcome to STYLEMATE
      </div>
      <header id="top">
        <a className="logo" href="#top">
          STYLE<span>MATE</span>
        </a>
        <nav id="nav" className={menuOpen ? "open" : undefined}>
          <a href="#discover" onClick={closeMenu}>
            Discover
          </a>
          <a href="#shop" onClick={closeMenu}>
            Shop the edit
          </a>
          <a href="#stylist" onClick={closeMenu}>
            AI stylist
          </a>
          <a href="#wardrobe" onClick={closeMenu}>
            My wardrobe
          </a>
        </nav>
        <div className="header-right">
          <a className="pill" href="#membership">
            Membership
          </a>
          <button
            className="menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            ☰
          </button>
        </div>
      </header>
      <main>
        <section className="hero" style={{ padding: 0 }}>
          <div className="hero-copy">
            <div className="eyebrow">Your style, your rules</div>
            <h1>
              Find the look.
              <br />
              <i>Feel the you.</i>
            </h1>
            <p>
              Discover outfits that feel like you. Explore the latest edits, find your colours and
              get a little help putting it all together.
            </p>
            <div className="actions">
              <a className="btn" href="#shop">
                Explore the edit
              </a>
              <a className="btn outline" href="#stylist">
                Meet your stylist
              </a>
            </div>
          </div>
          <div className="hero-art">
            <img src={HERO_IMAGE} alt="Fashion editorial street style" fetchPriority="high" />
            <div className="hero-tag">Style starts with you.</div>
          </div>
        </section>
        <div className="ticker">
          <span>DISCOVER YOUR STYLE</span> ✳ <span>WEAR WHAT FEELS RIGHT</span> ✳{" "}
          <span>MAKE EVERYDAY YOUR RUNWAY</span> ✳ <span>DISCOVER YOUR STYLE</span>
        </div>

        <section id="discover">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">The style directory</div>
                <h2>What are you feeling?</h2>
              </div>
              <p>
                Start with a mood. Find pieces and outfit ideas that match the way you want to show
                up.
              </p>
            </div>
            <div className="category-grid">
              {CATEGORIES.map((c) => (
                <a key={c} className="category" href="#shop" onClick={() => setFilter(c)}>
                  <img src={CATEGORY_IMAGES[c].src} alt={CATEGORY_IMAGES[c].alt} loading="lazy" />
                  <b>{c}</b>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="shop" id="shop">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">The STYLEMATE edit</div>
                <h2>Pieces worth a look.</h2>
              </div>
              <p>
                A hand-picked collection of looks. Each one opens a store where you can find
                similar pieces.
              </p>
            </div>
            <div className="filters" id="filters">
              <button
                className={filter === "All" ? "filter active" : "filter"}
                aria-pressed={filter === "All"}
                onClick={() => setFilter("All")}
              >
                All pieces
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  className={filter === c ? "filter active" : "filter"}
                  aria-pressed={filter === c}
                  onClick={() => setFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="product-grid" id="products">
              {PRODUCTS.filter((p) => filter === "All" || p.category === filter).map((p) => {
                const shop = RETAILERS[p.category];
                const isSaved = saved.includes(p.name);
                return (
                  <article className="product" key={p.name}>
                    <div className="product-photo">
                      <a
                        href={shop.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name}: open ${shop.name}`}
                      >
                        <img src={p.src} alt={p.alt} loading="lazy" />
                      </a>
                      <span className="tag">{p.tag}</span>
                      <button
                        className="save"
                        aria-label={isSaved ? `Remove ${p.name}` : `Save ${p.name}`}
                        aria-pressed={isSaved}
                        onClick={() => toggleSave(p.name)}
                      >
                        {isSaved ? "♥" : "♡"}
                      </button>
                    </div>
                    <div className="product-info">
                      <div className="brand">
                        {p.category} · {shop.name}
                      </div>
                      <h3>{p.name}</h3>
                      <div className="product-meta">
                        <span>Explore similar pieces</span>
                        <span>at {shop.name}</span>
                      </div>
                      <a
                        className="shop-btn"
                        href={shop.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Explore {shop.name} ↗
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="disclosure">
              Shop links open the stores' own websites in a new tab. STYLEMATE is not connected to
              these stores and does not currently earn a commission from them. If that changes,
              affiliate links will be disclosed clearly here.
            </p>
          </div>
        </section>

        <section className="stylist" id="stylist">
          <div className="wrap stylist-grid">
            <div>
              <div className="eyebrow">Your personal style assistant</div>
              <h2>Not sure what to wear?</h2>
              <p>
                Tell STYLEMATE the occasion and the vibe. Get a quick outfit direction to help you
                put a look together. This V1 generator is a styling demo; photo-based AI analysis
                will be connected in a later production release.
              </p>
              <a className="text-link" href="#wardrobe">
                Build your wardrobe →
              </a>
            </div>
            <div className="stylist-panel">
              <div className="eyebrow">Outfit generator · preview</div>
              <div className="field" style={{ marginTop: 17 }}>
                <label htmlFor="occasion">What's the occasion?</label>
                <select id="occasion" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  {OCCASIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="vibe">Choose your vibe</label>
                <select id="vibe" value={vibe} onChange={(e) => setVibe(e.target.value)}>
                  {VIBES.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="colour">Colour mood</label>
                <select id="colour" value={colour} onChange={(e) => setColour(e.target.value)}>
                  {COLOURS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <button className="btn" style={{ width: "100%" }} onClick={generate}>
                Create my outfit idea
              </button>
              <div aria-live="polite">
                {result && resultShop && (
                  <div className="result" style={{ display: "block" }}>
                    <strong>Your {result.occasion.toLowerCase()} look</strong>
                    <br />
                    {result.outfit}
                    <br />
                    {result.palette}
                    <a
                      className="shop-btn"
                      style={{ fontFamily: "var(--sans)" }}
                      href={resultShop.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Shop this look at {resultShop.name} ↗
                    </a>
                    <small>
                      Style direction generated in your browser. These are general ideas, not
                      product-specific recommendations.
                    </small>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="wardrobe" className="wardrobe">
          <div className="wrap wardrobe-grid">
            <div>
              <div className="eyebrow">Your own style space</div>
              <h2 style={{ font: "normal 46px/1.05 var(--serif)", margin: "14px 0" }}>
                Your wardrobe,
                <br />
                <i>all in one place.</i>
              </h2>
              <p style={{ fontSize: 13, lineHeight: 1.8, color: "#68675f", maxWidth: 430 }}>
                Start collecting outfit inspiration and keep a simple list of your favourite
                pieces. Your saved items stay in this browser on this device.
              </p>
              <div id="savedList" style={{ fontSize: 12, lineHeight: 2, color: "#5e6057" }}>
                {saved.length
                  ? saved.map((x) => "♥  " + x).join("  ·  ")
                  : "No saved pieces yet. Tap a heart on a style you like."}
              </div>
            </div>
            <div className="wardrobe-card">
              <div>
                <div className="eyebrow">Wardrobe upload · preview</div>
                <h3>Bring your look into the mix.</h3>
                <p>
                  Upload a photo to preview it here. This demo does not send your photo to a server
                  or analyse it.
                </p>
              </div>
              <div className="uploadbox">
                <input
                  type="file"
                  accept="image/*"
                  aria-label="Upload an outfit photo"
                  onChange={onPhoto}
                />
                <br />
                {preview && (
                  <img
                    className="preview"
                    style={{ display: "inline-block" }}
                    src={preview}
                    alt="Your uploaded outfit preview"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="membership" id="membership">
          <div className="wrap">
            <div className="section-head">
              <div>
                <div className="eyebrow">More style, more you</div>
                <h2>Find your level.</h2>
              </div>
              <p>Start free, or join a paid plan through our secure Payhip checkout.</p>
            </div>
            <div className="plans">
              <div className="plan">
                <div className="eyebrow">Start here</div>
                <h3>Free</h3>
                <div className="price">A$0</div>
                <p>
                  Explore style edits, try the outfit idea generator and save inspiration on your
                  device.
                </p>
                <a className="btn outline" href="#shop" style={{ textAlign: "center" }}>
                  Explore free
                </a>
              </div>
              <div className="plan featured">
                <div className="eyebrow" style={{ color: "#5f6157" }}>
                  For your everyday
                </div>
                <h3>Style Plus</h3>
                <div className="price">A$9.99/month</div>
                <p style={{ color: "#4b4d44" }}>
                  Unlimited AI outfit ideas, personalised style boards, wardrobe tools and
                  member-only fashion content.
                </p>
                <a
                  className="btn"
                  style={{ textAlign: "center" }}
                  href="https://payhip.com/b/y7lJ0"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Style Plus
                </a>
              </div>
              <div className="plan">
                <div className="eyebrow">The full experience</div>
                <h3>Style Pro</h3>
                <div className="price">A$19.99/month</div>
                <p>
                  Everything in Style Plus plus premium AI styling, wardrobe organisation and
                  exclusive recommendations.
                </p>
                <a
                  className="btn outline"
                  style={{ textAlign: "center" }}
                  href="https://payhip.com/b/gAF2d"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Style Pro
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-brand">
              STYLEMATE<small>YOUR STYLE. YOUR CONFIDENCE.</small>
            </div>
            <div className="footer-links">
              <a href="#discover">Discover</a>
              <a href="#shop">Shop</a>
              <a href="#stylist">Stylist</a>
              <a href="#membership">Membership</a>
              <a href="mailto:hello@stylemate.example">Contact</a>
            </div>
          </div>
          <div className="fineprint">
            © {new Date().getFullYear()} STYLEMATE. All rights reserved. Shop links lead to
            independent stores; STYLEMATE is not affiliated with them. AI photo analysis and
            accounts have not yet been connected. Affiliate relationships will be disclosed clearly
            where applicable.
          </div>
        </div>
      </footer>
      {notice && (
        <div className="notice" role="status" style={{ display: "block" }}>
          {notice}
        </div>
      )}
    </>
  );
}
