# Irfan — Built Live

Portfolio Muhammad Irfan Arya Syahputra. Halaman ini "dibangun" live oleh kursor-kursor AI berwarna waktu pengunjung scroll. Setelah selesai, kursornya ikut kursor pengunjung dan ngobrol. Kalau pengunjung diam sebentar, mereka main-main sendiri (easter egg).

## Struktur

```
irfan-portfolio/
├── index.html            # markup saja, cuma nge-link file di bawah
├── css/
│   └── style.css         # semua style (desktop + mobile)
├── js/
│   └── main.js           # mesin kursor, follow mode, skit, menu mobile
└── assets/
    ├── img/              # photo.jpg (Bromo), photo2.jpg (Prau), photo3.jpg (Merbabu), topo.svg
    ├── icons/            # download.svg, summit.svg, registration.svg, arrow.svg
    └── docs/             # CV_Muhammad_Irfan_Arya_Syahputra.pdf
```

Font (Archivo + Caveat) diambil dari Google Fonts, jadi perlu internet.

## Cara menjalankan

Jalankan lewat server lokal, jangan dobel-klik `index.html`. Background garis kontur (`topo.svg`) dipakai sebagai CSS mask, dan browser memblokirnya kalau dibuka dari `file://`.

Pilih salah satu:

- **VS Code**: pasang extension *Live Server*, klik kanan `index.html` → *Open with Live Server*.
- **Node**: `npx serve .` lalu buka alamat yang muncul.
- **Python**: `python -m http.server 8000` lalu buka http://localhost:8000

## Deploy

Situs statis biasa, tanpa build step. Upload foldernya apa adanya ke Vercel, Netlify, atau GitHub Pages.

## Catatan

- **Ganti foto**: timpa file di `assets/img/` dengan nama yang sama (rasio 3:4, sekitar 900×1200).
- **Ganti CV**: timpa `assets/docs/CV_Muhammad_Irfan_Arya_Syahputra.pdf`. Kalau namanya diganti, ubah juga `href` tombol `#cvdl` di `index.html` dan path `fetch` di `js/main.js`.
- **Mobile (≤860px)**: tumpukan foto ada di bawah tombol hero, lebih kecil dan rata kanan, sedikit menempel di atas tulisan IRFAN, dengan catatan tulisan tangan "hi, that's me" di kirinya.
- **Kecepatan build**: atur di `js/main.js` (durasi tiap aksi kursor), atau pengunjung bisa tekan tombol *Skip*.
