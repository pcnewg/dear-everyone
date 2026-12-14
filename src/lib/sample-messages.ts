// src/lib/sample-messages.ts
// Fungsi: DATA CONTOH untuk membuat tampilan sebelum database ada.
// Akan dihapus dan diganti data asli dari database pada Tahap 4 dan 8.

export type SampleMessage = {
  slug: string;
  type: "TEXT" | "VOICE" | "TEXT_VOICE";
  to: string;
  from: string;
  body?: string;
  durationSec?: number;
  publishedAt: string;
};

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    slug: "contoh-1",
    type: "TEXT",
    to: "Ibu",
    from: "Anak yang jarang menelepon",
    body: "Terima kasih sudah selalu menunggu kabar dariku, bahkan saat aku lupa memberi kabar. Aku pulang secepatnya.",
    publishedAt: "12 Des 2026",
  },
  {
    slug: "contoh-2",
    type: "VOICE",
    to: "Teman lama di bangku belakang",
    from: "Anonim",
    durationSec: 42,
    publishedAt: "11 Des 2026",
  },
  {
    slug: "contoh-3",
    type: "TEXT_VOICE",
    to: "Siapa pun yang sedang lelah",
    from: "Seseorang yang pernah di posisimu",
    body: "Tidak apa-apa berjalan pelan. Yang penting kamu tidak berhenti sepenuhnya.",
    durationSec: 28,
    publishedAt: "10 Des 2026",
  },
  {
    slug: "contoh-4",
    type: "TEXT",
    to: "Diriku di sepuluh tahun lalu",
    from: "Aku yang sekarang",
    body: "Kamu akan baik-baik saja. Bukan karena semuanya mudah, tetapi karena kamu belajar bertahan.",
    publishedAt: "9 Des 2026",
  },
];
