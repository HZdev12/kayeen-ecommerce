// Google Analytics 4
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID;

// Google Tag Manager
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Facebook Pixel
export const FB_PIXEL_ID = process.env.NEXT_PUBLIC_FB_PIXEL_ID;

// Analytics Events
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, parameters);
  }
};

// E-commerce Events
export const trackPurchase = (orderData: {
  transaction_id: string;
  value: number;
  currency: string;
  items: Array<{
    item_id: string;
    item_name: string;
    category: string;
    quantity: number;
    price: number;
  }>;
}) => {
  trackEvent('purchase', {
    transaction_id: orderData.transaction_id,
    value: orderData.value,
    currency: orderData.currency,
    items: orderData.items,
  });
};

export const trackAddToCart = (itemData: {
  item_id: string;
  item_name: string;
  category: string;
  quantity: number;
  price: number;
}) => {
  trackEvent('add_to_cart', {
    currency: 'MAD',
    value: itemData.price * itemData.quantity,
    items: [itemData],
  });
};

export const trackViewItem = (itemData: {
  item_id: string;
  item_name: string;
  category: string;
  price: number;
}) => {
  trackEvent('view_item', {
    currency: 'MAD',
    value: itemData.price,
    items: [itemData],
  });
};

export const trackBeginCheckout = (value: number) => {
  trackEvent('begin_checkout', {
    currency: 'MAD',
    value: value,
  });
};

// Facebook Pixel Events
export const trackFacebookEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', eventName, parameters);
  }
};

export const trackFacebookPurchase = (orderData: {
  value: number;
  currency: string;
  content_ids: string[];
  content_type: string;
}) => {
  trackFacebookEvent('Purchase', {
    value: orderData.value,
    currency: orderData.currency,
    content_ids: orderData.content_ids,
    content_type: orderData.content_type,
  });
};

export const trackFacebookAddToCart = (itemData: {
  value: number;
  currency: string;
  content_ids: string[];
  content_type: string;
}) => {
  trackFacebookEvent('AddToCart', {
    value: itemData.value,
    currency: itemData.currency,
    content_ids: itemData.content_ids,
    content_type: itemData.content_type,
  });
};

// Custom Events for Kayeen
export const trackKneeBraceView = () => {
  trackEvent('view_knee_brace', {
    product_category: 'medical_support',
    product_type: 'knee_brace',
  });
};

export const trackOrderFormStart = () => {
  trackEvent('order_form_start', {
    form_name: 'knee_brace_order',
  });
};

export const trackOrderFormComplete = (orderData: {
  order_id: string;
  value: number;
  payment_method: string;
}) => {
  trackEvent('order_form_complete', {
    order_id: orderData.order_id,
    value: orderData.value,
    payment_method: orderData.payment_method,
  });
};

export const trackContactForm = () => {
  trackEvent('contact_form_submit', {
    form_name: 'contact',
  });
};

export const trackNewsletterSignup = () => {
  trackEvent('newsletter_signup', {
    form_name: 'newsletter',
  });
};

// Page View Tracking
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// Conversion Tracking
export const trackConversion = (conversionType: 'order' | 'contact' | 'newsletter', value?: number) => {
  trackEvent('conversion', {
    conversion_type: conversionType,
    value: value,
  });
  
  // Facebook conversion tracking
  if (conversionType === 'order' && value) {
    trackFacebookEvent('Lead', {
      value: value,
      currency: 'MAD',
    });
  }
};

// UTM Parameter Tracking
export const getUTMParameters = () => {
  if (typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    return {
      utm_source: urlParams.get('utm_source'),
      utm_medium: urlParams.get('utm_medium'),
      utm_campaign: urlParams.get('utm_campaign'),
      utm_term: urlParams.get('utm_term'),
      utm_content: urlParams.get('utm_content'),
    };
  }
  return {};
};

// Enhanced E-commerce for GA4
export const trackEnhancedEcommerce = {
  // Product view
  productView: (product: {
    id: string;
    name: string;
    category: string;
    price: number;
    brand: string;
  }) => {
    trackEvent('view_item', {
      currency: 'MAD',
      value: product.price,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        brand: product.brand,
      }],
    });
  },

  // Add to cart
  addToCart: (product: {
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
  }) => {
    trackEvent('add_to_cart', {
      currency: 'MAD',
      value: product.price * product.quantity,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: product.quantity,
      }],
    });
  },

  // Remove from cart
  removeFromCart: (product: {
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
  }) => {
    trackEvent('remove_from_cart', {
      currency: 'MAD',
      value: product.price * product.quantity,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        price: product.price,
        quantity: product.quantity,
      }],
    });
  },

  // Begin checkout
  beginCheckout: (items: Array<{
    id: string;
    name: string;
    category: string;
    price: number;
    quantity: number;
  }>, value: number) => {
    trackEvent('begin_checkout', {
      currency: 'MAD',
      value: value,
      items: items,
    });
  },

  // Purchase
  purchase: (orderData: {
    transaction_id: string;
    value: number;
    tax?: number;
    shipping?: number;
    items: Array<{
      id: string;
      name: string;
      category: string;
      price: number;
      quantity: number;
    }>;
  }) => {
    trackEvent('purchase', {
      transaction_id: orderData.transaction_id,
      value: orderData.value,
      currency: 'MAD',
      tax: orderData.tax || 0,
      shipping: orderData.shipping || 0,
      items: orderData.items,
    });
  },
};

// TypeScript declarations for global objects
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    fbq: (...args: any[]) => void;
  }
}
