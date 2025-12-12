TESTING INSTRUCTIONS — Aplikasi POS Cicilan

Prasyarat
- Pastikan webserver berjalan (XAMPP Apache) dan folder `pos` berada di webroot (mis. `c:\xampp\htdocs\laravel\pos`).
- Buka browser dan akses: http://localhost/pos/index%20(1).html  (atau http://localhost/pos/ jika file disajikan sebagai index).
- Gunakan browser modern (Chrome/Edge/Firefox). Aktifkan popup/print permissions jika diminta.

Tujuan
- Verifikasi fungsi inti: tambah/ubah produk, stok, buat cicilan, bayar angsuran, riwayat penjualan, export CSV, backup/restore, cetak struk.

Langkah uji (urutan direkomendasikan)
1. Halaman terbuka
  - Buka URL aplikasi. Pastikan halaman tampil tanpa error di console (F12 → Console kosong dari error JavaScript kritis).

2. Tambah produk baru
  - Isi `Nama Produk`, `Harga`, `Stok`, klik `Tambah Produk`.
  - Ekspektasi: Produk muncul di daftar, memilih produk pada dropdown tersedia, `localStorage` berisi produk.

3. Edit produk
  - Klik tombol edit pada produk, ubah nama/harga/stok, klik `Simpan Perubahan`.
  - Ekspektasi: perubahan tersimpan dan tampil, `localStorage` terupdate.

4. Load sample
  - Klik `Load Sample`.
  - Ekspektasi: 3 produk sample ditambahkan, tampil di daftar dan dropdown.

5. Buat cicilan (kasus normal)
  - Pilih produk yang memiliki stok > 0.
  - Isi DP (boleh 0), Tenor, Bunga, Nama Debitur, klik `Buat Cicilan`.
  - Ekspektasi: Cicilan baru muncul di tabel, stok produk berkurang 1, schedule di detail sesuai tenor, `localStorage` installments terupdate.

6. Cegah cicilan saat stok 0
  - Kurangi stok produk hingga 0 (edit atau lewat transaksi sebelumnya).
  - Coba buat cicilan untuk produk stok 0.
  - Ekspektasi: muncul alert "Stok habis" dan cicilan tidak dibuat.

7. Cegah hapus produk yang dipakai cicilan
  - Pilih produk yang digunakan di cicilan aktif, klik hapus.
  - Ekspektasi: aplikasi menolak menghapus dengan pesan bahwa produk masih digunakan.

8. Pembayaran cicilan (Make Payment)
  - Klik `Bayar Cicilan` pada baris cicilan.
  - Konfirmasi pembayaran.
  - Ekspektasi: jadwal angsuran berikutnya ditandai `Lunas`, remaining berkurang, a record (sale) ditambahkan ke riwayat (`localStorage` sales), dan browser membuka jendela cetak struk (cek preview print).

9. Pembayaran per schedule melalui detail
  - Buka `Detail` cicilan, klik `Bayar` pada baris jadwal.
  - Ekspektasi: sama seperti langkah 8 untuk schedule spesifik.

10. Riwayat dan Export CSV
  - Klik `Export Riwayat CSV` dan `Export Cicilan CSV`.
  - Ekspektasi: file CSV terunduh, buka file CSV dengan editor/Excel dan periksa kolom/kandungan sesuai data.
  - Juga coba fitur `Export Cicilan` pada tampilan detail untuk single cicilan.

11. Backup & Restore
  - Klik `Backup Data`, simpan file JSON.
  - Klik `Restore Data`, pilih file backup tadi.
  - Ekspektasi: data restored sama seperti saat backup; jika file invalid, muncul error.

12. Hapus semua data
  - Klik `Hapus Semua Data`, konfirmasi.
  - Ekspektasi: products/installments/sales kosong, `localStorage` dibersihkan.

13. Cetak struk (print)
  - Setelah pembayaran, print preview harus muncul; pastikan layout terbaca.

14. Edge cases
  - Buat cicilan dengan DP lebih besar dari harga → harus dicegah.
  - Input teks kosong / harga 0 saat tambah produk → dicegah.
  - Restore file JSON dengan struktur beda → harus menampilkan error dan tidak merusak data.

Checklist (tandai pass/fail)
- [ ] Halaman terbuka tanpa error
- [ ] Tambah produk → produk muncul
- [ ] Edit produk → perubahan tampil
- [ ] Load sample → 3 produk muncul
- [ ] Buat cicilan valid → tercatat dan stok berkurang
- [ ] Gagal buat cicilan jika stok 0
- [ ] Tidak dapat hapus produk yang dipakai cicilan
- [ ] Bayar cicilan via `Bayar Cicilan` → jadwal/lunas/riwayat/struk
- [ ] Bayar via `Detail` → jadwal/lunas/riwayat/struk
- [ ] Export CSV (riwayat & cicilan) → file terunduh dan valid
- [ ] Backup & Restore → data kembali sesuai backup
- [ ] Hapus Semua Data → `localStorage` bersih
- [ ] Cetak struk → preview siap cetak
- [ ] Validasi input (DP > harga, harga=0, nama kosong) bekerja

Catatan debugging
- Jika ada error JavaScript, buka Developer Tools (F12) → Console, copy pesan error ke saya.
- Untuk memeriksa `localStorage`, di Console ketik `localStorage.getItem('aplikasi_cicilan_products_v1')` dan cek JSON.

Langkah perbaikan cepat bila gagal
- Jika produk tidak muncul setelah tambah: periksa Console error dan pastikan `save(KEY_PRODUCTS, products)` dipanggil.
- Jika stoks tidak berubah: pastikan `product.stock` dikurangi pada saat pembuatan cicilan.
- Jika export CSV tidak terunduh: periksa popup blocker dan permission download di browser.
 
UX & Keyboard Shortcuts (baru)
- Fitur: keyboard shortcuts ditambahkan untuk mempercepat alur kerja.
- Shortcut yang tersedia:
  - `Ctrl+N` : fokus ke input `Nama produk` (tambah produk)
  - `Ctrl+F` : fokus ke kotak pencarian produk
  - `Ctrl+Shift+C` : kosongkan keranjang (menampilkan konfirmasi)
  - `Ctrl+Enter` : lakukan `Checkout` jika keranjang tidak kosong

Tes UX & Shortcuts
- Pastikan fokus berpindah saat menekan shortcut yang sesuai.
- Pastikan `Ctrl+Shift+C` menampilkan konfirmasi dan mengosongkan keranjang bila dikonfirmasi.
- Pastikan `Ctrl+Enter` memicu dialog pembayaran dan menyimpan transaksi.

Ingin saya jalankan pengecekan tambahan otomatis pada file saat ini (lint atau scan script)? Jika ya, saya akan membuat script pengecekan sederhana dan menampilkan hasilnya.