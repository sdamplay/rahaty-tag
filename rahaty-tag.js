/**
 * ============================================================================
 * 🚀 RAHATY STORE — CENTRAL PIXEL & TRACKING MANAGER (TAG HUB v1.0)
 * ============================================================================
 * One script to rule all funnels!
 * Paste this single script once in Funnelish (Global Settings & Funnel Steps).
 * When you change your WhatsApp number, Snap Pixel, Meta Pixel, or TikTok Pixel,
 * you only update it RIGHT HERE in this configuration block.
 * All your Funnelish funnels and Shopify stores update automatically!
 * 
 * Hosted on GitHub & CDN: https://github.com/sdamplay/rahaty-tag
 * CDN URL: https://cdn.jsdelivr.net/gh/sdamplay/rahaty-tag@main/rahaty-tag.js
 * ============================================================================
 */

(function (window, document) {
  'use strict';

  // Prevent multiple executions on the same page
  if (window.__RAHATY_TAG_LOADED__) return;
  window.__RAHATY_TAG_LOADED__ = true;

  // ==========================================================================
  // ⚙️ 1. CENTRAL CONFIGURATION (EDIT YOUR NUMBERS & PIXELS HERE)
  // ==========================================================================
  const RAHATY_CONFIG = {
    // 🇦🇪 UNITED ARAB EMIRATES (COD UAE)
    UAE: {
      countryName: "الإمارات",
      currency: "درهم",
      whatsappNumber: "13073551993",              // 💬 UAE WhatsApp Number (digits only, e.g. 13073551993 or 9715XXXXXXXX)
      metaPixelId: "1541768904393736",             // 🔵 Meta (Facebook) Pixel ID
      snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595", // 🟡 Snap Pixel ID
      tiktokPixelId: "CMLVVQRC77UDUQCEL31G",       // ⚫ TikTok Pixel ID
      
      // Social Proof Notification Popups
      socialProof: {
        enabled: true,
        position: "right",                         // "left" or "right"
        bottomPx: 75,
        maxWidth: 320,
        showMs: 5200,                             // How long popup stays visible (ms)
        fadeMs: 450,
        minDelayMs: 12000,                        // Minimum delay between popups
        maxDelayMs: 22000,                        // Maximum delay between popups
        initialDelayMs: [5000, 9000],             // Random delay before first popup
        visitorsRange: [12, 79],
        cities: ["دبي", "أبوظبي", "الشارقة", "العين", "عجمان", "رأس الخيمة", "الفجيرة", "أم القيوين"],
        names: ["محمد", "أم راشد", "فاطمة", "سالم", "أم محمد", "ناصر", "مريم", "خالد", "راشد", "عائشة", "حمد", "شيخة"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      // Thank You Page Settings
      thankYou: {
        autoRedirectWhatsApp: true,               // Auto-redirect to WhatsApp on thank you page
        redirectDelaySeconds: 4,                  // Delay in seconds before redirecting
        showRedirectNotice: true,                 // Show countdown toast to buyer
        supportPhoneFallback: "13073551993"
      }
    },

    // 🇲🇦 MOROCCO (COD MA)
    MA: {
      countryName: "المغرب",
      currency: "درهم",
      whatsappNumber: "212600000000",             // 💬 MA WhatsApp Number (Update when launching MA)
      metaPixelId: "",                             // 🔵 MA Meta Pixel ID
      snapPixelId: "",                             // 🟡 MA Snap Pixel ID
      tiktokPixelId: "",                           // ⚫ MA TikTok Pixel ID
      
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
        cities: ["الدار البيضاء", "الرباط", "مراكش", "طنجة", "فاس", "أكادير", "القنيطرة", "مكناس", "وجدة", "تطوان"],
        names: ["محمد", "ياسين", "فاطمة الزهراء", "عمر", "حمزة", "إيمان", "سناء", "يوسف", "سلمى", "أمين", "خديجة"],
        initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
      },

      thankYou: {
        autoRedirectWhatsApp: true,
        redirectDelaySeconds: 4,
        showRedirectNotice: true,
        supportPhoneFallback: "212600000000"
      }
    }
  };

  // ==========================================================================
  // 🧭 2. COUNTRY & ENVIRONMENT RESOLUTION
  // ==========================================================================
  function resolveCountry() {
    // 1. Explicit window override: window.RAHATY_COUNTRY = "UAE"
    if (window.RAHATY_COUNTRY && RAHATY_CONFIG[window.RAHATY_COUNTRY.toUpperCase()]) {
      return window.RAHATY_COUNTRY.toUpperCase();
    }

    // 2. Script tag attribute: data-country="UAE" or data-country="MA"
    const currentScript = document.currentScript || (function () {
      const scripts = document.querySelectorAll('script[src*="rahaty-tag"]');
      return scripts[scripts.length - 1];
    })();

    if (currentScript) {
      const attr = currentScript.getAttribute('data-country');
      if (attr && RAHATY_CONFIG[attr.toUpperCase()]) {
        return attr.toUpperCase();
      }

      // 3. Script URL query param: rahaty-tag.js?country=MA
      try {
        const url = new URL(currentScript.src, window.location.href);
        const queryCountry = url.searchParams.get('country');
        if (queryCountry && RAHATY_CONFIG[queryCountry.toUpperCase()]) {
          return queryCountry.toUpperCase();
        }
      } catch (e) {}
    }

    // 4. Domain / URL detection
    const hostname = window.location.hostname.toLowerCase();
    if (hostname.endsWith('.ma') || hostname.includes('-ma') || hostname.includes('/ma/')) {
      return 'MA';
    }
    if (hostname.endsWith('.ae') || hostname.includes('-ae') || hostname.includes('/ae/')) {
      return 'UAE';
    }

    // Default to UAE
    return 'UAE';
  }

  const activeCountryCode = resolveCountry();
  const config = RAHATY_CONFIG[activeCountryCode] || RAHATY_CONFIG.UAE;

  // ==========================================================================
  // 🔎 3. PAGE TYPE DETECTION (THANK YOU vs REGULAR FUNNEL STEP)
  // ==========================================================================
  function isThankYouPage() {
    // Check manual override
    if (window.__isThankYouPage === true) return true;

    // Check script attribute
    const currentScript = document.currentScript;
    if (currentScript && currentScript.getAttribute('data-page') === 'thank-you') {
      return true;
    }

    // Check URL path
    const path = window.location.pathname.toLowerCase();
    if (
      path.includes('thank-you') ||
      path.includes('thankyou') ||
      path.includes('order-confirmed') ||
      path.includes('confirmation') ||
      path.includes('merci')
    ) {
      return true;
    }

    // Check query params
    const search = window.location.search.toLowerCase();
    if (search.includes('thank_you') || search.includes('thankyou') || search.includes('order_id')) {
      return true;
    }

    // Check DOM elements present on Funnelish Thank You pages
    if (document.querySelector('.os-items') || document.querySelector('.os-total')) {
      return true;
    }

    return false;
  }

  // ==========================================================================
  // 🔵 4. META (FACEBOOK) PIXEL INITIALIZER
  // ==========================================================================
  function initMetaPixel() {
    if (!config.metaPixelId) return;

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
      window.fbq('init', config.metaPixelId);
      if (!isThankYouPage()) {
        window.fbq('track', 'PageView');
      }
    } catch (e) {
      console.warn('[Rahaty Tag] Meta Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 🟡 5. SNAP PIXEL INITIALIZER
  // ==========================================================================
  function initSnapPixel() {
    if (!config.snapPixelId) return;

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
      window.snaptr('init', config.snapPixelId, {
        user_email: '__INSERT_USER_EMAIL__'
      });
      if (!isThankYouPage()) {
        window.snaptr('track', 'PAGE_VIEW');
      }
    } catch (e) {
      console.warn('[Rahaty Tag] Snap Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // ⚫ 6. TIKTOK PIXEL INITIALIZER
  // ==========================================================================
  function initTikTokPixel() {
    if (!config.tiktokPixelId) return;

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
      window.ttq.load(config.tiktokPixelId);
      if (!isThankYouPage()) {
        window.ttq.page();
      }
    } catch (e) {
      console.warn('[Rahaty Tag] TikTok Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 💬 7. WHATSAPP BUTTON LINKER (#w-btn & .w-btn)
  // ==========================================================================
  function updateWhatsAppButtons() {
    if (!config.whatsappNumber) return;

    const pageURL = window.location.href;
    const msg = encodeURIComponent(`السلام عليكم، انا بحاجة الى مساعدة: (${pageURL})`);
    const targetHref = `https://wa.me/${config.whatsappNumber}?text=${msg}`;

    // Target elements: #w-btn, .w-btn, [data-wa-btn], and any existing wa.me anchor links
    const selectors = ['#w-btn', '.w-btn', '[data-wa-btn]', 'a[href*="wa.me"]'];
    selectors.forEach(function (sel) {
      const elements = document.querySelectorAll(sel);
      elements.forEach(function (el) {
        if (el && el.tagName === 'A') {
          el.setAttribute('href', targetHref);
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
        } else if (el) {
          el.addEventListener('click', function (e) {
            e.preventDefault();
            window.open(targetHref, '_blank');
          });
        }
      });
    });
  }

  // Bind WhatsApp buttons repeatedly during DOM hydration to catch dynamically rendered buttons
  function bindWhatsAppWatcher() {
    updateWhatsAppButtons();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', updateWhatsAppButtons);
    }
    // Re-check after 500ms, 1500ms, and 3000ms for Funnelish late renders
    [500, 1500, 3000].forEach(function (delay) {
      setTimeout(updateWhatsAppButtons, delay);
    });
  }

  // ==========================================================================
  // 🔥 8. SOCIAL PROOF TOAST ENGINE
  // ==========================================================================
  function initSocialProof() {
    const sp = config.socialProof;
    if (!sp || !sp.enabled) return;
    if (isThankYouPage()) return; // Never distract on Thank You / Confirmation page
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

    // Inject Toast Styles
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

    // 1. Immediately fire conversion events on all active ad networks
    try {
      if (window.fbq) {
        window.fbq('track', 'Lead');
        window.fbq('track', 'Purchase');
      }
      if (window.ttq) {
        window.ttq.track('CompletePayment');
        window.ttq.track('SubmitForm');
      }
      if (window.snaptr) {
        window.snaptr('track', 'PURCHASE');
      }
    } catch (e) {
      console.warn('[Rahaty Tag] Conversion Pixel Trigger Warning:', e);
    }

    // 2. Check if WhatsApp auto-redirect is enabled
    if (!config.thankYou || !config.thankYou.autoRedirectWhatsApp) return;

    const delaySeconds = config.thankYou.redirectDelaySeconds || 4;
    const delayMs = delaySeconds * 1000;

    // Optional: Render a reassuring countdown banner/toast
    let bannerEl = null;
    if (config.thankYou.showRedirectNotice) {
      bannerEl = document.createElement('div');
      bannerEl.id = 'rahaty-ty-redirect-notice';
      bannerEl.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        background: #111827;
        color: #ffffff;
        padding: 12px 22px;
        border-radius: 50px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
        font-size: 14px;
        font-weight: 600;
        box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        z-index: 1000000;
        display: flex;
        align-items: center;
        gap: 10px;
        direction: rtl;
        border: 1px solid rgba(255,255,255,0.15);
      `;
      bannerEl.innerHTML = `
        <span style="font-size: 18px;">💬</span>
        <span>جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته...</span>
      `;
      document.body.appendChild(bannerEl);
    }

    // 3. Extract Order Details & Execute WhatsApp Redirect
    setTimeout(function () {
      const orderSummaryElement = document.querySelector('.os-items');
      const totalPriceElement = document.querySelector('.os-total');

      let productDetails = [];
      let totalPrice = '';
      const currency = config.currency || 'درهم';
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

          // Clean price (strip symbols/text)
          const cleanPrice = rawPrice.replace(/د\.إ|AED|درهم|MAD|;/gi, '').trim();

          // Add product only if not shipping fees
          if (productName && !productName.includes('رسوم الشحن') && !productName.includes('الشحن')) {
            productDetails.push({ name: productName, price: cleanPrice });
          }
        });
      }

      if (totalPriceElement) {
        totalPrice = totalPriceElement.textContent.replace(/Total|د\.إ|AED|درهم|MAD|;/gi, '').trim();
      }

      // Build WhatsApp message
      let message = '';
      if (productDetails.length > 0) {
        const itemsList = productDetails
          .map((p, idx) => `منتج ${arabicOrdinals[idx] || (idx + 1)}: ${p.name} - ${p.price} ${currency}`)
          .join('\n');

        message = `السلام عليكم 👋
المرجو حجز منتجي و تأكيد طلبي في اسرع وقت ممكن.

*المنتجات المطلوبة:*

${itemsList}

*المبلغ الإجمالي:* ${totalPrice ? totalPrice + ' ' + currency : 'حسب الفاتورة'}`;
      } else {
        message = `السلام عليكم 👋
لقد قمت بإتمام طلبي الآن عبر الموقع، المرجو تأكيد وحجز طلبي في أسرع وقت ممكن شكراً لكم!`;
      }

      const encodedMessage = encodeURIComponent(message);
      const targetPhone = config.whatsappNumber || config.thankYou.supportPhoneFallback;
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodedMessage}`;

      // Redirect
      window.location.href = whatsappUrl;
    }, delayMs);
  }

  // ==========================================================================
  // ⚡ 10. BOOTSTRAP & LIFECYCLE DISPATCHER
  // ==========================================================================
  function bootstrap() {
    console.log(`[Rahaty Tag Hub] Loaded successfully. Region: ${activeCountryCode}`);

    // Always initialize pixels
    initMetaPixel();
    initSnapPixel();
    initTikTokPixel();

    // Check if on Thank You page
    if (isThankYouPage()) {
      executeThankYouPage();
    } else {
      // Normal Funnel Step: bind WhatsApp button & start social proof
      bindWhatsAppWatcher();
      initSocialProof();

      // Funnelish dynamic SPA check: in case Funnelish transitions to thank you page without reload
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

  // Expose Global API for manual controls & debugging
  window.RahatyTag = {
    version: '1.0.0',
    country: activeCountryCode,
    config: config,
    trackThankYou: executeThankYouPage,
    updateWhatsApp: updateWhatsAppButtons
  };

  // Run on script load or DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

})(window, document);
