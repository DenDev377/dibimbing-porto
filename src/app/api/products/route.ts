import { NextResponse } from "next/server";
import type { Product } from "@/types/product";

/**
 * Server-side BFF endpoint that reads PRODUCTS_API_URL from env
 * and returns products directly without exposing upstream URLs to the client.
 */
export async function GET() {
  const productsApiUrl = process.env.PRODUCTS_API_URL;

  if (!productsApiUrl) {
    return NextResponse.json(
      { error: "PRODUCTS_API_URL belum dikonfigurasi di environment." },
      { status: 500 }
    );
  }

  try {
    const upstreamRes = await fetch(productsApiUrl, {
      next: { revalidate: 300 },
    });

    if (!upstreamRes.ok) {
      return NextResponse.json(
        { error: `Gagal mengambil data produk (status ${upstreamRes.status}).` },
        { status: upstreamRes.status }
      );
    }

    const data = (await upstreamRes.json()) as { products?: Product[] };
    return NextResponse.json({ products: data.products ?? [] });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menghubungi server produk." },
      { status: 502 }
    );
  }
}
