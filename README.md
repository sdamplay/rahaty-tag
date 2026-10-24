# 🚀 Rahaty Central Tag Manager & Tracking Hub (COD UAE & MA)

**نظام إدارة وتحديث البكسلات وواتساب الموحد لجميع مسارات (Funnels) ومتاجر راحتِي**

---

## 🎯 فكرة النظام (The Core Concept)

بدلاً من الدخول لكل Funnel أو صفحة في Funnelish وShopify لتغيير رقم الواتساب أو بكسل سناب شات أو تيك توك أو فيسبوك يدوياً:
1. يتم تثبيت **كود واحد فقط** في Funnelish مرة واحدة وإلى الأبد.
2. عند تغيير رقم الواتساب أو أي بكسل إعلاني، يتم تعديله في **هذا الملف فقط (`rahaty-tag.js`)** عبر GitHub.
3. يتم تحديث جميع الفانلز والمتاجر فوراً وبشكل تلقائي خلال ثوانٍ معدودة! ⚡

---

## 📦 رابط الكود المباشر (Global CDN URLs)

| الشبكة | الرابط |
| :--- | :--- |
| **jsDelivr CDN (الأسرع عالمياً - سيرفرات دبي والمغرب)** | `https://cdn.jsdelivr.net/gh/sdamplay/rahaty-tag@main/rahaty-tag.js` |
| **GitHub Pages** | `https://sdamplay.github.io/rahaty-tag/rahaty-tag.js` |

---

## 🛠️ طريقة التثبيت في Funnelish (مرة واحدة فقط)

### 1. في إعدادات الفانل العامة (Global Funnel Tracking Code):
توجه إلى **Funnel Settings ⚙️ ➔ Tracking code ➔ Head Tracking Code**، والصق السطر التالي:

#### 🇦🇪 لفانلز الإمارات (COD UAE):
```html
<!-- Rahaty Global Tag Manager (UAE) -->
<script src="https://cdn.jsdelivr.net/gh/sdamplay/rahaty-tag@main/rahaty-tag.js?country=UAE"></script>
```

#### 🇲🇦 لفانلز المغرب (COD MA):
```html
<!-- Rahaty Global Tag Manager (Morocco) -->
<script src="https://cdn.jsdelivr.net/gh/sdamplay/rahaty-tag@main/rahaty-tag.js?country=MA"></script>
```

---

### 2. في صفحة الشكر (Thank You Page):
الكود مزود بـ **كاشف ذكي تلقائي**؛ بمجرد فتح صفحة الشكر (`.os-items` أو `/thank-you`):
1. يطلق تلقائياً أحداث التحويل لجميع المنصات:
   - **Meta**: `Lead` + `Purchase`
   - **TikTok**: `CompletePayment` + `SubmitForm`
   - **Snapchat**: `PURCHASE`
2. يقرأ بيانات السلة (أسماء المنتجات وأسعارها بدون رسوم الشحن + المبلغ الإجمالي).
3. يعرض إشعاراً لطيفاً للعميل (`جاري تحويلك إلى واتساب لتأكيد طلبك... 💬`).
4. يحوّل العميل بعد 4 ثوانٍ مباشرة إلى واتساب مع رسالة جاهزة ومفصلة.

> **ملاحظة إضافية (اختياري 100%)**: إذا أردت التأكيد اليدوي داخل محرر صفحة الشكر في Funnelish، يمكنك لصق هذا السطر فقط:
> ```html
> <script>window.RahatyTag && window.RahatyTag.trackThankYou();</script>
> ```

---

## ✏️ كيف تقوم بتعديل رقم الواتساب أو البكسلات في 10 ثوانٍ؟

1. افتح ملف [`rahaty-tag.js`](https://github.com/sdamplay/rahaty-tag/blob/main/rahaty-tag.js) على GitHub.
2. اضغط على أيقونة القلم ✏️ (**Edit this file**) في الأعلى.
3. عدّل القيم في أول 30 سطراً:
   ```javascript
   const RAHATY_CONFIG = {
     UAE: {
       whatsappNumber: "13073551993",              // 💬 غيّر رقم الواتساب هنا
       metaPixelId: "1541768904393736",             // 🔵 غيّر بكسل فيسبوك هنا
       snapPixelId: "6acab76a-fc98-41da-a75a-e96410169595", // 🟡 غيّر بكسل سناب شات هنا
       tiktokPixelId: "CMLVVQRC77UDUQCEL31G",       // ⚫ غيّر بكسل تيك توك هنا
       ...
     }
   };
   ```
4. اضغط على الزر الأخضر **Commit changes** في أعلى اليمين.
5. **تم! 🎉** سيعمل GitHub Action تلقائياً على إفراغ الكاش (Purge CDN Cache)، وسيتم تطبيق التغيير على كافة الفانلز دون لمس أي كود آخر!

---

## 🛡️ الميزات المدمجة (Built-in Features)

- ✅ **الحماية من التكرار**: منع تكرار تهيئة البكسلات أو إطلاق أحداث الشراء مرتين.
- ✅ **الربط التلقائي لأزرار الواتساب**: أي زر يحمل المعرف `#w-btn` أو الكلاس `.w-btn` أو رابط `wa.me` يتم تحديثه تلقائياً بالرابط والرقم ورابط الصفحة الحالية.
- ✅ **إشعارات المشتريات الحية (Social Proof)**: إشعارات حقيقية للمدن الإماراتية والمغربية تظهر في الفانل فقط ولا تزعج العميل في صفحة الشكر.
- ✅ **سرعة فائقة (0 Latency)**: لا توجد أي استعلامات بطيئة لـ Google Sheets قبل تشغيل البكسلات، مما يضمن تسجيل 100% من الزيارات والتحويلات بدون أي فقدان للبيانات.
