/**
 * Analytics integration wrapper
 * Supports Google Analytics 4 and Matomo (self-hosted)
 * Handles GDPR/CCPA compliance
 */

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    _paq?: any[];
  }
}

export interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
}

/**
 * Track page view
 */
export function trackPageView(path: string, region: string): void {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '', {
      page_path: path,
      custom_parameters: {
        region,
      },
    });
  }
  
  // Matomo
  if (typeof window !== 'undefined' && window._paq) {
    window._paq.push(['setCustomUrl', path]);
    window._paq.push(['setCustomDimension', 1, region]); // Assuming dimension 1 is region
    window._paq.push(['trackPageView']);
  }
}

/**
 * Track custom event
 */
export function trackEvent(event: AnalyticsEvent, region: string): void {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', event.action, {
      event_category: event.category,
      event_label: event.label,
      value: event.value,
      custom_parameters: {
        region,
      },
    });
  }
  
  // Matomo
  if (typeof window !== 'undefined' && window._paq) {
    window._paq.push([
      'trackEvent',
      event.category,
      event.action,
      event.label,
      event.value,
    ]);
  }
}

/**
 * Track e-commerce conversion
 */
export function trackPurchase(orderId: string, value: number, currency: string, region: string): void {
  // Google Analytics 4
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'purchase', {
      transaction_id: orderId,
      value,
      currency,
      custom_parameters: {
        region,
      },
    });
  }
  
  // Matomo
  if (typeof window !== 'undefined' && window._paq) {
    window._paq.push([
      'trackEcommerceOrder',
      orderId,
      value,
      undefined, // subtotal
      undefined, // tax
      undefined, // shipping
      false, // discount
    ]);
  }
}

/**
 * Initialize analytics (call on app load)
 * Only initialize if user has consented (GDPR/CCPA)
 */
export function initializeAnalytics(hasConsent: boolean): void {
  if (!hasConsent) {
    return;
  }
  
  // Initialize GA4
  if (process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID) {
    // GA4 script should be loaded in layout.tsx
    // This function just ensures tracking is enabled
  }
  
  // Initialize Matomo
  if (process.env.NEXT_PUBLIC_MATOMO_URL && typeof window !== 'undefined') {
    if (!window._paq) {
      window._paq = [];
    }
    
    const matomoUrl = process.env.NEXT_PUBLIC_MATOMO_URL;
    const siteId = process.env.NEXT_PUBLIC_MATOMO_SITE_ID;
    
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = `${matomoUrl}/matomo.js`;
    document.head.appendChild(script);
    
    window._paq.push(['setSiteId', siteId]);
    window._paq.push(['setTrackerUrl', `${matomoUrl}/matomo.php`]);
  }
}

