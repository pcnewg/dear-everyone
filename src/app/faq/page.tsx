// src/app/faq/page.tsx
// Fungsi: halaman pertanyaan umum (alamat: /faq).
// Memakai elemen <details> bawaan HTML: bisa dibuka-tutup tanpa JavaScript tambahan.
import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

// Daftar pertanyaan. Tambah atau ubah di sini.
const FAQS = [
  { q: "Apakah saya perlu membuat akun?", a: "Tidak. Anda cukup menulis atau merekam pesan, lalu membayar." },
  { q: "Bagaimana cara membayar?", a: "Melalui QRIS. Pindai kode QR dengan e-wallet atau m-banking apa pun yang mendukung QRIS." },
  { q: "Apakah pesan bisa diedit atau dihapus setelah terbit?", a: "Pesan tidak bisa diedit setelah terbit. Jika ada pesan bermasalah, gunakan tombol Laporkan." },
  { q: "Apakah pesan saya benar-benar publik?", a: "Ya. Siapa pun bisa membaca dan mendengarkan pesan yang sudah terbit." },
  { q: "Apakah uang bisa dikembalikan?", a: "Tidak, kecuali pembayaran gagal karena kesalahan sistem atau pesan ditolak oleh admin." },
];

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="text-5xl">Pertanyaan umum</h1>
      <div className="mt-10 divide-y divide-line border-y border-line">
        {FAQS.map((item) => (
          <details key={item.q} className="group py-5">
            <summary className="cursor-pointer list-none text-lg font-medium marker:content-none">
              {item.q}
            </summary>
            <p className="mt-3 text-taupe">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
