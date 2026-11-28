/**
 * Client-side shop engine: real filtering, sorting, pagination.
 * Operates on server-rendered .product-card nodes + their JSON payloads.
 * State is mirrored to the URL query so filtered views are shareable.
 */

export interface ShopConfig {
  mode: 'shop' | 'category' | 'search';
  categorySlug?: string;
  query?: string;
  pageSize: number;
}

interface CardData {
  id: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  oldPrice: number | null;
  stock: number;
  colors: string[];
  sizes: string[];
  categoryName: string;
}

const fa = (s: string | number) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
const fmt = (n: number) => fa(n.toLocaleString('en-US').replace(/,/g, '٬'));

const $ = <T extends HTMLElement = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector(sel) as T | null;

export function initShop(config: ShopConfig): void {
  const grid = $('#shop-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-card]')).map((node) => ({
    node,
    data: JSON.parse(node.dataset.payload ?? '{}') as CardData,
  }));
  if (!cards.length) return;

  const params = new URLSearchParams(window.location.search);
  const state = {
    q: config.query ?? params.get('q') ?? '',
    subs: params.get('sub')?.split(',').filter(Boolean) ?? [],
    cats: params.get('cats')?.split(',').filter(Boolean) ?? [],
    colors: params.get('colors')?.split(',').filter(Boolean) ?? [],
    sizes: params.get('sizes')?.split(',').filter(Boolean) ?? [],
    min: params.get('min') ? Number(params.get('min')) : null as number | null,
    max: params.get('max') ? Number(params.get('max')) : null as number | null,
    instock: params.get('instock') === '1',
    sale: params.get('sale') === '1',
    sort: params.get('sort') ?? 'newest',
    page: Math.max(1, Number(params.get('page') ?? 1)),
  };

  const resultCount = $('#result-count');
  const gridWrap = $('#shop-grid-wrap');
  const emptyState = $('#shop-empty');
  const activeBox = $('#active-filters');
  const pagination = $('#shop-pagination');
  const sortSelect = $('#sort-select') as HTMLSelectElement | null;
  sortSelect && (sortSelect.value = state.sort);

  /* ---------- price slider ---------- */
  const rMin = $('#range-min') as HTMLInputElement | null;
  const rMax = $('#range-max') as HTMLInputElement | null;
  const iMin = $('#price-min-input') as HTMLInputElement | null;
  const iMax = $('#price-max-input') as HTMLInputElement | null;
  const fill = $('#range-fill') as HTMLElement | null;
  const PRICE_CAP = 5000000;
  const applySlider = () => {
    if (!rMin || !rMax || !fill) return;
    let lo = Number(rMin.value);
    let hi = Number(rMax.value);
    if (lo > hi) [lo, hi] = [hi, lo];
    const span = PRICE_CAP;
    fill.style.insetInlineStart = `${(lo / span) * 100}%`;
    fill.style.insetInlineEnd = `${100 - (hi / span) * 100}%`;
    if (iMin && document.activeElement !== iMin) iMin.value = lo === 0 ? '' : fa(lo);
    if (iMax && document.activeElement !== iMax) iMax.value = hi >= PRICE_CAP ? '' : fa(hi);
  };
  if (rMin && rMax && fill) {
    if (state.min !== null) rMin.value = String(state.min);
    if (state.max !== null) rMax.value = String(state.max);
    applySlider();
    rMin.addEventListener('input', () => { applySlider(); state.min = Number(rMin.value); syncDebounced(); });
    rMax.addEventListener('input', () => { applySlider(); state.max = Number(rMax.value); syncDebounced(); });
    iMin?.addEventListener('change', () => { const v = Number(iMin.value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))); if (!Number.isNaN(v)) { rMin!.value = String(Math.min(v, Number(rMax!.value))); applySlider(); state.min = Number(rMin!.value); syncDebounced(); } });
    iMax?.addEventListener('change', () => { const v = Number(iMax.value.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))); if (!Number.isNaN(v)) { rMax!.value = String(Math.max(v, Number(rMin!.value))); applySlider(); state.max = Number(rMax!.value); syncDebounced(); } });
    $('#price-clear')?.addEventListener('click', () => {
      rMin.value = '0'; rMax.value = String(PRICE_CAP); applySlider();
      state.min = null; state.max = null; syncDebounced();
    });
  }

  /* ---------- helpers ---------- */
  const inSub = (data: CardData, slug: string) => data.slug; // unused placeholder
  void inSub;

  // build slug→subcategory mapping from node payload extended attrs (data-sub)
  cards.forEach(({ node, data }) => {
    (data as any).sub = node.dataset.sub ?? '';
    (data as any).cat = node.dataset.cat ?? '';
  });

  const matches = ({ data }: { data: any }) => {
    if (config.mode === 'category' && state.subs.length && !state.subs.includes(data.sub)) return false;
    if (config.mode === 'shop' && state.cats.length && !state.cats.includes(data.cat)) return false;
    if (config.mode === 'search' && state.cats.length && !state.cats.includes(data.cat)) return false;
    if (state.colors.length && !state.colors.some((c) => data.colors.includes(c))) return false;
    if (state.sizes.length && !state.sizes.some((s) => data.sizes.includes(s))) return false;
    if (state.min !== null && data.price < state.min) return false;
    if (state.max !== null && data.price > state.max) return false;
    if (state.instock && data.stock <= 0) return false;
    if (state.sale && !(data.oldPrice && data.oldPrice > data.price)) return false;
    // NOTE: search query (q) is applied server-side over full text; here it is fixed.
    return true;
  };

  const sorters: Record<string, (a: any, b: any) => number> = {
    newest: (a, b) => b.createdAt - a.createdAt,
    most_viewed: (a, b) => b.views - a.views,
    most_purchased: (a, b) => b.sold - a.sold,
    cheapest: (a, b) => a.price - b.price,
    most_expensive: (a, b) => b.price - a.price,
  };
  cards.forEach(({ node, data }) => {
    (data as any).createdAt = Number(node.dataset.created ?? 0);
    (data as any).views = Number(node.dataset.views ?? 0);
    (data as any).sold = Number(node.dataset.sold ?? 0);
  });

  /* ---------- render pipeline ---------- */
  let t: number | undefined;
  const syncDebounced = () => {
    window.clearTimeout(t);
    t = window.setTimeout(apply, 120);
  };

  function apply(): void {
    const list = cards.filter(matches);
    list.sort(sorters[state.sort] ?? sorters.newest);

    const pageSize = config.pageSize;
    const pages = Math.max(1, Math.ceil(list.length / pageSize));
    state.page = Math.min(state.page, pages);
    const pageItems = list.slice((state.page - 1) * pageSize, state.page * pageSize);

    // hide all, then move current page nodes into order
    cards.forEach(({ node }) => (node.style.display = 'none'));
    pageItems.forEach(({ node }) => {
      node.style.display = '';
      grid!.appendChild(node);
    });

    // result count
    if (resultCount) resultCount.innerHTML = `<b>${fa(list.length)}</b> محصول یافت شد`;
    // empty state
    if (emptyState && gridWrap) {
      emptyState.style.display = list.length ? 'none' : '';
    }

    // active filter chips
    if (activeBox) {
      activeBox.innerHTML = '';
      const addChip = (label: string, clear: () => void) => {
        const span = document.createElement('span');
        span.className = 'af-chip';
        span.append(label);
        const btn = document.createElement('button');
        btn.setAttribute('aria-label', 'حذف فیلتر');
        btn.textContent = '×';
        btn.addEventListener('click', () => { clear(); apply(); });
        span.appendChild(btn);
        activeBox!.appendChild(span);
      };
      state.subs.forEach((s) => addChip(subLabel(s), () => (state.subs = state.subs.filter((x) => x !== s))));
      state.cats.forEach((c) => addChip(catLabel(c), () => (state.cats = state.cats.filter((x) => x !== c))));
      state.colors.forEach((c) => addChip(`رنگ ${c}`, () => (state.colors = state.colors.filter((x) => x !== c))));
      state.sizes.forEach((s) => addChip(`سایز ${s}`, () => (state.sizes = state.sizes.filter((x) => x !== s))));
      if (state.min !== null || (state.max !== null && state.max < PRICE_CAP))
        addChip(`قیمت ${state.min !== null ? fmt(state.min) : 0} تا ${state.max !== null && state.max < PRICE_CAP ? fmt(state.max) : '∞'}`, () => { state.min = null; state.max = null; resetSlider(); });
      if (state.instock) addChip('فقط موجود', () => (state.instock = false));
      if (state.sale) addChip('فقط تخفیف‌دار', () => (state.sale = false));
      if (activeBox.children.length) {
        const clearBtn = document.createElement('button');
        clearBtn.className = 'af-clear-all';
        clearBtn.textContent = 'حذف همه فیلترها';
        clearBtn.addEventListener('click', clearAll);
        activeBox.appendChild(clearBtn);
      }
    }

    // pagination
    if (pagination) {
      pagination.innerHTML = '';
      if (pages > 1) {
        const mk = (label: string, page: number, opts: { active?: boolean; disabled?: boolean; dots?: boolean } = {}) => {
          if (opts.dots) {
            const s = document.createElement('span');
            s.className = 'pg-dots';
            s.textContent = '…';
            pagination!.appendChild(s);
            return;
          }
          const b = document.createElement('button');
          b.textContent = label;
          if (opts.active) b.classList.add('is-active');
          if (opts.disabled) b.disabled = true;
          b.addEventListener('click', () => { state.page = page; apply(); window.scrollTo({ top: 200, behavior: 'smooth' }); });
          pagination!.appendChild(b);
        };
        if (state.page > 1) mk('‹ قبلی', state.page - 1, { disabled: false });
        const nums = new Set<number>([1, pages, state.page, state.page - 1, state.page + 1]);
        const sorted = [...nums].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
        let prev = 0;
        sorted.forEach((n) => {
          if (prev && n - prev > 1) mk('', 0, { dots: true });
          mk(fa(n), n, { active: n === state.page });
          prev = n;
        });
        if (state.page < pages) mk('بعدی ›', state.page + 1, {});
      }
    }

    // reflect checkbox/swatch/size UI
    document.querySelectorAll<HTMLInputElement>('[data-cat-check]').forEach((el) => (el.checked = state.cats.includes(el.dataset.catCheck ?? '')));
    document.querySelectorAll<HTMLElement>('[data-sub-chip]').forEach((el) => el.classList.toggle('is-active', state.subs.includes(el.dataset.subChip ?? '')));
    document.querySelectorAll<HTMLElement>('[data-swatch]').forEach((el) => el.classList.toggle('is-active', state.colors.includes(el.dataset.swatch ?? '')));
    document.querySelectorAll<HTMLElement>('[data-size-chip]').forEach((el) => el.classList.toggle('is-active', state.sizes.includes(el.dataset.sizeChip ?? '')));
    const instockEl = $('#filter-instock') as HTMLInputElement | null;
    if (instockEl) instockEl.checked = state.instock;
    const saleEl = $('#filter-sale') as HTMLInputElement | null;
    if (saleEl) saleEl.checked = state.sale;

    syncUrl();
  }

  const resetSlider = () => { if (rMin && rMax && fill) { rMin.value = '0'; rMax.value = String(PRICE_CAP); applySlider(); } };

  const subLabel = (slug: string) => {
    const el = document.querySelector(`[data-sub-chip="${slug}"]`);
    return el?.textContent?.trim() ?? slug;
  };
  const catLabel = (slug: string) => {
    const el = document.querySelector(`[data-cat-label="${slug}"]`);
    return el?.textContent?.trim() ?? slug;
  };

  /* ---------- URL sync ---------- */
  function syncUrl(): void {
    const p = new URLSearchParams();
    if (config.mode === 'search' && state.q) p.set('q', state.q);
    if (state.subs.length) p.set('sub', state.subs.join(','));
    if (state.cats.length) p.set('cats', state.cats.join(','));
    if (state.colors.length) p.set('colors', state.colors.join(','));
    if (state.sizes.length) p.set('sizes', state.sizes.join(','));
    if (state.min !== null) p.set('min', String(state.min));
    if (state.max !== null && state.max < PRICE_CAP) p.set('max', String(state.max));
    if (state.instock) p.set('instock', '1');
    if (state.sale) p.set('sale', '1');
    if (state.sort !== 'newest') p.set('sort', state.sort);
    if (state.page > 1) p.set('page', String(state.page));
    const qs = p.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? `?${qs}` : ''));
  }

  /* ---------- UI events ---------- */
  sortSelect?.addEventListener('change', () => { state.sort = sortSelect.value; state.page = 1; apply(); });
  document.querySelectorAll<HTMLInputElement>('[data-cat-check]').forEach((el) =>
    el.addEventListener('change', () => {
      state.cats = Array.from(document.querySelectorAll<HTMLInputElement>('[data-cat-check]:checked')).map((e) => e.dataset.catCheck ?? '');
      state.page = 1;
      apply();
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-sub-chip]').forEach((el) =>
    el.addEventListener('click', () => {
      const s = el.dataset.subChip ?? '';
      state.subs = state.subs.includes(s) ? state.subs.filter((x) => x !== s) : [...state.subs, s];
      state.page = 1;
      apply();
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-swatch]').forEach((el) =>
    el.addEventListener('click', () => {
      const c = el.dataset.swatch ?? '';
      state.colors = state.colors.includes(c) ? state.colors.filter((x) => x !== c) : [...state.colors, c];
      state.page = 1;
      apply();
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-size-chip]').forEach((el) =>
    el.addEventListener('click', () => {
      const s = el.dataset.sizeChip ?? '';
      state.sizes = state.sizes.includes(s) ? state.sizes.filter((x) => x !== s) : [...state.sizes, s];
      state.page = 1;
      apply();
    }),
  );
  $('#filter-instock')?.addEventListener('change', (e) => { state.instock = (e.target as HTMLInputElement).checked; state.page = 1; apply(); });
  $('#filter-sale')?.addEventListener('change', (e) => { state.sale = (e.target as HTMLInputElement).checked; state.page = 1; apply(); });

  function clearAll(): void {
    state.subs = []; state.cats = []; state.colors = []; state.sizes = [];
    state.min = null; state.max = null; state.instock = false; state.sale = false;
    state.page = 1;
    resetSlider();
    apply();
  }
  $('#filters-clear-all')?.addEventListener('click', clearAll);

  // mobile drawer
  const panel = $('#filters-panel');
  $('#filter-toggle')?.addEventListener('click', () => { panel?.classList.add('is-open'); document.body.style.overflow = 'hidden'; });
  $('#filters-close')?.addEventListener('click', () => { panel?.classList.remove('is-open'); document.body.style.overflow = ''; });
  $('#filters-apply-mobile')?.addEventListener('click', () => { panel?.classList.remove('is-open'); document.body.style.overflow = ''; });

  apply();
}
