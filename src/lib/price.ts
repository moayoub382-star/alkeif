const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** 11.95 -> "$11.95". Always en-US: like the phone number and street address,
 *  prices keep the "$" and Western numerals in every locale (see site.ts). */
export function formatPrice(amount: number): string {
  return usd.format(amount);
}
