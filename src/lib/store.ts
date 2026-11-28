/**
 * Nivora storefront state — structured localStorage persistence
 * (cart, wishlist, orders, demo profile, recently viewed, coupon).
 * All mutations emit document-level events so UI islands stay in sync.
 */

export interface CartItem {
  key: string; // productId|color|size
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number | null;
  qty: number;
  maxQty: number;
  color?: string;
  colorHex?: string;
  size?: string;
}

export interface WishlistItem {
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  oldPrice?: number | null;
  categoryName: string;
  inStock: boolean;
  addedAt: number;
}

export interface RecentItem {
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  viewedAt: number;
}

export interface OrderItem {
  productId: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  qty: number;
  color?: string;
  size?: string;
}

export interface Order {
  code: string;
  createdAt: number;
  status: 'submitted' | 'processing' | 'shipped' | 'delivered' | 'canceled';
  items: OrderItem[];
  customer: { firstName: string; lastName: string; phone: string; email?: string };
  address: { province: string; city: string; postal?: string; line: string; notes?: string };
  shipping: { methodId: string; methodName: string; price: number; eta: string };
  packaging: boolean;
  payment: { methodId: string; methodName: string };
  itemsSubtotal: number; // before discount (sum of old prices)
  itemsDiscount: number;
  couponCode?: string;
  couponDiscount: number;
  shippingPrice: number;
  packagingPrice: number;
  total: number;
}

export interface DemoUser {
  firstName: string;
  lastName: string;
  phone: string;
  email?: string;
  createdAt: number;
}

export interface SavedAddress {
  id: string;
  province: string;
  city: string;
  postal?: string;
  line: string;
  isDefault: boolean;
}

export interface AppliedCoupon {
  code: string;
  type: 'percent' | 'fixed' | 'freeship';
  value: number;
  minAmount: number;
  maxDiscount?: number;
}

const NS = 'nivora';
const V = 'v1';
const k = (name: string) => `${NS}:${name}:${V}`;

export const EVT = {
  cart: 'nivora:cart-changed',
  wishlist: 'nivora:wishlist-changed',
  user: 'nivora:user-changed',
  recent: 'nivora:recent-changed',
} as const;

function read<T>(name: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(k(name));
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as T; // arrays are stored verbatim
    if (parsed && typeof parsed === 'object' && parsed.__v !== V) return fallback; // schema version guard
    return parsed as T;
  } catch {
    return fallback;
  }
}

function write(name: string, value: unknown): void {
  try {
    const payload =
      Array.isArray(value)
        ? value
        : value && typeof value === 'object'
          ? { ...(value as object), __v: V }
          : value;
    localStorage.setItem(k(name), JSON.stringify(payload));
  } catch {
    /* storage full or unavailable — ignore */
  }
}

const emit = (type: string, detail?: unknown) =>
  document.dispatchEvent(new CustomEvent(type, { detail }));

/* ============================== Cart ============================== */

export function getCart(): CartItem[] {
  const data = read<{ items: CartItem[] }>('cart', { items: [] });
  return Array.isArray(data?.items) ? data.items : [];
}

export function getCartCount(): number {
  return getCart().reduce((s, i) => s + i.qty, 0);
}

export function cartSubtotal(): number {
  return getCart().reduce((s, i) => s + i.price * i.qty, 0);
}

export function cartOldSubtotal(): number {
  return getCart().reduce((s, i) => s + (i.oldPrice ?? i.price) * i.qty, 0);
}

export function addToCart(item: Omit<CartItem, 'key'>): { ok: boolean; reason?: string } {
  if (item.maxQty <= 0) return { ok: false, reason: 'این محصول موجود نیست' };
  const cart = getCart();
  const key = `${item.productId}|${item.color ?? ''}|${item.size ?? ''}`;
  const existing = cart.find((i) => i.key === key);
  if (existing) {
    if (existing.qty >= item.maxQty) return { ok: false, reason: 'بیشتر از موجودی انبار نمی‌توانید سفارش دهید' };
    existing.qty = Math.min(existing.qty + item.qty, item.maxQty);
  } else {
    if (item.qty > item.maxQty) return { ok: false, reason: 'موجودی کافی نیست' };
    cart.push({ ...item, key });
  }
  write('cart', { items: cart });
  emit(EVT.cart, { cart });
  return { ok: true };
}

export function updateCartQty(key: string, qty: number): void {
  let cart = getCart();
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty = Math.max(1, Math.min(qty, item.maxQty));
  write('cart', { items: cart });
  emit(EVT.cart, { cart });
}

export function removeFromCart(key: string): void {
  const cart = getCart().filter((i) => i.key !== key);
  write('cart', { items: cart });
  emit(EVT.cart, { cart });
}

export function clearCart(): void {
  write('cart', { items: [] });
  clearCoupon();
  emit(EVT.cart, { cart: [] });
}

/* ============================== Coupon ============================== */

export function getAppliedCoupon(): AppliedCoupon | null {
  return read<AppliedCoupon | null>('coupon', null);
}

export function setAppliedCoupon(coupon: AppliedCoupon | null): void {
  write('coupon', coupon);
  emit(EVT.cart, { coupon });
}

export function clearCoupon(): void {
  setAppliedCoupon(null);
}

export function couponUsedCount(code: string): number {
  return read<{ [code: string]: number }>('coupon-uses', {})[code] ?? 0;
}

export function bumpCouponUse(code: string): void {
  const uses = read<{ [code: string]: number }>('coupon-uses', {});
  uses[code] = (uses[code] ?? 0) + 1;
  write('coupon-uses', uses);
}

/* ============================== Wishlist ============================== */

export function getWishlist(): WishlistItem[] {
  const v = read<WishlistItem[]>('wishlist', []);
  return Array.isArray(v) ? v : [];
}

export function isInWishlist(productId: number): boolean {
  return getWishlist().some((i) => i.productId === productId);
}

export function toggleWishlist(item: Omit<WishlistItem, 'addedAt'>): boolean {
  let list = getWishlist();
  const exists = list.some((i) => i.productId === item.productId);
  if (exists) {
    list = list.filter((i) => i.productId !== item.productId);
  } else {
    list.unshift({ ...item, addedAt: Date.now() });
  }
  write('wishlist', list);
  emit(EVT.wishlist, { list });
  return !exists;
}

export function removeFromWishlist(productId: number): void {
  write('wishlist', getWishlist().filter((i) => i.productId !== productId));
  emit(EVT.wishlist, { list: getWishlist() });
}

/* ============================== Recently viewed ============================== */

export function getRecent(): RecentItem[] {
  const v = read<RecentItem[]>('recent', []);
  return Array.isArray(v) ? v : [];
}

export function pushRecent(item: Omit<RecentItem, 'viewedAt'>): void {
  let list = getRecent().filter((i) => i.productId !== item.productId);
  list.unshift({ ...item, viewedAt: Date.now() });
  list = list.slice(0, 12);
  write('recent', list);
  emit(EVT.recent, { list });
}

/* ============================== Demo user ============================== */

export function getUser(): DemoUser | null {
  return read<DemoUser | null>('user', null);
}

export function setUser(user: DemoUser | null): void {
  write('user', user);
  emit(EVT.user, { user });
}

export function getAddresses(): SavedAddress[] {
  const v = read<SavedAddress[]>('addresses', []);
  return Array.isArray(v) ? v : [];
}

export function saveAddress(address: SavedAddress): void {
  const list = getAddresses();
  const idx = list.findIndex((a) => a.id === address.id);
  if (idx >= 0) list[idx] = address;
  else list.push(address);
  write('addresses', list);
}

export function deleteAddress(id: string): void {
  write('addresses', getAddresses().filter((a) => a.id !== id));
}

/* ============================== Orders ============================== */

export function getOrders(): Order[] {
  const v = read<Order[]>('orders', []);
  return Array.isArray(v) ? v : [];
}

export function saveOrder(order: Order): void {
  const list = getOrders();
  list.unshift(order);
  write('orders', list);
}

export function findOrder(code: string): Order | null {
  const norm = code.trim().toUpperCase();
  return getOrders().find((o) => o.code.toUpperCase() === norm) ?? null;
}

/** Sequential status progression for order timeline. */
export function orderStep(status: Order['status']): number {
  const order: Order['status'][] = ['submitted', 'processing', 'shipped', 'delivered'];
  return order.indexOf(status);
}

export function statusLabelFa(status: Order['status']): string {
  const map: Record<Order['status'], string> = {
    submitted: 'ثبت شده',
    processing: 'در حال پردازش',
    shipped: 'ارسال شده',
    delivered: 'تحویل شده',
    canceled: 'لغو شده',
  };
  return map[status];
}

export function newOrderCode(): string {
  const d = new Date();
  const ym = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}`;
  const rnd = Math.floor(10000 + Math.random() * 90000);
  return `NIV-${ym}-${rnd}`;
}

export function newTrackingCode(): string {
  return String(Math.floor(1e11 + Math.random() * 9e11));
}

/* ============================== Toasts ============================== */

export type ToastType = 'success' | 'error' | 'info';

export function toast(message: string, type: ToastType = 'success'): void {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast t-${type}`;
  const icon =
    type === 'success'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>'
      : type === 'error'
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6m0-6 6 6"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/></svg>';
  el.innerHTML = `${icon}<span>${message}</span>`;
  root.appendChild(el);
  window.setTimeout(() => {
    el.classList.add('is-leaving');
    window.setTimeout(() => el.remove(), 300);
  }, 3200);
}

/** Small helper for building cart/wishlist item payloads from product data. */
export function cartKeyOf(productId: number, color?: string, size?: string): string {
  return `${productId}|${color ?? ''}|${size ?? ''}`;
}
