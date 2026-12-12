import { Product } from '../types';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const isAnalyticsAvailable = (): boolean =>
  typeof window !== 'undefined' && typeof window.gtag === 'function';

export const trackPageView = (path: string, title: string): void => {
  if (!isAnalyticsAvailable()) return;

  window.gtag?.('event', 'page_view', {
    page_location: `${window.location.origin}${window.location.pathname}${window.location.search}${window.location.hash}`,
    page_path: path,
    page_title: title,
  });
};

export const trackViewItem = (product: Product): void => {
  if (!isAnalyticsAvailable()) return;

  window.gtag?.('event', 'view_item', {
    currency: 'MXN',
    value: product.price,
    items: [{
      item_id: String(product.id),
      item_name: product.name,
      item_category: product.category,
      price: product.price,
      quantity: 1,
    }],
  });
};

export const trackAddToCart = (product: Product): void => {
  if (!isAnalyticsAvailable()) return;

  window.gtag?.('event', 'add_to_cart', {
    currency: 'MXN',
    value: product.price,
    items: [{
      item_id: String(product.id),
      item_name: product.name,
      item_category: product.category,
      price: product.price,
      quantity: 1,
    }],
  });
};
