import { Product } from '../types';

type AnalyticsEvent = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: AnalyticsEvent[];
  }
}

const getDataLayer = (): AnalyticsEvent[] => {
  if (typeof window === 'undefined') return [];

  window.dataLayer ??= [];
  return window.dataLayer;
};

export const trackEvent = (eventName: string, parameters: AnalyticsEvent = {}): void => {
  getDataLayer().push({
    event: eventName,
    ...parameters,
  });
};

export const trackPageView = (path: string, title: string): void => {
  trackEvent('page_view', {
    page_location: typeof window === 'undefined'
      ? path
      : `${window.location.origin}${window.location.pathname}${window.location.search}${window.location.hash}`,
    page_path: path,
    page_title: title,
  });
};

const getProductItem = (product: Product) => ({
  item_id: String(product.id),
  item_name: product.name,
  item_category: product.category,
  price: product.price,
  quantity: 1,
});

export const trackViewItemList = (products: Product[]): void => {
  trackEvent('view_item_list', {
    item_list_id: 'polarized_collection',
    item_list_name: 'Colección Polarizados',
    items: products.map(getProductItem),
  });
};

export const trackSelectItem = (product: Product): void => {
  trackEvent('select_item', {
    item_list_id: 'polarized_collection',
    item_list_name: 'Colección Polarizados',
    items: [getProductItem(product)],
  });
};

export const trackViewItem = (product: Product): void => {
  trackEvent('view_item', {
    currency: 'MXN',
    value: product.price,
    items: [getProductItem(product)],
  });
};

export const trackAddToCart = (product: Product): void => {
  trackEvent('add_to_cart', {
    currency: 'MXN',
    value: product.price,
    items: [getProductItem(product)],
  });
};

export const trackViewCart = (items: Product[], total: number): void => {
  trackEvent('view_cart', {
    currency: 'MXN',
    value: total,
    items: items.map(item => ({
      ...getProductItem(item),
      quantity: 'quantity' in item ? item.quantity : 1,
    })),
  });
};

export const trackContactSubmit = (): void => {
  trackEvent('generate_lead', {
    form_name: 'contact',
  });
};

export const trackAppointmentStart = (): void => {
  trackEvent('appointment_start', {
    form_name: 'appointment',
  });
};

export const trackAppointmentSubmit = (): void => {
  trackEvent('appointment_submit', {
    form_name: 'appointment',
  });
};
