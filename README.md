# POS Sederhana

Project POS sederhana menggunakan Vanilla JavaScript, Bootstrap, dan SweetAlert2.

Cara pakai:

1. Letakkan folder ini di webroot (mis. `c:\xampp\htdocs\laravel\pos`).
2. Buka browser ke `http://localhost/pos/` atau path sesuai lokasi.
3. Gunakan tombol *Tambah Produk* untuk memasukkan produk baru.
4. Tambahkan produk ke keranjang dan tekan *Proses & Cetak* untuk menyelesaikan transaksi.

Fitur:
- Menambahkan/menyimpan produk ke `localStorage`.
- Keranjang dengan qty, tambah/kurang, hapus.
- Pembayaran sederhana (cash / transfer / credit) dengan notifikasi SweetAlert2.
- Menyimpan riwayat penjualan di `localStorage` dan cetak struk.

Catatan:
- Ini adalah implementasi front-end sederhana. Untuk produksi integrasikan ke backend dan database.
