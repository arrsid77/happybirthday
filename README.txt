A GIFT, FOR YOU — setup notes
=============================

1. Put your real files inside /assets, using these exact names
   (or edit the paths in the CONFIG object at the top of script.js):

   assets/theme-song.mp3     — background music
   assets/timeline-1.jpg     — timeline photo, "2019"
   assets/timeline-2.jpg     — timeline photo, "2021"
   assets/timeline-3.jpg     — timeline photo, "2023"
   assets/timeline-4.jpg     — timeline photo, "2026"
   assets/gallery-1.jpg ... assets/gallery-6.jpg  — gallery grid photos
   assets/final.jpg          — the closing photo
   assets/final-video.mp4    — optional; set CONFIG.final.videoSrc to
                                 this path to reveal the "Watch the
                                 video" button (leave "" to hide it)

2. Everything editable — name, subtitle, timeline entries, gallery
   captions, the letter text, song title — lives in the CONFIG object
   at the top of script.js. No other file needs to change for content
   edits.

3. Missing images degrade gracefully: a card without a photo just
   shows its dark gradient background instead of a broken image icon,
   so you can preview the site before all assets are ready.

4. Local file:// preview note: some browsers restrict audio/video
   loaded via file:// with zipped folders. If the music doesn't start
   after "Open Gift" when testing locally, either:
     - run a local server (e.g. in the project folder: `python -m
       http.server`, then open http://localhost:8000), or
     - use Laragon's built-in server the way you already do for your
       PHP projects — this works too, plain static files run fine.
   The Play/Pause button in the music player also lets a visitor start
   the track manually if autoplay is ever blocked by the browser.

5. Structure:
   index.html  — markup / sections
   style.css   — all visual design (tokens at the top of the file)
   script.js   — CONFIG + all interactivity (gift, music, timeline,
                 gallery, letter, reveals)


         

---------------

HADIAH UNTUKMU — catatan pengaturan
===================================

1. Masukkan file Anda ke dalam folder /assets, dengan nama yang persis sama
   (atau ubah jalur/path di objek CONFIG pada bagian atas script.js):

   assets/theme-song.mp3     — musik latar
   assets/timeline-1.jpg     — foto linimasa, "2019"
   assets/timeline-2.jpg     — foto linimasa, "2021"
   assets/timeline-3.jpg     — foto linimasa, "2023"
   assets/timeline-4.jpg     — foto linimasa, "2026"
   assets/gallery-1.jpg ... assets/gallery-6.jpg  — foto kisi galeri
   assets/final.jpg          — foto penutup
   assets/final-video.mp4    — opsional; atur CONFIG.final.videoSrc ke
                                 jalur ini untuk menampilkan tombol
                                 "Tonton video" (biarkan "" untuk menyembunyikannya)

2. Semua elemen yang dapat diubah — nama, subjudul, entri linimasa, keterangan
   galeri, teks surat, judul lagu — berada di dalam objek CONFIG
   di bagian atas script.js. Tidak perlu mengubah file lain untuk
   mengedit konten.

3. Jika ada gambar yang hilang, tampilan tetap rapi: kartu tanpa foto
   hanya akan menampilkan latar belakang gradien gelap, bukan ikon
   gambar rusak; jadi, Anda bisa melihat pratinjau situs sebelum
   semua aset siap.

4. Catatan pratinjau lokal file://: beberapa browser membatasi audio/video
   yang dimuat melalui file:// dari folder zip. Jika musik tidak berputar
   setelah menekan "Open Gift" saat pengujian lokal, Anda bisa:
     - menjalankan server lokal (misalnya di folder proyek: `python -m
       http.server`, lalu buka http://localhost:8000), atau
     - menggunakan server bawaan Laragon seperti yang biasa Anda lakukan
       untuk proyek PHP — cara ini juga berhasil, file statis biasa dapat
       berjalan dengan lancar.
   Tombol Play/Pause pada pemutar musik juga memungkinkan pengunjung
   memulai lagu secara manual jika fitur putar otomatis (autoplay)
   diblokir oleh browser. 5. Struktur:
   index.html  — markup / bagian-bagian
   style.css   — seluruh desain visual (token di bagian atas file)
   script.js   — KONFIGURASI + seluruh interaktivitas (hadiah, musik, linimasa,
                 galeri, surat, efek tampilan)

