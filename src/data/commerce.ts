import type { Coupon, ShippingMethod, ReviewSample } from './types';

/** Active coupon codes for the storefront checkout. */
export const coupons: Coupon[] = [
  {
    code: 'NIVORA10',
    type: 'percent',
    value: 10,
    minAmount: 500000,
    maxDiscount: 300000,
    expiresAt: '2027-03-20',
    usageLimit: 3,
    title: '۱۰٪ تخفیف تا سقف ۳۰۰٬۰۰۰ تومان — حداقل خرید ۵۰۰٬۰۰۰ تومان',
  },
  {
    code: 'WELCOME150',
    type: 'fixed',
    value: 150000,
    minAmount: 1000000,
    expiresAt: '2027-03-20',
    usageLimit: 1,
    title: '۱۵۰٬۰۰۰ تومان تخفیف اولین خرید — حداقل سبد ۱٬۰۰۰٬۰۰۰ تومان',
  },
  {
    code: 'FREESHIP',
    type: 'freeship',
    value: 0,
    minAmount: 800000,
    expiresAt: '2027-03-20',
    usageLimit: 5,
    title: 'ارسال رایگان — حداقل سبد ۸۰۰٬۰۰۰ تومان',
  },
  {
    code: 'YALDA20',
    type: 'percent',
    value: 20,
    minAmount: 2000000,
    maxDiscount: 600000,
    expiresAt: '2026-12-22',
    usageLimit: 2,
    title: '۲۰٪ تخفیف جشن یلدا تا سقف ۶۰۰٬۰۰۰ تومان — حداقل خرید ۲٬۰۰۰٬۰۰۰ تومان',
  },
];

export function findCoupon(code: string): Coupon | undefined {
  return coupons.find((c) => c.code === code.trim().toUpperCase());
}

export const FREE_SHIPPING_THRESHOLD = 2500000;
export const PACKAGING_PRICE = 29000;

export const shippingMethods: ShippingMethod[] = [
  {
    id: 'post-pishtaz',
    name: 'پست پیشتاز',
    eta: '۳ تا ۵ روز کاری',
    price: 45000,
    icon: 'post',
  },
  {
    id: 'tippax',
    name: 'تیپاکس (سراسر کشور)',
    eta: '۲ تا ۳ روز کاری',
    price: 68000,
    icon: 'tippax',
  },
  {
    id: 'express-tehran',
    name: 'ارسال اکسپرس تهران',
    eta: 'تحویل تا ۲۴ ساعت',
    price: 95000,
    icon: 'express',
  },
  {
    id: 'peyk-tehran',
    name: 'پیک موتوری تهران',
    eta: 'همان روز',
    price: 60000,
    icon: 'peyk',
  },
];

export const paymentMethods = [
  { id: 'online', name: 'پرداخت آنلاین', desc: 'انتقال امن به درگاه پرداخت', icon: 'card' },
  { id: 'cart-to-card', name: 'کارت به کارت', desc: 'ثبت سفارش و ارسال شماره کارت', icon: 'transfer' },
  { id: 'cod', name: 'پرداخت در محل', desc: 'پرداخت هنگام تحویل بسته', icon: 'cod' },
];

/** Review samples distributed across products. */
export const reviewSamples: ReviewSample[] = [
  { author: 'مهسا رستمی', rating: 5, text: 'کیفیت پارچه واقعاً عالیه، دقیقاً همون چیزی بود که تو توضیحات نوشته. سایز هم دقیق بود و بدون مشکل اندازه شد.', date: '۱۴۰۵/۰۸/۲۱', purchased: true },
  { author: 'سارا محمدی', rating: 4, text: 'دوخت تمیز و رنگش هم عکس بود. فقط یک سایز بزرگ‌تر سفارش می‌دادم چون کمی آزاد دوخته شده.', date: '۱۴۰۵/۰۸/۱۴', purchased: true },
  { author: 'نیلوفر کاظمی', rating: 5, text: 'بسته‌بندی خیلی شیک بود و زودتر از موعد رسید. از خرید کاملاً راضی‌ام، حتماً دوباره خرید می‌کنم.', date: '۱۴۰۵/۰۸/۰۷', purchased: true },
  { author: 'علی احمدی', rating: 4, text: 'کیفیت در سطح قیمته. ارسال به شیراز سه روزه رسید. پشتیبانی هم سریع جواب داد.', date: '۱۴۰۵/۰۷/۲۹', purchased: true },
  { author: 'فاطمه نوری', rating: 5, text: 'بار دوم هست که از همین محصول سفارش می‌دم برای خواهرم. تنوع رنگش خوبه و آسترش واقعاً راحته.', date: '۱۴۰۵/۰۷/۱۲', purchased: true },
  { author: 'رضا موسوی', rating: 3, text: 'محصول خوبی بود ولی انتظار داشتم رنگ کمی تیره‌تر باشه. با این حال کیفیت پارچه قابل قبوله.', date: '۱۴۰۵/۰۶/۲۴', purchased: true },
  { author: 'زهرا حسینی', rating: 5, text: 'نهایتاً یه فروشگاهی که توضیحاتش با واقعیت فرق نداره! مشخصات ثبت‌شده دقیق بود و جنس پارچه لطیف.', date: '۱۴۰۵/۰۶/۱۰', purchased: true },
  { author: 'سمیرا قاسمی', rating: 4, text: 'شست‌وشو اولش را دادم و شکلش حفظ شد، پرز هم نداد. برای قیمتش انتخاب منطقی‌ایه.', date: '۱۴۰۵/۰۵/۱۹', purchased: true },
];

/** Deterministic sample assignment per product. */
export function reviewsForProduct(productId: number): ReviewSample[] {
  const start = productId % reviewSamples.length;
  const count = 2 + (productId % 3); // 2..4 reviews
  const out: ReviewSample[] = [];
  for (let i = 0; i < count; i++) {
    out.push(reviewSamples[(start + i) % reviewSamples.length]);
  }
  return out;
}
