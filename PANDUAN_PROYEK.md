# PANDUAN_PROYEK.md — Dear Everyone (untuk Pemula)

> Panduan ini ditulis untuk Anda yang baru belajar. Tidak ada istilah yang dianggap sudah dipahami.
> Diperbarui setiap tahap. **Versi: Tahap 2 (Persiapan alat dan proyek kosong).**

---

## 1. Apa yang Sedang Kita Bangun?

Website tempat siapa saja bisa menitipkan pesan (tulisan, suara, atau keduanya) untuk orang lain tanpa akun. Pengirim membayar lewat QRIS, lalu pesan tampil untuk umum.

Bayangkan **papan pesan di kafe**, tetapi digital, dan setiap pesan "ditempel" setelah membayar.

---

## 2. Kamus Istilah Teknis (Baca Dulu)

| Istilah | Arti sederhana |
|---|---|
| **Website / aplikasi web** | Program yang dibuka lewat browser. |
| **Frontend** | Bagian yang dilihat dan diklik pengguna. |
| **Backend** | Bagian di server yang bekerja di belakang layar (simpan data, cek bayar). |
| **Server** | Komputer yang selalu menyala dan melayani permintaan. |
| **Framework** | Kerangka kerja siap pakai supaya tidak membangun dari nol. |
| **Next.js** | Framework untuk membuat frontend dan backend sekaligus dalam satu proyek. |
| **TypeScript** | JavaScript dengan "aturan tipe data" supaya kesalahan ketahuan lebih awal. |
| **Tailwind CSS** | Cara mengatur tampilan dengan nama kelas pendek (contoh: `text-center`). |
| **Database** | Tempat penyimpanan data terstruktur, seperti kumpulan tabel Excel yang sangat cepat. |
| **PostgreSQL** | Salah satu jenis database yang populer dan andal. |
| **Prisma (ORM)** | Penerjemah: Anda menulis TypeScript, Prisma mengubahnya menjadi perintah database. |
| **Migrasi** | Catatan perubahan struktur database, agar bisa diulang di komputer lain. |
| **API** | "Pintu layanan" di server yang bisa dipanggil browser. |
| **Route Handler** | Cara Next.js membuat API. |
| **Webhook** | Layanan lain (Midtrans) menghubungi server kita saat ada kejadian (pembayaran berhasil). |
| **QRIS** | Standar kode QR pembayaran Indonesia, bisa dipindai e-wallet/m-banking apa pun. |
| **Payment gateway** | Perantara pembayaran (Midtrans/Xendit). |
| **Sandbox** | Mode uji coba pembayaran dengan uang palsu. |
| **Object storage** | "Lemari file" di internet untuk file besar seperti audio. |
| **Bucket** | Satu "lemari" di object storage. |
| **Presigned URL** | Tautan unggah/unduh sementara dan terbatas, dibuat server. |
| **Environment variable (.env)** | Pengaturan dan rahasia (kata sandi, kunci) yang dipisahkan dari kode. |
| **Git** | Alat pencatat riwayat perubahan kode. |
| **GitHub** | Situs penyimpanan online untuk proyek Git. |
| **Terminal** | Jendela untuk mengetik perintah ke komputer. |
| **npm** | Pengelola paket: mengunduh library yang dibutuhkan proyek. |
| **Deploy** | Memasang website agar bisa diakses publik di internet. |
| **HTTPS** | Koneksi terenkripsi (gembok di browser); wajib untuk mikrofon dan pembayaran. |
| **SEO** | Membuat website mudah ditemukan di Google. |
| **Rate limit** | Pembatasan jumlah permintaan agar tidak disalahgunakan. |
| **Idempotent** | Aksi yang aman diulang; hasilnya tetap sama. |
| **Hash** | Mengacak data satu arah (tidak bisa dikembalikan), dipakai untuk kata sandi dan penyamaran IP. |
| **XSS** | Serangan menyisipkan kode berbahaya lewat teks yang ditampilkan di situs. |

---

## 3. Persyaratan Sistem

**Komputer**
- Windows 10/11, macOS, atau Linux.
- RAM minimal 8 GB (4 GB masih bisa tapi lambat), ruang kosong 5 GB.
- Koneksi internet stabil.

**Perangkat lunak (dipasang di Tahap 2)**
| Perangkat lunak | Versi | Fungsi |
|---|---|---|
| Node.js | versi LTS terbaru (minimal 20) | Menjalankan proyek di komputer |
| npm | ikut terpasang bersama Node.js | Mengunduh library |
| Git | terbaru | Menyimpan riwayat perubahan |
| Visual Studio Code | terbaru | Editor kode |
| Browser | Chrome (disarankan) | Menguji; juga uji di HP |

**Akun layanan (dibuat bertahap sesuai kebutuhan tahap)**
| Layanan | Dibutuhkan di | Biaya awal |
|---|---|---|
| GitHub | Tahap 2 | Gratis |
| Neon (database) | Tahap 4 | Gratis |
| Cloudflare (R2, Turnstile) | Tahap 6 dan 10 | R2 butuh kartu/metode pembayaran terdaftar tetapi ada kuota gratis; cek saat mendaftar |
| Midtrans (Sandbox) | Tahap 7 | Gratis |
| Vercel | Tahap 11 (opsional untuk uji coba lebih awal) | Gratis untuk uji coba |

Anda **tidak perlu** memasang apa pun sekarang. Tahap 1 hanya perencanaan.

---

## 4. Persiapan Instalasi (Dilakukan di Tahap 2, ini gambaran awal)

Catatan: panduan di bawah memakai Windows sebagai contoh utama. Jika Anda memakai Mac/Linux, perintahnya hampir sama; saya beri catatan jika berbeda.

### 4.1 Membuka Terminal
- **Windows**: tekan tombol Windows, ketik **PowerShell**, buka *Windows PowerShell* (atau *Terminal*).
- **Mac**: buka aplikasi *Terminal*.

### 4.2 Memeriksa apakah sudah terpasang
Perintah ini boleh dijalankan di folder mana saja:

```bash
node -v
npm -v
git --version
```

Jika muncul nomor versi (misal `v22.x.x`), berarti sudah terpasang. Jika muncul pesan "not recognized" atau "command not found", berarti belum, dan kita pasang bersama di Tahap 2.

### 4.3 Rencana folder kerja
Kita akan membuat satu folder khusus, misalnya `C:\Proyek\dear-everyone`. Hindari folder yang disinkronkan OneDrive dan nama folder dengan spasi atau karakter khusus.

---

## 5. Cara Kerja Pengembangan (Gambaran Sehari-hari)

Setelah proyek ada (mulai Tahap 2), ritme kerja Anda akan seperti ini:

1. Buka folder proyek di VS Code.
2. Buka terminal di VS Code (menu *Terminal → New Terminal*). Terminal otomatis berada di folder proyek.
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser. `localhost` berarti "komputer saya sendiri"; situs ini belum bisa dilihat orang lain.
5. Ubah kode, simpan, browser memperbarui otomatis.
6. Hentikan server dengan menekan `Ctrl + C` di terminal.
7. Simpan kemajuan dengan Git (akan dijelaskan di Tahap 2).

---

## 6. Peta Tahap Pengerjaan

| Tahap | Yang dikerjakan |
|---|---|
| 1 | Perencanaan dan dokumentasi ✅ |
| 2 | Pasang alat, buat proyek kosong |
| 3 | Desain dan halaman statis |
| 4 | Database |
| 5 | Form tulis pesan |
| 6 | Rekam suara dan unggah |
| 7 | Pembayaran QRIS (uji coba) |
| 8 | Halaman publik dan pemutar |
| 9 | Laporan dan admin |
| 10 | SEO, keamanan, pengujian |
| 11 | Rilis ke internet |

Setiap tahap berakhir dengan: **apa yang berhasil dibuat**, **cara mengujinya**, dan **menunggu persetujuan Anda**.

---

## 7. Aturan Penting Saat Bekerja
- **Jangan pernah** membagikan isi file `.env.local` kepada siapa pun (termasuk saat bertanya di forum atau ke AI). Jika perlu menunjukkan, tutupi nilai rahasianya.
- **Jangan** meng-upload `.env.local` ke GitHub. Kita akan mengatur ini di Tahap 2.
- Kerjakan **satu tahap dalam satu waktu**; uji sebelum lanjut.
- Jika ada error, **salin pesan error lengkap** (bukan hanya sebagian) dan sebutkan di folder mana perintah dijalankan.
- Jangan mengubah file yang tidak dijelaskan, kecuali Anda paham akibatnya.

---

## 8. Error Umum dan Cara Mengatasinya (Awal)

| Pesan / Gejala | Penyebab | Solusi |
|---|---|---|
| `'node' is not recognized` / `command not found: node` | Node.js belum terpasang atau terminal belum dibuka ulang | Pasang Node.js LTS, **tutup dan buka ulang** terminal |
| `npm : File ... cannot be loaded because running scripts is disabled` (PowerShell Windows) | Kebijakan eksekusi script PowerShell | Jalankan PowerShell sebagai Administrator: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, jawab `Y`; atau pakai *Command Prompt* |
| `EADDRINUSE: address already in use :::3000` | Port 3000 sedang dipakai program lain | Hentikan server lama (`Ctrl + C`) atau jalankan dengan port lain: `npm run dev -- -p 3001` |
| `Cannot find module ...` | Library belum terpasang | Di folder proyek jalankan `npm install` |
| `EACCES` / `permission denied` | Folder tidak boleh ditulis | Pindahkan proyek ke folder pribadi, jangan di folder sistem |
| Perubahan tidak muncul di browser | File belum disimpan atau cache | Simpan (`Ctrl + S`), muat ulang paksa (`Ctrl + Shift + R`) |
| Mikrofon tidak bisa diakses (nanti di Tahap 6) | Bukan HTTPS atau izin ditolak | Gunakan `localhost` atau HTTPS; periksa izin situs di browser |

Daftar ini akan bertambah di tiap tahap.

---

## 9. TAHAP 2 — Memasang Alat dan Membuat Proyek Kosong

Tujuan: di akhir tahap ini, halaman "Dear Everyone — proyek berjalan!" tampil di browser Anda dan kode sudah tersimpan di GitHub.

### 9.1 Pasang tiga aplikasi
1. **Node.js**: buka nodejs.org, unduh versi **LTS**, pasang dengan semua pilihan bawaan (Next, Next, Finish).
2. **Git**: buka git-scm.com, unduh dan pasang dengan pilihan bawaan.
3. **Visual Studio Code**: buka code.visualstudio.com, unduh dan pasang.

**Tutup semua jendela terminal**, lalu buka terminal baru (PowerShell). Uji (folder bebas):
```bash
node -v
npm -v
git --version
```
Lulus jika ketiganya menampilkan nomor versi.

### 9.2 Buat folder kerja dan proyek
Jalankan di PowerShell (folder bebas; perintah pertama membuat folder, kedua masuk ke folder itu):
```bash
mkdir C:\Proyek
cd C:\Proyek
npx create-next-app@latest dear-everyone --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```
- Pertanyaan yang mungkin muncul (misal Turbopack atau React Compiler): **tekan Enter** untuk pilihan bawaan.
- Proses memakan beberapa menit karena mengunduh library.
- Hasilnya: folder `C:\Proyek\dear-everyone`.

### 9.3 Jalankan proyek
```bash
cd C:\Proyek\dear-everyone
npm run dev
```
Buka `http://localhost:3000` di browser. Halaman bawaan Next.js tampil. Hentikan server dengan `Ctrl + C`.

### 9.4 Buka di VS Code
Dari folder proyek: `code .` (atau buka VS Code lalu *File → Open Folder*). Buka terminal di VS Code lewat *Terminal → New Terminal*.

### 9.5 Uji mengubah file
Ganti seluruh isi `src/app/page.tsx` dengan kode ini:
```tsx
// src/app/page.tsx
// Beranda sementara untuk memastikan proyek berjalan. Akan diganti di Tahap 3.
export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <h1 className="text-3xl font-semibold">Dear Everyone — proyek berjalan!</h1>
    </main>
  );
}
```
Jalankan `npm run dev` lagi, lalu muat ulang browser. Lulus jika tulisan itu tampil di tengah layar.

### 9.6 Git: simpan riwayat
Di folder proyek:
```bash
git config --global user.name "Nama Anda"
git config --global user.email "email@anda.com"
git status
```
Dua perintah pertama hanya sekali seumur komputer. Lalu salin `PROJECT_CONTEXT.md` dan `PANDUAN_PROYEK.md` ke folder proyek, dan simpan:
```bash
git add .
git commit -m "Tahap 2: proyek awal dan dokumentasi"
```

### 9.7 Upload ke GitHub
1. Buat akun di github.com, lalu *New repository*: nama `dear-everyone`, pilih **Private**, **jangan** centang README/gitignore.
2. Jalankan (ganti alamat dengan alamat repo Anda):
```bash
git remote add origin https://github.com/NAMA-ANDA/dear-everyone.git
git branch -M main
git push -u origin main
```
Jika diminta login, ikuti jendela login GitHub yang muncul.

### 9.8 Pemeriksaan keamanan
Di folder proyek jalankan:
```bash
git check-ignore -v .env.local
```
Lulus jika ada keluaran yang menyebut `.gitignore`. Itu artinya file rahasia `.env.local` (yang nanti dibuat) tidak akan ikut ter-upload.

### 9.9 Daftar lulus Tahap 2
- [ ] `node -v`, `npm -v`, `git --version` menampilkan versi
- [ ] `npm run dev` jalan dan `localhost:3000` terbuka
- [ ] Tulisan "Dear Everyone — proyek berjalan!" tampil
- [ ] Repo privat ada di GitHub berisi kode dan dua file dokumentasi
- [ ] `git check-ignore -v .env.local` menampilkan aturan `.gitignore`

### 9.10 Error khusus Tahap 2
| Gejala | Solusi |
|---|---|
| `npx : ... running scripts is disabled` | Lihat tabel error umum bagian 8 (ExecutionPolicy) |
| `create-next-app` gagal di tengah proses | Hapus folder `dear-everyone` yang setengah jadi, pastikan internet stabil, ulangi perintah |
| `git push` ditolak: `Authentication failed` | Login ulang lewat jendela GitHub, atau buat Personal Access Token di GitHub dan pakai sebagai kata sandi |
| `git push` ditolak: `remote origin already exists` | Jalankan `git remote set-url origin ALAMAT-REPO` lalu ulangi push |
| `fatal: not a git repository` | Anda tidak berada di folder proyek; jalankan `cd C:\Proyek\dear-everyone` |
| Tulisan di browser tidak berubah | Pastikan file tersimpan (`Ctrl + S`) dan server masih jalan |

## 10. Hasil Tahap 1
- Analisis kebutuhan, arsitektur, struktur database, alur pengguna, alur pembayaran, alur suara, struktur folder, pilihan teknologi, estimasi biaya, risiko keamanan dan SEO → lihat **PROJECT_CONTEXT.md**.
- Belum ada kode yang ditulis, sesuai aturan.

## 11. Langkah Berikutnya
1. Kerjakan Tahap 2 (bagian 9) dan centang daftar lulus.
2. Laporkan hasilnya atau error yang muncul.
3. Setelah lulus, kita mulai **Tahap 3: Desain dan halaman statis**.

---

## Riwayat Perubahan Dokumen
- **Tahap 1**: dokumen dibuat.
- **Tahap 2**: ditambah panduan pemasangan alat, pembuatan proyek, Git/GitHub (bagian 9).
