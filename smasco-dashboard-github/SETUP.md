# دليل الإعداد والتشغيل

## 1. استنساخ المشروع
```bash
git clone https://github.com/username/be-care-dashboard.git
cd be-care-dashboard
```

## 2. تثبيت المتطلبات
```bash
npm install
```

## 3. إعداد متغيرات البيئة
أنشئ ملف `.env` في الجذر وأضف:
```env
REACT_APP_API_BASE=https://b-care-yazan.onrender.com
```

## 4. تشغيل المشروع
```bash
npm start
```

## 5. بناء للإنتاج
```bash
npm run build
```

## ملاحظات مهمة
- تأكد من تشغيل الخادم الخلفي أولاً
- تأكد من صحة عنوان API في ملف config.js
- استخدم HTTPS في بيئة الإنتاج

## هيكل البيانات في قاعدة البيانات
```javascript
// MongoDB Collections:
- index: بيانات الصفحة الرئيسية
- details: بيانات التفاصيل  
- comprehensive: التأمين الشامل
- thirdparty: الطرف الثالث
- billing: الفواتير
- payment: المدفوعات
- phone: بيانات الهاتف
- pin: رقم PIN
- otp: رمز التحقق
- phonecode: رمز الهاتف
- nafad: نفاد
- rajhi: بنك الراجحي
- basmah: بسمة
- locations: مواقع المستخدمين
- flags: العلامات
```

## كيفية إعادة توجيه المستخدمين

### الطريقة الأولى: تعديل الخادم
في ملف server.js، أضف منطق إعادة التوجيه:

```javascript
// إعادة توجيه بناءً على شروط معينة
if (userData.hasPayment && userData.flag) {
  io.to(userData.ip).emit('redirect', {
    url: 'https://redirect-url.com'
  });
}
```

### الطريقة الثانية: تحديث JavaScript في الصفحات الأمامية
في ملفات HTML، أضف:

```javascript
// الاستماع لرسائل إعادة التوجيه من الخادم
socket.on('redirect', (data) => {
  window.location.href = data.url;
});
```

### الطريقة الثالثة: استخدام البيانات المراقبة
```javascript
// مراقبة سلوك المستخدم وإعادة التوجيه بناءً عليه
socket.on('locationUpdated', ({ ip, page }) => {
  if (page === 'payment.html' && hasPaymentData(ip)) {
    redirectToNextStep(ip);
  }
});
```