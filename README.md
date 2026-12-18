# Portofolio Web & Katalog Produk Interaktif — Dendi Ananda Putra

Proyek **Mini Portofolio & Studi Kasus Katalog UMKM (Daily Mart / Groceries)** yang dibangun menggunakan **Next.js (App Router)**, **Tailwind CSS**, dan **TypeScript**.

---

## Studi Kasus

- **Masalah Klien:** Sebuah UMKM **Daily Mart / Groceries** (bahan makanan, minuman, & kebutuhan harian) masih mengirim foto produk satu per satu lewat WhatsApp. Pelanggan Gen Z kesulitan mencari produk berdasarkan kategori, dan admin harus menjawab pertanyaan harga serta ketersediaan stok yang sama setiap hari.
- **Solusi:** Membangun halaman katalog interaktif berbasis data API yang cepat dibuka dari HP, mudah dicari dan difilter, menampilkan harga Rupiah serta status stok secara jelas, dan langsung terhubung ke chat WhatsApp dengan nama produk terisi otomatis.

---

## Fitur Utama

1. **Portofolio Profesional (`/`):**
   - Profil **Dendi Ananda Putra** (*Junior Web Developer*) dengan tech stack utama **Next.js**, **Tailwind CSS**, dan **TypeScript**.
   - Penjelasan studi kasus, arsitektur aplikasi, alasan keputusan bisnis, dan tautan langsung ke `/katalog`.
2. **Katalog Produk Interaktif (`/katalog`):**
   - **Data dari API via Server Route (`/api/products`):** Mengambil data kategori `groceries` dari DummyJSON melalui konfigurasi `.env` (dengan *fallback* URL publik agar tetap berjalan di deployment).
   - **Semua Kondisi Antarmuka:** Tampilan *loading skeleton*, pesan error ramah + tombol **Coba Lagi**, kondisi daftar kosong, hasil filter kosong, dan *fallback* jika foto gagal dimuat.
   - **Pencarian & Filtering:** Input pencarian nama produk, menu kategori horizontal (*pills*) dengan jumlah item, filter rentang harga Rupiah, urutkan (bawaan, nama A–Z/Z–A, harga termurah/termahal), toggle **Stok tersedia**, dan *active filter chips*.
   - **Tombol Pesan WhatsApp:** Membuka `wa.me` di tab baru dengan teks pesan otomatis berisi nama produk (memakai `encodeURIComponent`).

---

## Keputusan Bisnis & Alasannya

1. **Produk Stok `0` Tetap Tampil dengan Label *"Stok habis"*:**  
   Tombol aksi otomatis berubah menjadi **"Kabari saya kalau tersedia"** ke WhatsApp.  
   *Alasan:* Pelanggan tetap tahu variasi produk yang dijual toko meski sedang habis, dan pemilik usaha tetap bisa menangkap calon pembeli lewat permintaan *restock*.
2. **Harga Ditampilkan dalam Rupiah (`1 USD = Rp16.000`, *"Harga perkiraan"*):**  
   *Alasan:* Pelanggan Gen Z di Indonesia langsung memahami kecocokan harga tanpa menghitung kurs dolar sendiri, sehingga mengurangi chat tanya harga berulang ke admin.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

### Konfigurasi Environment (`.env`)

Lihat contoh pada `.env.example`:

```env
PRODUCTS_API_URL=https://dummyjson.com/products/category/groceries?limit=0
```

*(Opsional: atur `NEXT_PUBLIC_WHATSAPP_NUMBER=628xxxxxxxxxx` jika ingin mengganti nomor WhatsApp placeholder.)*

