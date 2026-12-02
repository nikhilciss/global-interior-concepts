"use client";
import { categoryHref, designHref, vendorHref } from "@/lib/paths";
import Link from "./entity-link";
import { Heart, MapPin, Check, MessageCircle } from "lucide-react";
import { Design, Vendor } from "@/data/seed";
import { useStore } from "./provider";
export function DesignCard({ d, index = 0 }: { d: Design; index?: number }) {
  const { s, update, enquire } = useStore();
  const v = s.vendors.find((v) => v.id === d.vendorId);
  const saved = s.saved.includes(d.id);
  if (!v) return null;
  return (
    <article className={`design-card card-${index % 3}`}>
      <div className="card-image">
        <Link href={designHref(d)}>
          <img loading="lazy" src={d.image} alt={d.title} />
        </Link>
        {d.featured && (
          <span className="featured-label">CURATED SELECTION</span>
        )}
        <button
          className={`save-button ${saved ? "saved" : ""}`}
          aria-label={saved ? `Unsave ${d.title}` : `Save ${d.title}`}
          aria-pressed={saved}
          onClick={() =>
            update(
              (x) => ({
                ...x,
                saved: saved
                  ? x.saved.filter((id) => id !== d.id)
                  : [...x.saved, d.id],
              }),
              saved
                ? "Design removed from your collection."
                : "Design saved to your collection.",
            )
          }
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
        </button>
        <Link className="view-overlay" href={designHref(d)}>
          Explore design
        </Link>
      </div>
      <div className="card-meta">
        <span>{s.categories.find((c) => c.id === d.categoryId)?.name}</span>
        <span>{d.style}</span>
      </div>
      <h3>
        <Link href={designHref(d)}>{d.title}</Link>
      </h3>
      <div className="card-studio">
        <Link href={vendorHref(v)}>
          <img src={v.logo} alt="" />
          {v.name}
        </Link>
        <button
          aria-label={`Contact designer for ${d.title}`}
          onClick={() => enquire(d)}
        >
          <MessageCircle size={16} />
        </button>
      </div>
      <p className="card-location">
        <MapPin size={12} />
        {d.location}
      </p>
    </article>
  );
}
export function VendorCard({ v }: { v: Vendor }) {
  const { s, enquire } = useStore();
  return (
    <article className="vendor-card">
      <Link href={vendorHref(v)} className="vendor-cover">
        <img loading="lazy" src={v.cover} alt={`${v.name} portfolio`} />
      </Link>
      <div className="vendor-info">
        <img className="studio-logo" src={v.logo} alt={`${v.name} logo`} />
        <span className="verified">
          <Check size={12} /> VERIFIED STUDIO
        </span>
        <h3>
          <Link href={vendorHref(v)}>{v.name}</Link>
        </h3>
        <p>
          <MapPin size={14} />
          {v.location}
        </p>
        <p className="muted">Residential · Furniture · Bespoke interiors</p>
        {/^v([0-9]+)$/.test(v.id) && (
          <div className="designer-name">
            <img
              className="designer-portrait"
              src={`/images/vendors/portrait-${v.id.slice(1)}.webp`}
              alt={v.contact}
            />
            {v.contact} · Design director
          </div>
        )}
        <div className="vendor-bottom">
          <Link href={vendorHref(v)}>
            {
              s.designs.filter(
                (d) => d.vendorId === v.id && d.status === "approved",
              ).length
            }{" "}
            designs · View studio
          </Link>
          <button
            aria-label={`Contact ${v.name}`}
            onClick={() => enquire(undefined, v)}
          >
            <MessageCircle size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
