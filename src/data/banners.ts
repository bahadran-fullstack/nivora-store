import type { BannerSlide, PromoBanner } from './types';

export const heroSlides: BannerSlide[] = [
  {
    kicker: 'کالکشن پاییز و زمستان ۱۴۰۵',
    title: 'گرمای یک بافت خوب،\nزیبایی یک انتخاب درست',
    sub: 'مانتو، پالتو و بافت‌های تازه‌رسید فصل؛ با دوخت اختصاصی نیوورا و پارچه‌های منتخب ایرانی.',
    cta: 'مشاهده کالکشن زنانه',
    href: '/category/women/',
    image: '/images/banners/hero-1.webp',
    tag: 'از <b>۵۹۴٬۰۰۰</b> تومان',
  },
  {
    kicker: 'گاردروب مردانه امروزی',
    title: 'از پیراهن رسمی تا هودی خیابانی',
    sub: 'پیراهن‌های آکسفورد، جین‌های کش‌دار و هودی‌های برس‌خورده؛ استایل مردانه‌ای که همه‌روزه جواب می‌دهد.',
    cta: 'خرید مجموعه مردانه',
    href: '/category/men/',
    image: '/images/banners/hero-2.webp',
    tag: 'جدیدترین‌های <b>مردانه</b>',
  },
  {
    kicker: 'پیشنهاد شگفت‌انگیز هفته',
    title: 'تا ۲۵٪ تخفیف روی منتخب فصل',
    sub: 'فرصت محدود برای محصولات منتخب؛ تخفیف‌ها با اتمام موجودی به پایان می‌رسند.',
    cta: 'دیدن تخفیف‌ها',
    href: '/special-offers/',
    image: '/images/banners/hero-3.webp',
    tag: 'تا <b>۲۵٪</b> تخفیف',
  },
];

export const promoBanners: PromoBanner[] = [
  {
    kicker: 'دست‌دوز و ماندگار',
    title: 'کیف‌ها و کفش‌های چرم',
    note: 'چرم طبیعی با دوخت دستی و اتصالات برنجی',
    cta: 'مشاهده اکسسوری',
    href: '/category/accessories/',
    image: '/images/banners/banner-1.webp',
  },
  {
    kicker: 'برای کوچولوها',
    title: 'ست‌های ضدحساسیت بچه‌گانه',
    note: 'پارچه نرم، رنگ‌های شاد و سایز تا ۸ سال',
    cta: 'خرید بچه‌گانه',
    href: '/category/kids/',
    image: '/images/banners/banner-2.webp',
    warm: true,
  },
];

export const wideBanner = {
  kicker: 'مجله سبک نیوورا',
  title: 'چطور یک مانتو پاییزی خوب انتخاب کنیم؟',
  sub: 'از پارچه و آستر تا قد و فرم؛ راهنمای کامل انتخاب مانتو برای فرم‌های مختلف بدن، به‌همراه استایل‌های پیشنهادی این فصل.',
  cta: 'خواندن راهنما',
  href: '/faq/',
  image: '/images/banners/banner-wide.webp',
};
