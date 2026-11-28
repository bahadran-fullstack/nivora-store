/** Persian locale formatting: digits, prices, dates. */

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/** Convert Latin digits inside a string to Persian digits. */
export function toFa(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

/** Format a Toman amount with Persian thousand separators (e.g. ۱٬۲۸۴٬۰۰۰). */
export function formatPrice(toman: number): string {
  return toFa(Math.round(toman).toLocaleString('en-US').replace(/,/g, '٬'));
}

/** Price + unit label. */
export function priceUnit(): string {
  return 'تومان';
}

/** Discount percent between old and current price. */
export function discountPercent(price: number, oldPrice?: number | null): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/** ISO-ish Jalali date rendering via Intl (fa-IR-u-ca-persian). */
export function formatDateFa(date: Date): string {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return toFa(date.toISOString().slice(0, 10));
  }
}

/** Persian star display like ★★★★☆ */
export function stars(rating: number): string {
  const full = Math.round(rating);
  return '★★★★★'.slice(0, full) + '☆☆☆☆☆'.slice(0, 5 - full);
}
