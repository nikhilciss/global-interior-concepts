"use client";
import { categoryHref, designHref, vendorHref } from "@/lib/paths";
import Link from "./entity-link";
import { useEffect, useState } from "react";
import {
  Search,
  Menu,
  X,
  MessageCircle,
  UserRound,
  ChevronDown,
  Globe2,
  Instagram,
  Linkedin,
  ChevronRight,
} from "lucide-react";
import { useStore } from "./provider";
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand ${dark ? "light" : ""}`}
      aria-label="Global Interior Concepts home"
    >
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M5 39V15L24 5l19 10v24H5Z M12 34V19l12-6 12 6v15H12Z M24 13v21 M5 39l19-5 19 5 M12 19l12 6 12-6"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span>
        GLOBAL INTERIOR<small>CONCEPTS</small>
      </span>
    </Link>
  );
}
export function Header({ home = false }: { home?: boolean }) {
  const { s, ready } = useStore();
  const [scroll, setScroll] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const f = () => setScroll(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`header ${home && !scroll ? "on-hero" : ""}`}>
      <div className="main-nav">
        <Logo />
        <nav className={menu ? "open" : ""} aria-label="Main navigation">
          <Link onClick={() => setMenu(false)} href="/explore">
            Explore Designs
          </Link>
          <Link onClick={() => setMenu(false)} href="/designers">
            Find Designers
          </Link>
          <Link onClick={() => setMenu(false)} href="/about">
            Our Story
          </Link>
          <Link onClick={() => setMenu(false)} href="/contact">
            Contact
          </Link>
        </nav>
        <div className="nav-actions">
          <Link
            href="/search"
            className="icon-button"
            aria-label="Search marketplace"
          >
            <Search size={19} />
          </Link>
          <Link
            href={s.session ? `/${s.session.role}/messages` : "/login"}
            className="icon-button message-link"
            aria-label="Messages"
          >
            <MessageCircle size={19} />
          </Link>
          <Link
            href={s.session ? `/${s.session.role}/dashboard` : "/login"}
            className="account-link"
            aria-label={s.session ? "My account" : "Sign in"}
          >
            <UserRound size={18} />
            <span>{s.session ? "My account" : "Sign in"}</span>
          </Link>
          <Link className="vendor-link" href="/become-a-vendor">
            Become a Vendor
          </Link>
          <button
            className="mobile-menu icon-button"
            disabled={!ready}
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="category-nav">
        <Link href="/explore">All Designs</Link>
        {s.categories
          .filter((c) => c.active)
          .sort((a, b) => a.order - b.order)
          .map((c) => (
            <Link key={c.id} href={categoryHref(c.id)}>
              {c.name}
            </Link>
          ))}
        <Link
          href="/categories"
          className="category-more"
          aria-label="All categories"
        >
          <ChevronRight size={16} />
        </Link>
      </div>
    </header>
  );
}
export function Footer() {
  const { s, update } = useStore();
  return (
    <footer>
      <div className="footer-top">
        <div>
          <Logo dark />
          <p>
            Exceptional spaces begin with inspiration.
            <br />
            Find yours, and the people behind it.
          </p>
          <div className="socials">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <Globe2 size={18} />
          </div>
        </div>
        <div>
          <h4>Discover</h4>
          <Link href="/explore">All designs</Link>
          <Link href="/designers">Our designers</Link>
          <Link href="/categories">Collections & categories</Link>
          <Link href="/how-it-works">How it works</Link>
        </div>
        <div>
          <h4>Be part of GIC</h4>
          <Link href="/become-a-vendor">Become a vendor</Link>
          <Link href="/about">Our story</Link>
          <Link href="/contact">Get in touch</Link>
          <Link href="/help">Help & support</Link>
        </div>
        <div className="newsletter">
          <h4>A little inspiration, occasionally.</h4>
          <p>Thoughtful spaces and new perspectives, in your inbox.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const email = String(new FormData(e.currentTarget).get("email"));
              update(
                (x) => ({
                  ...x,
                  newsletter: Array.from(new Set([...x.newsletter, email])),
                }),
                "You’re on the list. Subscription saved for this demo.",
              );
              e.currentTarget.reset();
            }}
          >
            <input
              aria-label="Newsletter email"
              type="email"
              name="email"
              required
              placeholder="Your email address"
            />
            <button type="submit" aria-label="Subscribe to newsletter">
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {s.settings.name}. All rights reserved.
        </span>
        <div>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-and-conditions">Terms of use</Link>
        </div>
        <span>Thoughtfully connected.</span>
      </div>
    </footer>
  );
}
export function DemoMenu() {
  const [open, setOpen] = useState(false);
  const { login, ready } = useStore();
  return (
    <div className="demo-menu">
      {open && (
        <div className="demo-options">
          <small>LOCAL DEMONSTRATION</small>
          <Link href="/" onClick={() => setOpen(false)}>
            Explore Marketplace
          </Link>
          {(["customer", "vendor", "admin"] as const).map((role) => (
            <button key={role} onClick={() => login(role)}>
              {role.charAt(0).toUpperCase() + role.slice(1)} Demo
            </button>
          ))}
          <p>Fictional accounts. Browser-only data.</p>
        </div>
      )}
      <button
        disabled={!ready}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="demo-dot" /> Demo access <ChevronDown size={14} />
      </button>
    </div>
  );
}
