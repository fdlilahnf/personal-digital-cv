# Personal Digital CV — Fadlilah Hanif Ramadhan S

Website Personal Digital CV bertema **Network Operations Center (NOC)** dengan aksen biru neon dan animasi topologi jalur fiber optik, dibangun dengan **HTML5, CSS3, dan JavaScript murni** (tanpa framework atau backend).

## Struktur File

- `index.html` — Struktur semantik 8 bagian CV, SEO meta tags, dan structured data.
- `style.css` — Styling responsif NOC Dark Mode & Daylight Light Mode.
- `script.js` — Animasi topologi fiber optik `<canvas>`, scroll-spy navbar, scroll reveal, filter proyek, dan copy email / client-side `mailto`.
- `foto.jpg` — Foto profil bulat di bagian Profile.
- `vercel.json` — Konfigurasi static hosting dan security headers untuk Vercel.

## Mengisi Bagian Projects (Placeholder)

Buka `index.html` dan cari komentar:

```html
<!-- TODO: ISI PROYEK ... -->
```

Setiap kartu proyek sudah memiliki atribut `data-category` (`optical`, `routing`, atau `systems`) agar filter kategori bekerja otomatis (jumlah di tombol filter juga terhitung otomatis oleh `script.js`). Setelah mengisi proyek asli Anda, hapus badge `<span class="placeholder-tag ...">PLACEHOLDER — PERLU DIISI</span>` serta blok `<aside class="placeholder-notice">...</aside>`.

## Publikasi ke GitHub & Vercel

1. Inisialisasi dan push ke repository GitHub:
   ```bash
   git init
   git add .
   git commit -m "feat: initial personal digital CV"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
2. Masuk ke [Vercel](https://vercel.com), pilih **Add New Project**, lalu impor repository GitHub tersebut.
3. Pada pengaturan build:
   - **Framework Preset**: `Other`
   - **Build Command**: *(kosongkan)*
   - **Output Directory**: `.` (root)
4. Klik **Deploy**.
