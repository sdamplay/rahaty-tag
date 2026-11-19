/* ==========================================================================
 * 🇦🇪 RAHATY STORE — UAE (COD) THANK YOU CONVERSION & REDIRECT (CPA OPTIMIZED)
 * ========================================================================== */

(function() {
  'use strict';

  // 1. Extract Order Total cleanly
  function getOrderTotal() {
    try {
      var totalEl = document.querySelector('.os-total .os-price, .os-total');
      if (totalEl) {
        var num = parseFloat(totalEl.textContent.replace(/[^0-9.]/g, ''));
        if (!isNaN(num) && num > 0) return num;
      }
    } catch (e) {}
    try {
      if (window.funnelish && window.funnelish.orderSummary && window.funnelish.orderSummary.total) {
        var fNum = parseFloat(window.funnelish.orderSummary.total);
        if (!isNaN(fNum) && fNum > 0) return fNum;
      }
    } catch (e) {}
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

  // 3. Scrape order items & redirect to WhatsApp after 5 seconds
  setTimeout(function() {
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
    var whatsappUrl = 'https://api.whatsapp.com/send?phone=13073551993&text=' + encodedMessage;
    window.location.href = whatsappUrl;
  }, 5000);
})();
