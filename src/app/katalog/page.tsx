"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { convertUsdToIdr } from "@/lib/currency";
import type { Product } from "@/types/product";

const PRODUCTS_API_URL = "/api/products";

type PriceRange = "all" | "under-50k" | "50k-to-130k" | "over-130k";
type SortOrder =
  | "default"
  | "name-asc"
  | "name-desc"
  | "price-asc"
  | "price-desc";

const PRICE_RANGE_OPTIONS: { value: PriceRange; label: string }[] = [
  { value: "all", label: "Semua Harga" },
  { value: "under-50k", label: "Hemat (< Rp50.000)" },
  { value: "50k-to-130k", label: "Menengah (Rp50.000 – Rp130.000)" },
  { value: "over-130k", label: "Premium (> Rp130.000)" },
];

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "default", label: "Urutan: Bawaan" },
  { value: "name-asc", label: "Nama: A – Z" },
  { value: "name-desc", label: "Nama: Z – A" },
  { value: "price-asc", label: "Harga: Termurah" },
  { value: "price-desc", label: "Harga: Termahal" },
];

function matchesPriceRange(idrPrice: number, range: PriceRange): boolean {
  if (range === "under-50k") return idrPrice < 50000;
  if (range === "50k-to-130k") return idrPrice >= 50000 && idrPrice <= 130000;
  if (range === "over-130k") return idrPrice > 130000;
  return true;
}

function getMenuCategory(product: Product, useTags: boolean): string {
  if (useTags && product.tags && product.tags.length > 0) {
    return product.tags[0];
  }
  return product.category;
}

/** Stripe-inspired interactive catalog page with unified control surface and editorial spacing. */
export default function KatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] =
    useState<PriceRange>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const loadProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch(PRODUCTS_API_URL);
      if (!res.ok) {
        throw new Error(`Gagal memuat data (status ${res.status})`);
      }
      const data = (await res.json()) as { products?: Product[] };
      setProducts(data.products ?? []);
    } catch {
      setError(
        "Koneksi internet mungkin sedang terganggu atau toko sedang sibuk. Silakan coba muat ulang sebentar lagi."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // If the endpoint only returns a single category (e.g. groceries), derive sub-menu items from product tags.
  const useTagsAsCategory = useMemo(() => {
    const distinctTopCategories = new Set(
      products.map((product) => product.category)
    );
    return distinctTopCategories.size <= 1;
  }, [products]);

  const categoryMenuItems = useMemo(() => {
    const counts = new Map<string, number>();
    for (const product of products) {
      const label = getMenuCategory(product, useTagsAsCategory);
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "id"));
  }, [products, useTagsAsCategory]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matched = products.filter((product) => {
      const idrPrice = convertUsdToIdr(product.price);
      const itemCategory = getMenuCategory(product, useTagsAsCategory);
      const matchesCategory =
        selectedCategory === "all" || itemCategory === selectedCategory;
      const matchesPrice = matchesPriceRange(idrPrice, selectedPriceRange);
      const matchesStock = !onlyInStock || product.stock > 0;
      const matchesSearch =
        normalizedQuery === "" ||
        product.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesPrice && matchesStock && matchesSearch;
    });

    if (sortOrder === "name-asc") {
      return [...matched].sort((a, b) => a.title.localeCompare(b.title, "id"));
    }
    if (sortOrder === "name-desc") {
      return [...matched].sort((a, b) => b.title.localeCompare(a.title, "id"));
    }
    if (sortOrder === "price-asc") {
      return [...matched].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "price-desc") {
      return [...matched].sort((a, b) => b.price - a.price);
    }
    return matched;
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedPriceRange,
    sortOrder,
    onlyInStock,
    useTagsAsCategory,
  ]);

  const hasActiveFilter =
    searchQuery.trim() !== "" ||
    selectedCategory !== "all" ||
    selectedPriceRange !== "all" ||
    sortOrder !== "default" ||
    onlyInStock;

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedPriceRange("all");
    setSortOrder("default");
    setOnlyInStock(false);
  };

  const activePriceLabel = PRICE_RANGE_OPTIONS.find(
    (option) => option.value === selectedPriceRange
  )?.label;
  const activeSortLabel = SORT_OPTIONS.find(
    (option) => option.value === sortOrder
  )?.label;

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      {/* Cohesive Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-brand-border/80 bg-brand-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-text transition-colors hover:text-brand-accent"
          >
            <span aria-hidden="true" className="text-brand-accent">
              ←
            </span>
            <span>Kembali ke Portofolio</span>
          </Link>

          <div className="flex items-center gap-2.5 text-xs font-medium text-brand-muted sm:text-sm">
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-accent text-[11px] font-bold text-white"
            >
              D
            </span>
            <span>Dendi Ananda Putra</span>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        {/* Editorial Catalog Header + Compact Metadata Strip */}
        <section className="mb-8 flex flex-col justify-between gap-6 border-b border-brand-border/80 pb-8 lg:mb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-card px-3 py-1 text-xs font-semibold tracking-wide text-brand-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-brand-accent"
              />
              Daily Mart &middot; Groceries
            </div>
            <h1 className="text-3xl font-bold tracking-[-0.03em] text-brand-text sm:text-4xl">
              Katalog Daily Mart
            </h1>
            <p className="text-sm leading-[1.7] text-brand-muted sm:text-base">
              Pilihan bahan makanan, minuman, dan kebutuhan harian. Pilih
              kategori di bawah, cari produk yang dibutuhkan, lalu pesan
              langsung lewat WhatsApp tanpa menunggu foto satu per satu.
            </p>
          </div>

          {!isLoading && !error && products.length > 0 && (
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-brand-border bg-brand-card p-3.5 shadow-[0_2px_10px_-4px_rgba(28,25,23,0.06)] sm:flex sm:items-center sm:gap-5 sm:px-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Total Produk
                </p>
                <p className="tabular-nums mt-0.5 text-base font-bold text-brand-text">
                  {products.length} Produk
                </p>
              </div>
              <div
                aria-hidden="true"
                className="hidden h-8 w-px bg-brand-border sm:block"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Estimasi Kurs
                </p>
                <p className="tabular-nums mt-0.5 text-base font-bold text-brand-text">
                  1 USD = Rp16.000
                </p>
              </div>
            </div>
          )}
        </section>

        {isLoading && (
          <section aria-label="Memuat daftar produk">
            <p className="mb-5 text-sm font-medium text-brand-muted">
              Sebentar ya, daftar produk sedang disiapkan...
            </p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-brand-border bg-brand-card"
                >
                  <div className="aspect-[4/3] w-full animate-pulse bg-brand-placeholder" />
                  <div className="space-y-3 p-6">
                    <div className="h-5 w-20 animate-pulse rounded-full bg-brand-placeholder" />
                    <div className="h-5 w-4/5 animate-pulse rounded bg-brand-placeholder" />
                    <div className="h-6 w-28 animate-pulse rounded bg-brand-placeholder" />
                    <div className="h-11 w-full animate-pulse rounded-xl bg-brand-placeholder" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {!isLoading && error && (
          <section
            role="alert"
            className="mx-auto my-10 max-w-lg rounded-2xl border border-red-200 bg-[#FEF2F2] p-8 text-center text-[#991B1B]"
          >
            <h2 className="text-lg font-bold">
              Waduh, daftar produk belum bisa ditampilkan
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{error}</p>
            <button
              type="button"
              onClick={loadProducts}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
            >
              Coba Lagi
            </button>
          </section>
        )}

        {!isLoading && !error && products.length === 0 && (
          <section className="mx-auto my-10 max-w-lg rounded-2xl border border-brand-border bg-brand-card p-8 text-center">
            <h2 className="text-lg font-bold text-brand-text">
              Belum ada produk yang tersedia saat ini
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              Daftar produk toko sedang kosong. Silakan muat ulang beberapa saat
              lagi.
            </p>
            <button
              type="button"
              onClick={loadProducts}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-accent-hover"
            >
              Muat Ulang
            </button>
          </section>
        )}

        {!isLoading && !error && products.length > 0 && (
          <>
            {/* Unified Control Surface (Search + Price + Sort + Stock + Category Menu + Active Chips) */}
            <section
              aria-label="Kontrol pencarian, kategori, dan filter produk"
              className="mb-8 rounded-3xl border border-brand-border bg-brand-card p-4 shadow-[0_4px_20px_-8px_rgba(28,25,23,0.06)] sm:p-6"
            >
              {/* Row 1: Search, Price Range, Sort, Stock Toggle */}
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="relative flex-1">
                  <label htmlFor="search-product" className="sr-only">
                    Cari nama produk
                  </label>
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                    />
                  </svg>
                  <input
                    id="search-product"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama produk..."
                    className="min-h-[44px] w-full rounded-xl border border-brand-border bg-brand-bg py-2 pl-10 pr-4 text-sm text-brand-text placeholder:text-brand-muted focus:border-brand-accent focus:outline-none sm:text-base"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:items-center">
                  <div className="lg:w-56">
                    <label htmlFor="price-filter" className="sr-only">
                      Filter rentang harga
                    </label>
                    <select
                      id="price-filter"
                      value={selectedPriceRange}
                      onChange={(e) =>
                        setSelectedPriceRange(e.target.value as PriceRange)
                      }
                      className="min-h-[44px] w-full rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2 text-sm text-brand-text focus:border-brand-accent focus:outline-none"
                    >
                      {PRICE_RANGE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="lg:w-44">
                    <label htmlFor="sort-order" className="sr-only">
                      Urutkan produk
                    </label>
                    <select
                      id="sort-order"
                      value={sortOrder}
                      onChange={(e) =>
                        setSortOrder(e.target.value as SortOrder)
                      }
                      className="min-h-[44px] w-full rounded-xl border border-brand-border bg-brand-bg px-3.5 py-2 text-sm text-brand-text focus:border-brand-accent focus:outline-none"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOnlyInStock((prev) => !prev)}
                    aria-pressed={onlyInStock}
                    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                      onlyInStock
                        ? "border-brand-accent bg-orange-50 text-brand-accent"
                        : "border-brand-border bg-brand-bg text-brand-text hover:border-brand-accent/60"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        onlyInStock ? "bg-brand-accent" : "bg-brand-muted/50"
                      }`}
                    />
                    <span className="whitespace-nowrap">Stok tersedia</span>
                  </button>
                </div>
              </div>

              {/* Row 2: Horizontal Category Menu */}
              <div className="mt-4 border-t border-brand-border/70 pt-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
                    Menu Kategori
                  </span>
                  {selectedCategory !== "all" && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("all")}
                      className="text-xs font-semibold text-brand-accent hover:text-brand-accent-hover"
                    >
                      Lihat semua kategori
                    </button>
                  )}
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    aria-pressed={selectedCategory === "all"}
                    className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                      selectedCategory === "all"
                        ? "bg-brand-accent text-white shadow-sm"
                        : "border border-brand-border bg-brand-bg text-brand-text hover:border-brand-accent/60 hover:text-brand-accent"
                    }`}
                  >
                    <span>Semua Produk</span>
                    <span
                      className={`tabular-nums rounded-full px-2 py-0.5 text-xs ${
                        selectedCategory === "all"
                          ? "bg-white/20 text-white"
                          : "bg-brand-placeholder text-brand-muted"
                      }`}
                    >
                      {products.length}
                    </span>
                  </button>

                  {categoryMenuItems.map((item) => {
                    const isActive = selectedCategory === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setSelectedCategory(item.name)}
                        aria-pressed={isActive}
                        className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold capitalize transition-colors ${
                          isActive
                            ? "bg-brand-accent text-white shadow-sm"
                            : "border border-brand-border bg-brand-bg text-brand-text hover:border-brand-accent/60 hover:text-brand-accent"
                        }`}
                      >
                        <span>{item.name}</span>
                        <span
                          className={`tabular-nums rounded-full px-2 py-0.5 text-xs ${
                            isActive
                              ? "bg-white/20 text-white"
                              : "bg-brand-placeholder text-brand-muted"
                          }`}
                        >
                          {item.count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 3: Live Results & Active Filter Chips */}
              <div className="mt-4 flex flex-col gap-2.5 border-t border-brand-border/70 pt-3.5 text-xs text-brand-muted sm:flex-row sm:items-center sm:justify-between sm:text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span>
                    Menampilkan{" "}
                    <strong className="tabular-nums font-semibold text-brand-text">
                      {filteredProducts.length}
                    </strong>{" "}
                    dari{" "}
                    <span className="tabular-nums">{products.length}</span>{" "}
                    produk
                  </span>

                  {searchQuery.trim() !== "" && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-brand-accent hover:bg-orange-100"
                    >
                      Cari: &ldquo;{searchQuery.trim()}&rdquo;
                      <span aria-hidden="true">×</span>
                    </button>
                  )}

                  {selectedCategory !== "all" && (
                    <button
                      type="button"
                      onClick={() => setSelectedCategory("all")}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium capitalize text-brand-accent hover:bg-orange-100"
                    >
                      Kategori: {selectedCategory}
                      <span aria-hidden="true">×</span>
                    </button>
                  )}

                  {selectedPriceRange !== "all" && activePriceLabel && (
                    <button
                      type="button"
                      onClick={() => setSelectedPriceRange("all")}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-brand-accent hover:bg-orange-100"
                    >
                      {activePriceLabel}
                      <span aria-hidden="true">×</span>
                    </button>
                  )}

                  {sortOrder !== "default" && activeSortLabel && (
                    <button
                      type="button"
                      onClick={() => setSortOrder("default")}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-brand-accent hover:bg-orange-100"
                    >
                      {activeSortLabel}
                      <span aria-hidden="true">×</span>
                    </button>
                  )}

                  {onlyInStock && (
                    <button
                      type="button"
                      onClick={() => setOnlyInStock(false)}
                      className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-brand-accent hover:bg-orange-100"
                    >
                      Stok tersedia
                      <span aria-hidden="true">×</span>
                    </button>
                  )}

                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="text-xs font-semibold text-brand-muted underline underline-offset-2 hover:text-brand-text"
                    >
                      Reset semua
                    </button>
                  )}
                </div>

                <span className="text-xs text-brand-muted">
                  Harga tampil dalam Rupiah (perkiraan)
                </span>
              </div>
            </section>

            {filteredProducts.length === 0 ? (
              <section className="mx-auto my-10 max-w-lg rounded-2xl border border-brand-border bg-brand-card p-8 text-center">
                <h2 className="text-lg font-bold text-brand-text">
                  Produk tidak ditemukan
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Coba pakai kata kunci lain, pilih &apos;Semua Produk&apos;,
                  atau atur ulang filter harga yang sedang aktif.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-accent-hover"
                >
                  Reset Pencarian &amp; Filter
                </button>
              </section>
            ) : (
              <section aria-label="Daftar produk">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <footer className="mt-12 border-t border-brand-border bg-brand-bg">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-7 text-xs text-brand-muted sm:flex-row sm:items-center sm:px-8 sm:text-sm lg:px-10">
          <p>
            Katalog Daily Mart &middot; Dikembangkan oleh Dendi Ananda Putra
          </p>
          <Link
            href="/"
            className="font-semibold text-brand-accent transition-colors hover:text-brand-accent-hover"
          >
            ← Kembali ke Portofolio
          </Link>
        </div>
      </footer>
    </div>
  );
}
