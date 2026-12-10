const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Prefixes a site path with the configured base ("/laminate"). */
export const url = (path = '/') => `${BASE}${path.startsWith('/') ? path : '/' + path}`;
