// src/components/MessageCard.tsx
// Fungsi: kartu satu pesan di daftar. Menampilkan penerima, pengirim, isi, dan (jika ada) penanda suara.
// Pemutar audio asli dibuat di Tahap 8; sekarang hanya tampilan.
import type { SampleMessage } from "@/lib/sample-messages";

// Label jenis pesan yang tampil di kartu
const TYPE_LABEL: Record<SampleMessage["type"], string> = {
  TEXT: "Tulisan",
  VOICE: "Suara",
  TEXT_VOICE: "Tulisan + Suara",
};

// Mengubah 42 detik menjadi "0:42"
function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function MessageCard({ message }: { message: SampleMessage }) {
  return (
    <article className="flex flex-col rounded-2xl border border-line bg-paper p-6">
      <div className="flex items-center justify-between text-xs text-taupe">
        <span className="rounded-full bg-sage/15 px-3 py-1 text-sage-dark">
          {TYPE_LABEL[message.type]}
        </span>
        <time>{message.publishedAt}</time>
      </div>

      <h3 className="mt-5 text-2xl">Untuk {message.to}</h3>

      {message.body && (
        <p className="mt-3 text-charcoal/80">{message.body}</p>
      )}

      {message.durationSec && (
        <div className="mt-4 flex items-center gap-3 rounded-full border border-line px-4 py-2 text-sm text-taupe">
          <span aria-hidden>▶</span>
          <span>Pesan suara · {formatDuration(message.durationSec)}</span>
        </div>
      )}

      <p className="mt-auto pt-5 text-sm text-taupe">— {message.from}</p>
    </article>
  );
}
