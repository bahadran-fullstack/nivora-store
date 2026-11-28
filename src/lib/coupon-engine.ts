/** Coupon validation & discount calculation (client-side, mirrors commerce data). */
import { findCoupon } from '../data/commerce';
import type { Coupon } from '../data/types';
import { couponUsedCount } from './store';

export interface CouponResult {
  ok: boolean;
  coupon?: Coupon;
  error?: string;
}

export function validateCoupon(code: string, subtotal: number): CouponResult {
  const coupon = findCoupon(code);
  if (!coupon) return { ok: false, error: 'کد تخفیف وارد شده معتبر نیست.' };
  if (new Date(coupon.expiresAt) < new Date()) return { ok: false, error: 'این کد تخفیف منقضی شده است.' };
  if (subtotal < coupon.minAmount)
    return { ok: false, error: `این کد فقط برای سبد بالای ${coupon.minAmount.toLocaleString('fa-IR')} تومان فعال است.` };
  if (couponUsedCount(coupon.code) >= coupon.usageLimit)
    return { ok: false, error: 'سقف استفاده از این کد تکمیل شده است.' };
  return { ok: true, coupon };
}

export function couponDiscountOf(coupon: Coupon, subtotal: number): { discount: number; freeship: boolean } {
  if (!coupon) return { discount: 0, freeship: false };
  if (coupon.type === 'fixed') return { discount: Math.min(coupon.value, subtotal), freeship: false };
  if (coupon.type === 'percent') {
    const raw = Math.round((subtotal * coupon.value) / 100);
    return { discount: Math.min(raw, coupon.maxDiscount ?? raw), freeship: false };
  }
  return { discount: 0, freeship: true };
}

export function validatePhone(p: string): boolean {
  return /^09\d{9}$/.test(p.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))));
}

export function toEnDigits(s: string): string {
  return s.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)));
}
