/* ==========================================================================
 * 🇲🇦 RAHATY STORE — MOROCCO (MA) COD THANK YOU CONVERSION & REDIRECT
 * ========================================================================== */

// 1. Conversion Events
if (typeof fbq === 'function') {
  fbq('track', 'Lead');
  fbq('track', 'Purchase');
}
if (typeof ttq !== 'undefined' && ttq.track) {
  ttq.track('CompletePayment');
  ttq.track('SubmitForm');
}
if (typeof snaptr === 'function') {
  snaptr('track', 'PURCHASE');
}

// 2. Wait for 5 seconds before scraping & redirecting to WhatsApp
setTimeout(function() {
    // Select the order summary element that contains the product names
    const orderSummaryElement = document.querySelector('.os-items');

    // Select the total price element
    const totalPriceElement = document.querySelector('.os-total');

    // Initialize an array to hold product names and prices
    let productDetails = [];
    let totalPrice = '';

    // Arabic ordinals
    const arabicOrdinals = ['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر'];

    // Check if the order summary element exists
    if (orderSummaryElement) {
        // Find all product name elements
        const productElements = orderSummaryElement.querySelectorAll('.os-name');
        const priceElements = orderSummaryElement.querySelectorAll('.os-price');

        // Loop through each product and its corresponding price
        productElements.forEach((product, index) => {
            const productName = product.textContent.trim();
            const productPrice = priceElements[index] ? priceElements[index].textContent.trim() : '0';

            // Add the product only if it is not "رسوم الشحن"
            if (productName && !productName.includes('رسوم الشحن') && !productName.includes('الشحن')) {
                productDetails.push({ name: productName, price: productPrice });
            }
        });
    }

    // Check if the total price element exists and extract its text
    if (totalPriceElement) {
        totalPrice = totalPriceElement.textContent.replace('Total', '').trim();
    }

    // Create a WhatsApp message text
    let message = `السلام عليكم 👋
المرجو حجز منتجي و تأكيد طلبي في اسرع وقت ممكن.

*المنتجات المطلوبة:*

${productDetails.map((product, index) => `منتج ${arabicOrdinals[index] || (index + 1)}: ${product.name} - ${product.price.replace(/MAD|د\.إ;|د\.إ|درهم/gi, '').trim()} درهم`).join('\n')}

*المبلغ الإجمالي:* ${totalPrice ? totalPrice.replace(/MAD|د\.إ;|د\.إ|درهم/gi, '').trim() + ' درهم' : 'حسب الفاتورة'}`;

    // Encode the message for use in a URL
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=212727795482&text=${encodedMessage}`;

    // Redirect to the WhatsApp URL
    window.location.href = whatsappUrl;
}, 5000);
