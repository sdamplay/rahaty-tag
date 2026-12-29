/* ==========================================================================
 * 🇦🇪 RAHATY STORE — UAE (COD) PIXEL, ORDER CONTEXT & TRACKING (FUNNEL STEPS)
 * ========================================================================== */

/* 1. Snapchat Pixel Code */
(function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function()
{a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};
a.queue=[];var s='script';var r=t.createElement(s);r.async=!0;
r.src=n;var u=t.getElementsByTagName(s)[0];
u.parentNode.insertBefore(r,u);})(window,document,
'https://sc-static.net/scevent.min.js');

snaptr('init', '6acab76a-fc98-41da-a75a-e96410169595', {
  'user_email': '__INSERT_USER_EMAIL__'
});
snaptr('init', '4cae18b3-d752-4c77-afac-392cc736b0ed');
snaptr('track', 'PAGE_VIEW');


/* 2. TikTok Pixel Code */
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{},ttq._partner=ttq._partner||'Shopify';var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};

  ttq.load('CMLVVQRC77UDUQCEL31G');
  ttq.load('DC2BJR3C77U6OQMIG1I0');
  ttq.page();
}(window, document, 'ttq');


/* 3. Meta (Facebook) Pixel Code */
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');

fbq('init', '1541768904393736');
fbq('track', 'PageView');


/* 4. WhatsApp Assistance Linker (#w-btn & .w-btn) */
function setRahatyWhatsAppUAE() {
  try {
    var pageURL = window.location.href;
    var targetHref = "https://wa.me/13073551993?text=" + encodeURIComponent("السلام عليكم، انا بحاجة الى مساعدة: (" + pageURL + ")");
    var btn = document.getElementById('w-btn') || document.querySelector('.w-btn') || document.querySelector('[data-wa-btn]');
    if (btn) {
      btn.setAttribute('href', targetHref);
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    }
  } catch (e) {}
}


/* 5. UAE Funnelish Order Context Capture (Guarantees Thank-You WhatsApp ALWAYS knows exact Product, Price & Customer) */
(function() {
  var SLUG_PRODUCT_MAP = {
    'pedal': 'جهاز تمارين منزلي',
    'modina': 'فرشاة مودينا لتجفيف الشعر',
    'face-mask': 'قناع LED الذكي',
    'belty': 'حزام التدفئة',
    'correctly': 'مشد الظهر الطبي',
    'corrector': 'مشد الظهر الطبي',
    'flosser': 'الخيط المائي',
    'tooth-cleaner': 'جهاز تنظيف جير الأسنان + هدية',
    'gloves-and-socks': 'كفوف وجوارب سليكون',
    'hair-trimmer': '(الإصدار الجديد) مكينة حلاقة',
    'laser': 'ليزر إزالة الشعر',
    'mini-stepper': 'جهاز ستيبر الهيدروليكي',
    'security-camera': 'كاميرا مراقبه بالطاقه الشمسيه',
    'beberon': 'جهاز تدفئة زجاجات الأطفال',
    'breather-uae': 'جهاز استنشاق',
    'breather': 'جهاز استنشاق',
    'k-massager': 'جهاز مساج الركبة',
    'drawing-board': 'لوحة الرسم الذكية',
    'thera-brush': 'مشط نمو الشعر + هدية',
    'hairbrush-uae': 'استشوار',
    'drum-paint': 'رول الدهان الذكي',
    'video-walkie-talkie': 'جهاز اللاسلكي الذكي للأطفال',
    'super-tared': 'سوبر طارد 8 كبسولات',
    'nadara': 'جهاز نضارة برو'
  };

  function resolveArabicProductFromMeta() {
    try {
      var slug = (window.location.pathname || '').replace(/^\/+|\/+$/g, '').toLowerCase().split('/')[0];
      if (slug && SLUG_PRODUCT_MAP[slug]) return SLUG_PRODUCT_MAP[slug];

      var stepName = (window.STEP && window.STEP.name) ? String(window.STEP.name).trim() : '';
      var funnelName = (window.FUNNEL && window.FUNNEL.name) ? String(window.FUNNEL.name).trim() : '';
      var combined = (slug + ' ' + funnelName + ' ' + stepName).toLowerCase();

      if (combined.indexOf('pedal') !== -1 || combined.indexOf('exercise') !== -1) return 'جهاز تمارين منزلي';
      if (combined.indexOf('modina') !== -1) return 'فرشاة مودينا لتجفيف الشعر';
      if (combined.indexOf('face-mask') !== -1 || combined.indexOf('led face') !== -1 || combined.indexOf('mask') !== -1) return 'قناع LED الذكي';
      if (combined.indexOf('belty') !== -1 || combined.indexOf('heating belt') !== -1) return 'حزام التدفئة';
      if (combined.indexOf('correct') !== -1 || combined.indexOf('posture') !== -1) return 'مشد الظهر الطبي';
      if (combined.indexOf('flosser') !== -1) return 'الخيط المائي';
      if (combined.indexOf('tooth') !== -1 || combined.indexOf('cleaner') !== -1) return 'جهاز تنظيف جير الأسنان + هدية';
      if (combined.indexOf('gloves') !== -1 || combined.indexOf('socks') !== -1) return 'كفوف وجوارب سليكون';
      if (combined.indexOf('trimmer') !== -1 || combined.indexOf('shaver') !== -1) return '(الإصدار الجديد) مكينة حلاقة';
      if (combined.indexOf('laser') !== -1) return 'ليزر إزالة الشعر';
      if (combined.indexOf('stepper') !== -1) return 'جهاز ستيبر الهيدروليكي';
      if (combined.indexOf('camera') !== -1) return 'كاميرا مراقبه بالطاقه الشمسيه';
      if (combined.indexOf('beberon') !== -1 || combined.indexOf('milk') !== -1) return 'جهاز تدفئة زجاجات الأطفال';
      if (combined.indexOf('breather') !== -1) return 'جهاز استنشاق';
      if (combined.indexOf('massager') !== -1) return 'جهاز مساج الركبة';
      if (combined.indexOf('drawing') !== -1) return 'لوحة الرسم الذكية';
      if (combined.indexOf('thera') !== -1) return 'مشط نمو الشعر + هدية';
      if (combined.indexOf('hairbrush') !== -1) return 'استشوار';
      if (combined.indexOf('super-tared') !== -1) return 'سوبر طارد 8 كبسولات';

      if (stepName && !/^(landing page|order|checkout|step|home|index)$/i.test(stepName)) return stepName;
      if (funnelName) return funnelName.replace(/\s*[-–]?\s*\[?(?:UAE|AE)\]?/gi, '').trim();
    } catch (e) {}
    return (document.title || '').trim();
  }

  function readSelectedProductFromDom() {
    var result = { name: '', price: '' };
    try {
      var selectedInput = document.querySelector('input[name="product-id"]:checked, input[name="product-id"][data-selected="true"]');
      if (selectedInput) {
        var row = selectedInput.closest('.pl-item, .f-product-item, .product-item, label, tr, .el-product, div[class*="product"]') || selectedInput.parentElement;
        if (row) {
          var titleEl = row.querySelector('.pl-title, .pl-name, .product-name, .os-name, strong, b');
          var priceEl = row.querySelector('.pl-price, .product-price, .os-price');
          if (titleEl && titleEl.textContent) result.name = titleEl.textContent.replace(/\s+/g, ' ').trim();
          if (priceEl && priceEl.textContent) result.price = priceEl.textContent.replace(/Total|د\.إ;|د\.إ|AED|درهم|MAD|;/gi, '').trim();
        }
      }
      if (!result.price) {
        var sumPrice = document.querySelector('.os-total .os-price, .os-total, .total-price');
        if (sumPrice && sumPrice.textContent) {
          var m = sumPrice.textContent.match(/\d+(?:[.,]\d{1,2})?/);
          if (m) result.price = m[0];
        }
      }
    } catch (e) {}
    return result;
  }

  function readFieldVal(selectors) {
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (el && el.value && String(el.value).trim()) return String(el.value).trim();
    }
    return '';
  }

  function saveRahatyUaeContext() {
    try {
      var domProd = readSelectedProductFromDom();
      var fallbackName = resolveArabicProductFromMeta();
      var productName = (domProd.name && domProd.name.length >= 2) ? domProd.name : fallbackName;
      if (!productName) return;

      var ctx = {
        product: productName,
        fallbackProduct: fallbackName,
        price: domProd.price || '',
        currency: (window.FUNNEL && window.FUNNEL.currency_code) || 'AED',
        funnelId: (window.FUNNEL && window.FUNNEL.id) || '',
        funnelName: (window.FUNNEL && window.FUNNEL.name) || '',
        stepName: (window.STEP && window.STEP.name) || '',
        slug: (window.location.pathname || '').replace(/^\/+|\/+$/g, '').split('/')[0],
        pageUrl: window.location.origin + window.location.pathname,
        name: readFieldVal(['input[name="full_name"]', 'input[data-type="full_name"]', 'input[name="first_name"]']),
        phone: readFieldVal(['input[name="phone"]', 'input[data-name="Whatsapp"]', '.pn-input__phonenumber']),
        city: readFieldVal(['select[name="shipping_city"]', 'input[name="shipping_city"]', 'select[name="shipping_state"]', 'input[name="shipping_state"]']),
        address: readFieldVal(['input[name="shipping_address"]', 'textarea[name="shipping_address"]', 'input[data-type="shipping_address"]']),
        ts: Date.now()
      };

      var raw = JSON.stringify(ctx);
      try { sessionStorage.setItem('rahaty_uae_order_ctx', raw); } catch (e) {}
      try { localStorage.setItem('rahaty_uae_order_ctx', raw); } catch (e) {}
      try {
        var compact = JSON.stringify({ p: ctx.product.slice(0, 60), pr: ctx.price, n: ctx.name.slice(0, 40), c: ctx.city.slice(0, 30), u: ctx.slug, ts: ctx.ts });
        document.cookie = 'rahaty_uae_ctx=' + encodeURIComponent(compact) + '; path=/; max-age=3600; SameSite=Lax';
      } catch (e) {}
    } catch (e) {}
  }

  function bindOrderContextWatchers() {
    saveRahatyUaeContext();
    document.addEventListener('change', saveRahatyUaeContext, true);
    document.addEventListener('input', saveRahatyUaeContext, true);
    document.addEventListener('click', function(e) {
      if (e.target && e.target.closest && e.target.closest('button, [type="submit"], [data-title*="submit"], .pl-item, input[name="product-id"]')) {
        saveRahatyUaeContext();
      }
    }, true);
    document.addEventListener('submit', saveRahatyUaeContext, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindOrderContextWatchers);
  } else {
    bindOrderContextWatchers();
  }
  window.addEventListener('load', saveRahatyUaeContext);
  [500, 1500, 3000].forEach(function(d) { setTimeout(saveRahatyUaeContext, d); });
})();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setRahatyWhatsAppUAE);
} else {
  setRahatyWhatsAppUAE();
}
window.addEventListener('load', setRahatyWhatsAppUAE);
[200, 600, 1500, 3000].forEach(function(d) {
  setTimeout(setRahatyWhatsAppUAE, d);
});
