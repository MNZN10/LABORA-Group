# Folder PDF Materi

Letakkan PDF di folder ini. Nama file mengikuti judul materi pada tombol,
tetapi gunakan huruf kecil, lalu tambahkan `.pdf`.

Contoh:

- `viskositas.pdf`
- `elastisitas.pdf`
- `bandul.pdf`
- `difraksi elektron.pdf`

Saat tombol materi diklik, web akan mengubah judul tombol menjadi huruf kecil,
mencari `materi/<judul huruf kecil>.pdf`, lalu menampilkan PDF langsung pada
halaman detail jika file ditemukan. Nama file peka huruf besar/kecil setelah
diunggah ke GitHub.

Untuk pemeriksaan PDF saat pengembangan lokal, jalankan web melalui server
lokal seperti Live Server. Pembukaan `index.html` langsung dengan protokol
`file://` tidak mengizinkan browser memeriksa keberadaan PDF secara otomatis.
