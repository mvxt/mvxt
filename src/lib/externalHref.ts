const SITE_HOSTS = new Set([
  'localhost',
  '127.0.0.1',
  'mvxt.me',
  'www.mvxt.me',
]);

/**
 * True when href is an absolute http(s) URL whose host is not this site.
 * Relative routes and same-site hosts stay in the current tab.
 */
export function isExternalHref(href: string | undefined | null): boolean {
  if (!href || !/^https?:\/\//i.test(href)) {
    return false;
  }

  try {
    const host = new URL(href).hostname.toLowerCase();
    return !SITE_HOSTS.has(host);
  } catch {
    return false;
  }
}
