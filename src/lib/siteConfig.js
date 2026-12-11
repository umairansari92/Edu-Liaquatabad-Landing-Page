const stripTrailingSlashes = (rawUrl) => (rawUrl || '').trim().replace(/\/+$/, '');

const stripApiSuffix = (rawUrl) => stripTrailingSlashes(rawUrl).replace(/\/api(?:\/v1)?$/i, '');

const isProductionEnvironment = process.env.NODE_ENV === 'production';

export const DEFAULT_PRODUCTION_URLS = {
  SITE_URL: 'https://eduliaquatabaddmc.vercel.app',
  PORTAL_URL: 'https://app-eduliaquatabaddmc.vercel.app',
  BACKEND_URL: 'https://edu-liaquatabad-server.vercel.app',
};

export const SITE_URL =
  stripTrailingSlashes(process.env.NEXT_PUBLIC_SITE_URL) ||
  (isProductionEnvironment ? DEFAULT_PRODUCTION_URLS.SITE_URL : 'http://localhost:3000');

export const PORTAL_URL =
  stripTrailingSlashes(process.env.NEXT_PUBLIC_APP_PORTAL_URL) ||
  (isProductionEnvironment ? DEFAULT_PRODUCTION_URLS.PORTAL_URL : 'http://localhost:5173');

export const BACKEND_URL =
  stripApiSuffix(process.env.BACKEND_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL) ||
  (isProductionEnvironment ? DEFAULT_PRODUCTION_URLS.BACKEND_URL : 'http://localhost:5000');
