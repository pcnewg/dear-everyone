// src/app/page.tsx
// Fungsi: Beranda. Berisi hero, cara kerja, pesan terbaru (data contoh), dan harga.
import ButtonLink from "@/components/ButtonLink";
import MessageCard from "@/components/MessageCard";
import { SAMPLE_MESSAGES } from "@/lib/sample-messages";
import { MESSAGE_TYPES, SITE, formatRupiah } from "@/lib/site";

// Langkah-langkah singkat untuk pengunjung baru
const STEPS = [
  { title: "Tulis atau rekam", text: "Pilih jenis pesan, lalu tulis atau rekam suaramu langsung dari browser." },
  { title: "Bayar dengan QRIS", text: "Pindai kode QR dengan e-wallet atau m-banking apa pun." },
  { title: "Pesanmu terbit", text: "Setelah pembayaran terkonfirmasi, pesan langsung bisa dibaca dan didengar." },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* HERO */}
      <section className="py-20 text-center sm:py-28">
        <h1 className="mx-auto max-w-2xl text-5xl sm:text-6xl">{SITE.tagline}</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-taupe">
          Tanpa akun, tanpa ribet. Tulis atau rekam pesanmu untuk seseorang, untuk dirimu sendiri,
          atau untuk siapa pun yang membutuhkannya.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/tulis">Tulis Pesan</ButtonLink>
          <ButtonLink href="#pesan-terbaru" variant="ghost">Baca pesan</ButtonLink>
        </div>
      </section>

      {/* CARA KERJA */}
      <section className="border-t border-line py-16">
        <h2 className="text-center text-3xl">Cara kerja</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.title} className="text-center">
              <span className="font-display text-4xl text-sage-dark">{index + 1}</span>
              <h3 className="mt-2 text-xl">{step.title}</h3>
              <p className="mt-2 text-sm text-taupe">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PESAN TERBARU (data contoh) */}
      <section id="pesan-terbaru" className="border-t border-line py-16">
        <h2 className="text-center text-3xl">Pesan terbaru</h2>
        <p className="mt-3 text-center text-sm text-taupe">
          Contoh tampilan. Pesan asli akan muncul mulai Tahap 8.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SAMPLE_MESSAGES.map((message) => (
            <MessageCard key={message.slug} message={message} />
          ))}
        </div>
      </section>

      {/* HARGA */}
      <section className="border-t border-line py-16">
        <h2 className="text-center text-3xl">Pilih jenis pesan</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {MESSAGE_TYPES.map((type) => (
            <div key={type.key} className="rounded-2xl border border-line bg-paper p-6 text-center">
              <h3 className="text-2xl">{type.label}</h3>
              <p className="mt-2 text-sm text-taupe">{type.description}</p>
              <p className="mt-5 font-display text-3xl text-sage-dark">{formatRupiah(type.price)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
