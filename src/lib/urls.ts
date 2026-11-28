/** Base-path aware URL helpers (GitHub Pages: /nivora-store/). */
const RAW_BASE = import.meta.env.BASE_URL;
export const BASE = RAW_BASE.endsWith('/') ? RAW_BASE.slice(0, -1) : RAW_BASE;

/** Prefix a site-absolute path with the deployment base. */
export function u(path: string): string {
  if (!path.startsWith('/')) path = '/' + path;
  if (path === '/') return BASE + '/';
  return BASE + path;
}

/** Build a full internal href, e.g. u('/product/x/') . */
export function href(path: string): string {
  return u(path);
}
