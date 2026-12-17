const UTM_STORAGE_KEY = 'mindx_cantho_utm_v1';

export function captureUtmParams() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const current = {
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || '',
    utmContent: params.get('utm_content') || '',
    fbclid: params.get('fbclid') || '',
    referrer: document.referrer || '',
    landingPage: window.location.pathname + window.location.search,
  };

  const hasNewParams = Boolean(current.utmSource || current.utmCampaign || current.fbclid);
  if (hasNewParams) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(current));
    } catch {
      // Ignore storage quota errors
    }
    return current;
  }

  try {
    const saved = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (saved) {
      return { ...current, ...JSON.parse(saved) };
    }
  } catch {
    // Ignore parse errors
  }

  return current;
}

export function applySeoMetadata(seo) {
  if (!seo || typeof document === 'undefined') return;
  if (seo.metaTitle) document.title = seo.metaTitle;

  const setMeta = (selector, attrName, attrValue, content) => {
    if (!content) return;
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.metaDescription);
  setMeta('meta[name="keywords"]', 'name', 'keywords', seo.metaKeywords);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.metaTitle);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.metaDescription);
  setMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
}

export function initAnalytics(tracking) {
  if (!tracking || typeof window === 'undefined') return;

  const pixelId = (tracking.metaPixelId || '').trim();
  if (pixelId && !window.__mindxPixelInit) {
    window.__mindxPixelInit = pixelId;
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }

  const ga4Id = (tracking.ga4MeasurementId || '').trim();
  if (ga4Id && !window.__mindxGa4Init) {
    window.__mindxGa4Init = ga4Id;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4Id);
  }
}

export function trackLeadConversion(programInterest, need) {
  if (typeof window === 'undefined') return;
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Lead', {
      content_name: programInterest,
      content_category: need,
    });
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', {
      event_category: 'Lead',
      event_label: `${programInterest} - ${need}`,
    });
  }
}
