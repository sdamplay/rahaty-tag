# 🚀 Rahaty Universal Central Tag Manager (دليل الاستخدام الشامل لكافة الدول)

تم تجهيز النظام ليدعم تلقائياً كلاً من:
**الإمارات 🇦🇪، السعودية 🇸🇦، الكويت 🇰🇼، قطر 🇶🇦، والمغرب 🇲🇦**.

المستودع **خاص وسري 100% (Private Repository)** وموزع عبر شبكة **Vercel Global Edge CDN** الآمنة.

---

## 🌟 خياران للاستخدام في Funnelish:

### الخيار الأول: التاق الذكي التلقائي الشامل (Recommended) 🧠
كود موحد ذكي يتعرف تلقائياً على الدولة من خلال العملة أو الرابط:
```html
<!-- Rahaty Universal Smart Tag -->
<script src="https://tag.rahaty.shop/rahaty-tag.js"></script>
```
> أو تحديد الدولة صراحة بالرابط:
> `https://tag.rahaty.shop/rahaty-tag.js?country=SA` (للسعودية)  
> `https://tag.rahaty.shop/rahaty-tag.js?country=KW` (للكويت)  
> `https://tag.rahaty.shop/rahaty-tag.js?country=QA` (لقطر)  
> `https://tag.rahaty.shop/rahaty-tag.js?country=UAE` (للإمارات)  
> `https://tag.rahaty.shop/rahaty-tag.js?country=MA` (للمغرب)  

---

### الخيار الثاني: أكواد منفصلة ومخصصة لكل دولة 🎯

#### 🇦🇪 1. الإمارات (COD UAE):
- الكود لـ Funnelish: `<script src="https://tag.rahaty.shop/rahaty-uae.js"></script>`
- [تعديل ملف الإمارات على GitHub](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-uae.js)

#### 🇸🇦 2. السعودية (COD SA / KSA):
- الكود لـ Funnelish: `<script src="https://tag.rahaty.shop/rahaty-sa.js"></script>`
- [تعديل ملف السعودية على GitHub](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-sa.js)

#### 🇰🇼 3. الكويت (COD KW):
- الكود لـ Funnelish: `<script src="https://tag.rahaty.shop/rahaty-kw.js"></script>`
- [تعديل ملف الكويت على GitHub](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-kw.js)

#### 🇶🇦 4. قطر (COD QA):
- الكود لـ Funnelish: `<script src="https://tag.rahaty.shop/rahaty-qa.js"></script>`
- [تعديل ملف قطر على GitHub](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-qa.js)

#### 🇲🇦 5. المغرب (COD MA):
- **كود خطوات الفانل (Funnel Steps)**:
  ```html
  <script src="https://tag.rahaty.shop/rahaty-ma.js"></script>
  ```
  *(يوضع في Funnel Settings -> Tracking Code -> Head Tracking Code أو Body. يشمل بكسل ميتا، تيك توك، 2x سناب، وزر الواتساب)*

- **كود صفحة الشكر (Thank You Page)**:
  ```html
  <script src="https://tag.rahaty.shop/rahaty-ty-ma.js"></script>
  ```
  *(يوضع في صفحة الشكر Thank You Page -> Page Settings -> Tracking Code -> Body. يطلق Lead + Purchase + CompletePayment + Snap Purchase، ويحول للواتساب بعد 7 ثوانٍ)*

- [تعديل ملف المغرب على GitHub](https://github.com/sdamplay/rahaty-tag/edit/main/rahaty-ma.js)

---

## 🛠️ كيف يعمل الكاشف التلقائي (Country Checker)؟
1. **فحص العملة**:
   - `SAR` / `ر.س` / `ريال سعودي` ➔ **السعودية 🇸🇦**
   - `KWD` / `د.ك` / `دينار كويتي` ➔ **الكويت 🇰🇼**
   - `QAR` / `ر.ق` / `ريال قطري` ➔ **قطر 🇶🇦**
   - `MAD` / `درهم مغربي` ➔ **المغرب 🇲🇦**
   - `AED` / `د.إ` / `درهم إماراتي` ➔ **الإمارات 🇦🇪**
2. **فحص النطاق أو المسار**:
   - وجود `.sa` أو `/sa/`، `.kw` أو `/kw/`، `.qa` أو `/qa/`، `.ae` أو `/ae/`، `.ma` أو `/ma/`.
3. **فحص البرامتر**:
   - `?country=SA` أو `data-country="SA"`.
