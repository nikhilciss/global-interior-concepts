import { Metadata } from "next";
import { categories, designs, vendors } from "@/data/seed";
import { Application } from "@/components/application";
const publicRoutes = [
  "",
  "explore",
  "categories",
  "designers",
  "search",
  "about",
  "how-it-works",
  "contact",
  "faq",
  "privacy-policy",
  "terms-and-conditions",
  "help",
  "login",
  "register",
  "become-a-vendor",
  "design/view",
  "designer/view",
];
const customerRoutes = [
  "dashboard",
  "enquiries",
  "messages",
  "profile",
  "saved",
];
const vendorRoutes = [
  "login",
  "register",
  "dashboard",
  "profile",
  "portfolio",
  "portfolio/add",
  "portfolio/edit/new",
  "enquiries",
  "messages",
  "notifications",
  "settings",
];
const adminRoutes = [
  "login",
  "dashboard",
  "vendors",
  "customers",
  "designs",
  "categories",
  "enquiries",
  "messages",
  "featured",
  "banners",
  "cms",
  "analytics",
  "settings",
];
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...publicRoutes,
    ...categories.map((c) => `category/${c.id}`),
    "category/view",
    ...designs.map((d) => `design/${d.slug}`),
    ...vendors.map((v) => `designer/${v.slug}`),
    ...customerRoutes.map((r) => `customer/${r}`),
    ...vendorRoutes.map((r) => `vendor/${r}`),
    ...designs.map((d) => `vendor/portfolio/edit/${d.id}`),
    ...adminRoutes.map((r) => `admin/${r}`),
  ].map((path) => ({ slug: path ? path.split("/") : [] }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug = [] } = await params;
  const path = slug.join("/");
  const title =
    designs.find((d) => path === `design/${d.slug}`)?.title ||
    vendors.find((v) => path === `designer/${v.slug}`)?.name ||
    categories.find((c) => path === `category/${c.id}`)?.name ||
    slug.at(-1)?.replaceAll("-", " ");
  return {
    title: title ? title.charAt(0).toUpperCase() + title.slice(1) : undefined,
    ...(slug[0] === "admin" || slug[0] === "vendor" || slug[0] === "customer"
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  return <Application path={slug} />;
}
