// src/app/tulis/page.tsx
// Fungsi: halaman PENGISI SEMENTARA untuk /tulis supaya tombol "Tulis Pesan" tidak error.
// Form asli dibuat di Tahap 5 (teks) dan Tahap 6 (suara).
import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";

export const metadata: Metadata = { title: "Tulis Pesan" };

export default function WritePage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <h1 className="text-5xl">Segera hadir</h1>
      <p className="mt-5 text-taupe">Fitur menulis pesan sedang dibangun.</p>
      <div className="mt-8">
        <ButtonLink href="/" variant="ghost">Kembali ke beranda</ButtonLink>
      </div>
    </section>
  );
}
