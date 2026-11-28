import type { Category } from './types';

export const categories: Category[] = [
  {
    slug: 'women',
    name: 'زنانه',
    description:
      'کالکشن زنانه نیوورا با تمرکز بر مانتو و پالتوی فصل، پیراهن‌های مجلسی و روزمره، بافت‌های لطیف و ست‌های شیک؛ انتخابی برای هر سلیقه و هر موقعیت.',
    image: '/images/categories/cat-women.webp',
    subcategories: [
      { slug: 'manto', name: 'مانتو و پالتو' },
      { slug: 'dress', name: 'پیراهن و شومیز' },
      { slug: 'knit', name: 'بافت و ست زنانه' },
      { slug: 'scarf-w', name: 'شال و روسری' },
    ],
  },
  {
    slug: 'men',
    name: 'مردانه',
    description:
      'پیراهن‌های رسمی و کژوال، تی‌شرت‌های نخی، شلوارهای جین و پارچه‌ای و هودی‌های امروزی؛ گاردروب مردانه‌ای کامل با کیفیت ماندگار.',
    image: '/images/categories/cat-men.webp',
    subcategories: [
      { slug: 'shirt', name: 'پیراهن و تی‌شرت' },
      { slug: 'pants', name: 'شلوار و جین' },
      { slug: 'hoodie', name: 'هودی و سویشرت' },
    ],
  },
  {
    slug: 'kids',
    name: 'بچه‌گانه',
    description:
      'ست‌ها و لباس‌های بچه‌گانه با پارچه‌های نرم و ضدحساسیت؛ راحت، بادوام و رنگ‌شاد برای کوچولوهای خانه.',
    image: '/images/categories/cat-kids.webp',
    subcategories: [
      { slug: 'kids-set', name: 'ست و سرهمی' },
      { slug: 'kids-single', name: 'لباس تنهایی' },
    ],
  },
  {
    slug: 'accessories',
    name: 'اکسسوری',
    description:
      'کیف‌های چرم دست‌دوز، کفش‌های روزمره و زیورآلات مینیمال؛ جزئیاتی که استایل شما را کامل می‌کنند.',
    image: '/images/categories/cat-accessories.webp',
    subcategories: [
      { slug: 'bags', name: 'کیف' },
      { slug: 'shoes', name: 'کفش' },
      { slug: 'jewelry', name: 'زیورآلات' },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryName(slug: string): string {
  return getCategory(slug)?.name ?? '';
}

export function getSubcategoryName(catSlug: string, subSlug: string): string {
  return getCategory(catSlug)?.subcategories.find((s) => s.slug === subSlug)?.name ?? '';
}

export const brandColorMap: Record<string, string> = {
  کرم: '#e8dcc8',
  بژ: '#d9c7ac',
  نخودی: '#e5d3b3',
  سفید: '#f5f3ee',
  مشکی: '#232323',
  دودی: '#6b6e72',
  خاکستری: '#8a8a8a',
  سرمه‌ای: '#2b3a67',
  'آبی آسمانی': '#7fa8d9',
  یشمی: '#4e7a6a',
  'سبز تیره': '#33513f',
  زرشکی: '#8e2f3c',
  'قرمز توت‌فرنگی': '#a63d40',
  گلبهی: '#e8b4b8',
  'قهوه‌ای شکلاتی': '#6e4e37',
  'زرد خردلی': '#c9a227',
  نارنجی: '#c9702e',
  'بنفش یاسی': '#9a8bb0',
};

export const brands = ['نیوورا کالکشن', 'آرتا استایل', 'مهر پوش', 'دنا مد'];

export const sizeGroups = {
  clothing: ['۳۶', '۳۸', '۴۰', '۴۲', '۴۴'],
  shirt: ['S', 'M', 'L', 'XL', '2XL'],
  kids: ['۲ تا ۴ سال', '۴ تا ۶ سال', '۶ تا ۸ سال'],
  shoes: ['۳۷', '۳۸', '۳۹', '۴۰', '۴۱'],
  free: ['فری‌سایز'],
};
