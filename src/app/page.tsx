import Link from "next/link";

interface TechSkill {
  index: string;
  name: string;
  role: string;
  description: string;
}

const techStack: TechSkill[] = [
  {
    index: "01",
    name: "Next.js",
    role: "Kerangka Kerja Full-Stack",
    description:
      "Mengelola routing halaman, API route handler di sisi server, serta performa muat awal yang cepat dan terstruktur.",
  },
  {
    index: "02",
    name: "Tailwind CSS",
    role: "Sistem Desain & Tata Letak",
    description:
      "Menjaga konsistensi ritme jarak, tipografi presisi, dan tampilan responsif dari layar ponsel hingga desktop lebar.",
  },
  {
    index: "03",
    name: "TypeScript",
    role: "Keamanan Tipe & Kualitas Kode",
    description:
      "Memastikan struktur data API, komponen, dan state aplikasi tervalidasi sejak awal untuk meminimalkan bug.",
  },
];

const projectHighlights = [
  "Endpoint API terpusat di server melalui environment (.env)",
  "Info stok tersedia & konversi harga Rupiah mengurangi chat berulang ke admin",
  "Menu kategori horizontal, pencarian cepat, dan pengurutan real-time",
  "Integrasi pemesanan WhatsApp langsung & tombol notifikasi saat stok habis",
];

const businessDecisions = [
  {
    title: "Produk Stok 0 Tetap Tampil dengan Label “Stok Habis”",
    detail: "Tombol berubah menjadi “Kabari saya kalau tersedia” lewat WhatsApp.",
    reason:
      "Alasan: Pelanggan Gen Z tetap mengetahui variasi produk toko meskipun sedang kosong, dan pemilik usaha tetap bisa menangkap minat pembeli lewat permintaan restock.",
  },
  {
    title: "Harga API Dikonversi ke Rupiah (IDR)",
    detail: "Menggunakan kurs tetap Rp16.000 dengan keterangan “Harga perkiraan”.",
    reason:
      "Alasan: Pelanggan langsung memahami perkiraan harga tanpa harus menghitung kurs dolar sendiri, sehingga mengurangi pertanyaan harga berulang ke admin.",
  },
];

/** Stripe-inspired editorial portfolio landing page for Dendi Ananda Putra. */
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      {/* Sticky Minimal Navigation */}
      <header className="sticky top-0 z-30 border-b border-brand-border/80 bg-brand-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 text-sm font-bold tracking-tight text-brand-text transition-colors hover:text-brand-accent sm:text-base"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-brand-accent text-xs font-bold text-white"
            >
              D
            </span>
            <span>Dendi Ananda Putra</span>
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-1 sm:gap-5"
          >
            <a
              href="#tentang"
              className="hidden min-h-[44px] items-center px-2.5 text-sm font-medium text-brand-muted transition-colors hover:text-brand-text sm:inline-flex"
            >
              Tentang
            </a>
            <a
              href="#keahlian"
              className="hidden min-h-[44px] items-center px-2.5 text-sm font-medium text-brand-muted transition-colors hover:text-brand-text sm:inline-flex"
            >
              Tech Stack
            </a>
            <a
              href="#proyek"
              className="hidden min-h-[44px] items-center px-2.5 text-sm font-medium text-brand-muted transition-colors hover:text-brand-text sm:inline-flex"
            >
              Proyek
            </a>
            <Link
              href="/katalog"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-brand-text px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-accent sm:text-sm"
            >
              <span>Buka Katalog</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Asymmetric Hero Section */}
        <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-7">

              <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-brand-text sm:text-5xl lg:text-[3.5rem]">
                Dendi Ananda Putra
              </h1>

              <p className="mt-5 max-w-xl text-base leading-[1.7] text-brand-muted sm:text-lg">
                Merancang dan membangun antarmuka web modern yang{" "}
                <span className="font-semibold text-brand-text">
                  cepat, presisi, dan nyaman digunakan
                </span>{" "}
                menggunakan{" "}
                <span className="font-semibold text-brand-text">
                  Next.js, Tailwind CSS, dan TypeScript
                </span>
                .
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  href="/katalog"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-accent-hover sm:text-base"
                >
                  <span>Jelajahi Katalog Produk</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
                <a
                  href="#proyek"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-brand-border bg-brand-card px-6 py-3 text-sm font-semibold text-brand-text transition-colors hover:border-brand-accent/60 hover:text-brand-accent sm:text-base"
                >
                  Lihat Detail Proyek
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-brand-border/80 pt-6 text-xs font-medium text-brand-muted sm:text-sm">
                <span>Next.js App Router</span>
                <span aria-hidden="true" className="text-brand-border">
                  •
                </span>
                <span>Tailwind CSS</span>
                <span aria-hidden="true" className="text-brand-border">
                  •
                </span>
                <span>TypeScript Strict</span>
              </div>
            </div>

            {/* Hero Right Visual Preview Card (Stripe-style UI Preview) */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-brand-border bg-brand-card p-6 shadow-[0_12px_36px_-12px_rgba(28,25,23,0.10)] sm:p-7">
                <div className="flex items-center justify-between border-b border-brand-border/80 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                      Karya Unggulan
                    </p>
                    <p className="mt-1 text-base font-bold text-brand-text">
                      Katalog Produk Interaktif
                    </p>
                  </div>
                  <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-brand-accent">
                    Siap Pakai
                  </span>
                </div>

                {/* Mini Product Preview */}
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl border border-brand-border/90 bg-brand-bg p-3.5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                        Daily Mart &middot; Groceries
                      </span>
                      <p className="mt-0.5 text-sm font-bold text-brand-text">
                        Bahan Makanan &amp; Kebutuhan Harian
                      </p>
                    </div>
                    <span className="tabular-nums text-sm font-bold text-brand-text">
                      Rp31.840
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-brand-border/90 bg-brand-bg p-3.5">
                      <p className="text-xs text-brand-muted">Mata Uang</p>
                      <p className="mt-1 text-sm font-bold text-brand-text">
                        Rupiah (IDR)
                      </p>
                    </div>
                    <div className="rounded-2xl border border-brand-border/90 bg-brand-bg p-3.5">
                      <p className="text-xs text-brand-muted">Pemesanan</p>
                      <p className="mt-1 text-sm font-bold text-brand-whatsapp">
                        WhatsApp Langsung
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-brand-border/80 pt-4 text-xs text-brand-muted">
                  <span>API Route: /api/products</span>
                  <Link
                    href="/katalog"
                    className="font-semibold text-brand-accent hover:text-brand-accent-hover"
                  >
                    Buka Halaman →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tentang Saya — Editorial Split */}
        <section
          id="tentang"
          className="scroll-mt-20 border-t border-brand-border/80 bg-brand-card/50"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                  Tentang Saya
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-snug tracking-[-0.025em] text-brand-text sm:text-3xl">
                  Sederhana di Permukaan, Terstruktur di Balik Layar.
                </h2>
              </div>

              <div className="space-y-6 lg:col-span-7">
                <p className="text-base leading-[1.75] text-brand-muted sm:text-lg">
                  Sebagai Junior Web Developer, saya fokus merancang pengalaman
                  pengguna yang langsung bisa dipahami sejak detik pertama
                  halaman terbuka. Mulai dari hierarki tipografi berbahasa
                  Indonesia, ritme padding dan margin yang konsisten, hingga alur
                  data yang aman.
                </p>

                <div className="grid grid-cols-1 gap-4 border-t border-brand-border/80 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="text-sm font-bold text-brand-text">
                      Tata Letak Presisi
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-sm">
                      Skala jarak serasi dan fokus pada keterbacaan.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-text">
                      Mobile-First
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-sm">
                      Tombol nyaman disentuh dan bebas geser samping di HP.
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-text">
                      Kode Bersih
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-sm">
                      Komponen modular dengan TypeScript dan .env terkelola.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack — 3-Column Bento */}
        <section
          id="keahlian"
          className="scroll-mt-20 border-t border-brand-border/80"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                Tech Stack Utama
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-brand-text sm:text-3xl">
                Teknologi yang Saya Gunakan
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
              {techStack.map((skill) => (
                <article
                  key={skill.name}
                  className="flex flex-col rounded-2xl border border-brand-border bg-brand-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent/40 hover:shadow-[0_10px_28px_-10px_rgba(28,25,23,0.08)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                      {skill.role}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-brand-muted/60">
                      {skill.index}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-brand-text">
                    {skill.name}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-brand-muted sm:text-base">
                    {skill.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Proyek Unggulan */}
        <section
          id="proyek"
          className="scroll-mt-20 border-t border-brand-border/80 bg-brand-card/50"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                Karya Pilihan
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-[-0.025em] text-brand-text sm:text-3xl">
                Proyek
              </h2>
            </div>

            <article className="mt-10 overflow-hidden rounded-3xl border border-brand-border bg-brand-card shadow-[0_8px_30px_-12px_rgba(28,25,23,0.08)]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                  <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold tracking-wide text-brand-accent">
                    Next.js · Tailwind CSS · TypeScript · REST API
                  </span>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-brand-text sm:text-3xl">
                    Katalog Produk Interaktif
                  </h3>
                  <p className="mt-4 text-sm leading-[1.75] text-brand-muted sm:text-base">
                    Solusi katalog digital untuk usaha Daily Mart (bahan
                    makanan, minuman, dan kebutuhan harian) dengan target
                    pelanggan Gen Z. Menggantikan pengiriman foto satu per satu
                    lewat WhatsApp menjadi etalase web yang mudah dicari,
                    difilter per kategori produk, dan langsung terhubung ke chat
                    pemesanan.
                  </p>

                  <ul className="mt-6 space-y-2.5 text-sm text-brand-text">
                    {projectHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[10px] font-bold text-brand-accent"
                        >
                          ✓
                        </span>
                        <span className="leading-relaxed text-brand-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Link
                      href="/katalog"
                      className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-accent-hover sm:text-base"
                    >
                      <span>Buka Katalog Produk</span>
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Architecture / Spec Panel */}
                <div className="flex flex-col justify-between border-t border-brand-border bg-brand-bg/70 p-7 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
                  <div className="space-y-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-muted">
                      Ringkasan Arsitektur
                    </p>

                    <div className="space-y-3">
                      <div className="rounded-2xl border border-brand-border bg-brand-card p-4">
                        <p className="text-xs text-brand-muted">Alur Data</p>
                        <p className="mt-1 text-sm font-semibold text-brand-text">
                          REST API → Server Route → Katalog UI
                        </p>
                      </div>
                      <div className="rounded-2xl border border-brand-border bg-brand-card p-4">
                        <p className="text-xs text-brand-muted">
                          Kondisi Antarmuka
                        </p>
                        <p className="mt-1 text-sm font-semibold text-brand-text">
                          Loading, Error Retry, Kosong, Stok Habis, Foto Fallback
                        </p>
                      </div>
                      <div className="rounded-2xl border border-brand-border bg-brand-card p-4">
                        <p className="text-xs text-brand-muted">
                          Desain Responsif
                        </p>
                        <p className="mt-1 text-sm font-semibold text-brand-text">
                          1 Kolom HP · 2 Kolom Tablet · 3–4 Kolom Desktop
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-xs text-brand-muted">
                    Dibangun dengan pendekatan mobile-first dan tipografi
                    berbahasa Indonesia.
                  </p>
                </div>
              </div>
            </article>

            {/* Studi Kasus & Alasan Keputusan Bisnis */}
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {businessDecisions.map((decision) => (
                <article
                  key={decision.title}
                  className="rounded-2xl border border-brand-border bg-brand-card p-6 sm:p-7"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent">
                    Keputusan Bisnis
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-brand-text">
                    {decision.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-brand-text/90">
                    {decision.detail}
                  </p>
                  <p className="mt-3 border-t border-brand-border/70 pt-3 text-sm leading-relaxed text-brand-muted">
                    {decision.reason}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-brand-border bg-brand-bg">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-brand-muted sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <p>
            &copy; {new Date().getFullYear()} Dendi Ananda Putra &middot; Junior
            Web Developer
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#tentang"
              className="font-medium transition-colors hover:text-brand-text"
            >
              Tentang
            </a>
            <a
              href="#keahlian"
              className="font-medium transition-colors hover:text-brand-text"
            >
              Tech Stack
            </a>
            <Link
              href="/katalog"
              className="font-semibold text-brand-accent transition-colors hover:text-brand-accent-hover"
            >
              Katalog Produk
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
