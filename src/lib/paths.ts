import { categories, designs, vendors, Design, Vendor } from "@/data/seed";
export const categoryHref = (id: string) =>
  categories.some((c) => c.id === id)
    ? `/category/${id}/`
    : `/category/view/?id=${encodeURIComponent(id)}`;
export const designHref = (d: Pick<Design, "id" | "slug">) =>
  designs.some((x) => x.slug === d.slug)
    ? `/design/${d.slug}/`
    : `/design/view/?id=${encodeURIComponent(d.id)}`;
export const vendorHref = (v: Pick<Vendor, "id" | "slug">) =>
  vendors.some((x) => x.slug === v.slug)
    ? `/designer/${v.slug}/`
    : `/designer/view/?id=${encodeURIComponent(v.id)}`;
