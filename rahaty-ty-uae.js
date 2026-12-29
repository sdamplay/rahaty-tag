/* ==========================================================================
 * 🇦🇪 RAHATY STORE — UAE (COD) THANK YOU CONVERSION & REDIRECT (CPA OPTIMIZED)
 * Guaranteed Product & Customer Context in WhatsApp (Zero Blind Fallback)
 * ========================================================================== */

(function() {
  'use strict';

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

  function readSavedContext() {
    var sources = [
      function() { return sessionStorage.getItem('rahaty_uae_order_ctx'); },
      function() { return localStorage.getItem('rahaty_uae_order_ctx'); },
      function() {
        var m = document.cookie.match(/(?:^|;\s*)rahaty_uae_ctx=([^;]+)/);
        if (!m) return null;
        var c = JSON.parse(decodeURIComponent(m[1]));
        return JSON.stringify({
          product: c.p || '',
          price: c.pr || '',
          name: c.n || '',
          city: c.c || '',
          slug: c.u || '',
          pageUrl: c.u ? ('https://rahaty.shop/' + c.u) : '',
          ts: c.ts || 0
        });
      }
    ];
    for (var i = 0; i < sources.length; i++) {
      try {
        var raw = sources[i]();
        if (!raw) continue;
        var parsed = JSON.parse(raw);
        if (parsed && parsed.ts && (Date.now() - parsed.ts) > 7200000) continue; // ignore >2h stale
        if (parsed && (parsed.product || parsed.slug || parsed.funnelName)) return parsed;
      } catch (e) {}
    }
    return null;
  }

  function resolveFallbackProductName(savedCtx) {
    if (savedCtx && savedCtx.product) return savedCtx.product;
    try {
      var ref = document.referrer || '';
      var m = ref.match(/rahaty\.shop\/([^\/?#]+)/i);
      if (m && m[1] && SLUG_PRODUCT_MAP[m[1].toLowerCase()]) return SLUG_PRODUCT_MAP[m[1].toLowerCase()];
    } catch (e) {}
    try {
      var fName = (window.FUNNEL && window.FUNNEL.name) ? String(window.FUNNEL.name).trim() : '';
      var fl = fName.toLowerCase();
      if (fl) {
        if (fl.indexOf('pedal') !== -1 || fl.indexOf('exercise') !== -1) return 'جهاز تمارين منزلي';
        if (fl.indexOf('modina') !== -1) return 'فرشاة مودينا لتجفيف الشعر';
        if (fl.indexOf('mask') !== -1) return 'قناع LED الذكي';
        if (fl.indexOf('belty') !== -1 || fl.indexOf('heating belt') !== -1) return 'حزام التدفئة';
        if (fl.indexOf('correct') !== -1) return 'مشد الظهر الطبي';
        if (fl.indexOf('flosser') !== -1) return 'الخيط المائي';
        if (fl.indexOf('tooth') !== -1 || fl.indexOf('cleaner') !== -1) return 'جهاز تنظيف جير الأسنان + هدية';
        if (fl.indexOf('gloves') !== -1 || fl.indexOf('socks') !== -1) return 'كفوف وجوارب سليكون';
        if (fl.indexOf('trimmer') !== -1) return '(الإصدار الجديد) مكينة حلاقة';
        if (fl.indexOf('laser') !== -1) return 'ليزر إزالة الشعر';
        if (fl.indexOf('stepper') !== -1) return 'جهاز ستيبر الهيدروليكي';
        if (fl.indexOf('camera') !== -1) return 'كاميرا مراقبه بالطاقه الشمسيه';
        if (fl.indexOf('beberon') !== -1 || fl.indexOf('milk') !== -1) return 'جهاز تدفئة زجاجات الأطفال';
        return fName.replace(/\s*[-–]?\s*\[?(?:UAE|AE)\]?/gi, '').trim();
      }
    } catch (e) {}
    return '';
  }

  function scrapeOrderSummary() {
    var productDetails = [];
    var totalPrice = '';

    // Source A: Funnelish JS object if populated
    try {
      var os = window.funnelish && window.funnelish.orderSummary;
      if (os && Array.isArray(os.items) && os.items.length > 0) {
        os.items.forEach(function(it) {
          var nm = String(it.name || it.title || '').trim();
          var pr = (it.price !== undefined && it.price !== null) ? String(it.price).trim() : '';
          if (nm && nm.indexOf('رسوم الشحن') === -1 && nm.indexOf('الشحن') === -1) {
            productDetails.push({ name: nm, price: pr });
          }
        });
        if (os.total) totalPrice = String(os.total).trim();
      }
    } catch (e) {}

    // Source B: Funnelish Thank-You DOM (.os-items / .order-summary)
    if (productDetails.length === 0) {
      try {
        var orderSummaryElement = document.querySelector('.os-items, .order-summary, [data-el="order-summary"]');
        if (orderSummaryElement) {
          var productElements = orderSummaryElement.querySelectorAll('.os-name, .os-item-name, .product-name');
          var priceElements = orderSummaryElement.querySelectorAll('.os-price, .os-item-price, .product-price');

          productElements.forEach(function(product, index) {
            var productName = product.textContent.replace(/\s+/g, ' ').trim();
            var rawPrice = priceElements[index] ? priceElements[index].textContent.trim() : '';
            var cleanPrice = rawPrice.replace(/Total|د\.إ;|د\.إ|AED|درهم|MAD|;/gi, '').trim();

            if (productName && productName.indexOf('رسوم الشحن') === -1 && productName.indexOf('الشحن') === -1) {
              productDetails.push({ name: productName, price: cleanPrice });
            }
          });
        }
      } catch (e) {}
    }

    if (!totalPrice) {
      try {
        var totalPriceElement = document.querySelector('.os-total .os-price, .os-total');
        if (totalPriceElement) {
          totalPrice = totalPriceElement.textContent.replace(/Total|د\.إ;|د\.إ|AED|درهم|MAD|;/gi, '').trim();
        }
      } catch (e) {}
    }

    return { items: productDetails, total: totalPrice };
  }

  // 1. Extract Order Total cleanly for pixels
  function getOrderTotal() {
    var scraped = scrapeOrderSummary();
    if (scraped.total) {
      var n = parseFloat(String(scraped.total).replace(/[^0-9.]/g, ''));
      if (!isNaN(n) && n > 0) return n;
    }
    var saved = readSavedContext();
    if (saved && saved.price) {
      var sn = parseFloat(String(saved.price).replace(/[^0-9.]/g, ''));
      if (!isNaN(sn) && sn > 0) return sn;
    }
    return 0;
  }

  var orderVal = getOrderTotal();
  var purchaseParams = orderVal > 0 ? { value: orderVal, currency: 'AED' } : { currency: 'AED' };

  // 2. Fire Purchase Conversion Events with value & currency
  try {
    if (typeof fbq === 'function') {
      fbq('track', 'Purchase', purchaseParams);
    }
  } catch (e) {}

  try {
    if (typeof ttq !== 'undefined' && ttq.track) {
      ttq.track('CompletePayment', purchaseParams);
    }
  } catch (e) {}

  try {
    if (typeof snaptr === 'function') {
      var snapParams = { currency: 'AED' };
      if (orderVal > 0) snapParams.price = orderVal;
      snaptr('track', 'PURCHASE', snapParams);
    }
  } catch (e) {}

  // 3. Poll for Funnelish DOM hydration, then redirect to WhatsApp at 5s with guaranteed Product + Customer details
  var arabicOrdinals = ['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];
  var bestScraped = { items: [], total: '' };
  var pollTimer = setInterval(function() {
    var current = scrapeOrderSummary();
    if (current.items.length > 0) {
      bestScraped = current;
      clearInterval(pollTimer);
    }
  }, 500);

  setTimeout(function() {
    clearInterval(pollTimer);
    var latest = scrapeOrderSummary();
    if (latest.items.length > 0) bestScraped = latest;

    var savedCtx = readSavedContext();
    var productDetails = bestScraped.items;
    var totalPrice = bestScraped.total || (savedCtx && savedCtx.price ? savedCtx.price : '');

    // Guaranteed fallback if Funnelish Thank-You DOM (.os-items) was empty or missing
    if (productDetails.length === 0) {
      var resolvedProd = resolveFallbackProductName(savedCtx);
      if (resolvedProd) {
        productDetails.push({ name: resolvedProd, price: totalPrice });
      }
    }

    var extraCustomerLines = [];
    if (savedCtx) {
      if (savedCtx.name) extraCustomerLines.push('*الاسم:* ' + savedCtx.name);
      if (savedCtx.city || savedCtx.address) {
        var loc = [savedCtx.city, savedCtx.address].filter(Boolean).join(' - ');
        extraCustomerLines.push('*العنوان:* ' + loc);
      }
    }

    var message = '';
    if (productDetails.length > 0) {
      var itemsList = productDetails.map(function(product, index) {
        var ord = arabicOrdinals[index] || (index + 1);
        var pricePart = product.price ? (' - ' + product.price + ' درهم') : '';
        return 'منتج ' + ord + ': ' + product.name + pricePart;
      }).join('\n');

      message = 'السلام عليكم 👋\n' +
        'المرجو حجز منتجي و تأكيد طلبي في اسرع وقت ممكن.\n\n' +
        '*المنتجات المطلوبة:*\n' +
        itemsList + '\n' +
        (totalPrice ? ('\n*المبلغ الإجمالي:* ' + totalPrice + ' درهم') : '') +
        (extraCustomerLines.length > 0 ? ('\n' + extraCustomerLines.join('\n')) : '');
    } else {
      var refUrl = (savedCtx && savedCtx.pageUrl) || document.referrer || window.location.href;
      message = 'السلام عليكم 👋\nلقد قمت بإتمام طلبي الآن عبر الموقع، المرجو تأكيد وحجز طلبي في أسرع وقت ممكن شكراً لكم!' +
        (refUrl ? ('\n\n*رابط الصفحة:* ' + refUrl) : '');
    }

    var encodedMessage = encodeURIComponent(message);
    var whatsappUrl = 'https://api.whatsapp.com/send?phone=13073551993&text=' + encodedMessage;
    window.location.href = whatsappUrl;
  }, 5000);
})();
