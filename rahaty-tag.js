/**
 * ============================================================================
 * 🚀 RAHATY STORE — UNIVERSAL CENTRAL TRACKING & PIXEL TAG (v2.0)
 * ============================================================================
 * Smart multi-country tracking tag for all Rahaty Funnels & Stores.
 * Supports: UAE 🇦🇪, Saudi Arabia 🇸🇦, Kuwait 🇰🇼, Qatar 🇶🇦, Morocco 🇲🇦, Oman 🇴🇲, Bahrain 🇧🇭.
 * 
 * Auto-detects the country via:
 * 1. Script tag attribute: data-country="SA"
 * 2. URL query param: ?country=KW or ?country=QA
 * 3. Page currency / domain auto-detection (SAR, KWD, QAR, AED, MAD)
 * 
 * Production URL: https://rahaty-tag.vercel.app/rahaty-tag.js
 * ============================================================================
 */

(function (window, document) {
  'use strict';

  if (window.__RAHATY_TAG_LOADED__) return;
  window.__RAHATY_TAG_LOADED__ = true;

  // ==========================================================================
  // ⚙️ 1. CENTRAL MULTI-COUNTRY CONFIGURATION
  // ==========================================================================
  const RAHATY_COUNTRIES = {
    // 🇦🇪 UNITED ARAB EMIRATES (COD UAE)
    UAE: {
      countryName: "الإمارات",
      currency: "درهم",
      phoneCode: "971",
      whatsappNumber: "13073551993",              // 💬 UAE WhatsApp Number
      metaPixelId: "1541768904393736",             // 🔵 UAE Meta Pixel ID
      snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595", // 🟡 UAE Snap Pixel ID
      tiktokPixelId: "CMLVVQRC77UDUQCEL31G",       // ⚫ UAE Primary TikTok Pixel ID
      tiktokBackupPixelId: "DC2BJR3C77U6OQMIG1I0", // ⚫ UAE Secondary TikTok Pixel ID
      tiktokPixelIds: [
        "CMLVVQRC77UDUQCEL31G",
        "DC2BJR3C77U6OQMIG1I0"
      ],
      
      socialProof: {
        enabled: true,
        position: "right",
        bottomPx: 75,
        maxWidth: 320,
        showMs: 5200,
        fadeMs: 450,
        minDelayMs: 12000,
        maxDelayMs: 22000,
        initialDelayMs: [5000, 9000],
        visitorsRange: [12, 79],
        cities: ["دبي", "أبوظبي", "الشارقة", "العين", "عجمان", "رأس الخيمة", "الفجيرة", "أم القيوين"],
        names: ["محمد", "أم راشد", "فاطمة", "سالم", "أم محمد", "ناصر", "مريم", "خالد", "راشد", "عائشة", "حمد", "شيخة"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      thankYou: {
        autoRedirectWhatsApp: true,
        redirectDelaySeconds: 4,
        showRedirectNotice: true,
        noticeText: "جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... 💬"
      }
    },

    // 🇸🇦 SAUDI ARABIA (COD SA / KSA)
    SA: {
      countryName: "السعودية",
      currency: "ريال",
      phoneCode: "966",
      whatsappNumber: "966500000000",             // 💬 Saudi WhatsApp Number (Update when launching SA)
      metaPixelId: "",                             // 🔵 SA Meta Pixel ID
      snapPixelId: "",                             // 🟡 SA Snap Pixel ID
      tiktokPixelId: "",                           // ⚫ SA TikTok Pixel ID
      
      socialProof: {
        enabled: true,
        position: "right",
        bottomPx: 75,
        maxWidth: 320,
        showMs: 5200,
        fadeMs: 450,
        minDelayMs: 12000,
        maxDelayMs: 22000,
        initialDelayMs: [5000, 9000],
        visitorsRange: [14, 85],
        cities: ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "الظهران", "تبوك", "أبها", "خميس مشيط", "الطائف", "بريدة", "عنيزة", "حائل", "نجران", "جازان"],
        names: ["محمد", "عبدالله", "سعد", "فهد", "خالد", "سلطان", "فيصل", "سارة", "نورة", "ريم", "هند", "منى", "أم سعود", "أم خالد"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      thankYou: {
        autoRedirectWhatsApp: true,
        redirectDelaySeconds: 4,
        showRedirectNotice: true,
        noticeText: "جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... 💬"
      }
    },

    // 🇰🇼 KUWAIT (COD KW)
    KW: {
      countryName: "الكويت",
      currency: "د.ك",
      phoneCode: "965",
      whatsappNumber: "17110441028",              // 💬 Kuwait WhatsApp Number (Update when launching KW)
      metaPixelId: "",                             // 🔵 KW Meta Pixel ID
      snapPixelId: "",                             // 🟡 KW Snap Pixel ID
      tiktokPixelId: "",                           // ⚫ KW TikTok Pixel ID
      
      socialProof: {
        enabled: true,
        position: "right",
        bottomPx: 75,
        maxWidth: 320,
        showMs: 5200,
        fadeMs: 450,
        minDelayMs: 12000,
        maxDelayMs: 22000,
        initialDelayMs: [5000, 9000],
        visitorsRange: [10, 65],
        cities: ["مدينة الكويت", "حولي", "السالمية", "الفروانية", "الجهراء", "الأحمدي", "مبارك الكبير", "صباح السالم", "الرميثية", "سلوى", "كيفان", "الروضة"],
        names: ["أحمد", "يوسف", "عبدالرحمن", "بدر", "فهد", "علي", "سارة", "دلال", "أم بدر", "أم يوسف", "فاطمة", "مريم", "شيخة"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      thankYou: {
        autoRedirectWhatsApp: true,
        redirectDelaySeconds: 4,
        showRedirectNotice: true,
        noticeText: "جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... 💬"
      }
    },

    // 🇶🇦 QATAR (COD QA)
    QA: {
      countryName: "قطر",
      currency: "ريال",
      phoneCode: "974",
      whatsappNumber: "97400000000",              // 💬 Qatar WhatsApp Number (Update when launching QA)
      metaPixelId: "",                             // 🔵 QA Meta Pixel ID
      snapPixelId: "",                             // 🟡 QA Snap Pixel ID
      tiktokPixelId: "",                           // ⚫ QA TikTok Pixel ID
      
      socialProof: {
        enabled: true,
        position: "right",
        bottomPx: 75,
        maxWidth: 320,
        showMs: 5200,
        fadeMs: 450,
        minDelayMs: 12000,
        maxDelayMs: 22000,
        initialDelayMs: [5000, 9000],
        visitorsRange: [10, 60],
        cities: ["الدوحة", "الريان", "الوكرة", "الخور", "أم صلال", "الظعاين", "الشمال", "الشحانية", "لوسيل", "اللؤلؤة"],
        names: ["محمد", "حمد", "عبدالله", "جاسم", "علي", "راشد", "سارة", "موزة", "مريم", "نورة", "أم حمد", "أم جاسم"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      thankYou: {
        autoRedirectWhatsApp: true,
        redirectDelaySeconds: 4,
        showRedirectNotice: true,
        noticeText: "جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... 💬"
      }
    },

    // 🇲🇦 MOROCCO (COD MA)
    MA: {
      countryName: "المغرب",
      currency: "درهم",
      currencyCode: "MAD",
      phoneCode: "212",
      whatsappNumber: "212727795482",             // 💬 Morocco WhatsApp Number
      metaPixelId: "1541768904393736",             // 🔵 MA Meta Pixel ID (Same as UAE)
      snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595", // 🟡 MA Snap Pixel ID
      snapPixelIds: [
        "6acab76a-fc98-41da-a75a-e96410169595"
      ],
      tiktokPixelId: "CMLVVQRC77UDUQCEL31G",       // ⚫ MA Primary TikTok Pixel ID
      tiktokBackupPixelId: "DC2BJR3C77U6OQMIG1I0", // ⚫ MA Backup TikTok Pixel ID
      tiktokPixelIds: [
        "CMLVVQRC77UDUQCEL31G",
        "DC2BJR3C77U6OQMIG1I0"
      ],
      
      socialProof: {
        enabled: false,
        position: "right",
        bottomPx: 75,
        maxWidth: 320,
        showMs: 5200,
        fadeMs: 450,
        minDelayMs: 12000,
        maxDelayMs: 22000,
        initialDelayMs: [5000, 9000],
        visitorsRange: [12, 79],
        cities: ["الدار البيضاء", "الرباط", "مراكش", "طنجة", "فاس", "أكادير", "القنيطرة", "مكناس", "وجدة", "تطوان", "الناظور", "المحمدية"],
        names: ["محمد", "ياسين", "فاطمة الزهراء", "عمر", "حمزة", "إيمان", "سناء", "يوسف", "سلمى", "أمين", "خديجة", "أيوب", "مروى"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      thankYou: {
        autoRedirectWhatsApp: true,
        redirectDelaySeconds: 4,
        showRedirectNotice: true,
        noticeText: "جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... 💬"
      }
    }
  };

  // Helper alias normalization (e.g. KSA -> SA, AE -> UAE)
  function normalizeCountryCode(code) {
    if (!code) return 'UAE';
    const c = code.trim().toUpperCase();
    if (c === 'KSA' || c === 'SA' || c === 'SAUDI') return 'SA';
    if (c === 'AE' || c === 'UAE' || c === 'EMIRATES') return 'UAE';
    if (c === 'KW' || c === 'KUWAIT') return 'KW';
    if (c === 'QA' || c === 'QATAR') return 'QA';
    if (c === 'MA' || c === 'MOROCCO') return 'MA';
    return c;
  }

  // ==========================================================================
  // 🧭 2. ADVANCED SMART COUNTRY RESOLUTION ENGINE
  // ==========================================================================
  function resolveCountry() {
    // Priority 1: Window global override: window.RAHATY_COUNTRY = "SA"
    if (window.RAHATY_COUNTRY) {
      const code = normalizeCountryCode(window.RAHATY_COUNTRY);
      if (RAHATY_COUNTRIES[code]) return code;
    }

    // Priority 2: Current Script attributes & URL parameters
    const currentScript = document.currentScript || (function () {
      const scripts = document.querySelectorAll('script[src*="rahaty"]');
      return scripts[scripts.length - 1];
    })();

    if (currentScript && currentScript.src) {
      const srcLower = currentScript.src.toLowerCase();

      // Check script filename directly
      if (srcLower.includes('rahaty-sa') || srcLower.includes('rahaty-ksa')) return 'SA';
      if (srcLower.includes('rahaty-kw') || srcLower.includes('rahaty-kuwait')) return 'KW';
      if (srcLower.includes('rahaty-qa') || srcLower.includes('rahaty-qatar')) return 'QA';
      if (srcLower.includes('rahaty-ma') || srcLower.includes('rahaty-morocco')) return 'MA';
      if (srcLower.includes('rahaty-uae')) return 'UAE';

      // Check data-country="SA"
      const dataCountry = currentScript.getAttribute('data-country');
      if (dataCountry) {
        const code = normalizeCountryCode(dataCountry);
        if (RAHATY_COUNTRIES[code]) return code;
      }

      // Check ?country= query param
      try {
        const url = new URL(currentScript.src, window.location.href);
        const qCountry = url.searchParams.get('country');
        if (qCountry) {
          const code = normalizeCountryCode(qCountry);
          if (RAHATY_COUNTRIES[code]) return code;
        }
      } catch (e) {}
    }

    // Priority 3: Page URL / Domain / Path detection
    const hostname = window.location.hostname.toLowerCase();
    const pathname = window.location.pathname.toLowerCase();

    if (hostname.endsWith('.sa') || pathname.includes('/sa/') || pathname.includes('-sa')) return 'SA';
    if (hostname.endsWith('.kw') || pathname.includes('/kw/') || pathname.includes('-kw')) return 'KW';
    if (hostname.endsWith('.qa') || pathname.includes('/qa/') || pathname.includes('-qa')) return 'QA';
    if (hostname.endsWith('.ma') || pathname.includes('/ma/') || pathname.includes('-ma')) return 'MA';
    if (hostname.endsWith('.ae') || pathname.includes('/ae/') || pathname.includes('-ae')) return 'UAE';

    // Priority 4: Smart DOM / Currency Scanner
    const pageHtml = (document.body ? document.body.innerText : '') || '';

    // Saudi currency check
    if (pageHtml.includes('SAR') || pageHtml.includes('ر.س') || pageHtml.includes('ريال سعودي')) {
      return 'SA';
    }
    // Kuwait currency check
    if (pageHtml.includes('KWD') || pageHtml.includes('د.ك') || pageHtml.includes('دينار كويتي')) {
      return 'KW';
    }
    // Qatar currency check
    if (pageHtml.includes('QAR') || pageHtml.includes('ر.ق') || pageHtml.includes('ريال قطري')) {
      return 'QA';
    }
    // Morocco currency check
    if (pageHtml.includes('MAD') || pageHtml.includes('درهم مغربي')) {
      return 'MA';
    }
    // UAE currency check
    if (pageHtml.includes('AED') || pageHtml.includes('د.إ') || pageHtml.includes('درهم إماراتي')) {
      return 'UAE';
    }

    // Default Fallback: UAE
    return 'UAE';
  }

  const activeCountryCode = resolveCountry();
  const CONFIG = RAHATY_COUNTRIES[activeCountryCode] || RAHATY_COUNTRIES.UAE;

  // ==========================================================================
  // 🔎 3. PAGE TYPE DETECTION (THANK YOU vs REGULAR FUNNEL STEP)
  // ==========================================================================
  function isThankYouPage() {
    if (window.__isThankYouPage === true) return true;
    if (window.__isThankYouPage === false) return false;

    const currentScript = document.currentScript;
    if (currentScript && typeof currentScript.getAttribute === "function") {
      const pageAttr = currentScript.getAttribute("data-page");
      if (pageAttr === "thank-you" || pageAttr === "thankyou") return true;
      if (pageAttr === "product" || pageAttr === "landing") return false;
    }

    // 1. Funnelish Native Step Object
    // In Funnelish: type 3 = Thank You Page; type 1 = Product/Order Page; type 5 = Landing; type 0 = Opt-in
    if (window.STEP) {
      if (window.STEP.type === 3) return true;
      if (window.STEP.type === 1 || window.STEP.type === 5 || window.STEP.type === 0) return false;
      if (window.STEP.path && /^(thank|thanks|merci|confirmation|confirmed|receipt)/i.test(window.STEP.path)) return true;
    }

    // 2. Hard Negative Check: Active checkout / payment form inputs indicate an order or product page
    if (document.querySelector(".payment-form, form.checkout, input[name=\"phone\"], input[name=\"phone_number\"]")) {
      return false;
    }

    // 3. URL Pathname detection
    const path = window.location.pathname.toLowerCase();
    if (
      path.includes("/thank") ||
      path.includes("/order-confirmed") ||
      path.includes("/confirmation") ||
      path.includes("/confirmed") ||
      path.includes("/order_received") ||
      path.includes("/receipt") ||
      path.includes("/merci")
    ) {
      return true;
    }

    // 4. URL Query parameter detection
    const search = window.location.search.toLowerCase();
    if (
      search.includes("thank") ||
      search.includes("order_id") ||
      search.includes("step=thank") ||
      search.includes("confirmation") ||
      search.includes("confirmed")
    ) {
      return true;
    }

    // 5. Standalone Order Summary (outside popup modal)
    try {
      const standaloneSummary = document.querySelector(".order-summary[is-popup=\"false\"]");
      if (standaloneSummary && !standaloneSummary.closest("#popup-uae-checkout-adv, .modal, .popup")) {
        return true;
      }
    } catch (e) {}

    // 6. Funnelish Order Confirmation Headline detection
    try {
      const bodyText = (document.body && document.body.innerText) ? document.body.innerText : "";
      if (bodyText.includes("تم استلام طلبك") || bodyText.includes("طلبك بنجاح")) {
        return true;
      }
    } catch (e) {}

    return false;
  }

  // ==========================================================================
  // 🔵 4. META (FACEBOOK) PIXEL INITIALIZER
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
      console.warn('[Rahaty Tag] Meta Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 🟡 5. SNAP PIXEL INITIALIZER
  // ==========================================================================
  function initSnapPixel() {
    const pixelIds = (function () {
      var ids = [];
      if (Array.isArray(CONFIG.snapPixelIds)) {
        ids = ids.concat(CONFIG.snapPixelIds);
      }
      if (CONFIG.snapPixelId) {
        if (typeof CONFIG.snapPixelId === 'string' && CONFIG.snapPixelId.indexOf(',') !== -1) {
          ids = ids.concat(CONFIG.snapPixelId.split(','));
        } else {
          ids.push(CONFIG.snapPixelId);
        }
      }
      var cleanIds = [];
      for (var i = 0; i < ids.length; i++) {
        var id = (ids[i] || '').trim();
        if (id && cleanIds.indexOf(id) === -1) {
          cleanIds.push(id);
        }
      }
      return cleanIds;
    })();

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
      console.warn('[Rahaty Tag] Snap Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // ⚫ 6. TIKTOK PIXEL INITIALIZER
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
      const ids = Array.isArray(CONFIG.tiktokPixelIds) && CONFIG.tiktokPixelIds.length > 0
        ? CONFIG.tiktokPixelIds
        : [CONFIG.tiktokPixelId, CONFIG.tiktokBackupPixelId].filter(Boolean);
      ids.forEach(function (id) {
        if (id) window.ttq.load(id);
      });
      window.ttq.page();
    } catch (e) {
      console.warn('[Rahaty Tag] TikTok Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 💬 7. WHATSAPP BUTTON LINKER (#w-btn & .w-btn)
  // ==========================================================================
  function updateWhatsAppButtons() {
    if (!CONFIG.whatsappNumber) return;

    const pageURL = window.location.href;
    const msg = encodeURIComponent(`السلام عليكم، انا بحاجة الى مساعدة: (${pageURL})`);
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
  // 🔥 8. SOCIAL PROOF TOAST ENGINE
  // ==========================================================================
  function initSocialProof() {
    const sp = CONFIG.socialProof;
    if (!sp || !sp.enabled) return;
    if (isThankYouPage()) return;
    if (window.__RAHATY_SOCIAL_PROOF__) return;
    window.__RAHATY_SOCIAL_PROOF__ = true;

    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    function makeName() {
      if (Math.random() < 0.6) return pick(sp.names);
      return `${pick(sp.names)} ${pick(sp.initials)}`;
    }

    function makeVisitors() {
      return rand(sp.visitorsRange[0], sp.visitorsRange[1]);
    }

    function messageFactory() {
      const typeRoll = Math.random();
      if (typeRoll < 0.35) {
        return {
          icon: '👀',
          title: `${makeVisitors()} زائر حاليًا`,
          text: 'يتصفحون العرض الآن'
        };
      }
      if (typeRoll < 0.75) {
        return {
          icon: '✅',
          title: `${makeName()} من ${pick(sp.cities)}`,
          text: 'أكد طلبه الآن'
        };
      }
      return {
        icon: '🚚',
        title: `تم شحن طلب إلى ${pick(sp.cities)}`,
        text: `قبل ${rand(6, 28)} دقيقة`
      };
    }

    const style = document.createElement('style');
    style.id = 'rahaty-sp-style';
    style.innerHTML = `
      .sp-toast {
        position: fixed;
        ${sp.position || 'right'}: 16px;
        bottom: ${sp.bottomPx || 75}px;
        z-index: 999999;
        width: min(${sp.maxWidth || 320}px, calc(100vw - 32px));
        background: #ffffff;
        border: 1px solid rgba(0,0,0,0.08);
        border-radius: 14px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.14);
        padding: 12px 12px;
        display: flex;
        gap: 10px;
        align-items: flex-start;
        opacity: 0;
        transform: translateY(10px);
        transition: opacity ${sp.fadeMs || 450}ms ease, transform ${sp.fadeMs || 450}ms ease;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        direction: rtl;
        pointer-events: auto;
      }
      .sp-toast.show {
        opacity: 1;
        transform: translateY(0);
      }
      .sp-ic {
        width: 34px; height: 34px;
        display: grid; place-items: center;
        border-radius: 10px;
        background: rgba(0,0,0,0.04);
        flex: 0 0 auto;
        font-size: 18px;
        margin-top: 1px;
      }
      .sp-content { flex: 1 1 auto; min-width: 0; }
      .sp-title {
        font-size: 14px;
        font-weight: 700;
        color: #111;
        line-height: 1.2;
        margin: 0 0 4px 0;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .sp-text {
        font-size: 13px;
        color: #444;
        margin: 0;
        line-height: 1.3;
      }
      .sp-close {
        border: none;
        background: transparent;
        cursor: pointer;
        font-size: 16px;
        color: #888;
        padding: 0 4px;
        margin-right: 6px;
        flex: 0 0 auto;
      }
      .sp-close:hover { color: #111; }
    `;
    if (!document.getElementById('rahaty-sp-style')) {
      document.head.appendChild(style);
    }

    let toastEl = null;
    function buildToast() {
      const el = document.createElement('div');
      el.className = 'sp-toast';
      el.innerHTML = `
        <div class="sp-ic" aria-hidden="true">🔥</div>
        <div class="sp-content">
          <p class="sp-title">...</p>
          <p class="sp-text">...</p>
        </div>
        <button class="sp-close" type="button" aria-label="إغلاق">×</button>
      `;
      el.querySelector('.sp-close').addEventListener('click', () => hideToast());
      document.body.appendChild(el);
      return el;
    }

    function showToast(msg) {
      if (!toastEl) toastEl = buildToast();
      toastEl.querySelector('.sp-ic').textContent = msg.icon;
      toastEl.querySelector('.sp-title').textContent = msg.title;
      toastEl.querySelector('.sp-text').textContent = msg.text;
      const addShow = () => {
        if (!toastEl) return;
        if (toastEl.classList) {
          toastEl.classList.add('show');
        } else {
          toastEl.className += ' show';
        }
      };
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(addShow);
      } else {
        setTimeout(addShow, 16);
      }
    }

    function hideToast() {
      if (!toastEl) return;
      if (toastEl.classList) {
        toastEl.classList.remove('show');
      } else {
        toastEl.className = toastEl.className.replace(' show', '');
      }
    }

    async function loop() {
      const initialDelay = rand(sp.initialDelayMs[0], sp.initialDelayMs[1]);
      await delay(initialDelay);

      while (true) {
        const msg = messageFactory();
        showToast(msg);
        await delay(sp.showMs);
        hideToast();
        await delay(rand(sp.minDelayMs, sp.maxDelayMs));
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', loop);
    } else {
      loop();
    }
  }

  // ==========================================================================
  // 🎉 9. THANK YOU PAGE TRACKER & WHATSAPP REDIRECT ENGINE
  // ==========================================================================
  function executeThankYouPage() {
    if (window.__RAHATY_THANKYOU_FIRED__) return;
    window.__RAHATY_THANKYOU_FIRED__ = true;

    console.log(`[Rahaty Tag] Processing Thank You Page for ${activeCountryCode}...`);

    let conversionFired = false;
    let observer = null;
    let fallbackTimer = null;

    function parseOrderTotal() {
      try {
        if (window.funnelish && window.funnelish.orderSummary && window.funnelish.orderSummary.total) {
          const parsed = parseFloat(window.funnelish.orderSummary.total);
          if (!isNaN(parsed) && parsed > 0) return parsed;
        }
      } catch (e) {}

      try {
        const totalEl = document.querySelector('.os-total .os-price, .os-total');
        if (totalEl) {
          const clean = totalEl.textContent.replace(/[^0-9.]/g, '');
          const parsed = parseFloat(clean);
          if (!isNaN(parsed) && parsed > 0) return parsed;
        }
      } catch (e) {}

      return 0;
    }

    function fireConversionPixelsOnce() {
      if (conversionFired) return;
      conversionFired = true;

      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (observer) {
        try { observer.disconnect(); } catch (e) {}
        observer = null;
      }

      const orderVal = parseOrderTotal();
      const currency = (window.FUNNEL && window.FUNNEL.currency_code) || CONFIG.currencyCode || 'AED';
      const purchaseParams = orderVal > 0 ? { value: orderVal, currency: currency } : { currency: currency };

      let orderId = '';
      try {
        if (window.funnelish && window.funnelish.orderSummary && window.funnelish.orderSummary.id) {
          orderId = String(window.funnelish.orderSummary.id);
        } else if (window.funnelish && typeof window.funnelish.getCID === 'function') {
          orderId = String(window.funnelish.getCID());
        }
      } catch (e) {}

      console.log(`[Rahaty Tag] Firing conversion pixels ONCE for ${activeCountryCode}:`, { orderVal, currency, orderId });

      try {
        if (window.fbq) {
          const fbOptions = orderId ? { eventID: 'order_' + orderId } : undefined;
          window.fbq('track', 'Lead', purchaseParams, fbOptions);
          window.fbq('track', 'Purchase', purchaseParams, fbOptions);
        }
      } catch (e) {
        console.warn('[Rahaty Tag] Meta Pixel Warning:', e);
      }

      try {
        if (window.ttq) {
          const ttParams = Object.assign({}, purchaseParams);
          if (orderId) ttParams.event_id = 'order_' + orderId;
          window.ttq.track('CompletePayment', ttParams);
          window.ttq.track('PlaceAnOrder', ttParams);
          window.ttq.track('SubmitForm', ttParams);
        }
      } catch (e) {
        console.warn('[Rahaty Tag] TikTok Pixel Warning:', e);
      }

      try {
        if (window.snaptr) {
          const snapParams = { currency: currency };
          if (orderVal > 0) snapParams.price = orderVal;
          if (orderId) snapParams.transaction_id = 'order_' + orderId;
          window.snaptr('track', 'PURCHASE', snapParams);
        }
      } catch (e) {
        console.warn('[Rahaty Tag] Snap Pixel Warning:', e);
      }
    }

    // Trigger strategy:
    // If order total is already parsed (>0), fire immediately.
    // Otherwise, wait for Funnelish summary_loaded or DOM mutation (up to 1200ms fallback).
    if (parseOrderTotal() > 0) {
      fireConversionPixelsOnce();
    } else {
      try {
        if (window.funnelish && typeof window.funnelish.on === 'function') {
          window.funnelish.on('summary_loaded', function () {
            fireConversionPixelsOnce();
          });
        }
      } catch (e) {}

      try {
        const targetNode = document.querySelector('.order-summary') || document.body;
        if (targetNode && window.MutationObserver) {
          observer = new MutationObserver(function () {
            if (parseOrderTotal() > 0) {
              fireConversionPixelsOnce();
            }
          });
          observer.observe(targetNode, {
            childList: true,
            subtree: true,
            characterData: true
          });
        }
      } catch (e) {}

      fallbackTimer = setTimeout(function () {
        fireConversionPixelsOnce();
      }, 1200);
    }

    let redirected = false;
    function doRedirect() {
      if (redirected) return;
      redirected = true;

      // Ensure pixel conversion fired before WhatsApp redirect
      fireConversionPixelsOnce();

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
          const cleanPrice = rawPrice.replace(/د\.إ|AED|درهم|MAD|SAR|ر\.س|ريال|KWD|د\.ك|QAR|ر\.ق|;/gi, '').trim();

          if (productName && !productName.includes('رسوم الشحن') && !productName.includes('الشحن')) {
            productDetails.push({ name: productName, price: cleanPrice });
          }
        });
      }

      if (totalPriceElement) {
        totalPrice = totalPriceElement.textContent.replace(/Total|د\.إ|AED|درهم|MAD|SAR|ر\.س|ريال|KWD|د\.ك|QAR|ر\.ق|;/gi, '').trim();
      }

      if (productDetails.length === 0) {
        try {
          const savedRaw = sessionStorage.getItem('rahaty_uae_order_ctx') || localStorage.getItem('rahaty_uae_order_ctx');
          if (savedRaw) {
            const savedCtx = JSON.parse(savedRaw);
            if (savedCtx && savedCtx.product && (!savedCtx.ts || (Date.now() - savedCtx.ts) <= 7200000)) {
              productDetails.push({ name: savedCtx.product, price: savedCtx.price || '' });
              if (!totalPrice && savedCtx.price) totalPrice = savedCtx.price;
            }
          }
        } catch (e) {}
        if (productDetails.length === 0 && window.FUNNEL && window.FUNNEL.name) {
          productDetails.push({ name: String(window.FUNNEL.name).replace(/\s*[-–]?\s*\[?(?:UAE|AE|KW|SA|QA|MA)\]?/gi, '').trim(), price: totalPrice || '' });
        }
      }

      let message = '';
      if (productDetails.length > 0) {
        const itemsList = productDetails
          .map((p, idx) => `منتج ${arabicOrdinals[idx] || (idx + 1)}: ${p.name}${p.price ? ' - ' + p.price + ' ' + currency : ''}`)
          .join('\n');

        message = `السلام عليكم 👋
المرجو حجز منتجي و تأكيد طلبي في اسرع وقت ممكن.

*المنتجات المطلوبة:*

${itemsList}

*المبلغ الإجمالي:* ${totalPrice ? totalPrice + ' ' + currency : 'حسب الفاتورة'}`;
      } else {
        const refUrl = document.referrer || window.location.href;
        message = `السلام عليكم 👋
لقد قمت بإتمام طلبي الآن عبر الموقع، المرجو تأكيد وحجز طلبي في أسرع وقت ممكن شكراً لكم!${refUrl ? '\n\n*رابط الصفحة:* ' + refUrl : ''}`;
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
      if (document.getElementById('rahaty-redirect-notice')) return;

      const bannerEl = document.createElement('div');
      bannerEl.id = 'rahaty-redirect-notice';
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

    try {
      window.addEventListener('beforeunload', fireConversionPixelsOnce);
    } catch (e) {}
  }

  // ==========================================================================
  // ⚡ 10. BOOTSTRAP & LIFECYCLE DISPATCHER
  // ==========================================================================
  function bootstrap() {
    console.log(`[Rahaty Universal Tag Hub] Loaded successfully. Detected Region: ${activeCountryCode} (${CONFIG.countryName})`);

    initMetaPixel();
    initSnapPixel();
    initTikTokPixel();

    bindWhatsAppWatcher();

    if (isThankYouPage()) {
      executeThankYouPage();
    } else {
      initSocialProof();

      if (window.MutationObserver) {
        const observer = new MutationObserver(function () {
          if (!window.__RAHATY_THANKYOU_FIRED__ && isThankYouPage()) {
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

  window.RahatyTag = {
    version: '2.0.0',
    country: activeCountryCode,
    config: CONFIG,
    countries: RAHATY_COUNTRIES,
    trackThankYou: executeThankYouPage,
    updateWhatsApp: updateWhatsAppButtons
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})(window, document);
