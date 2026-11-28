/** Store-wide static info: brand, contact, navigation, socials. */

export const site = {
  name: 'نیوورا',
  nameEn: 'Nivora',
  tagline: 'بوتیک آنلاین مد و پوشاک ایرانی',
  description:
    'نیوورا بوتیک آنلاین پوشاک زنانه، مردانه و بچه‌گانه؛ مانتو و پالتوی فصل، پیراهن، بافت، کیف و کفش با ارسال سریع، ضمانت اصالت کالا و ۷ روز مهلت بازگشت.',
  phone: '۰۲۱-۹۱۰۰۷۷۴۵',
  mobile: '۰۹۱۲۳۴۵۶۷۸۹',
  email: 'support@nivora-style.ir',
  address: 'تهران، خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۲۱۸، طبقه دوم',
  hours: 'شنبه تا چهارشنبه ۱۰ تا ۱۸ · پنجشنبه ۱۰ تا ۱۴',
  instagram: 'https://instagram.com/nivora.style',
  telegram: 'https://t.me/nivora_style',
  whatsapp: 'https://wa.me/989123456789',
  aparats: 'https://www.aparat.com/nivora.style',
};

export const announceItems = [
  'ارسال رایگان برای سفارش‌های بالای <b>۲٬۵۰۰٬۰۰۰ تومان</b>',
  '۷ روز مهلت بازگشت کالا بدون قید و شرط',
  'پشتیبانی تلفنی <b>شنبه تا چهارشنبه، ۱۰ تا ۱۸</b>',
  'ضمانت اصالت و سلامت فیزیکی همه کالاها',
];

export const mainNav = [
  { label: 'خانه', href: '/', },
  { label: 'فروشگاه', href: '/shop/' },
  { label: 'دسته‌بندی‌ها', href: '/category/', mega: true },
  { label: 'پیشنهاد شگفت‌انگیز', href: '/special-offers/', offer: true },
  { label: 'پیگیری سفارش', href: '/order-tracking/' },
];

export const footerQuickLinks = [
  { label: 'درباره ما', href: '/about/' },
  { label: 'تماس با ما', href: '/contact/' },
  { label: 'سؤالات متداول', href: '/faq/' },
  { label: 'پیگیری سفارش', href: '/order-tracking/' },
  { label: 'لیست علاقه‌مندی‌ها', href: '/wishlist/' },
];

export const footerGuideLinks = [
  { label: 'قوانین و مقررات', href: '/terms/' },
  { label: 'شرایط ارسال', href: '/shipping/' },
  { label: 'شرایط بازگشت کالا', href: '/returns/' },
  { label: 'حریم خصوصی', href: '/privacy/' },
];

export const trustItems = [
  {
    icon: 'truck',
    title: 'ارسال اکسپرس',
    desc: 'تحویل ۲۴ ساعته در تهران',
  },
  {
    icon: 'shield',
    title: 'ضمانت اصالت کالا',
    desc: 'تضمین سلامت و کیفیت محصولات',
  },
  {
    icon: 'return',
    title: '۷ روز بازگشت',
    desc: 'مهلت بازگشت بدون قید و شرط',
  },
  {
    icon: 'support',
    title: 'پشتیبانی هفتگی',
    desc: 'پاسخ‌گویی ۶ روز هفته از ۱۰ تا ۱۸',
  },
];
