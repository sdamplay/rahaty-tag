/**
 * ============================================================================
 * 🇦🇪 RAHATY STORE — COD UAE CENTRAL TRACKING & PIXEL TAG (v1.0)
 * ============================================================================
 * Dedicated tag for all Rahaty UAE Funnels & Stores.
 * Manage your UAE WhatsApp number, Meta, Snap, and TikTok pixels right here.
 * 
 * Production URL: https://rahaty-tag.vercel.app/rahaty-uae.js
 * ============================================================================
 */

(function (window, document) {
  'use strict';

  if (window.__RAHATY_UAE_TAG_LOADED__) return;
  window.__RAHATY_UAE_TAG_LOADED__ = true;

  // ==========================================================================
  // ⚙️ 1. UAE CENTRAL CONFIGURATION (تعديل أرقام وبكسلات الإمارات هنا)
  // ==========================================================================
  const CONFIG = {
    country: "UAE",
    countryName: "الإمارات",
    currency: "درهم",
    
    // 💬 UAE WhatsApp Number (Digits only, international format, e.g. 13073551993 or 9715XXXXXXXX)
    whatsappNumber: "13073551993",

    // 🔵 UAE Ad Pixels
    metaPixelId: "1541768904393736",             // Meta (Facebook) Pixel ID
    snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595", // Snap Pixel ID
    tiktokPixelId: "CMLVVQRC77UDUQCEL31G",       // TikTok Pixel ID

    // 🔥 Live Social Proof Notification Popups (UAE Cities & Names)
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
      cities: ["دبي", "أبوظبي", "الشارقة", "العين", "عجمان", "رأس الخيمة", "الفجيرة", "أم القيوين"],
      names: ["محمد", "أم راشد", "فاطمة", "سالم", "أم محمد", "ناصر", "مريم", "خالد", "راشد", "عائشة", "حمد", "شيخة"],
      initials: ["أ.", "م.", "س.", "ف.", "ن.", "ر.", "ع."]
    },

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
    if (currentScript && currentScript.getAttribute('data-page') === 'thank-you') {
      return true;
    }

    const path = window.location.pathname.toLowerCase();
    if (
      path.includes('thank-you') ||
      path.includes('thankyou') ||
      path.includes('order-confirmed') ||
      path.includes('confirmation') ||
      path.includes('thank')
      path.includes('congrats')
    ) {
      return true;
    }

    const search = window.location.search.toLowerCase();
    if (search.includes('thank_you') || search.includes('thankyou') || search.includes('order_id')) {
      return true;
    }

    if (document.querySelector('.os-items') || document.querySelector('.os-total')) {
      return true;
    }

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
      if (!isThankYouPage()) {
        window.fbq('track', 'PageView');
      }
    } catch (e) {
      console.warn('[Rahaty UAE Tag] Meta Pixel Init Warning:', e);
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
      if (!isThankYouPage()) {
        window.snaptr('track', 'PAGE_VIEW');
      }
    } catch (e) {
      console.warn('[Rahaty UAE Tag] Snap Pixel Init Warning:', e);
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
      if (!isThankYouPage()) {
        window.ttq.page();
      }
    } catch (e) {
      console.warn('[Rahaty UAE Tag] TikTok Pixel Init Warning:', e);
    }
  }

  // ==========================================================================
  // 💬 6. WHATSAPP BUTTON LINKER (#w-btn & .w-btn)
  // ==========================================================================
  function updateWhatsAppButtons() {
    if (!CONFIG.whatsappNumber) return;

    const pageURL = window.location.href;
    const msg = encodeURIComponent(`السلام عليكم، انا بحاجة الى مساعدة: (${pageURL})`);
    const targetHref = `https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`;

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

  function bindWhatsAppWatcher() {
    updateWhatsAppButtons();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', updateWhatsAppButtons);
    }
    [500, 1500, 3000].forEach(function (delay) {
      setTimeout(updateWhatsAppButtons, delay);
    });
  }

  // ==========================================================================
  // 🔥 7. UAE SOCIAL PROOF TOAST ENGINE
  // ==========================================================================
  function initSocialProof() {
    const sp = CONFIG.socialProof;
    if (!sp || !sp.enabled) return;
    if (isThankYouPage()) return;
    if (window.__RAHATY_UAE_SOCIAL_PROOF__) return;
    window.__RAHATY_UAE_SOCIAL_PROOF__ = true;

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
    style.id = 'rahaty-uae-sp-style';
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
    if (!document.getElementById('rahaty-uae-sp-style')) {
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
  // 🎉 8. UAE THANK YOU PAGE TRACKER & WHATSAPP REDIRECT ENGINE
  // ==========================================================================
  function executeThankYouPage() {
    if (window.__RAHATY_UAE_THANKYOU_FIRED__) return;
    window.__RAHATY_UAE_THANKYOU_FIRED__ = true;

    console.log('[Rahaty UAE Tag] Processing Thank You Page...');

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
      console.warn('[Rahaty UAE Tag] Conversion Pixel Trigger Warning:', e);
    }

    // 2. Check if WhatsApp auto-redirect is enabled
    if (!CONFIG.thankYou || !CONFIG.thankYou.autoRedirectWhatsApp) return;

    const delaySeconds = CONFIG.thankYou.redirectDelaySeconds || 4;
    const delayMs = delaySeconds * 1000;

    // Optional: Render a reassuring countdown banner/toast
    if (CONFIG.thankYou.showRedirectNotice) {
      const bannerEl = document.createElement('div');
      bannerEl.id = 'rahaty-uae-redirect-notice';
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

    // 3. Extract UAE Order Details & Redirect to WhatsApp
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
          const cleanPrice = rawPrice.replace(/د\.إ|AED|درهم|;/gi, '').trim();

          if (productName && !productName.includes('رسوم الشحن') && !productName.includes('الشحن')) {
            productDetails.push({ name: productName, price: cleanPrice });
          }
        });
      }

      if (totalPriceElement) {
        totalPrice = totalPriceElement.textContent.replace(/Total|د\.إ|AED|درهم|;/gi, '').trim();
      }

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
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${CONFIG.whatsappNumber}&text=${encodedMessage}`;
      window.location.href = whatsappUrl;
    }, delayMs);
  }

  // ==========================================================================
  // ⚡ 9. BOOTSTRAP & LIFECYCLE DISPATCHER
  // ==========================================================================
  function bootstrap() {
    console.log('[Rahaty Tag Hub] Loaded successfully for UAE 🇦🇪');

    initMetaPixel();
    initSnapPixel();
    initTikTokPixel();

    if (isThankYouPage()) {
      executeThankYouPage();
    } else {
      bindWhatsAppWatcher();
      initSocialProof();

      if (window.MutationObserver) {
        const observer = new MutationObserver(function () {
          if (!window.__RAHATY_UAE_THANKYOU_FIRED__ && isThankYouPage()) {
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

  window.RahatyUAETag = {
    version: '1.0.0',
    country: 'UAE',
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
