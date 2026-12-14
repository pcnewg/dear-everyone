// src/components/SiteFooter.tsx
// Fungsi: bagian bawah semua halaman (tautan penting dan hak cipta).
import Link from "next/link";
import { SITE } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-10 text-sm text-taupe">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/tentang" className="hover:text-charcoal">Tentang</Link>
          <Link href="/faq" className="hover:text-charcoal">FAQ</Link>
          {/* Halaman di bawah dibuat di Tahap 10 */}
          <span>Syarat &amp; Ketentuan</span>
          <span>Kebijakan Privasi</span>
        </div>
        <p className="mt-6">
          © {SITE.name}. Pesan yang dipublikasikan dapat dibaca siapa saja.
        </p>
      </div>
    </footer>
  );
}
