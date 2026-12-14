// src/components/SiteHeader.tsx
// Fungsi: bagian atas semua halaman (logo, menu, tombol "Tulis Pesan").
// Di layar HP, menu teks disembunyikan (ada di footer) agar header tetap bersih.
import Link from "next/link";
import ButtonLink from "./ButtonLink";
import { SITE } from "@/lib/site";

export default function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <Link href="/" className="font-display text-2xl tracking-tight">
          {SITE.name}
        </Link>

        <nav className="flex items-center gap-6">
          {/* hidden sm:flex = disembunyikan di HP, tampil di layar ≥ 640px */}
          <div className="hidden items-center gap-6 text-sm text-taupe sm:flex">
            <Link href="/tentang" className="hover:text-charcoal">
              Tentang
            </Link>
            <Link href="/faq" className="hover:text-charcoal">
              FAQ
            </Link>
          </div>
          <ButtonLink href="/tulis">Tulis Pesan</ButtonLink>
        </nav>
      </div>
    </header>
  );
}
