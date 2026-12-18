"use client";

import { useState } from "react";
import { convertUsdToIdr, formatRupiah } from "@/lib/currency";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

// Placeholder store WhatsApp number (format: 628xxx without + or leading 0).
const WHATSAPP_NUMBER = "6281200000000";

/** Displays a refined product card with image fallback, category tag, tabular IDR price, and WhatsApp CTA. */
export default function ProductCard({ product }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const showFallback = imgError || !product.thumbnail;
  const isOutOfStock = product.stock <= 0;
  const idrPrice = convertUsdToIdr(product.price);

  const orderMessage = isOutOfStock
    ? `Halo, tolong kabari saya kalau ${product.title} sudah tersedia kembali.`
    : `Halo, saya mau pesan ${product.title}. Apakah masih tersedia?`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent/35 hover:shadow-[0_12px_28px_-10px_rgba(28,25,23,0.10)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-placeholder">
        {isOutOfStock && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#FEE2E2] px-3 py-1 text-xs font-bold text-[#B91C1C] shadow-sm">
            Stok habis
          </span>
        )}
        {showFallback ? (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-brand-muted ${isOutOfStock ? "opacity-60" : ""
              }`}
          >
            <svg
              aria-hidden="true"
              className="h-10 w-10 text-brand-accent/60"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0 3.354 3.354 0 0 0-3 0 3.354 3.354 0 0 1-3 0L3 16.5m15-3.379a48.474 48.474 0 0 0-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 0 1 6 13.12M12.265 3.11a.375.375 0 1 1-.53 0L12 2.845l.265.265Z"
              />
            </svg>
            <span className="text-sm font-medium">Foto belum tersedia</span>
          </div>
        ) : (
          <img
            src={product.thumbnail}
            alt={product.title}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${isOutOfStock ? "opacity-60" : ""
              }`}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold capitalize text-brand-accent">
            {product.tags?.[0] ?? product.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted">
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${isOutOfStock ? "bg-[#B91C1C]" : "bg-brand-whatsapp"
                }`}
            />
            {isOutOfStock ? "Habis" : `Stok: ${product.stock}`}
          </span>
        </div>

        <h2 className="mt-3 line-clamp-2 min-h-[2.75rem] text-base font-bold leading-snug tracking-tight text-brand-text sm:text-lg">
          {product.title}
        </h2>

        <div className="mt-auto pt-4">
          <div className="border-t border-brand-border/70 pt-3.5">
            <p className="tabular-nums text-lg font-bold tracking-tight text-brand-text sm:text-xl">
              {formatRupiah(idrPrice)}
            </p>
            <p className="mt-0.5 text-xs text-brand-muted">Harga perkiraan</p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 ${isOutOfStock
                ? "border border-[#D6D3D1] bg-[#F5F5F4] text-brand-text hover:bg-stone-200"
                : "bg-brand-whatsapp text-white hover:bg-brand-whatsapp-hover"
              }`}
          >
            <span>
              {isOutOfStock
                ? "Kabari saya kalau tersedia"
                : "Pesan lewat WhatsApp"}
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
