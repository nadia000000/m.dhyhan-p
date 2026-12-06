# Portofolio (Tema Dark Emerald)

Website portofolio statis: HTML, CSS, dan JavaScript murni. Tidak perlu install apa pun.

## Cara membuka di Visual Studio Code
1. Ekstrak ZIP, lalu di VS Code pilih **File → Open Folder** dan buka folder `portofolio`.
2. Install ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html` → **Open with Live Server**.
   (Atau klik dua kali `index.html` untuk membukanya langsung di browser.)

## Struktur
```
portofolio/
├── index.html
├── css/style.css
└── js/main.js
```

## Yang perlu kamu ganti
- Cari teks `Nama Kamu` / `NAMA KAMU` / `NK` di `index.html` → ganti dengan namamu.
- Bagian **Tentang Saya**, **Tech Stack**, **Project**, **Layanan**, dan **Kontak** (email, WhatsApp, TikTok, GitHub).
- Warna utama: ubah variabel `--g` dan `--bg` di bagian atas `css/style.css`.
- Foto: ganti `<div class="avatar">` / `<div class="id-photo">` dengan `<img src="foto.jpg" alt="Foto">`
  lalu beri style `width:100%;height:100%;object-fit:cover;border-radius:inherit`.

Catatan: kolom "percakapan" hanya tersimpan di browser pengunjung (localStorage), bukan server.
