/**
 * ============================================================================
 * 🇲🇦 RAHATY STORE — COD MOROCCO (MA) CENTRAL TRACKING & PIXEL TAG (v1.0)
 * ============================================================================
 * Dedicated tag for all Rahaty Morocco Funnels & Stores.
 * Manage your Morocco WhatsApp number, Meta, Snap, and TikTok pixels right here.
 * 
 * Production URL: https://rahaty-tag.vercel.app/rahaty-ma.js
 * ============================================================================
 */

(function (window, document) {
  'use strict';

  if (window.__RAHATY_MA_TAG_LOADED__) return;
  window.__RAHATY_MA_TAG_LOADED__ = true;

  // ==========================================================================
  // ⚙️ 1. MOROCCO CENTRAL CONFIGURATION (تعديل أرقام وبكسلات المغرب هنا)
  // ==========================================================================
  const CONFIG = {
    country: "MA",
    countryName: "المغرب",
    currency: "درهم",
    currencyCode: "MAD",
    
    // 💬 Morocco WhatsApp Number
    whatsappNumber: "212727795482",

    // 🔵 Morocco Ad Pixels (Same as UAE)
    metaPixelId: "1541768904393736",             // Meta (Facebook) Pixel ID
    snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595", // Snap Pixel ID
    tiktokPixelId: "CMLVVQRC77UDUQCEL31G",       // TikTok Pixel ID

    // 🎉 Thank You Page Auto-Redirect & Settings
    thankYou: {
      autoRedirectWhatsApp: true,               // Redirect to WhatsApp upon reaching thank you page
      redirectDelaySeconds: 4,                  // Delay in seconds before redirecting
      showRedirectNotice: true,                 // Show countdown notice to customer
      noticeText: "جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... 💬"
    }
  };

  // ==========================================================================
  // 🔎 2. PAGE TYPE DETECTION (THANK YOU vs REGULAR FUNNEL STEP)
  // ==========================================================================
  function isThankYouPage() {
    if (window.__isThankYouPage === true) return true;

    const currentScript = document.currentScript;
    if (currentScript && typeof currentScript.getAttribute === 'function' && currentScript.getAttribute('data-page') === 'thank-you') {
      return true;
    }

    // 1. Funnelish Native Step Object
    if (window.STEP) {
      if (window.STEP.type === 3) return true;
      if (window.STEP.name && /thank|merci|confirm|success/i.test(window.STEP.name)) return true;
      if (window.STEP.path && /thank|merci|confirm|success/i.test(window.STEP.path)) return true;
    }

    // 2. URL Pathname detection (covers /thanks, /thanks-xxx, /thank-you, /thankyou, /merci, /confirmation, /confirmed, etc.)
    const path = window.location.pathname.toLowerCase();
    if (
      path.includes('thank') ||
      path.includes('order-confirmed') ||
      path.includes('confirmation') ||
      path.includes('confirmed') ||
      path.includes('order_received') ||
      path.includes('receipt') ||
      path.includes('merci') ||
      path.includes('success')
    ) {
      return true;
    }

    // 3. URL Query parameter detection
    const search = window.location.search.toLowerCase();
    if (
      search.includes('thank') ||
      search.includes('order_id') ||
      search.includes('step=thank') ||
      search.includes('confirmation') ||
      search.includes('confirmed')
    ) {
      return true;
    }

    // 4. Standalone Order Summary (outside popup modal)
    try {
      const standaloneSummary = document.querySelector('.order-summary[is-popup="false"]');
      if (standaloneSummary && !standaloneSummary.closest('#popup-uae-checkout-adv, .modal, .popup')) {
        return true;
      }
    } catch (e) {}

    // 5. Funnelish Order Confirmation Headline detection
    try {
      const bodyText = (document.body && document.body.innerText) ? document.body.innerText : '';
      if (bodyText.includes('تم استلام طلبك') || bodyText.includes('طلبك بنجاح')) {
        return true;
      }
    } catch (e) {}

    return false;
  }

  // ==========================================================================
  // 🔵 3. META (FACEBOOK) PIXEL INITIALIZER
  // ==========================================================================
  function initMetaPixel() {
    if (!CONFIG.metaPixelId) return;

    if (!window.fbq) {
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    }

    try {
      window.fbq('init', CONFIG.metaPixelId);
      window.fbq('track', 'PageView');
    } catch (e) {
      console.warn('[Rahaty MA Tag] Meta Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 🟡 4. SNAP PIXEL INITIALIZER
  // ==========================================================================
  function initSnapPixel() {
    if (!CONFIG.snapPixelId) return;

    if (!window.snaptr) {
      (function (e, t, n) {
        if (e.snaptr) return;
        var a = (e.snaptr = function () {
          a.handleRequest ? a.handleRequest.apply(a, arguments) : a.queue.push(arguments);
        });
        a.queue = [];
        var s = 'script';
        var r = t.createElement(s);
        r.async = !0;
        r.src = n;
        var u = t.getElementsByTagName(s)[0];
        u.parentNode.insertBefore(r, u);
      })(window, document, 'https://sc-static.net/scevent.min.js');
    }

    try {
      window.snaptr('init', CONFIG.snapPixelId, {
        user_email: '__INSERT_USER_EMAIL__'
      });
      window.snaptr('track', 'PAGE_VIEW');
    } catch (e) {
      console.warn('[Rahaty MA Tag] Snap Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // ⚫ 5. TIKTOK PIXEL INITIALIZER
  // ==========================================================================
  function initTikTokPixel() {
    if (!CONFIG.tiktokPixelId) return;

    if (!window.ttq) {
      !(function (w, d, t) {
        w.TiktokAnalyticsObject = t;
        var ttq = (w[t] = w[t] || []);
        ttq.methods = [
          'page',
          'track',
          'identify',
          'instances',
          'debug',
          'on',
          'off',
          'once',
          'ready',
          'alias',
          'group',
          'enableCookie',
          'disableCookie',
          'holdConsent',
          'revokeConsent',
          'grantConsent'
        ];
        ttq.setAndDefer = function (t, e) {
          t[e] = function () {
            t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
          };
        };
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.instance = function (t) {
          for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
          return e;
        };
        ttq.load = function (e, n) {
          var r = 'https://analytics.tiktok.com/i18n/pixel/events.js',
            o = n && n.partner;
          (ttq._i = ttq._i || {}),
            (ttq._i[e] = []),
            (ttq._i[e]._u = r),
            (ttq._t = ttq._t || {}),
            (ttq._t[e] = +new Date()),
            (ttq._o = ttq._o || {}),
            (ttq._o[e] = n || {});
          n = d.createElement('script');
          (n.type = 'text/javascript'), (n.async = !0), (n.src = r + '?sdkid=' + e + '&lib=' + t);
          e = d.getElementsByTagName('script')[0];
          e.parentNode.insertBefore(n, e);
        };
      })(window, document, 'ttq');
    }

    try {
      window.ttq.load(CONFIG.tiktokPixelId);
      window.ttq.page();
    } catch (e) {
      console.warn('[Rahaty MA Tag] TikTok Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 💬 6. WHATSAPP BUTTON LINKER (#w-btn & .w-btn)
  // ==========================================================================
  function updateWhatsAppButtons() {
    if (!CONFIG.whatsappNumber) return;

    const pageURL = window.location.href;
    const msg = encodeURIComponent(`السلام عليكم، بغيت مساعدة بخصوص هذا المنتج: (${pageURL})`);
    const targetHref = `https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`;

    const selectors = [
      '#w-btn',
      '.w-btn',
      '[data-wa-btn]',
      'a[href*="wa.me"]',
      'a[href*="whatsapp.com"]'
    ];

    selectors.forEach(function (sel) {
      const elements = document.querySelectorAll(sel);
      elements.forEach(function (el) {
        if (!el) return;
        if (el.tagName === 'A') {
          el.setAttribute('href', targetHref);
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        }
        if (!el.__rahatyBound) {
          el.__rahatyBound = true;
          el.addEventListener('click', function (e) {
            e.preventDefault();
            window.open(targetHref, '_blank');
          });
        }
      });
    });
  }

  function bindWhatsAppWatcher() {
    updateWhatsAppButtons();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', updateWhatsAppButtons);
    }
    if (window.addEventListener) {
      window.addEventListener('load', updateWhatsAppButtons);
    }
    [100, 300, 600, 1200, 2500, 5000].forEach(function (delay) {
      setTimeout(updateWhatsAppButtons, delay);
    });

    if (window.MutationObserver) {
      try {
        const observer = new MutationObserver(function () {
          updateWhatsAppButtons();
        });
        observer.observe(document.body || document.documentElement, {
          childList: true,
          subtree: true
        });
      } catch (e) {}
    }
  }

  // ==========================================================================
  // 🎉 7. MOROCCO THANK YOU PAGE TRACKER & WHATSAPP REDIRECT ENGINE
  // ==========================================================================
  function executeThankYouPage() {
    if (window.__RAHATY_MA_THANKYOU_FIRED__) return;
    window.__RAHATY_MA_THANKYOU_FIRED__ = true;

    console.log('[Rahaty MA Tag] Processing Thank You Page...');

    function fireConversionPixels() {
      let orderVal = 0;
      const currency = (window.FUNNEL && window.FUNNEL.currency_code) || CONFIG.currencyCode || 'MAD';
      try {
        const totalEl = document.querySelector('.os-total .os-price, .os-total');
        if (totalEl) {
          const clean = totalEl.textContent.replace(/[^0-9.]/g, '');
          const parsed = parseFloat(clean);
          if (!isNaN(parsed) && parsed > 0) orderVal = parsed;
        }
      } catch (e) {}

      const purchaseParams = orderVal > 0 ? { value: orderVal, currency: currency } : { currency: currency };

      try {
        if (window.fbq) {
          window.fbq('track', 'Lead', purchaseParams);
          window.fbq('track', 'Purchase', purchaseParams);
        }
        if (window.ttq) {
          window.ttq.track('CompletePayment', purchaseParams);
          window.ttq.track('PlaceAnOrder', purchaseParams);
          window.ttq.track('SubmitForm');
        }
        if (window.snaptr) {
          window.snaptr('track', 'PURCHASE', orderVal > 0 ? { price: orderVal, currency: currency } : {});
        }
      } catch (e) {
        console.warn('[Rahaty MA Tag] Conversion Pixel Trigger Warning:', e);
      }
    }

    // Fire immediately and re-fire with exact parsed value once AJAX completes
    fireConversionPixels();
    setTimeout(fireConversionPixels, 1500);

    let redirected = false;
    function doRedirect() {
      if (redirected) return;
      redirected = true;

      const orderSummaryElement = document.querySelector('.os-items');
      const totalPriceElement = document.querySelector('.os-total');

      let productDetails = [];
      let totalPrice = '';
      const currency = CONFIG.currency || 'درهم';
      const arabicOrdinals = [
        'الأول', 'التاني', 'التالت', 'الرابع', 'الخامس',
        'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'
      ];

      if (orderSummaryElement) {
        const productElements = orderSummaryElement.querySelectorAll('.os-name');
        const priceElements = orderSummaryElement.querySelectorAll('.os-price');

        productElements.forEach((product, index) => {
          const productName = product.textContent.trim();
          const rawPrice = priceElements[index] ? priceElements[index].textContent.trim() : '0';
          const cleanPrice = rawPrice.replace(/MAD|DH|درهم|;/gi, '').trim();

          if (productName && !productName.includes('رسوم الشحن') && !productName.includes('الشحن') && !productName.includes('Livraison')) {
            productDetails.push({ name: productName, price: cleanPrice });
          }
        });
      }

      if (totalPriceElement) {
        totalPrice = totalPriceElement.textContent.replace(/Total|MAD|DH|درهم|;/gi, '').trim();
      }

      let message = '';
      if (productDetails.length > 0) {
        const itemsList = productDetails
          .map((p, idx) => `منتج ${arabicOrdinals[idx] || (idx + 1)}: ${p.name} - ${p.price} ${currency}`)
          .join('\n');

        message = `السلام عليكم 👋
المرجو حجز طلبي وتأكيده في أقرب وقت ممكن.

*المنتجات المطلوبة:*

${itemsList}

*المبلغ الإجمالي:* ${totalPrice ? totalPrice + ' ' + currency : 'حسب الفاتورة'}`;
      } else {
        message = `السلام عليكم 👋
لقد قمت بإتمام طلبي الآن عبر الموقع، المرجو تأكيد وحجز طلبي في أسرع وقت ممكن شكراً لكم!`;
      }

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${CONFIG.whatsappNumber}&text=${encodedMessage}`;
      try {
        window.location.href = whatsappUrl;
      } catch (e) {
        window.location.assign(whatsappUrl);
      }
    }

    function showNotice() {
      if (!CONFIG.thankYou || !CONFIG.thankYou.showRedirectNotice) return;
      if (document.getElementById('rahaty-ma-redirect-notice')) return;

      const bannerEl = document.createElement('div');
      bannerEl.id = 'rahaty-ma-redirect-notice';
      bannerEl.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: #111827;
        color: #ffffff;
        padding: 13px 24px;
        border-radius: 50px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        font-size: 15px;
        font-weight: 600;
        box-shadow: 0 10px 25px rgba(0,0,0,0.3);
        z-index: 1000000;
        display: flex;
        align-items: center;
        gap: 10px;
        direction: rtl;
        border: 1px solid rgba(255,255,255,0.18);
        cursor: pointer;
      `;
      bannerEl.innerHTML = `
        <span style="font-size: 19px;">💬</span>
        <span>${CONFIG.thankYou.noticeText || 'جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته...'}</span>
      `;
      bannerEl.onclick = doRedirect;

      const parent = document.body || document.documentElement;
      if (parent) parent.appendChild(bannerEl);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showNotice);
    } else {
      showNotice();
    }

    if (CONFIG.thankYou && CONFIG.thankYou.autoRedirectWhatsApp) {
      const delaySeconds = CONFIG.thankYou.redirectDelaySeconds || 4;
      setTimeout(doRedirect, delaySeconds * 1000);
    }
  }

  // ==========================================================================
  // ⚡ 8. BOOTSTRAP & LIFECYCLE DISPATCHER
  // ==========================================================================
  function bootstrap() {
    console.log('[Rahaty Tag Hub] Loaded successfully for Morocco (MA) 🇲🇦');

    initMetaPixel();
    initSnapPixel();
    initTikTokPixel();

    bindWhatsAppWatcher();

    if (isThankYouPage()) {
      executeThankYouPage();
    } else {
      if (window.MutationObserver) {
        const observer = new MutationObserver(function () {
          if (!window.__RAHATY_MA_THANKYOU_FIRED__ && isThankYouPage()) {
            observer.disconnect();
            executeThankYouPage();
          }
        });
        observer.observe(document.body || document.documentElement, {
          childList: true,
          subtree: true
        });
      }
    }
  }

  window.RahatyMATag = {
    version: '1.0.0',
    country: 'MA',
    config: CONFIG,
    trackThankYou: executeThankYouPage,
    updateWhatsApp: updateWhatsAppButtons
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})(window, document);
