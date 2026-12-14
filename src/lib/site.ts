// src/lib/site.ts
// Fungsi: satu tempat untuk data dasar situs (nama, deskripsi, harga).
// Dipakai banyak halaman supaya jika ada perubahan, cukup ubah di sini.

export const SITE = {
  name: "Dear Everyone",
  tagline: "Tinggalkan pesan untuk siapa saja.",
  description:
    "Platform pesan publik: tulis, rekam, dan titipkan pesan untuk siapa pun tanpa perlu akun.",
} as const;

// Jenis pesan dan harganya (dalam rupiah). Harga final tetap dihitung di server pada Tahap 7.
export const MESSAGE_TYPES = [
  {
    key: "TEXT",
    label: "Text Note",
    description: "Pesan tulisan, hingga 1.000 karakter.",
    price: 5000,
  },
  {
    key: "VOICE",
    label: "Voice Note",
    description: "Rekaman suara, hingga 60 detik.",
    price: 5000,
  },
  {
    key: "TEXT_VOICE",
    label: "Text + Voice",
    description: "Tulisan sekaligus suara.",
    price: 5000,
  },
] as const;

// Mengubah angka 5000 menjadi teks "Rp5.000" (format Indonesia).
export function formatRupiah(amount: number): string {
  return "Rp" + amount.toLocaleString("id-ID");
}
