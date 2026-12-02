import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site-url";
import { Provider } from "@/components/provider";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Global Interior Concepts | A World of Inspired Living",
    template: "%s | Global Interior Concepts",
  },
  description:
    "Discover exceptional interiors, considered furniture and independent design studios. Find inspiration and connect with the people behind extraordinary spaces.",
  openGraph: {
    title: "Global Interior Concepts",
    description: "Extraordinary spaces. Endless inspiration.",
    images: ["/images/hero/living.webp"],
    type: "website",
  },
  icons: { icon: "/icons/favicon.svg" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8f6f1",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
