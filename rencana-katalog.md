# Rencana Katalog Produk — Usaha Daily Mart / Groceries (UMKM)

**Target Pengguna:** Pelanggan Gen Z  
**Pendekatan Teknis:** Next.js, Tailwind CSS, dan TypeScript (menggunakan data produk dari DummyJSON, dibuat dari nol dengan struktur sederhana untuk pemula)

---

## 1. Masalah Pelanggan

Pelanggan Gen Z kesulitan melihat dan memilih produk makanan secara cepat karena pemilik usaha masih mengirimkan foto produk satu per satu lewat WhatsApp, padahal mereka terbiasa mencari produk langsung berdasarkan kategori.

---

## 2. Fitur dan Alasan Tiap Fitur

Sesuai batasan proyek, katalog ini **tidak** menyertakan login, keranjang belanja, maupun pembayaran. Fokusnya hanya pada 5 fitur inti berikut:

| No | Fitur | Alasan untuk Pelanggan & Pemilik Usaha |
|---|---|---|
| 1 | **Daftar Produk** | Menampilkan foto, nama, kategori, dan harga produk sekaligus dalam satu halaman agar pelanggan tidak perlu menunggu pemilik usaha mengirim foto satu per satu di chat. |
| 2 | **Pencarian (Search)** | Memudahkan pelanggan Gen Z langsung mengetik nama makanan/minuman yang dicari tanpa harus menggulir daftar yang panjang. |
| 3 | **Filter Kategori** | Menjawab kebiasaan pelanggan yang mencari produk berdasarkan kategori (misalnya camilan, minuman, bahan makanan) sehingga pilihan lebih cepat ditemukan. |
| 4 | **Tombol Pesan WhatsApp** | Menghubungkan ketertarikan pelanggan langsung ke chat WhatsApp pemilik usaha dengan pesan otomatis berisi nama produk, sehingga pemesanan tetap praktis tanpa sistem keranjang atau pembayaran. |
| 5 | **Satu Keputusan Bisnis** | Menentukan aturan tampilan bisnis utama (misalnya kebijakan stok habis, mata uang Rupiah, atau penanda produk favorit) agar katalog terasa nyata dan sesuai kebutuhan usaha Daily Mart / Groceries. |

---

## 3. Urutan Pengerjaan (Satu Fitur per Langkah)

Pengerjaan dibagi menjadi langkah kecil agar mudah diikuti pemula dan bisa diuji di setiap tahap:

1. **Siapkan fondasi proyek & ambil daftar produk**  
   Menyiapkan proyek Next.js + Tailwind CSS + TypeScript, mengambil data produk dari API DummyJSON (termasuk kondisi loading dan error), lalu menampilkannya dalam bentuk kartu produk (foto, nama, kategori, harga).
2. **Tambahkan fitur pencarian**  
   Membuat kolom input pencarian yang menyaring daftar produk yang sudah dimuat berdasarkan nama produk, serta menampilkan pesan ramah jika hasil tidak ditemukan.
3. **Tambahkan filter kategori (digabung dengan pencarian)**  
   Membuat pilihan filter kategori yang dapat bekerja bersamaan dengan pencarian tanpa mengambil ulang data dari API.
4. **Tambahkan tombol pesan WhatsApp di setiap kartu**  
   Menambahkan tombol "Pesan lewat WhatsApp" yang membuka tab baru menuju chat WhatsApp pemilik usaha dengan teks pesan otomatis berisi nama produk yang dipilih.
5. **Terapkan satu keputusan bisnis pilihan pemilik usaha**  
   Mengimplementasikan satu aturan bisnis yang sudah dipilih dari bagian 4 di bawah ini ke tampilan kartu/katalog.
6. **Sambungkan halaman utama (`index` / landing page) dengan halaman katalog**  
   Menambahkan tautan dari halaman utama portofolio ke halaman katalog dan tautan kembali ke halaman utama.

---

## 4. 3 Pilihan Keputusan Bisnis (Silakan Pilih Satu)

> **Keputusan terpilih:** **Opsi A** — Produk dengan stok `0` tetap ditampilkan dengan label **"Stok habis"** dan tombol WhatsApp berubah menjadi **"Kabari saya kalau tersedia"**.  
> **Alasan:** Pelanggan Gen Z tetap mengetahui variasi produk toko yang dimiliki usaha Daily Mart / Groceries meskipun sedang kosong, dan pemilik usaha tetap mendapat peluang penjualan lewat permintaan restock di WhatsApp tanpa membuat pelanggan kebingungan.  
> *(Catatan pengembangan lanjutan: fitur konversi harga ke Rupiah dengan keterangan **"Harga perkiraan"** dari Opsi B juga diterapkan agar harga langsung mudah dipahami pelanggan Indonesia dan mengurangi pertanyaan berulang ke admin.)*

Berikut tiga opsi keputusan bisnis yang paling relevan untuk usaha Daily Mart / Groceries dengan target pelanggan Gen Z:

### Opsi A — Tampilkan Produk Stok Habis dengan Label "Stok Habis" & Tombol "Kabari Saya"
Produk dengan stok `0` tetap ditampilkan di katalog dengan tanda jelas **"Stok habis"**, dan tombol WhatsApp-nya berubah menjadi **"Kabari saya kalau tersedia"**.

- **Kelebihan:**
  - Pelanggan tetap tahu variasi menu/produk yang dimiliki toko meskipun sedang kosong.
  - Pemilik usaha tidak kehilangan calon pembeli karena mereka bisa menitip pesan lewat WhatsApp untuk restock.
- **Kekurangan:**
  - Pelanggan bisa merasa kecewa jika produk yang paling mereka incar ternyata sedang habis.
  - Katalog terlihat lebih penuh jika banyak produk yang stoknya kosong sekaligus.

### Opsi B — Tampilkan Harga Perkiraan dalam Rupiah (IDR)
Mengubah harga bawaan DummyJSON (USD) menjadi format Rupiah Indonesia tanpa desimal menggunakan satu nilai kurs tetap, disertai keterangan **"Harga perkiraan"**.

- **Kelebihan:**
  - Jauh lebih masuk akal dan langsung dipahami pelanggan Gen Z di Indonesia dibanding melihat harga dalam dolar.
  - Pelanggan bisa langsung memperkirakan bujet sebelum menekan tombol WhatsApp.
- **Kekurangan:**
  - Karena nilai kurs bersifat perkiraan dan data berasal dari DummyJSON, harga bisa terlihat tidak bulat atau kurang realistis untuk harga makanan lokal.
  - Jika nanti ada filter harga, rentang harganya harus ikut disesuaikan ke Rupiah.

### Opsi C — Tampilkan Label "Favorit / Best Seller" dan Info Sisa Stok Terbatas
Memberikan label visual seperti **"Favorit"** (misalnya berdasarkan rating tinggi) atau info **"Sisa sedikit"** saat stok menipis pada kartu produk.

- **Kelebihan:**
  - Membantu pelanggan Gen Z yang sering bingung memilih menu agar lebih cepat mengambil keputusan.
  - Menimbulkan rasa urgensi (*FOMO*) sehingga pelanggan terdorong segera memesan lewat WhatsApp.
- **Kekurangan:**
  - Jika terlalu banyak produk diberi label "Favorit", labelnya jadi tidak spesial dan kehilangan kepercayaan pelanggan.
  - Butuh penentuan batas angka yang pas (misalnya batas rating atau batas stok sedikit) agar tidak terasa mengada-ada.

---

## 5. Pemetaan Data API DummyJSON (Tahap 1.2)

Sumber contoh data: `https://dummyjson.com/products?limit=3` (produk pertama, `id: 1`).

| Kebutuhan User | Nama Field | Tipe Data | Contoh Isi | Bisa Kosong? |
|---|---|---|---|---|
| Foto produk | `thumbnail` | `string` (URL) | `"https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"` | **Ya** (bisa kosong / gagal dimuat jika gambar tidak tersedia) |
| Foto tambahan (alternatif) | `images` | `array of string` | `["https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"]` | **Ya** (array bisa kosong `[]`) |
| Nama produk | `title` | `string` | `"Essence Mascara Lash Princess"` | Tidak (selalu ada pada data produk valid) |
| Kategori | `category` | `string` | `"beauty"` | Tidak (selalu ada pada data produk valid) |
| Harga | `price` | `number` | `9.99` | Tidak (bernilai angka `>= 0`) |

**Field pendukung lain yang tersedia di response untuk kebutuhan Opsi A & daftar produk:**
- `id` (`number`, contoh: `1`) — penanda unik tiap produk.
- `stock` (`number`, contoh: `99`) — jumlah stok untuk menentukan status *"Stok habis"* (`stock === 0`).
- `availabilityStatus` (`string`, contoh: `"In Stock"`) — label status ketersediaan bawaan API.

---

**Status:** Implementasi selesai dibangun pada proyek Next.js + Tailwind CSS + TypeScript (`src/app/page.tsx`, `src/app/katalog/page.tsx`, `src/components/ProductCard.tsx`, `src/app/api/products/route.ts`) dan dilengkapi dokumentasi desain di [desain-katalog.md](desain-katalog.md).

