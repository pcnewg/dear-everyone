// src/app/tentang/page.tsx
// Fungsi: halaman "Tentang" (alamat: /tentang). Isi masih draf dan bisa diubah kapan saja.
import type { Metadata } from "next";

// Judul tab browser untuk halaman ini (menjadi "Tentang | Dear Everyone")
export const metadata: Metadata = { title: "Tentang" };

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="text-5xl">Tentang Dear Everyone</h1>
      <div className="mt-8 space-y-5 text-lg text-charcoal/80">
        <p>
          Dear Everyone adalah tempat untuk meninggalkan pesan bagi orang lain tanpa perlu membuat
          akun. Tulis, rekam, atau gabungkan keduanya.
        </p>
        <p>
          Setiap pesan dipublikasikan setelah pembayaran melalui QRIS. Biaya kecil ini membantu menjaga
          ruang tetap rapi dan terhindar dari spam.
        </p>
        <p>
          Semua pesan bersifat publik. Mohon tidak menuliskan data pribadi orang lain, ujaran kebencian,
          atau hal yang melanggar hukum.
        </p>
      </div>
    </article>
  );
}
