"use client";
import { categoryHref, designHref, vendorHref } from "@/lib/paths";
import { useEffect, useState, useMemo } from "react";
import Link from "./entity-link";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  SlidersHorizontal,
  X,
  MapPin,
  Check,
  Maximize2,
  MessageCircle,
  Compass,
  Layers,
  Users,
  MessagesSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import { useStore, Empty, Modal } from "./provider";
import { DesignCard, VendorCard } from "./cards";
import { publicDesigns } from "@/lib/model";
import { Design, Vendor, banners as initialBanners } from "@/data/seed";
const intro = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65 },
};
export function Home() {
  const { s } = useStore();
  const activeBanners = s.banners
    .filter((b) => b.active)
    .sort((a, b) => a.order - b.order);
  const banners = activeBanners.length ? activeBanners : [initialBanners[0]];
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [term, setTerm] = useState("");
  const [cat, setCat] = useState("");
  useEffect(() => {
    if (
      paused ||
      banners.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const t = setInterval(
      () => setSlide((n) => (n + 1) % banners.length),
      7000,
    );
    return () => clearInterval(t);
  }, [paused, banners.length]);
  const b = banners[slide % banners.length];
  const bannerLink = (link: string) =>
    link.startsWith("/category/") ? categoryHref(link.split("/")[2]) : link;
  return (
    <>
      <section className="hero">
        {banners.map((item, i) => (
          <img
            key={item.id}
            className={`hero-image ${i === slide % banners.length ? "active" : ""}`}
            src={item.image}
            alt={
              [
                "Contemporary living space with sculptural furniture and natural materials",
                "Marble kitchen with warm wood cabinetry",
                "Peaceful bedroom with panoramic windows",
                "Architectural hospitality lounge",
                "Contemporary furniture in an elegant interior",
              ][i % 5]
            }
            fetchPriority={i === 0 ? "high" : "auto"}
          />
        ))}
        <div className="hero-shade" />
        <div className="hero-content" key={b?.id}>
          <span className="eyebrow light">A WORLD OF INSPIRED LIVING</span>
          <h1>{b?.heading || "Extraordinary spaces.\nEndless inspiration."}</h1>
          <p>{b?.description}</p>
          <div className="button-row">
            <Link
              href={bannerLink(b?.link || "/explore")}
              className="btn ivory"
            >
              {b?.cta || "Explore designs"}
            </Link>
            <Link href="/designers" className="hero-secondary">
              Find your designer
            </Link>
          </div>
        </div>
        <div className="hero-caption">
          <span>THE ART OF LIVING WELL</span>
          <span>Curated spaces. Exceptional people.</span>
        </div>
        <div className="carousel-controls">
          <span className="slide-number">
            {String(slide + 1).padStart(2, "0")}
            <i>/ {String(banners.length).padStart(2, "0")}</i>
          </span>
          <div className="slide-lines">
            {banners.map((item, i) => (
              <button
                key={item.id}
                className={slide === i ? "active" : ""}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
          <button
            aria-label="Previous slide"
            onClick={() =>
              setSlide((slide - 1 + banners.length) % banners.length)
            }
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => setSlide((slide + 1) % banners.length)}
          >
            <ChevronRight size={18} />
          </button>
          <button
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
        <form className="hero-search" action="/search/">
          <div className="search-intro">
            <Search size={21} />
            <span>What inspires you?</span>
          </div>
          <input
            aria-label="Search designs, styles or studios"
            list="hero-suggestions"
            name="q"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Try ‘warm minimalism’ or ‘marble kitchen’"
          />
          <datalist id="hero-suggestions">
            {[
              ...s.categories.map((c) => c.name),
              ...s.vendors
                .filter((v) => v.status === "approved")
                .map((v) => v.name),
              "Contemporary",
              "Scandinavian",
              "Marble",
              "Oak",
            ].map((text) => (
              <option value={text} key={text} />
            ))}
          </datalist>
          <select
            aria-label="Search category"
            name="category"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            <option value="">All categories</option>
            {s.categories
              .filter((c) => c.active)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
          <button className="btn" type="submit">
            Discover
          </button>
        </form>
      </section>
      <section className="category-section section">
        <motion.div {...intro} className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR INSPIRATION</span>
            <h2>A space for every possibility.</h2>
          </div>
          <Link className="text-link" href="/categories">
            Explore all categories <span>↗</span>
          </Link>
        </motion.div>
        <div className="category-strip">
          {s.categories
            .filter((c) => c.active)
            .sort((a, b) => a.order - b.order)
            .slice(0, 7)
            .map((c, i) => (
              <Link
                href={categoryHref(c.id)}
                key={c.id}
                className="category-tile"
              >
                <div>
                  <img src={c.image} alt={c.name} loading="lazy" />
                </div>
                <h3>{c.name}</h3>
                <span>
                  {publicDesigns(s).filter((d) => d.categoryId === c.id).length}{" "}
                  designs
                </span>
              </Link>
            ))}
        </div>
      </section>
      <section className="discovery section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE DISCOVERY EDIT</span>
            <h2>
              Considered design.
              <br />
              <em>Extraordinary living.</em>
            </h2>
          </div>
          <p>
            A collection of remarkable spaces and objects,
            <br />
            from a world of independent creative minds.
          </p>
        </div>
        <Feed home />
        <div className="section-end">
          <Link className="text-link" href="/explore">
            Discover the complete collection <span>↗</span>
          </Link>
        </div>
      </section>
      <section className="editorial">
        <div className="editorial-image">
          <img
            src="/images/hero/hospitality.webp"
            loading="lazy"
            alt="Sculptural lighting and warm materials in a luxurious contemporary lounge"
          />
          <span className="image-note">
            THE GIC JOURNAL · A CONSIDERED PERSPECTIVE
          </span>
        </div>
        <motion.div {...intro} className="editorial-copy">
          <span className="eyebrow">BEYOND THE BEAUTIFUL</span>
          <h2>
            The art of
            <br />
            <em>living well.</em>
          </h2>
          <p>
            Spaces that tell a story. Materials that invite a touch. Details
            that make a place your own. Discover a collection shaped by
            creativity, craftsmanship and the way we live.
          </p>
          <Link href="/category/living-room" className="text-link">
            Explore modern living <span>↗</span>
          </Link>
        </motion.div>
      </section>
      <section className="section designer-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE PEOPLE BEHIND THE SPACES</span>
            <h2>Meet your next creative partner.</h2>
          </div>
          <Link href="/designers" className="text-link">
            Meet all designers <span>↗</span>
          </Link>
        </div>
        <div className="vendor-grid">
          {s.vendors
            .filter((v) => v.status === "approved")
            .slice(1, 4)
            .map((v) => (
              <VendorCard v={v} key={v.id} />
            ))}
        </div>
      </section>
      <section className="collection-band section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>A new perspective on home.</h2>
          </div>
        </div>
        <div className="collection-grid">
          {[
            ["kitchen", "Timeless kitchens", "kitchen"],
            ["bedroom", "The quiet retreat", "bedroom"],
            ["office", "Space to create", "furniture"],
          ].map(([id, title, image]) => (
            <Link href={categoryHref(id)} key={id}>
              <img
                loading="lazy"
                src={`/images/hero/${image}.webp`}
                alt={title}
              />
              <div>
                <span className="eyebrow light">THE COLLECTION</span>
                <h3>{title}</h3>
                <span>Explore collection ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <HowSteps />
      <section className="vendor-cta">
        <span className="eyebrow light">FOR THE VISIONARIES & THE MAKERS</span>
        <h2>
          Your creativity deserves
          <br />
          <em>a global stage.</em>
        </h2>
        <p>
          Join a community of exceptional designers and furniture brands.
          <br />
          Share your perspective. Make meaningful connections.
        </p>
        <div className="button-row">
          <Link href="/become-a-vendor" className="btn ivory">
            Become a vendor
          </Link>
          <Link href="/designers" className="hero-secondary">
            Explore the community
          </Link>
        </div>
      </section>
    </>
  );
}
export function Feed({
  category,
  home = false,
  vendorId,
  savedOnly = false,
  onSearch,
}: {
  category?: string;
  home?: boolean;
  vendorId?: string;
  savedOnly?: boolean;
  onSearch?: (query: string) => void;
}) {
  const { s } = useStore();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("All Designs");
  const [limit, setLimit] = useState(home ? 6 : 12);
  const [filters, setFilters] = useState(false);
  const [vendor, setVendor] = useState("");
  const [location, setLocation] = useState("");
  const [style, setStyle] = useState("");
  const [material, setMaterial] = useState("");
  const [type, setType] = useState("");
  const [featured, setFeatured] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("q")) {
      setSearch(q.get("q")!);
      onSearch?.(q.get("q")!);
    }
    if (q.get("category")) setType(q.get("category")!);
  }, []);
  const all = publicDesigns(s);
  let data = all.filter(
    (d) =>
      (!category || d.categoryId === category) &&
      (!vendorId || d.vendorId === vendorId) &&
      (!savedOnly || s.saved.includes(d.id)) &&
      (!vendor || d.vendorId === vendor) &&
      (!location || d.location === location) &&
      (!style || d.style === style) &&
      (!material || d.materials.includes(material)) &&
      (!type ||
        (s.categories.some((c) => c.id === type)
          ? d.categoryId === type
          : d.type === type)) &&
      (!featured || d.featured),
  );
  const query = search.toLowerCase();
  data = data.filter((d) =>
    [
      d.title,
      d.style,
      d.location,
      d.materials,
      d.type,
      s.categories.find((c) => c.id === d.categoryId)?.name,
      s.vendors.find((v) => v.id === d.vendorId)?.name,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query),
  );
  if (sort === "Featured") data = data.filter((d) => d.featured);
  if (sort === "Latest")
    data.sort((a, b) => b.created.localeCompare(a.created));
  if (sort === "Popular") data.sort((a, b) => b.views - a.views);
  if (sort === "Name A–Z") data.sort((a, b) => a.title.localeCompare(b.title));
  if (home && sort === "All Designs")
    data.sort((a, b) => {
      const order = [
        "d36",
        "d1",
        "d41",
        "d16",
        "d26",
        "d6",
        "d48",
        "d56",
        "d66",
      ];
      return (
        (order.indexOf(a.id) < 0 ? 99 : order.indexOf(a.id)) -
        (order.indexOf(b.id) < 0 ? 99 : order.indexOf(b.id))
      );
    });
  const clear = () => {
    setSearch("");
    onSearch?.("");
    setVendor("");
    setLocation("");
    setStyle("");
    setMaterial("");
    setType("");
    setFeatured(false);
    setSort("All Designs");
  };
  return (
    <>
      <div className="feed-toolbar">
        <div className="feed-tabs">
          {["All Designs", "Latest", "Popular", "Featured"].map((t) => (
            <button
              key={t}
              className={sort === t ? "active" : ""}
              onClick={() => {
                setSort(t);
                setLimit(home ? 6 : 12);
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="feed-actions">
          {!home && (
            <label className="search-field">
              <Search size={17} />
              <input
                aria-label="Search designs"
                list="design-suggestions"
                placeholder="Search designs…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  onSearch?.(e.target.value);
                  setLimit(12);
                }}
              />
            </label>
          )}
          <datalist id="design-suggestions">
            {[
              ...s.categories.map((c) => c.name),
              ...s.vendors
                .filter((v) => v.status === "approved")
                .map((v) => v.name),
              ...s.designs.slice(0, 10).map((d) => d.title),
            ].map((text) => (
              <option value={text} key={text} />
            ))}
          </datalist>
          <button
            className={`filter-button ${filters ? "active" : ""}`}
            onClick={() => setFilters(!filters)}
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>
      </div>
      {filters && (
        <div className="filters">
          <select
            aria-label="Filter by designer"
            value={vendor}
            onChange={(e) => setVendor(e.target.value)}
          >
            <option value="">All designers</option>
            {s.vendors
              .filter((v) => v.status === "approved")
              .map((v) => (
                <option value={v.id} key={v.id}>
                  {v.name}
                </option>
              ))}
          </select>
          <select
            aria-label="Filter by location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All locations</option>
            {Array.from(new Set(all.map((d) => d.location))).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <select
            aria-label="Filter by style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
          >
            <option value="">All styles</option>
            {Array.from(new Set(all.map((d) => d.style))).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <select
            aria-label="Filter by material"
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
          >
            <option value="">All materials</option>
            {["oak", "marble", "Walnut", "Travertine", "linen", "bronze"].map(
              (v) => (
                <option key={v}>{v}</option>
              ),
            )}
          </select>
          <select
            aria-label="Filter by type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All types & categories</option>
            <option>Interior project</option>
            <option>Furniture collection</option>
            {s.categories
              .filter((c) => c.active)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
          <select
            aria-label="Sort designs"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {["All Designs", "Latest", "Popular", "Featured", "Name A–Z"].map(
              (t) => (
                <option key={t}>{t}</option>
              ),
            )}
          </select>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
            />
            Featured only
          </label>
          <button className="text-link" onClick={clear}>
            Clear filters
          </button>
        </div>
      )}
      {!home && (
        <p className="result-count">
          {data.length} considered designs{query && ` for “${search}”`}
        </p>
      )}
      {data.length ? (
        <div className="design-grid">
          {data.slice(0, limit).map((d, i) => (
            <DesignCard key={d.id} d={d} index={i} />
          ))}
        </div>
      ) : (
        <Empty
          title="A fresh perspective awaits."
          text="No designs match these filters. Try another material, studio or location."
        />
      )}
      {limit < data.length && (
        <div className="load-more">
          <button className="btn outline" onClick={() => setLimit(limit + 6)}>
            Discover more designs <span>({data.length - limit})</span>
          </button>
        </div>
      )}
    </>
  );
}
export function Explore({
  category,
  search = false,
}: {
  category?: string;
  search?: boolean;
}) {
  const { s } = useStore();
  const [query, setQuery] = useState("");
  const c = s.categories.find((c) => c.id === category);
  return (
    <>
      <section className={`page-intro ${c ? "category-intro" : ""}`}>
        {c && <img src={c.image} alt={c.name} />}
        <div>
          <p className="breadcrumb">
            <Link href="/">Home</Link> /{" "}
            <Link href="/categories">Discover</Link>
            {c && ` / ${c.name}`}
          </p>
          <span className={`eyebrow ${c ? "light" : ""}`}>
            {search ? "FIND YOUR PERSPECTIVE" : "A WORLD OF POSSIBILITY"}
          </span>
          <h1>
            {c?.name ||
              (search ? "Inspired by you." : "Discover extraordinary.")}
          </h1>
          <p>
            {c?.description ||
              "Exceptional interiors, considered objects and fresh perspectives from independent studios around the world."}
          </p>
        </div>
      </section>
      <section className="section explore-section">
        <Feed category={category} onSearch={setQuery} />
        {search && <SearchMatches q={query} />}
      </section>
    </>
  );
}
function SearchMatches({ q }: { q: string }) {
  const { s } = useStore();
  const vs = s.vendors.filter(
    (v) =>
      v.status === "approved" &&
      [v.name, v.location, v.description]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()),
  );
  return (
    <div className="search-matches">
      <h2>Studios to discover</h2>
      <div className="vendor-grid">
        {vs.slice(0, 6).map((v) => (
          <VendorCard key={v.id} v={v} />
        ))}
      </div>
      <h3>Browse categories</h3>
      <div className="tag-list">
        {s.categories
          .filter(
            (c) => c.active && c.name.toLowerCase().includes(q.toLowerCase()),
          )
          .map((c) => (
            <Link key={c.id} href={categoryHref(c.id)}>
              {c.name}
            </Link>
          ))}
      </div>
    </div>
  );
}
export function Categories() {
  const { s } = useStore();
  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">A DIFFERENT KIND OF DISCOVERY</span>
        <h1>
          Every room.
          <br />
          <em>Every possibility.</em>
        </h1>
        <p>
          From the first idea to the finishing detail. Find inspiration for the
          way you live.
        </p>
      </section>
      <section className="section category-grid">
        {s.categories
          .filter((c) => c.active)
          .sort((a, b) => a.order - b.order)
          .map((c) => (
            <Link href={categoryHref(c.id)} key={c.id}>
              <img src={c.image} alt={c.name} loading="lazy" />
              <div>
                <h2>{c.name}</h2>
                <span>
                  {publicDesigns(s).filter((d) => d.categoryId === c.id).length}{" "}
                  designs · Explore collection
                </span>
              </div>
            </Link>
          ))}
      </section>
    </>
  );
}
export function Designers() {
  const { s } = useStore();
  const [q, setQ] = useState("");
  const [location, setLocation] = useState("");
  const [cat, setCat] = useState("");
  const vendors = s.vendors.filter(
    (v) =>
      v.status === "approved" &&
      [v.name, v.description, v.location]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase()) &&
      (!location || v.location === location) &&
      (!cat ||
        v.categories.includes(cat) ||
        s.designs.some((d) => d.vendorId === v.id && d.categoryId === cat)),
  );
  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">EXCEPTIONAL SPACES START WITH PEOPLE</span>
        <h1>Find your creative connection.</h1>
        <p>
          Independent perspectives. Shared passion. Meet the studios and makers
          bringing remarkable spaces to life.
        </p>
      </section>
      <section className="section">
        <div className="directory-filters">
          <label className="search-field">
            <Search size={18} />
            <input
              placeholder="Search designers or studios"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search designers"
            />
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            aria-label="Designer location"
          >
            <option value="">All locations</option>
            {Array.from(new Set(s.vendors.map((v) => v.location))).map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            aria-label="Designer specialization"
          >
            <option value="">All specializations</option>
            {s.categories
              .filter((c) => c.active)
              .map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
        </div>
        <p className="result-count">{vendors.length} exceptional studios</p>
        <div className="vendor-grid">
          {vendors.map((v) => (
            <VendorCard key={v.id} v={v} />
          ))}
        </div>
        {!vendors.length && <Empty />}
      </section>
    </>
  );
}
export function DesignDetail({ slug }: { slug: string }) {
  const { s, ready, enquire } = useStore();
  const [id, setId] = useState("");
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  useEffect(
    () => setId(new URLSearchParams(window.location.search).get("id") || ""),
    [],
  );
  const d = s.designs.find((d) => (id ? d.id === id : d.slug === slug));
  const canPreview =
    s.session?.role === "admin" ||
    (s.session?.role === "vendor" && s.session.id === d?.vendorId);
  const v = s.vendors.find((v) => v.id === d?.vendorId);
  if (!ready) return <div className="loading">Opening the collection…</div>;
  if (!d || !v || (!canPreview && !publicDesigns(s).some((x) => x.id === d.id)))
    return (
      <section className="section">
        <Empty
          title="This design is currently unavailable."
          text="The studio may be refining this collection. Explore more approved designs."
        />
        <Link className="btn" href="/explore">
          Explore designs
        </Link>
      </section>
    );
  const gallery = [d.image, ...d.gallery.filter((src) => src !== d.image)];
  return (
    <>
      <section className="project-heading section">
        <p className="breadcrumb">
          <Link href="/">Home</Link> /{" "}
          <Link href={categoryHref(d.categoryId)}>
            {s.categories.find((c) => c.id === d.categoryId)?.name}
          </Link>{" "}
          / {d.title}
        </p>
        <div>
          <div>
            <span className="eyebrow">
              {d.style} · {d.location}
            </span>
            <h1>{d.title}</h1>
          </div>
          <button className="btn" onClick={() => enquire(d)}>
            Contact designer
          </button>
        </div>
        {d.status !== "approved" && (
          <p className="preview-note">Private preview · {d.status}</p>
        )}
      </section>
      <div className="project-gallery">
        <button
          onClick={() => setLightbox(true)}
          className="gallery-main"
          aria-label="Open full-screen image"
        >
          <img
            src={gallery[index % gallery.length]}
            alt={`${d.title} collection view ${index + 1}`}
          />
          <span>
            <Maximize2 size={19} /> View full screen
          </span>
        </button>
        <div className="gallery-thumbs">
          {gallery.map((src, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`View collection image ${i + 1}`}
              className={i === index ? "active" : ""}
            >
              <img src={src} alt={`${d.title} collection detail ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
      <section className="section project-info">
        <div>
          <span className="eyebrow">A CONSIDERED PERSPECTIVE</span>
          <h2>Made for the way you live.</h2>
          <p className="description">{d.description}</p>
          <div className="spec-grid">
            {[
              ["Style", d.style],
              ["Materials", d.materials],
              ["Finishes", d.finishes],
              ["Dimensions", d.dimensions],
              ["Specifications", d.specifications],
              ["Project type", d.type],
            ].map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <p>{v}</p>
              </div>
            ))}
          </div>
          <h3>Project highlights</h3>
          <ul className="highlights">
            <li>Thoughtful proportions and natural light</li>
            <li>Responsibly selected materials and tactile finishes</li>
            <li>Bespoke detailing, tailored to your space</li>
          </ul>
        </div>
        <aside className="studio-contact">
          <img src={v.logo} alt={`${v.name} logo`} />
          <span className="verified">
            <Check size={12} /> VERIFIED STUDIO
          </span>
          <h3>{v.name}</h3>
          <p>
            <MapPin size={14} />
            {v.location}
          </p>
          <p>
            Discuss your vision, explore bespoke options, and bring your next
            space to life.
          </p>
          <button className="btn full" onClick={() => enquire(d)}>
            Request a quote
          </button>
          <button className="btn outline full" onClick={() => enquire(d)}>
            Send enquiry
          </button>
          <Link className="text-link" href={vendorHref(v)}>
            View studio profile ↗
          </Link>
        </aside>
      </section>
      <section className="section">
        <div className="section-heading">
          <h2>A shared point of view.</h2>
          <Link href={categoryHref(d.categoryId)} className="text-link">
            More in this collection ↗
          </Link>
        </div>
        <div className="design-grid">
          {publicDesigns(s)
            .filter((x) => x.categoryId === d.categoryId && x.id !== d.id)
            .slice(0, 3)
            .map((d, i) => (
              <DesignCard key={d.id} d={d} index={i} />
            ))}
        </div>
        <h2 className="subsection-title">More from {v.name}</h2>
        <div className="design-grid">
          {publicDesigns(s)
            .filter((x) => x.vendorId === v.id && x.id !== d.id)
            .slice(0, 3)
            .map((d, i) => (
              <DesignCard key={d.id} d={d} index={i} />
            ))}
        </div>
      </section>
      <div className="mobile-enquiry">
        <span>{d.title}</span>
        <button className="btn" onClick={() => enquire(d)}>
          Send enquiry
        </button>
      </div>
      {lightbox && (
        <Modal title={d.title} wide onClose={() => setLightbox(false)}>
          <div className="lightbox">
            <button
              aria-label="Previous image"
              onClick={() =>
                setIndex((index - 1 + gallery.length) % gallery.length)
              }
            >
              <ChevronLeft />
            </button>
            <img
              src={gallery[index % gallery.length]}
              alt={`${d.title}, view ${index + 1}`}
            />
            <button
              aria-label="Next image"
              onClick={() => setIndex((index + 1) % gallery.length)}
            >
              <ChevronRight />
            </button>
          </div>
          <p className="muted center">
            Collection image {index + 1} of {gallery.length}
          </p>
        </Modal>
      )}
    </>
  );
}
export function DesignerDetail({ slug }: { slug: string }) {
  const { s, ready, enquire } = useStore();
  const [id, setId] = useState("");
  const [tab, setTab] = useState("Overview");
  useEffect(
    () => setId(new URLSearchParams(window.location.search).get("id") || ""),
    [],
  );
  const v = s.vendors.find((v) => (id ? v.id === id : v.slug === slug));
  if (!ready) return <div className="loading">Opening studio…</div>;
  if (!v || v.status !== "approved")
    return (
      <section className="section">
        <Empty title="This studio is currently unavailable." />
        <Link href="/designers" className="btn">
          Find designers
        </Link>
      </section>
    );
  return (
    <>
      <section className="studio-hero">
        <img src={v.cover} alt={`${v.name} portfolio cover`} />
      </section>
      <section className="section studio-header">
        <img
          className="studio-logo large"
          src={v.logo}
          alt={`${v.name} logo`}
        />
        <div>
          <span className="verified">
            <Check size={13} /> VERIFIED STUDIO
          </span>
          <h1>{v.name}</h1>
          <p>
            <MapPin size={15} />
            {v.location} · {v.areas}
          </p>
        </div>
        <button className="btn" onClick={() => enquire(undefined, v)}>
          Contact designer
        </button>
      </section>
      <section className="section studio-body">
        <div className="feed-tabs">
          {[
            "Overview",
            "Portfolio",
            "Furniture Collections",
            "Services",
            "Contact",
          ].map((t) => (
            <button
              className={tab === t ? "active" : ""}
              key={t}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>
        {tab === "Overview" && (
          <div className="studio-overview">
            <div>
              <span className="eyebrow">THE STUDIO</span>
              <h2>
                A distinct perspective.
                <br />A personal approach.
              </h2>
              <p className="description">{v.description}</p>
              {/^v([0-9]+)$/.test(v.id) && (
                <div className="studio-designer">
                  <img
                    src={`/images/vendors/portrait-${v.id.slice(1)}.webp`}
                    alt={v.contact}
                  />
                  <div>
                    <strong>{v.contact}</strong>
                    <small>Design director · {v.name}</small>
                  </div>
                </div>
              )}
              <div className="tag-list">
                {v.categories.map((id) => (
                  <Link key={id} href={categoryHref(id)}>
                    {s.categories.find((c) => c.id === id)?.name || id}
                  </Link>
                ))}
              </div>
            </div>
            <aside>
              <h3>At a glance</h3>
              <p>Based in {v.location}</p>
              <p>{v.areas}</p>
              <p>
                {publicDesigns(s).filter((d) => d.vendorId === v.id).length}{" "}
                published designs
              </p>
              <button className="text-link" onClick={() => setTab("Portfolio")}>
                Explore the portfolio ↗
              </button>
            </aside>
          </div>
        )}
        {(tab === "Portfolio" || tab === "Overview") && (
          <Feed vendorId={v.id} />
        )}
        {tab === "Furniture Collections" && (
          <div className="design-grid">
            {publicDesigns(s)
              .filter(
                (d) => d.vendorId === v.id && d.type === "Furniture collection",
              )
              .map((d, i) => (
                <DesignCard d={d} key={d.id} index={i} />
              ))}
          </div>
        )}
        {tab === "Services" && (
          <div className="service-grid">
            {[
              "Interior architecture",
              "Bespoke furniture",
              "Material & finish consultation",
              "Full-service project design",
            ].map((t) => (
              <div key={t}>
                <Layers />
                <h3>{t}</h3>
                <p>
                  From initial brief to refined details, our studio works with
                  you to create a considered solution.
                </p>
                <button
                  className="text-link"
                  onClick={() => enquire(undefined, v)}
                >
                  Discuss your project
                </button>
              </div>
            ))}
          </div>
        )}
        {tab === "Contact" && (
          <div className="studio-overview">
            <div>
              <h2>Begin a conversation.</h2>
              <p>
                {v.contact} · {v.email}
              </p>
              <p>{v.phone}</p>
              <p>{v.location}</p>
              <p>{v.areas}</p>
              <button className="btn" onClick={() => enquire(undefined, v)}>
                Send enquiry
              </button>
            </div>
            <p className="muted">
              All studios and contact details in this marketplace are fictional
              demonstration records.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
export function HowSteps() {
  return (
    <section className="section how-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">FROM INSPIRATION TO CONNECTION</span>
          <h2>Your vision. Their expertise.</h2>
        </div>
        <Link href="/how-it-works" className="text-link">
          How it works ↗
        </Link>
      </div>
      <div className="steps">
        {[
          [
            Compass,
            "Discover your inspiration",
            "Explore extraordinary spaces and find your own point of view.",
          ],
          [
            Layers,
            "Look a little closer",
            "Discover the details, materials and ideas behind every design.",
          ],
          [
            Users,
            "Find your creative partner",
            "Meet the talented people who share your design perspective.",
          ],
          [
            MessagesSquare,
            "Start a conversation",
            "Connect directly and begin bringing your vision to life.",
          ],
        ].map(([Icon, title, text], i) => {
          const I = Icon as typeof Compass;
          return (
            <div key={i}>
              <I size={26} strokeWidth={1} />
              <h3>{title as string}</h3>
              <p>{text as string}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
