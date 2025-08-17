import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hologram Portfolio – Chanaka Prasanna",
  description: "Designing intelligent systems with a sci‑fi touch.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Hologram Portfolio – Chanaka Prasanna",
    description: "Designing intelligent systems with a sci‑fi touch.",
    siteName: "Hologram Portfolio",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hologram Portfolio – Chanaka Prasanna",
    description: "Designing intelligent systems with a sci‑fi touch.",
    images: ["/opengraph-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-ink-900`}>
        {children}
        <div className="holo-gradient" aria-hidden />
      </body>
    </html>
  );
}
