# PROJECT_CONTEXT.md — Dear Everyone

> Dokumen ini adalah "ingatan proyek". Setiap tahap baru WAJIB membaca dokumen ini dulu, lalu memperbaruinya di akhir tahap.
> Status saat ini: **Tahap 1 selesai dan disetujui. Tahap 2 (persiapan alat dan proyek kosong) sedang dikerjakan — menunggu hasil uji dari pemilik proyek.**

---

## 1. Ringkasan Proyek

**Dear Everyone** (nama sementara) adalah website publik tempat siapa saja bisa meninggalkan pesan untuk orang lain **tanpa membuat akun**.

| Jenis pesan | Isi |
|---|---|
| Text Note | Pesan tulisan |
| Voice Note | Rekaman suara (direkam langsung di browser) |
| Text + Voice | Tulisan sekaligus suara |

Aturan bisnis utama:
1. Pengirim **wajib membayar via QRIS** sebelum pesan tampil.
2. Setelah pembayaran terkonfirmasi, pesan **dipublikasikan** dan bisa dibaca/didengar semua pengunjung.
3. Tidak ada akun pengguna. Hanya ada **akun admin** (pemilik) untuk moderasi.

Gaya desain: elegant minimalist. Warna cream, putih, charcoal, taupe, sage green. Banyak ruang kosong, tidak ramai, responsif desktop dan HP.

---

## 2. Analisis Kebutuhan

### 2.1 Kebutuhan fungsional (apa yang bisa dilakukan sistem)
- F1. Pengunjung membaca daftar pesan (terbaru, bisa di-scroll/halaman berikutnya).
- F2. Pengunjung membuka satu pesan dan mendengarkan audionya.
- F3. Pengirim menulis pesan (teks), merekam suara, atau keduanya.
- F4. Pengirim bisa **mendengarkan ulang** rekamannya sebelum membayar, dan merekam ulang.
- F5. Pengirim membayar lewat QRIS (menampilkan kode QR di layar).
- F6. Sistem mendeteksi pembayaran berhasil secara otomatis lalu mempublikasikan pesan.
- F7. Pengunjung bisa **melaporkan** pesan bermasalah.
- F8. Admin bisa login, melihat laporan, dan menyembunyikan/menghapus pesan.
- F9. Halaman statis: Beranda, Tentang, Cara Kerja/FAQ, Syarat & Ketentuan, Kebijakan Privasi, Kontak.

### 2.2 Kebutuhan non-fungsional (kualitas sistem)
- Biaya murah, arsitektur sederhana, bisa dipelihara oleh satu orang pemula.
- Aman: pembayaran tidak bisa dipalsukan, konten tidak bisa disusupi kode berbahaya.
- Cepat dibuka di HP dan koneksi biasa.
- Ramah mesin pencari (SEO) dengan tetap melindungi privasi.
- Cocok dengan hukum Indonesia (lihat bagian Risiko).

### 2.3 Hal yang SENGAJA tidak dibuat (supaya tidak rumit)
Akun pengguna, komentar/like, pencarian canggih, edit pesan setelah publish, aplikasi mobile, multi-bahasa, notifikasi email, langganan. Bisa ditambah setelah versi pertama jalan (lihat bagian Fitur Masa Depan).

---

## 3. Keputusan Teknologi (dan alasannya)

| Bagian | Pilihan | Alasan singkat |
|---|---|---|
| Framework | **Next.js (App Router)** + **TypeScript** | Satu proyek untuk tampilan (frontend) dan server (backend). TypeScript membantu mencegah salah ketik/tipe data. |
| Tampilan | **Tailwind CSS** | Styling cepat tanpa file CSS besar; cocok untuk desain minimalis konsisten. |
| Database | **PostgreSQL** di **Neon** (paket gratis dulu) | Postgres standar industri; Neon gratis untuk awal dan tidak perlu install di komputer. |
| ORM | **Prisma** | Menulis query database dengan TypeScript yang aman dan mudah dibaca pemula. |
| Pembayaran | **Midtrans (Core API, metode QRIS)** — rekomendasi | Dokumentasi bagus, ada Sandbox (mode uji coba) dan simulator pembayaran QRIS. Xendit sebagai alternatif; struktur kode dibuat agar penyedia bisa diganti. **Menunggu keputusan Anda.** |
| Penyimpanan audio | **Cloudflare R2** | Kompatibel S3, gratis 10 GB, **tanpa biaya bandwidth keluar** (penting karena audio sering diputar). |
| Validasi data | **Zod** | Memeriksa input form/API (panjang teks, tipe, dll). |
| Anti-bot | **Cloudflare Turnstile** | CAPTCHA gratis dan tidak mengganggu. |
| Batas permintaan | **Upstash Redis (paket gratis)** atau tabel database sederhana | Mencegah spam dan serangan. Dipilih final di Tahap 10. |
| Login admin | **Auth.js (NextAuth)** dengan email + password, atau cukup satu akun admin | Hanya untuk admin; dipilih final di Tahap 9. |
| Hosting | Pengembangan: laptop + **Vercel Hobby (gratis)**. Rilis publik: **Vercel Pro** *atau* VPS murah | Penting: paket gratis Vercel **tidak boleh untuk situs komersial**. Keputusan hosting final di Tahap 11. |

### Mengapa bukan teknologi lain?
- **Tidak memakai backend terpisah** (misal Express/NestJS): Next.js sudah punya "Route Handler" (API di dalam proyek yang sama). Lebih sedikit bagian = lebih sedikit masalah.
- **Tidak memakai microservices/Docker/Kubernetes**: terlalu rumit untuk skala awal.
- **Tidak menyimpan audio di database**: file audio besar, membuat database lambat dan mahal. Database hanya menyimpan *alamat* file.

---

## 4. Arsitektur Sistem

```
Pengunjung / Pengirim (browser di HP atau laptop)
        │
        ▼
┌─────────────────────────────────────────────┐
│  Next.js (satu proyek)                      │
│  ├─ Halaman (frontend, React + Tailwind)    │
│  └─ API Route Handlers (backend)            │
└───────┬───────────────┬───────────────┬─────┘
        │               │               │
        ▼               ▼               ▼
   PostgreSQL      Cloudflare R2     Midtrans
   (Prisma)        (file audio)      (QRIS + webhook)
```

Penjelasan istilah:
- **Frontend**: bagian yang dilihat pengguna di browser.
- **Backend**: bagian di server yang menyimpan data, mengecek pembayaran, dsb. Pengguna tidak melihatnya langsung.
- **API**: "pintu layanan" di server; frontend mengirim permintaan ke API (misal "simpan pesan ini").
- **Webhook**: Midtrans yang "menelepon balik" server kita saat pembayaran berhasil. Kita tidak perlu terus-menerus bertanya.

### Pembagian tanggung jawab
- **Browser** merekam suara (fitur bawaan browser `MediaRecorder`), mengunggah langsung ke R2.
- **Server Next.js** memegang semua rahasia (kunci Midtrans, kunci R2, database) dan semua keputusan penting (apakah sudah bayar? boleh publish?). **Browser tidak pernah dipercaya** untuk urusan uang.
- **Database** menyimpan data pesan dan pembayaran.

---

## 5. Struktur Database

Istilah: **tabel** = seperti sheet Excel; **kolom** = judul kolom; **baris** = satu data; **enum** = daftar pilihan tetap; **index** = "daftar isi" agar pencarian cepat.

### 5.1 Enum (pilihan tetap)
- `MessageType`: `TEXT`, `VOICE`, `TEXT_VOICE`
- `MessageStatus`:
  - `DRAFT` — baru dibuat, belum lanjut ke pembayaran
  - `AWAITING_PAYMENT` — QRIS sudah dibuat, menunggu bayar
  - `PUBLISHED` — sudah bayar dan tampil di publik
  - `HIDDEN` — disembunyikan admin (setelah dilaporkan/melanggar)
  - `EXPIRED` — tidak dibayar sampai batas waktu
- `PaymentStatus`: `PENDING`, `PAID`, `EXPIRED`, `FAILED`, `CANCELED`
- `ReportStatus`: `OPEN`, `RESOLVED`, `DISMISSED`
- `ReportReason`: `HATE_OR_HARASSMENT`, `PERSONAL_DATA`, `ILLEGAL`, `SPAM`, `OTHER`

### 5.2 Tabel `Message` (pesan)
| Kolom | Tipe | Keterangan |
|---|---|---|
| id | teks (cuid) | ID internal |
| slug | teks unik | ID pendek acak untuk URL publik, contoh `k7f3x9qa` |
| type | MessageType | Jenis pesan |
| recipientName | teks, opsional | "Untuk: ..." (boleh kosong, misal "Siapa pun") |
| senderName | teks, opsional | "Dari: ..." (boleh kosong = Anonim) |
| body | teks, opsional | Isi pesan tulisan |
| audioKey | teks, opsional | Alamat file di R2 |
| audioMimeType | teks, opsional | Format, misal `audio/webm` |
| audioDurationSec | angka, opsional | Durasi detik |
| audioSizeBytes | angka, opsional | Ukuran file |
| status | MessageStatus | Lihat enum |
| ipHash | teks | IP pengirim yang sudah di-hash (disamarkan), untuk anti-spam |
| createdAt | waktu | Dibuat |
| publishedAt | waktu, opsional | Waktu tayang |
| updatedAt | waktu | Terakhir diubah |

Index: `(status, publishedAt)` untuk daftar pesan terbaru; `slug` unik.

### 5.3 Tabel `Payment` (pembayaran)
| Kolom | Tipe | Keterangan |
|---|---|---|
| id | teks (cuid) | ID internal |
| messageId | relasi → Message | Satu pesan boleh punya beberapa percobaan bayar |
| orderId | teks unik | Nomor pesanan yang dikirim ke Midtrans |
| amount | angka (rupiah, bulat) | Nominal; **dihitung server** dari jenis pesan |
| status | PaymentStatus | Lihat enum |
| provider | teks | `midtrans` (agar bisa diganti penyedia lain) |
| providerTransactionId | teks, opsional | ID transaksi dari Midtrans |
| qrisString | teks, opsional | Data untuk menggambar QR |
| expiresAt | waktu | Batas bayar (usulan 15 menit) |
| paidAt | waktu, opsional | Waktu bayar berhasil |
| rawNotification | JSON, opsional | Salinan notifikasi terakhir dari Midtrans (untuk pelacakan masalah) |
| createdAt / updatedAt | waktu | |

### 5.4 Tabel `Report` (laporan)
id, messageId (relasi), reason (ReportReason), detail (teks opsional), reporterIpHash, status (ReportStatus), createdAt, resolvedAt (opsional).

### 5.5 Tabel `Admin`
id, email (unik), passwordHash (kata sandi yang sudah diacak satu arah, bukan teks asli), createdAt.

### 5.6 Tabel `PriceConfig` (opsional, Tahap 7)
Harga per `MessageType` yang bisa diubah tanpa mengubah kode. Alternatif lebih sederhana: harga di file konfigurasi. Diputuskan di Tahap 7.

### 5.7 Relasi
`Message` 1 — N `Payment`; `Message` 1 — N `Report`.

---

## 6. Alur Pengguna (dari menulis sampai publikasi)

1. **Beranda** — pengunjung membaca pesan; tombol "Tulis Pesan".
2. **Pilih jenis** — Text / Voice / Text + Voice (harga tampil jelas).
3. **Isi pesan**
   - Opsional: "Untuk" dan "Dari" (kosong = Anonim).
   - Teks: batas karakter (usulan 1.000).
   - Suara: tombol rekam (usulan maksimal 60 detik), bisa putar ulang dan rekam ulang.
4. **Ulasan** — pengirim melihat pratinjau persis tampilan publik. Mencentang persetujuan Syarat & Ketentuan (pesan publik, tidak bisa diedit, tidak ada refund kecuali ditolak karena kesalahan sistem).
5. **Anti-bot** — Turnstile lolos.
6. **Server membuat Message (DRAFT → AWAITING_PAYMENT)** dan membuat transaksi QRIS.
7. **Halaman bayar** — QR tampil, hitung mundur 15 menit, halaman mengecek status tiap ±3 detik.
8. **Pengirim memindai QR** dengan e-wallet/m-banking apa pun yang mendukung QRIS.
9. **Midtrans memanggil webhook** → server memverifikasi → Payment `PAID`, Message `PUBLISHED`.
10. **Halaman sukses** — tautan pesan (`/p/<slug>`) dan tombol bagikan.
11. Pengunjung lain melihat pesan di daftar dan halaman detail.
12. **Jika tidak dibayar** — setelah kedaluwarsa, Message `EXPIRED`; file audio dihapus otomatis oleh tugas pembersih harian.

### Moderasi (usulan, perlu persetujuan Anda)
- Mode awal: **terbit otomatis setelah bayar** + tombol **Laporkan** + admin bisa menyembunyikan kapan saja.
- Disiapkan saklar `AUTO_PUBLISH`; jika `false`, pesan masuk antrean tinjauan admin dulu (status tambahan `PENDING_REVIEW`).
- Karena ada suara dan publik, risiko konten melanggar nyata; lihat bagian Risiko.

---

## 7. Alur Pembayaran QRIS (Midtrans Core API)

1. Browser memanggil `POST /api/messages/:id/checkout`.
2. Server memeriksa pesan valid dan jenisnya, **menghitung harga sendiri** (tidak menerima nominal dari browser).
3. Server membuat `orderId` unik dan memanggil Midtrans Charge API dengan `payment_type: qris`.
4. Midtrans membalas data QR; server menyimpan `Payment` (status `PENDING`) dan mengirim data QR ke browser; browser menggambar QR.
5. Pengirim membayar.
6. Midtrans mengirim notifikasi ke `POST /api/payments/webhook`.
7. Server:
   - **Memverifikasi tanda tangan** (`signature_key` = hash SHA512 dari `order_id + status_code + gross_amount + ServerKey`). Jika tidak cocok → tolak.
   - **Mengonfirmasi ulang** status ke API Midtrans (jangan percaya isi notifikasi mentah).
   - Memastikan **nominal sama** dengan di database.
   - Memperbarui status dalam **transaksi database** (semua berhasil atau tidak sama sekali).
   - Bersifat **idempotent**: notifikasi yang sama dikirim dua kali tidak membuat efek ganda.
8. Browser yang melakukan polling ke `GET /api/payments/:orderId/status` melihat status `PAID` dan pindah ke halaman sukses.

Pengujian: memakai **Sandbox** Midtrans dan simulator QRIS. Uang asli baru dipakai di Tahap 11. Untuk menguji webhook dari laptop dipakai terowongan (tunnel) seperti Cloudflare Tunnel atau ngrok — dijelaskan langkah demi langkah di Tahap 7.

Catatan: biaya transaksi QRIS (sekitar 0,7% per transaksi) dan aturan minimum perlu diverifikasi di situs resmi Midtrans saat mendaftar.

---

## 8. Alur Perekaman dan Penyimpanan Suara

1. Browser meminta izin mikrofon (`getUserMedia`). Wajib **HTTPS** (di laptop `localhost` boleh).
2. Rekaman dengan `MediaRecorder`. Format dipilih otomatis sesuai dukungan browser: **WebM/Opus** (Chrome, Android, Firefox) atau **MP4/AAC** (Safari/iPhone).
3. Batas durasi 60 detik (usulan) dan ukuran maksimal ±2 MB.
4. Pengirim memutar ulang; jika puas, lanjut.
5. Browser meminta ke server: `POST /api/uploads/audio` (kirim tipe dan ukuran).
6. Server memeriksa batas, membuat nama file acak (`audio/<uuid>.<ext>`), dan memberi **presigned URL** (tautan unggah sementara yang berlaku beberapa menit dan hanya untuk satu file itu).
7. Browser mengunggah file **langsung ke R2** (tidak melewati server kita → lebih murah dan cepat).
8. Browser mengirim `audioKey` bersama data pesan; server memeriksa file benar-benar ada di R2 dan ukurannya sesuai.
9. Setelah pesan `PUBLISHED`, audio diputar lewat domain publik R2 (misal `audio.domainanda.com`) memakai elemen `<audio>`.
10. Pembersihan: file audio yang pesannya `EXPIRED`/tidak pernah dibayar dihapus tiap hari; file pesan `HIDDEN` dihapus setelah masa tunggu.

Kompromi yang dipilih: satu bucket publik dengan nama file acak dan tidak bisa ditebak, dan audio baru ditautkan di halaman setelah `PUBLISHED`. Ini sederhana dan murah; risikonya kecil karena nama file acak. Jika ingin lebih ketat, bisa dipisah menjadi dua bucket (pending privat, publik) di tahap lanjutan.

---

## 9. Struktur Folder Proyek

```
dear-everyone/
├─ PROJECT_CONTEXT.md        # dokumen ini
├─ PANDUAN_PROYEK.md         # panduan pemula
├─ .env.local                # rahasia (JANGAN di-upload ke GitHub)
├─ .env.example              # contoh daftar variabel tanpa isi rahasia
├─ package.json              # daftar library dan perintah
├─ postcss.config.mjs        # konfigurasi Tailwind (Tailwind v4: warna/font diatur di src/app/globals.css, bukan tailwind.config.ts)
├─ prisma/
│  ├─ schema.prisma          # definisi tabel database
│  └─ migrations/            # riwayat perubahan database
├─ public/                   # gambar, favicon, robots.txt statis
└─ src/
   ├─ app/                   # halaman & API (App Router)
   │  ├─ layout.tsx          # kerangka semua halaman
   │  ├─ page.tsx            # Beranda (daftar pesan)
   │  ├─ tulis/page.tsx      # form menulis pesan
   │  ├─ bayar/[orderId]/page.tsx     # halaman QRIS
   │  ├─ sukses/[slug]/page.tsx       # halaman setelah bayar
   │  ├─ p/[slug]/page.tsx            # halaman satu pesan
   │  ├─ tentang/ faq/ syarat/ privasi/ kontak/
   │  ├─ admin/              # panel admin (login, laporan)
   │  ├─ sitemap.ts          # peta situs untuk Google
   │  ├─ robots.ts           # aturan untuk mesin pencari
   │  └─ api/
   │     ├─ messages/                 # buat pesan, checkout
   │     ├─ uploads/audio/            # minta izin unggah audio
   │     ├─ payments/webhook/         # penerima notifikasi Midtrans
   │     ├─ payments/[orderId]/status/
   │     ├─ reports/                  # laporan pengunjung
   │     └─ cron/cleanup/             # pembersihan harian
   ├─ components/            # potongan tampilan (tombol, kartu pesan, perekam, pemutar)
   ├─ lib/                   # logika bersama
   │  ├─ db.ts               # koneksi Prisma
   │  ├─ payments/           # pembungkus Midtrans (mudah diganti Xendit)
   │  ├─ storage/            # pembungkus Cloudflare R2
   │  ├─ validation/         # skema Zod
   │  ├─ pricing.ts          # daftar harga
   │  ├─ rate-limit.ts       # pembatas permintaan
   │  └─ env.ts              # pemeriksa variabel lingkungan
   └─ styles/globals.css
```

---

## 10. Variabel Lingkungan (rahasia & pengaturan) — daftar rencana
`DATABASE_URL`, `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, `MIDTRANS_IS_PRODUCTION`, `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_URL`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `AUTH_SECRET`, `CRON_SECRET`, `NEXT_PUBLIC_SITE_URL`, `AUTO_PUBLISH`, `IP_HASH_SALT`.
Aturan: file `.env.local` tidak boleh masuk GitHub.

---

## 11. Estimasi Biaya Operasional

Asumsi kasar: 1 USD ≈ Rp16.500. Harga layanan bisa berubah; cek ulang sebelum rilis.

### Biaya tetap
| Komponen | Fase pengembangan | Setelah rilis |
|---|---|---|
| Domain (.com / .id) | – | ± Rp200.000–300.000 / tahun |
| Hosting | Rp0 (Vercel Hobby, hanya uji coba) | Vercel Pro ± $20/bln (± Rp330.000) **atau** VPS ± Rp80.000–150.000/bln |
| Database Neon | Rp0 (gratis) | Rp0 sampai batas gratis; paket berbayar mulai kisaran beberapa USD hingga ± $19/bln jika tumbuh |
| Cloudflare R2 | Rp0 (10 GB gratis) | ± $0,015 per GB per bulan setelah 10 GB; tanpa biaya bandwidth keluar |
| Turnstile, Upstash | Rp0 | Rp0 pada skala awal |
| **Perkiraan total bulanan** | **≈ Rp0** | **≈ Rp100.000–400.000** |

### Biaya per transaksi
Biaya QRIS sekitar 0,7% (verifikasi). Pada pesan Rp5.000, biaya ± Rp35.

### Perkiraan ukuran audio
60 detik Opus ≈ 0,2–0,5 MB. 10.000 voice note ≈ 2–5 GB, masih dalam 10 GB gratis R2.

### Usulan harga (belum final, mohon dikonfirmasi)
Text Rp5.000 · Voice Rp10.000 · Text + Voice Rp12.000.

### Titik impas kasar
Dengan biaya tetap ± Rp300.000/bulan dan pendapatan bersih ± Rp8.000 per pesan, titik impas ≈ 40 pesan per bulan. Pada awalnya, hosting bisa dibuat lebih murah dengan VPS.

---

## 12. Risiko Keamanan

| Risiko | Penjelasan sederhana | Mitigasi |
|---|---|---|
| Pembayaran dipalsukan | Orang mengirim "notifikasi bayar" palsu ke webhook | Verifikasi tanda tangan, konfirmasi ulang ke Midtrans, cek nominal |
| Nominal dimanipulasi | Pengguna mengubah harga di browser | Harga selalu dihitung server |
| XSS | Pesan berisi kode berbahaya yang jalan di browser pengunjung | Tampilkan teks apa adanya (React otomatis menetralkan); tanpa HTML bebas; kebijakan keamanan header (CSP) |
| Spam dan bot | Ribuan pesan palsu / pembuatan QR massal | Turnstile, pembatas permintaan, hash IP, kedaluwarsa otomatis |
| Unggahan berbahaya | File bukan audio, file raksasa | Presigned URL dengan batas ukuran dan tipe, cek ukuran setelah unggah, nama file acak |
| Biaya penyimpanan membengkak | Orang mengunggah audio tapi tidak bayar | Pembersihan harian untuk pesan tidak dibayar |
| Konten ilegal / menyakiti | Ujaran kebencian, doxing, pornografi, ancaman | Syarat & Ketentuan, tombol laporan, admin menyembunyikan cepat, opsi tinjau-dulu |
| Data pribadi bocor | Orang menyebut nama/nomor telepon orang lain; suara = data pribadi | Peringatan di form, kebijakan privasi, hash IP, prosedur permintaan hapus |
| Rahasia bocor | Kunci Midtrans/R2 ter-upload ke GitHub | `.env.local` masuk `.gitignore`; kunci hanya di server |
| Serangan DDoS | Banjir permintaan | Cloudflare di depan domain |
| Admin diretas | Login admin ditebak | Kata sandi kuat, di-hash, batas percobaan login, (opsional) 2FA |
| SQL Injection | Input merusak query database | Prisma memakai query berparameter; validasi dengan Zod |

### Aspek hukum Indonesia (bukan nasihat hukum; konsultasikan dengan ahli hukum)
- Platform konten buatan pengguna biasanya termasuk **Penyelenggara Sistem Elektronik (PSE) Lingkup Privat** dan **dapat wajib terdaftar** di Kementerian Komunikasi dan Digital (Komdigi).
- **UU ITE** dan **UU Pelindungan Data Pribadi (PDP)** relevan: konten ilegal harus bisa diturunkan, data pribadi dikelola dengan benar.
- Siapkan: Syarat & Ketentuan, Kebijakan Privasi, mekanisme laporan dan penurunan konten, kebijakan refund.
- Pembayaran memakai penyedia berlisensi (Midtrans/Xendit) sehingga Anda tidak menyimpan data kartu/rekening. Pendaftaran akun produksi mereka butuh data usaha/KTP dan proses verifikasi; mulai lebih awal.

---

## 13. SEO (Search Engine Optimization)

SEO = membuat Google mudah menemukan dan memahami situs.

**Strategi teknis**
- Halaman dirender di server (SSR/ISR) agar Google melihat isi lengkap.
- Metadata per halaman (title, description), Open Graph untuk tampilan saat dibagikan di WhatsApp/sosmed.
- `sitemap.xml` dan `robots.txt` otomatis lewat Next.js.
- Data terstruktur (JSON-LD) untuk situs dan halaman pesan.
- URL pendek, bersih: `/p/<slug>`.
- Kecepatan: gambar dioptimalkan, font dimuat efisien, audio dimuat hanya saat diputar (`preload="none"`).
- Header keamanan dan HTTPS.

**Risiko SEO khusus situs ini**
1. **Pesan pendek = "thin content"** (konten tipis) — kurang bernilai di mata Google.
2. **Privasi**: nama penerima bisa muncul di Google sebagai hasil pencarian → bisa memicu pelecehan.
3. **Konten buruk ikut terindeks** → merusak reputasi domain.
4. **Audio tidak bisa dibaca Google** (tanpa transkrip).

**Usulan kebijakan indeks (perlu persetujuan Anda)**
- Diindeks: Beranda, Tentang, FAQ, halaman daftar pesan terbaru.
- Halaman pesan individual: **`noindex` secara default** pada versi pertama (tetap bisa dibuka dan dibagikan). Nanti bisa dibuka untuk pesan tertentu (misal teks ≥ 200 karakter, sudah tayang > 24 jam, tidak dilaporkan, judul generik tanpa nama).
- `noindex` selalu untuk: halaman bayar, sukses, admin, API.

---

## 14. Rencana Pengerjaan (Tahap)

| Tahap | Isi | Hasil |
|---|---|---|
| 1 | Perencanaan dan arsitektur ✅ | Dokumen ini |
| 2 | Persiapan alat dan pembuatan proyek kosong | Next.js + TS + Tailwind jalan di laptop; Git; akun layanan |
| 3 | Desain sistem dan halaman statis | Palet warna, font, layout, Beranda, Tentang, FAQ (data contoh) |
| 4 | Database dan Prisma | Skema, migrasi, koneksi Neon, data contoh |
| 5 | Form tulis pesan (text) | Validasi, buat draft, pratinjau |
| 6 | Perekam suara dan unggah R2 | Rekam, putar ulang, presigned URL |
| 7 | Pembayaran QRIS (Sandbox) | Checkout, QR, webhook, polling |
| 8 | Publikasi dan halaman publik | Daftar pesan, halaman detail, pemutar audio |
| 9 | Laporan dan panel admin | Moderasi, login admin |
| 10 | SEO, keamanan, halaman hukum, pengujian | Sitemap, header, rate limit, Turnstile |
| 11 | Deploy dan go-live | Domain, produksi Midtrans, pemantauan |

Aturan lintas tahap:
- Setiap tahap diakhiri **HANDOFF SUMMARY** (ringkasan apa yang selesai, file yang berubah, cara menguji, langkah berikut).
- Kedua dokumentasi diperbarui setiap tahap.
- Fitur yang sudah selesai tidak diubah/dirusak tanpa alasan dan penjelasan.

---

## 15. Aturan Penulisan Kode (berlaku seluruh proyek)
- Penjelasan dalam Bahasa Indonesia; komentar kode Bahasa Indonesia pada bagian penting saja (tidak per baris).
- Nama variabel, function, file kode: Bahasa Inggris.
- Tiap file/komponen/function/API/konfigurasi dijelaskan fungsinya.
- Tiap kode disertai: cara menjalankan, cara menguji, perintah terminal + folder tempat menjalankan, error umum + solusinya.
- Tidak ada kode tanpa penjelasan.

---

## 16. Keputusan Proyek

**Status: D1–D6 dan D8 DISETUJUI pemilik proyek (14 Des 2026). D6 (hosting rilis) ditunda ke Tahap 11. D7 (nama final/domain) masih sementara.**

| # | Keputusan | Usulan |
|---|---|---|
| D1 | Penyedia pembayaran | Midtrans (alternatif: Xendit) |
| D2 | Harga | Text Rp5.000 · Voice Rp10.000 · Text+Voice Rp12.000 |
| D3 | Batas | Teks 1.000 karakter; suara 60 detik; batas bayar 15 menit |
| D4 | Moderasi | Terbit otomatis setelah bayar + laporan + admin (saklar tinjau-dulu tersedia) |
| D5 | Indeks Google | Pesan individual `noindex` dulu |
| D6 | Hosting rilis | Diputuskan di Tahap 11 (Vercel Pro atau VPS) |
| D7 | Nama final dan domain | Nama sementara "Dear Everyone" |
| D8 | Refund | Tidak ada refund kecuali gagal karena kesalahan sistem atau ditolak admin |

---

## 17. Fitur Masa Depan (setelah rilis)
Transkrip otomatis suara (untuk SEO dan aksesibilitas), kategori/tema pesan, pesan dengan tautan khusus ke penerima, email bukti bayar, bahasa Inggris, pencarian, dua bucket audio (privat/publik).

---

## 18. Riwayat Tahap

### Tahap 1 — Perencanaan (selesai)
- Dibuat: `PROJECT_CONTEXT.md`, `PANDUAN_PROYEK.md`.
- Belum ada kode.
- Disetujui pemilik proyek.

### Tahap 2 — Persiapan alat dan proyek kosong (panduan dibuat, menunggu hasil uji)
- Dibuat: panduan pemasangan Node.js, Git, VS Code; pembuatan proyek `dear-everyone` dengan `create-next-app` (TypeScript, Tailwind, ESLint, App Router, folder `src/`, alias `@/*`); Git + GitHub (repo privat).
- Satu-satunya kode: `src/app/page.tsx` sementara (akan diganti di Tahap 3).
- Catatan teknis: Next.js terbaru memakai Tailwind v4, sehingga tidak ada `tailwind.config.ts`; tema warna/font ditaruh di `src/app/globals.css` pada Tahap 3.
- Syarat lulus Tahap 2: `npm run dev` jalan di `localhost:3000`, perubahan `page.tsx` terlihat, repo ada di GitHub, `.env*` tidak ikut ter-upload.
- Berikutnya: Tahap 3 (desain dan halaman statis) setelah pemilik proyek melapor hasil uji.
