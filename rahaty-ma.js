/**
 * ============================================================================
 * 🇲🇦 RAHATY STORE — COD MOROCCO (MA) FUNNEL TRACKING TAG (v2.0)
 * ============================================================================
 * Placed in Funnelish "Funnel Settings -> Tracking Code -> Head Tracking Code"
 * (or Body Tracking Code). Safe for both <head> and <body>.
 * 
 * Features:
 *  - Meta (Facebook) Pixel: 1541768904393736 -> PageView
 *  - Snapchat Pixel: 6acab76a-fc98-41da-a75a-e96410169595 + a051cd5d-62b3-4e1a-87ca-e88882e12d8e -> PAGE_VIEW
 *  - TikTok Pixel: CMLVVQRC77UDUQCEL31G -> ttq.page()
 *  - WhatsApp Assistance Button Linker (#w-btn, .w-btn): Safe DOM binding
 *  - NO Purchase / Conversion events here (prevents false purchases on funnel steps)
 * 
 * Production URL: https://tag.rahaty.shop/rahaty-ma.js
 * ============================================================================
 */

(function (window, document) {
  'use strict';

  if (window.__RAHATY_MA_TAG_LOADED__) return;
  window.__RAHATY_MA_TAG_LOADED__ = true;

  // ==========================================================================
  // ⚙️ 1. CONFIGURATION
  // ==========================================================================
  var CONFIG = {
    country: "MA",
    countryName: "المغرب",
    currency: "درهم",
    currencyCode: "MAD",
    whatsappNumber: "212727795482",
    metaPixelId: "1541768904393736",
    snapPixelIds: [
      "6acab76a-fc98-41da-a75a-e96410169595",
      "a051cd5d-62b3-4e1a-87ca-e88882e12d8e"
    ],
    tiktokPixelId: "CMLVVQRC77UDUQCEL31G"
  };

  // ==========================================================================
  // 🔵 2. META (FACEBOOK) PIXEL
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
      console.warn('[Rahaty MA Tag] Meta Pixel Warning:', e);
    }
  }

  // ==========================================================================
  // 🟡 3. SNAPCHAT PIXEL
  // ==========================================================================
  function initSnapPixel() {
    var pixelIds = CONFIG.snapPixelIds || [];
    if (pixelIds.length === 0) return;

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
      pixelIds.forEach(function (id) {
        window.snaptr('init', id, {
          user_email: '__INSERT_USER_EMAIL__'
        });
      });
      window.snaptr('track', 'PAGE_VIEW');
    } catch (e) {
      console.warn('[Rahaty MA Tag] Snap Pixel Warning:', e);
    }
  }

  // ==========================================================================
  // ⚫ 4. TIKTOK PIXEL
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
          ttq._partner = ttq._partner || 'Shopify';
          n = d.createElement('script');
          n.type = 'text/javascript';
          n.async = !0;
          n.src = r + '?sdkid=' + e + '&lib=' + t;
          e = d.getElementsByTagName('script')[0];
          e.parentNode.insertBefore(n, e);
        };
      })(window, document, 'ttq');
    }

    try {
      window.ttq.load(CONFIG.tiktokPixelId);
      window.ttq.page();
    } catch (e) {
      console.warn('[Rahaty MA Tag] TikTok Pixel Warning:', e);
    }
  }

  // ==========================================================================
  // 💬 5. WHATSAPP BUTTON LINKER (DOM-SAFE FOR <HEAD> & <BODY>)
  // ==========================================================================
  function updateWhatsAppButtons() {
    if (!CONFIG.whatsappNumber) return;

    var pageURL = window.location.href;
    var msg = encodeURIComponent('السلام عليكم، انا بحاجة الى مساعدة: (' + pageURL + ')');
    var targetHref = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + msg;

    var selectors = [
      '#w-btn',
      '.w-btn',
      '[data-wa-btn]',
      'a[href*="wa.me"]',
      'a[href*="whatsapp.com"]'
    ];

    selectors.forEach(function (sel) {
      try {
        var elements = document.querySelectorAll(sel);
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
      } catch (err) {}
    });
  }

  function bindWhatsAppWatcher() {
    // Run immediately (works if script is in body or elements already exist)
    updateWhatsAppButtons();

    // Run on DOM ready (works if script is in head)
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', updateWhatsAppButtons);
    }
    if (window.addEventListener) {
      window.addEventListener('load', updateWhatsAppButtons);
    }

    // Safety intervals for dynamic client-rendered elements
    [100, 300, 800, 1500, 3000].forEach(function (delay) {
      setTimeout(updateWhatsAppButtons, delay);
    });

    // Lightweight observer for dynamic popup mounts
    if (window.MutationObserver) {
      try {
        var observer = new MutationObserver(function () {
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
  // ⚡ 6. BOOTSTRAP
  // ==========================================================================
  function bootstrap() {
    initMetaPixel();
    initSnapPixel();
    initTikTokPixel();
    bindWhatsAppWatcher();
  }

  window.RahatyMATag = {
    version: '2.0.0',
    country: 'MA',
    config: CONFIG,
    updateWhatsApp: updateWhatsAppButtons
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})(window, document);
