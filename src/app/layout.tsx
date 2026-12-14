// src/app/layout.tsx
// Fungsi: kerangka yang membungkus SEMUA halaman (font, header, footer, metadata dasar).
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE } from "@/lib/site";

// Font judul (serif elegan). "variable" dipakai di globals.css.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});

// Font isi (sans-serif bersih dan mudah dibaca)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Metadata dasar untuk mesin pencari dan tampilan saat dibagikan.
// "template" membuat judul halaman lain menjadi "Tentang | Dear Everyone".
export const metadata: Metadata = {
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
