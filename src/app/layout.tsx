import type { Metadata, Viewport } from "next";
import { Archivo, Geist } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteOrigin } from "@/lib/seo";
import { developerUrl, games, iconPath, productPath } from "@/lib/data";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin || "http://localhost:3000"),
  title: {
    default: "F7 Developer | Free Web Games & Android Apps",
    template: "%s | F7 Developer",
  },
  description:
    "Play free 3D games in your browser. Discover original Android games, apps and web tools by F7 Developer, an independent studio in Indonesia.",
  applicationName: "F7 Developer",
  openGraph: {
    type: "website",
    ...(siteOrigin ? { url: new URL("/", siteOrigin).href } : {}),
    locale: "en_US",
    siteName: "F7 Developer",
    title: "F7 Developer | Free Web Games & Android Apps",
    description: "Independent games. Useful software. Ideas brought to life.",
    images: [
      {
        url: "/images/social.jpg",
        width: 1200,
        height: 630,
        alt: "F7 Developer original dark fantasy studio artwork",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "F7 Developer | Free Web Games & Android Apps",
    images: ["/images/social.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0c0f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${geist.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header
          storeUrl={developerUrl}
          android={games.map((g) => ({
            name: g.name,
            genre: g.genre,
            href: productPath(g),
            image: iconPath(g),
          }))}
        />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
