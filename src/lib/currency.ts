export const USD_TO_IDR_RATE = 16000;

const idrFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Converts a USD price from the API to a rounded IDR integer. */
export function convertUsdToIdr(usdPrice: number): number {
  return Math.round(usdPrice * USD_TO_IDR_RATE);
}

/** Formats an IDR amount using Indonesian currency rules without decimals. */
export function formatRupiah(idrAmount: number): string {
  return idrFormatter.format(idrAmount);
}

