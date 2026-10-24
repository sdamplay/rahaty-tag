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
    
    // 💬 Morocco WhatsApp Number (Digits only, e.g. 2126XXXXXXXX or 2127XXXXXXXX)
    whatsappNumber: "212600000000",

    // 🔵 Morocco Ad Pixels
    metaPixelId: "",                             // Meta (Facebook) Pixel ID for Morocco
    snapPixelId: "",                             // Snap Pixel ID for Morocco
    tiktokPixelId: "",                           // TikTok Pixel ID for Morocco

    // 🔥 Live Social Proof Notification Popups (Moroccan Cities & Names)
    socialProof: {
      enabled: true,
      position: "right",                         // "left" or "right"
      bottomPx: 75,
      maxWidth: 320,
      showMs: 5200,                             // How long popup stays visible (ms)
      fadeMs: 450,
      minDelayMs: 12000,                        // Minimum delay between popups (ms)
      maxDelayMs: 22000,                        // Maximum delay between popups (ms)
      initialDelayMs: [5000, 9000],             // Random delay before first popup
      visitorsRange: [12, 79],
      cities: [
        "الدار البيضاء", "الرباط", "مراكش", "طنجة", "فاس",
        "أكادير", "القنيطرة", "مكناس", "وجدة", "تطوان", "الناظور", "المحمدية"
      ],
      names: [
        "محمد", "ياسين", "فاطمة الزهراء", "عمر", "حمزة", "إيمان",
        "سناء", "يوسف", "سلمى", "أمين", "خديجة", "أيوب", "مروى"
      ],
      initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
    },

    // 🎉 Thank You Page Auto-Redirect & Settings
    thankYou: {
      autoRedirectWhatsApp: true,               // Redirect to WhatsApp upon reaching thank you page
      redirectDelaySeconds: 4,                  // Delay in seconds before redirecting
      showRedirectNotice: true,                 // Show countdown notice to customer
      noticeText: "جاري تحويلك إلى واتساب لتأكيد وتثبيت طلبك... 💬"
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
  // 🔥 7. MOROCCO SOCIAL PROOF TOAST ENGINE
  // ==========================================================================
  function initSocialProof() {
    const sp = CONFIG.socialProof;
    if (!sp || !sp.enabled) return;
    if (isThankYouPage()) return;
    if (window.__RAHATY_MA_SOCIAL_PROOF__) return;
    window.__RAHATY_MA_SOCIAL_PROOF__ = true;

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
          title: `${makeVisitors()} زائر حالياً`,
          text: 'يشاهدون هذا العرض الآن'
        };
      }
      if (typeRoll < 0.75) {
        return {
          icon: '✅',
          title: `${makeName()} من ${pick(sp.cities)}`,
          text: 'أكد طلبه للتو'
        };
      }
      return {
        icon: '🚚',
        title: `تم شحن طلبية إلى ${pick(sp.cities)}`,
        text: `قبل ${rand(6, 28)} دقيقة`
      };
    }

    const style = document.createElement('style');
    style.id = 'rahaty-ma-sp-style';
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
    if (!document.getElementById('rahaty-ma-sp-style')) {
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
  // 🎉 8. MOROCCO THANK YOU PAGE TRACKER & WHATSAPP REDIRECT ENGINE
  // ==========================================================================
  function executeThankYouPage() {
    if (window.__RAHATY_MA_THANKYOU_FIRED__) return;
    window.__RAHATY_MA_THANKYOU_FIRED__ = true;

    console.log('[Rahaty MA Tag] Processing Thank You Page...');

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
      console.warn('[Rahaty MA Tag] Conversion Pixel Trigger Warning:', e);
    }

    // 2. Check if WhatsApp auto-redirect is enabled
    if (!CONFIG.thankYou || !CONFIG.thankYou.autoRedirectWhatsApp) return;

    const delaySeconds = CONFIG.thankYou.redirectDelaySeconds || 4;
    const delayMs = delaySeconds * 1000;

    // Optional: Render a reassuring countdown banner/toast
    if (CONFIG.thankYou.showRedirectNotice) {
      const bannerEl = document.createElement('div');
      bannerEl.id = 'rahaty-ma-redirect-notice';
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
        <span>${CONFIG.thankYou.noticeText || 'جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته...'}</span>
      `;
      document.body.appendChild(bannerEl);
    }

    // 3. Extract Morocco Order Details & Redirect to WhatsApp
    setTimeout(function () {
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
      window.location.href = whatsappUrl;
    }, delayMs);
  }

  // ==========================================================================
  // ⚡ 9. BOOTSTRAP & LIFECYCLE DISPATCHER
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
      initSocialProof();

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
