# Desain Katalog Produk — Usaha Daily Mart / Groceries (UMKM)

**Target Pengguna:** Pelanggan Gen Z (mayoritas mengakses dari layar HP)  
**Data per Produk:** `thumbnail`, `title`, `category`, `price`, `stock`  
**Keputusan Bisnis Aktif:** Opsi A — Produk dengan stok habis tetap tampil dengan label *"Stok habis"* dan tombol WhatsApp berubah menjadi *"Kabari saya kalau tersedia"*.

---

## 1. Rancangan Kartu dan Halaman (Tahap 2.1)

### A. Urutan Informasi di Kartu Produk (dari paling penting)
1. **Foto Produk (`thumbnail`) di bagian paling atas kartu**  
   *Alasan:* Untuk produk kebutuhan harian dan bahan makanan bagi pelanggan Gen Z, visual adalah daya tarik pertama sebelum mereka membaca detail lain.
2. **Label Kategori (`category`) & Status Stok (`stock`) sebagai badge kecil di bawah atau sudut foto**  
   *Alasan:* Pelanggan langsung tahu jenis produknya sesuai kebiasaan mencari per kategori, dan langsung melihat apakah menu masih tersedia atau sedang *"Stok habis"* tanpa perlu menebak.
3. **Nama Produk (`title`) dengan teks tebal dan jelas (maksimal 2 baris)**  
   *Alasan:* Setelah tertarik melihat foto, pelanggan langsung memastikan nama menu atau makanannya mudah dibaca sekilas.
4. **Harga Produk (`price`) dengan ukuran menonjol**  
   *Alasan:* Gen Z memutuskan minat beli dengan cepat berdasarkan kecocokan harga; menaruh harga tepat sebelum tombol pesan membantu keputusan instan.
5. **Tombol Aksi WhatsApp di bagian paling bawah kartu (lebar penuh kartu)**  
   *Alasan:* Posisi bawah dan selebar kartu membuat tombol mudah dijangkau ibu jari saat membuka dari HP (tinggi tombol minimal setara area sentuh nyaman ~44–48 piksel) dan langsung mengarahkan ke tindakan memesan.

### B. Letak Pencarian dan Filter
- **Posisi:** Tepat di bawah header/judul singkat katalog, menempel di bagian atas daftar produk (*sticky* ringan atau langsung di atas grid agar mudah diakses saat baru membuka halaman).
- **Susunan di HP:** Ditumpuk vertikal — kolom pencarian di baris atas (lebar penuh), lalu dropdown filter kategori tepat di bawahnya (lebar penuh), disertai tombol reset kecil jika sedang ada filter aktif.
- **Susunan di Desktop:** Sejajar horizontal dalam satu baris — kolom pencarian lebih lebar di sebelah kiri, dropdown filter kategori di sebelah kanan.
- *Alasan:* Di HP, dua elemen yang ditumpuk selebar layar jauh lebih mudah diketik dan ditekan jari dibanding dipersempit bersebelahan. Pelanggan juga bisa langsung mencari atau memilih kategori tanpa harus menggulir ke bawah dulu.

### C. Jumlah Kolom di HP dan di Desktop
- **Layar HP (lebar kecil):** **1 kolom** (atau **2 kolom** khusus jika layar cukup lebar, namun rekomendasi utama adalah **1 kolom** untuk HP standar agar foto makanan besar, nama menu tidak terpotong, dan tombol WhatsApp tetap lebar serta nyaman ditekan).
- **Layar Tablet (lebar sedang):** **2 kolom**.
- **Layar Desktop (lebar besar):** **3 sampai 4 kolom** (maksimal 4 kolom dalam area konten terpusat agar kartu tidak terlalu sempit atau terlalu melar).
- *Alasan:* Kartu di HP perlu ruang lega supaya teks harga, label kategori, dan tombol WhatsApp tidak berdesakan atau salah pencet. Di desktop, beberapa kolom sejajar memaksimalkan layar lebar agar pelanggan bisa membandingkan banyak menu sekaligus.

### D. Warna dan Font (Senada antara Halaman Utama & Halaman Katalog)
Karena proyek dibangun dari nol, palet dan tipografi ini ditetapkan sebagai identitas visual bersama untuk halaman utama (portofolio) dan halaman katalog:

- **Latar Utama Halaman:** `#FFFDF9` (putih hangat / krem sangat lembut)  
  *Alasan:* Memberi kesan bersih, ringan, dan lebih hangat serta menggugah selera untuk tema makanan dibanding putih polos yang kaku.
- **Latar Kartu Produk:** `#FFFFFF` (putih bersih) dengan garis tepi tipis `#EDE6DC`  
  *Alasan:* Membuat foto makanan menonjol dan memisahkan tiap kartu dengan rapi tanpa bayangan berat.
- **Warna Utama / Aksen Brand (Oranye Hangat):** `#EA580C` (hover `#C2410C`)  
  *Alasan:* Warna oranye identik dengan energi Gen Z dan selera makan, mencolok untuk fokus utama tanpa terasa agresif.
- **Warna Tombol Pesan WhatsApp:** `#16A34A` (hijau segar, hover `#15803D`, teks putih `#FFFFFF`)  
  *Alasan:* Langsung dikenali secara instan sebagai tombol WhatsApp yang siap diklik, dengan kontras tinggi agar teks tombol terbaca jelas di luar ruangan.
- **Warna Teks Utama:** `#1C1917` (hitam arang hangat) dan **Teks Sekunder:** `#57534E` (abu kecokelatan)  
  *Alasan:* Kontras tinggi agar judul dan harga mudah dibaca di layar HP tanpa menyilaukan mata.
- **Warna Kondisi Khusus:**
  - Label **Stok Habis:** latar `#FEE2E2` dengan teks `#B91C1C` (merah lembut namun tegas) serta tombol WhatsApp sekunder `#F5F5F4` dengan teks `#1C1917` dan garis tepi `#D6D3D1` agar jelas berbeda dari produk yang siap pesan.
  - Pesan **Error / Gagal:** latar `#FEF2F2` dengan teks `#991B1B`.
- **Font Utama (Teks & UI):** **Plus Jakarta Sans** (cadangan sistem: sans-serif bawaan perangkat)  
  *Alasan:* Gaya hurufnya modern, ramah, rapi untuk angka harga, dan sangat terbaca pada ukuran kecil di layar HP.
- **Ukuran Teks Minimum:** Judul halaman 24–32 piksel, nama produk 16–18 piksel tebal, harga 18 piksel tebal, kategori dan teks bantu minimal 14 piksel agar nyaman dibaca tanpa perlu memperbesar layar.

---

## 2. Rancangan Semua Kondisi (Tahap 2.2)

Semua pesan di bawah menggunakan bahasa yang ramah, singkat, dan mudah dipahami pelanggan tanpa istilah teknis.

### 1. Produk Sedang Dimuat
- **Apa yang dilihat pelanggan:**  
  Beberapa bingkai kartu bayangan berwarna abu-abu lembut yang berkedip halus (jumlah sekitar 6 kartu placeholder) di area daftar produk, disertai kalimat singkat di atasnya: *"Sebentar ya, daftar produk sedang disiapkan..."*
- **Apa yang bisa mereka lakukan berikutnya:**  
  Menunggu beberapa detik hingga foto, nama, dan harga menu muncul otomatis. Kolom pencarian dan halaman tetap rapi dan tidak loncat-loncat.

### 2. Gagal Memuat Produk
- **Apa yang dilihat pelanggan:**  
  Kotak pemberitahuan berwarna lembut di tengah halaman dengan ikon tanda seru ramah, judul **"Waduh, daftar produk belum bisa ditampilkan"**, dan penjelasan singkat: *"Koneksi internet mungkin sedang terganggu atau toko sedang sibuk. Silakan coba muat ulang sebentar lagi."* Di bawahnya ada satu tombol besar **"Coba Lagi"**.
- **Apa yang bisa mereka lakukan berikutnya:**  
  Menekan tombol **"Coba Lagi"** untuk memuat ulang daftar menu, memeriksa koneksi internet di HP mereka, atau menekan tautan **"Kembali ke Beranda"** jika ingin melihat halaman utama terlebih dahulu.

### 3. Hasil Pencarian Kosong
- **Apa yang dilihat pelanggan:**  
  Tampilan bersih di tengah area katalog dengan pesan: **"Produk tidak ditemukan"** diikuti kalimat bantu: *"Coba pakai kata kunci lain atau pilih kategori 'Semua' untuk melihat semua menu yang tersedia."* Di bawahnya tersedia tombol **"Reset Pencarian & Filter"**.
- **Apa yang bisa mereka lakukan berikutnya:**  
  Mengubah kata di kotak pencarian, mengganti pilihan kategori, atau cukup menekan satu kali tombol **"Reset Pencarian & Filter"** untuk langsung memunculkan kembali seluruh daftar produk.

### 4. Stok Habis
- **Apa yang dilihat pelanggan:**  
  Kartu produk tetap terlihat lengkap dengan foto (sedikit diredupkan agar langsung terasa berbeda dari yang siap pesan), ditempeli label jelas bertuliskan **"Stok habis"** di bagian atas kartu. Tombol aksi di bagian bawah tidak lagi bertuliskan pesan sekarang, melainkan **"Kabari saya kalau tersedia"** dengan gaya tombol yang lebih netral.
- **Apa yang bisa mereka lakukan berikutnya:**  
  Pelanggan bisa langsung menekan tombol **"Kabari saya kalau tersedia"** untuk mengirim pesan otomatis ke WhatsApp penjual agar diberi tahu saat menu tersebut tersedia kembali, atau melanjutkan melihat menu lain yang masih tersedia.

### 5. Foto Produk Tidak Muncul
- **Apa yang dilihat pelanggan:**  
  Sebagai pengganti foto yang rusak atau kosong, bagian atas kartu tetap memiliki kotak berukuran sama dengan latar krem lembut (`#F5EFE6`), menampilkan ikon makanan/kemasan sederhana di tengah dan tulisan kecil: **"Foto belum tersedia"**. Tata letak kartu tidak berubah atau berantakan.
- **Apa yang bisa mereka lakukan berikutnya:**  
  Pelanggan tetap dapat membaca kategori, nama produk, harga, status stok, dan menekan tombol **"Pesan lewat WhatsApp"** seperti biasa (atau menanyakan foto terbaru langsung ke penjual lewat chat WhatsApp).

---

**Langkah berikutnya:**  
Apakah rancangan di `desain-katalog.md` sudah sesuai, atau ada bagian tampilan/kalimat yang ingin disesuaikan sebelum kita masuk ke **Tahap 3 (Development)** untuk membangun proyek Next.js + Tailwind CSS + TypeScript secara bertahap?

