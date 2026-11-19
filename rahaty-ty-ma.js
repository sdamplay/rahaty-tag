/* ==========================================================================
 * 🇲🇦 RAHATY STORE — MOROCCO (MA) COD THANK YOU CONVERSION & REDIRECT
 * ========================================================================== */

/* 1. Conversion Events (Fired Once) */
try {
  if (typeof fbq === 'function') {
    fbq('track', 'Lead');
    fbq('track', 'Purchase');
  }
} catch (e) {}

try {
  if (typeof ttq !== 'undefined' && ttq.track) {
    ttq.track('CompletePayment');
    ttq.track('SubmitForm');
  }
} catch (e) {}

try {
  if (typeof snaptr === 'function') {
    snaptr('track', 'PURCHASE');
  }
} catch (e) {}


/* 2. Customer Notification Banner */
try {
  var banner = document.createElement('div');
  banner.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#111827;color:#ffffff;padding:12px 24px;border-radius:50px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Cairo",sans-serif;font-size:14px;font-weight:600;z-index:999999;box-shadow:0 10px 25px rgba(0,0,0,0.3);direction:rtl;border:1px solid rgba(255,255,255,0.18);cursor:pointer;display:flex;align-items:center;gap:10px;';
  banner.innerHTML = '<span>💬</span><span>جاري تحويلك إلى واتساب لتأكيد طلبك وتثبيته... (أو اضغط هنا للمتابعة فوراً)</span>';
  banner.onclick = function() { doRedirect(); };
  var parent = document.body || document.documentElement;
  if (parent) parent.appendChild(banner);
} catch (e) {}


/* 3. Order Details Scraper & 7-Second WhatsApp Redirection */
var redirected = false;
function doRedirect() {
  if (redirected) return;
  redirected = true;

  try {
    var orderSummaryElement = document.querySelector('.os-items');
    var totalPriceElement = document.querySelector('.os-total');

    var productDetails = [];
    var totalPrice = '';
    var arabicOrdinals = ['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];

    if (orderSummaryElement) {
      var productElements = orderSummaryElement.querySelectorAll('.os-name');
      var priceElements = orderSummaryElement.querySelectorAll('.os-price');

      productElements.forEach(function(product, index) {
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
      var itemsList = productDetails.map(function(product, index) {
        var ord = arabicOrdinals[index] || (index + 1);
        return 'منتج ' + ord + ': ' + product.name + ' - ' + product.price + ' درهم';
      }).join('\n');

      message = 'السلام عليكم 👋\n' +
        'المرجو حجز منتجي و تأكيد طلبي في اسرع وقت ممكن.\n\n' +
        '*المنتجات المطلوبة:*\n\n' +
        itemsList + '\n\n' +
        '*المبلغ الإجمالي:* ' + (totalPrice ? totalPrice + ' درهم' : 'حسب الفاتورة');
    } else {
      message = 'السلام عليكم 👋\nلقد قمت بإتمام طلبي الآن عبر الموقع، المرجو تأكيد وحجز طلبي في أسرع وقت ممكن شكراً لكم!';
    }

    var encodedMessage = encodeURIComponent(message);
    var whatsappUrl = 'https://api.whatsapp.com/send?phone=212727795482&text=' + encodedMessage;
    window.location.href = whatsappUrl;
  } catch (e) {
    window.location.href = 'https://api.whatsapp.com/send?phone=212727795482';
  }
}

// Exactly 7 seconds delay
setTimeout(doRedirect, 7000);
