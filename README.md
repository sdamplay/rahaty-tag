# 🚀 Rahaty Universal Central Tag Manager (GCC & Arab Markets)

نظام إدارة وتحديث البكسلات وأرقام الواتساب الموحد لجميع مسارات وفانلز ومتاجر راحتِي.
المستودع **خاص وسري 100% (Private Repository)** وموزع عبر شبكة **Vercel Global Edge CDN** فائقة السرعة.

---

## 🌟 خياران للاستخدام في Funnelish (اختر الأنسب لك):

### الخيار 1 (الموصى به - التاق الذكي التلقائي الشامل 🧠)
كود واحد ذكي يقوم تلقائياً باكتشاف الدولة (الإمارات، السعودية، الكويت، قطر، المغرب) بناءً على العملة أو النطاق أو المعرف:
```html
<!-- Rahaty Universal Smart Tag -->
<script src="https://rahaty-tag.vercel.app/rahaty-tag.js"></script>
```
> أو تحديد الدولة صراحة بالرابط:
> `https://rahaty-tag.vercel.app/rahaty-tag.js?country=SA` (للسعودية)  
> `https://rahaty-tag.vercel.app/rahaty-tag.js?country=KW` (للكويت)  
> `https://rahaty-tag.vercel.app/rahaty-tag.js?country=QA` (لقطر)  
> `https://rahaty-tag.vercel.app/rahaty-tag.js?country=UAE` (للإمارات)  
> `https://rahaty-tag.vercel.app/rahaty-tag.js?country=MA` (للمغرب)  

---

### الخيار 2 (أكواد منفصلة ومخصصة لكل دولة 🎯)
إذا أردت وضع رابط خاص ومستقل لكل دولة دون أي احتمال للتداخل:

| الدولة | الرابط المباشر لـ Funnelish | رابط التعديل على GitHub ✏️ |
| :--- | :--- | :--- |
| 🇦🇪 **الإمارات (UAE)** | `https://rahaty-tag.vercel.app/rahaty-uae.js` | [تعديل الإمارات](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-uae.js) |
| 🇸🇦 **السعودية (KSA)** | `https://rahaty-tag.vercel.app/rahaty-sa.js` | [تعديل السعودية](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-sa.js) |
| 🇰🇼 **الكويت (KW)** | `https://rahaty-tag.vercel.app/rahaty-kw.js` | [تعديل الكويت](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-kw.js) |
| 🇶🇦 **قطر (QA)** | `https://rahaty-tag.vercel.app/rahaty-qa.js` | [تعديل قطر](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-qa.js) |
| 🇲🇦 **المغرب (MA)** | `https://rahaty-tag.vercel.app/rahaty-ma.js` | [تعديل المغرب](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-ma.js) |

---

## 🛠️ كيف يعمل الكاشف التلقائي للدول (Country Checker)؟
1. **فحص العملة في الصفحة**:
   - `SAR` أو `ر.س` أو `ريال سعودي` ➔ **السعودية 🇸🇦**
   - `KWD` أو `د.ك` أو `دينار كويتي` ➔ **الكويت 🇰🇼**
   - `QAR` أو `ر.ق` أو `ريال قطري` ➔ **قطر 🇶🇦**
   - `MAD` أو `درهم مغربي` ➔ **المغرب 🇲🇦**
   - `AED` أو `د.إ` أو `درهم إماراتي` ➔ **الإمارات 🇦🇪**
2. **فحص اسم الملف أو الرابط**:
   - فحص وجود `.sa` أو `/sa/`، `.kw` أو `/kw/`، `.qa` أو `/qa/`، `.ae` أو `/ae/`، `.ma` أو `/ma/`.
3. **فحص كود الدولة في السكربت**:
   - عبر `data-country="SA"` أو `?country=SA`.

---

## 🎉 ما يتم تنفيذه في صفحة الشكر (Thank You Page):
- إطلاق أحداث التحويل لجميع المنصات الإعلانية فوراً (Meta Lead & Purchase, Snap PURCHASE, TikTok CompletePayment & SubmitForm).
- قراءة أسماء المنتجات وأسعارها ومجموع الفاتورة بعملة الدولة المحددة.
- تحويل المشتري بعد 4 ثوانٍ تلقائياً إلى واتساب الدولة المعنية مع رسالة تفصيلية جاهزة.
