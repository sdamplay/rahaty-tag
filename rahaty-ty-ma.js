/**
 * ============================================================================
 * 🇲🇦 RAHATY STORE — COD MOROCCO (MA) THANK YOU PAGE CONVERSION TAG (v2.0)
 * ============================================================================
 * Dedicated script for the COD Morocco Thank You Page.
 * Placed in Funnelish "Thank You Page Step -> Page Settings -> Tracking Code -> Body"
 * (or as a Custom HTML/JS element).
 * 
 * Conversion Events Fired ONCE:
 *  - Meta (Facebook): Lead + Purchase
 *  - TikTok: CompletePayment + SubmitForm
 *  - Snapchat: PURCHASE
 * 
 * WhatsApp Automation:
 *  - Scrapes order items & total cleanly (.os-items, .os-total)
 *  - Formats clean Darija confirmation message
 *  - Displays floating countdown pill notice
 *  - Redirects after exactly 7 seconds (7000ms) to 212727795482
 *    allowing all tracking network beacons to complete transmission.
 * 
 * Production URL: https://tag.rahaty.shop/rahaty-ty-ma.js
 * ============================================================================
 */

(function (window, document) {
  'use strict';

  if (window.__RAHATY_TY_MA_FIRED__) return;
  window.__RAHATY_TY_MA_FIRED__ = true;

  // ==========================================================================
  // ⚙️ 1. CONFIGURATION
  // ==========================================================================
  var CONFIG = {
    whatsappNumber: "212727795482",
    metaPixelId: "1541768904393736",
    snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595",
    snapPixelIds: [
      "6acab76a-fc98-41da-a75a-e96410169595"
    ],
    tiktokPixelId: "CMLVVQRC77UDUQCEL31G",
    currency: "درهم",
    currencyCode: "MAD",
    redirectDelayMs: 7000 // 7 seconds delay
  };

  // ==========================================================================
  // 🛡️ 2. ENSURE BASE PIXELS EXIST
  // ==========================================================================
  function ensurePixelsReady() {
    // 1. Meta Pixel
    if (!window.fbq && CONFIG.metaPixelId) {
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
      window.fbq('init', CONFIG.metaPixelId);
    }

    // 2. TikTok Pixel
    if (!window.ttq && CONFIG.tiktokPixelId) {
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
          ttq._partner = ttq._partner || 'Shopify';
          n = d.createElement('script');
          n.type = 'text/javascript';
          n.async = !0;
          n.src = r + '?sdkid=' + e + '&lib=' + t;
          e = d.getElementsByTagName('script')[0];
          e.parentNode.insertBefore(n, e);
        };
      })(window, document, 'ttq');
      window.ttq.load(CONFIG.tiktokPixelId);
    }

    // 3. Snapchat Pixel
    if (!window.snaptr && CONFIG.snapPixelIds.length > 0) {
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
      CONFIG.snapPixelIds.forEach(function (id) {
        window.snaptr('init', id, { user_email: '__INSERT_USER_EMAIL__' });
      });
    }
  }

  // ==========================================================================
  // 🎯 3. EXTRACT ORDER TOTAL & VALUE
  // ==========================================================================
  function parseOrderTotal() {
    try {
      if (window.funnelish && window.funnelish.orderSummary && window.funnelish.orderSummary.total) {
        var parsed = parseFloat(window.funnelish.orderSummary.total);
        if (!isNaN(parsed) && parsed > 0) return parsed;
      }
    } catch (e) {}

    try {
      var totalEl = document.querySelector('.os-total .os-price, .os-total');
      if (totalEl) {
        var clean = totalEl.textContent.replace(/[^0-9.]/g, '');
        var num = parseFloat(clean);
        if (!isNaN(num) && num > 0) return num;
      }
    } catch (e) {}

    return 0;
  }

  // ==========================================================================
  // 🚀 4. FIRE CONVERSION EVENTS (EXACTLY ONCE)
  // ==========================================================================
  var conversionFired = false;
  function fireConversionEvents() {
    if (conversionFired) return;
    conversionFired = true;

    ensurePixelsReady();

    var orderVal = parseOrderTotal();
    var purchaseParams = orderVal > 0 
      ? { value: orderVal, currency: CONFIG.currencyCode }
      : { currency: CONFIG.currencyCode };

    // 🔵 Meta (Facebook)
    try {
      if (window.fbq) {
        window.fbq('track', 'Lead');
        window.fbq('track', 'Purchase', purchaseParams);
      }
    } catch (e) {
      console.warn('[Rahaty TY MA] Meta Pixel Error:', e);
    }

    // ⚫ TikTok
    try {
      if (window.ttq) {
        window.ttq.track('CompletePayment', purchaseParams);
        window.ttq.track('SubmitForm');
      }
    } catch (e) {
      console.warn('[Rahaty TY MA] TikTok Pixel Error:', e);
    }

    // 🟡 Snapchat
    try {
      if (window.snaptr) {
        var snapParams = { currency: CONFIG.currencyCode };
        if (orderVal > 0) snapParams.price = orderVal;
        window.snaptr('track', 'PURCHASE', snapParams);
      }
    } catch (e) {
      console.warn('[Rahaty TY MA] Snap Pixel Error:', e);
    }

    console.log('[Rahaty TY MA] Conversion events successfully dispatched:', purchaseParams);
  }

  // ==========================================================================
  // 💬 5. ORDER DETAILS SCRAPING & WHATSAPP REDIRECTION (7s DELAY)
  // ==========================================================================
  var redirected = false;
  function executeWhatsAppRedirect() {
    if (redirected) return;
    redirected = true;

    fireConversionEvents();

    var orderSummaryElement = document.querySelector('.os-items');
    var totalPriceElement = document.querySelector('.os-total');

    var productDetails = [];
    var totalPrice = '';
    var currency = CONFIG.currency;
    var arabicOrdinals = [
      'الأول', 'التاني', 'التالت', 'الرابع', 'الخامس',
      'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'
    ];

    if (orderSummaryElement) {
      var productElements = orderSummaryElement.querySelectorAll('.os-name');
      var priceElements = orderSummaryElement.querySelectorAll('.os-price');

      productElements.forEach(function (product, index) {
        var productName = product.textContent.trim();
        var rawPrice = priceElements[index] ? priceElements[index].textContent.trim() : '0';
        var cleanPrice = rawPrice.replace(/Total|د\.إ;|د\.إ|AED|درهم|MAD|;/gi, '').trim();

        if (productName && !productName.includes('رسوم الشحن') && !productName.includes('الشحن')) {
          productDetails.push({ name: productName, price: cleanPrice });
        }
      });
    }

    if (totalPriceElement) {
      totalPrice = totalPriceElement.textContent.replace(/Total|د\.إ;|د\.إ|AED|درهم|MAD|;/gi, '').trim();
    }

    var message = '';
    if (productDetails.length > 0) {
      var itemsList = productDetails
        .map(function (p, idx) {
          var ord = arabicOrdinals[idx] || (idx + 1);
          return 'منتج ' + ord + ': ' + p.name + ' - ' + p.price + ' ' + currency;
        })
        .join('\n');

      message = 'السلام عليكم 👋\n' +
        'المرجو حجز منتجي و تأكيد طلبي في اسرع وقت ممكن.\n\n' +
        '*المنتجات المطلوبة:*\n\n' +
        itemsList + '\n\n' +
        '*المبلغ الإجمالي:* ' + (totalPrice ? totalPrice + ' ' + currency : 'حسب الفاتورة');
    } else {
      message = 'السلام عليكم 👋\n' +
        'لقد قمت بإتمام طلبي الآن عبر الموقع، المرجو تأكيد وحجز طلبي في أسرع وقت ممكن شكراً لكم!';
    }

    var encodedMessage = encodeURIComponent(message);
    var whatsappUrl = 'https://api.whatsapp.com/send?phone=' + CONFIG.whatsappNumber + '&text=' + encodedMessage;

    window.location.href = whatsappUrl;
  }

  // ==========================================================================
  // 🔔 6. VISUAL NOTIFICATION PILL
  // ==========================================================================
  function showRedirectNotice() {
    if (document.getElementById('rahaty-redirect-notice')) return;

    var bannerEl = document.createElement('div');
    bannerEl.id = 'rahaty-redirect-notice';
    bannerEl.style.cssText =
      'position: fixed;' +
      'bottom: 24px;' +
      'left: 50%;' +
      'transform: translateX(-50%);' +
      'background: #111827;' +
      'color: #ffffff;' +
      'padding: 13px 22px;' +
      'border-radius: 50px;' +
      'font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Cairo", Arial, sans-serif;' +
      'font-size: 14px;' +
      'font-weight: 600;' +
      'box-shadow: 0 10px 25px rgba(0,0,0,0.3);' +
      'z-index: 1000000;' +
      'display: flex;' +
      'align-items: center;' +
      'gap: 10px;' +
      'direction: rtl;' +
      'border: 1px solid rgba(255,255,255,0.18);' +
      'cursor: pointer;' +
      'transition: transform 0.2s ease;';

    bannerEl.innerHTML =
      '<span style="font-size: 19px;">💬</span>' +
      '<span>جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... (أو اضغط هنا للمتابعة فوراً)</span>';

    bannerEl.onclick = executeWhatsAppRedirect;

    var parent = document.body || document.documentElement;
    if (parent) parent.appendChild(bannerEl);
  }

  // ==========================================================================
  // ⚡ 7. LIFECYCLE
  // ==========================================================================
  function init() {
    // Fire pixels immediately upon thank you page landing
    fireConversionEvents();

    // Show customer countdown notification
    showRedirectNotice();

    // Exactly 7 seconds delay before redirecting to WhatsApp
    setTimeout(executeWhatsAppRedirect, CONFIG.redirectDelayMs);

    // Safety fallback: ensure beacons flush if customer closes or leaves
    try {
      window.addEventListener('beforeunload', fireConversionEvents);
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})(window, document);
