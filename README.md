# Personal Digital CV — Fadlilah Hanif Ramadhan S

Website Personal Digital CV bertema **Network Operations Center (NOC)** dengan aksen biru neon dan animasi topologi jalur fiber optik, dibangun dengan **HTML5, CSS3, dan JavaScript murni** (tanpa framework atau backend). Dibuat sebagai tugas mata kuliah Manajemen Jaringan Telekomunikasi menggunakan metode Vibe Coding.

**Demo:** https://personal-digital-cv-fdlilahnf.vercel.app

## Fitur

- 8 bagian CV: Profile, About Me, Education, Skills, Experience, Projects, Certificates, dan Contact
- Animasi topologi jalur fiber optik menggunakan `<canvas>`
- Mode gelap (NOC Dark Mode) dan mode terang (Daylight Light Mode)
- Navbar dengan scroll-spy dan animasi scroll reveal
- Filter kategori proyek (jumlah proyek per kategori dihitung otomatis)
- Tombol salin email dan tautan `mailto`
- Tampilan responsif untuk desktop dan smartphone
- SEO meta tags dan structured data

## Teknologi

- HTML5
- CSS3
- JavaScript (vanilla)
- Hosting: Vercel
- Version control: Git dan GitHub
- AI Coding Agent: **[ISI NAMA APLIKASI AI CODING YANG DIPAKAI]**

## Struktur File

- `index.html` — Struktur semantik 8 bagian CV, SEO meta tags, dan structured data.
- `style.css` — Styling responsif NOC Dark Mode dan Daylight Light Mode.
- `script.js` — Animasi topologi fiber optik, scroll-spy navbar, scroll reveal, filter proyek, dan salin email.
- `foto.jpg` — Foto profil di bagian Profile.
- `vercel.json` — Konfigurasi static hosting dan security headers untuk Vercel.
- Berkas gambar (`.jpg`, `.png`) — Foto, sertifikat, dokumentasi, dan proyek.

## Menjalankan di Lokal

1. Clone repository:
   ```bash
   git clone https://github.com/fdlilahnf/personal-digital-cv.git
   cd personal-digital-cv
   ```
2. Buka `index.html` langsung di browser, atau gunakan ekstensi Live Server di VS Code.

## Deploy ke Vercel

1. Masuk ke [Vercel](https://vercel.com) dengan akun GitHub, lalu pilih **Add New → Project**.
2. Impor repository `personal-digital-cv`.
3. Pengaturan build:
   - **Framework Preset**: `Other`
   - **Build Command**: *(kosongkan)*
   - **Output Directory**: `.` (root)
4. Klik **Deploy**. Setiap `git push` ke branch `main` akan memicu deployment otomatis.

## Kontak

- LinkedIn: https://www.linkedin.com/in/fadlilahnf
- Email: fhramadhan27@gmail.com
