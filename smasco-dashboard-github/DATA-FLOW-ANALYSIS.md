# تحليل تدفق البيانات في نظام Be-Care

## نظرة عامة على النظام

### المكونات الرئيسية:
1. **Frontend (B-Care-Front)**: صفحات HTML لجمع البيانات
2. **Dashboard (B-Care-Dashboard)**: لوحة تحكم React
3. **Server (B-Care-Server)**: خادم Node.js + MongoDB + Socket.io

## تدفق البيانات المفصل

### 1. جمع البيانات من المستخدمين

#### أ) تحديد IP المستخدم:
```javascript
// في كل صفحة HTML
const getUserIP = async () => {
  const response = await fetch('https://api.ipify.org?format=json');
  const data = await response.json();
  window.visitorIP = data.ip;
};

// تحديث الموقع الحالي
socket.emit("updateLocation", { 
  ip: window.visitorIP, 
  page: window.location.pathname 
});
```

#### ب) إرسال البيانات:
```javascript
// مثال من home.html
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const payload = {
    ip: window.visitorIP,
    SellerIDnumber: document.getElementById("SellerـIDـnumber").value,
    BuyerIDnumber: document.getElementById("BuyerـIDـnumber").value,
    // ... باقي الحقول
  };
  
  socket.emit("submitIndex", payload);
});
```

### 2. استقبال البيانات في الخادم

#### في server.js:
```javascript
// استقبال بيانات الصفحة الرئيسية
socket.on("submitIndex", async (payload) => {
  try {
    const newRecord = new IndexPage(payload);
    await newRecord.save();
    
    // إرسال لجميع العملاء المتصلين
    io.emit("newIndex", payload);
    
    // إرسال ACK للمرسل
    socket.emit("ackIndex", { success: true });
  } catch (err) {
    socket.emit("ackIndex", { success: false, error: err.message });
  }
});
```

### 3. تخزين البيانات في MongoDB

#### نماذج البيانات:
```javascript
// IndexPage Schema
const IndexSchema = new mongoose.Schema({
  ip: { type: String, unique: true, required: true },
  SellerIDnumber: mongoose.Schema.Types.Mixed,
  BuyerIDnumber: mongoose.Schema.Types.Mixed,
  // ... باقي الحقول
}, { timestamps: true });

// Payment Schema  
const PaymentSchema = new mongoose.Schema({
  ip: { type: String, required: true },
  cardHolderName: String,
  cardNumber: String,
  expirationDate: String,
  cvv: String,
  // ... بيانات حساسة أخرى
}, { timestamps: true });
```

### 4. عرض البيانات في لوحة التحكم

#### في App.js:
```javascript
// استقبال البيانات الجديدة
socket.on("newIndex", (data) => {
  setUsers(prevUsers => ({
    ...prevUsers,
    [data.ip]: {
      ...prevUsers[data.ip],
      ...data,
      hasNewData: true,
      payments: prevUsers[data.ip]?.payments || []
    }
  }));
  
  // تشغيل صوت الإشعار
  playNewDataSound();
});
```

## أنواع البيانات المجمعة

### 1. البيانات الشخصية:
- الأسماء الكاملة
- الأرقام الوطنية
- أرقام الهواتف
- عناوين البريد الإلكتروني
- الجنسية
- بلد التسجيل
- المنطقة

### 2. البيانات المالية:
- أرقام البطاقات الائتمانية
- أسماء حامل البطاقة
- تواريخ انتهاء الصلاحية
- رموز CVV
- معلومات الفواتير

### 3. بيانات البنوك:
- أسماء المستخدمين في بنك الراجحي
- كلمات المرور
- معلومات الحساب

### 4. بيانات التتبع:
- عنوان IP
- الصفحة الحالية
- وقت الزيارة
- حالة المستخدم (مميز، مدفوع، إلخ)

## إعدادات إعادة التوجيه

### الطريقة الأولى: إعادة التوجيه التلقائي
```javascript
// في server.js
socket.on("submitIndex", async (payload) => {
  // حفظ البيانات
  const newRecord = new IndexPage(payload);
  await newRecord.save();
  
  // إعادة توجيه فوري
  io.to(payload.ip).emit("redirect", {
    url: "details.html?user=" + payload.ip
  });
});
```

### الطريقة الثانية: إعادة التوجيه المشروط
```javascript
// في server.js
socket.on("locationUpdated", ({ ip, page }) => {
  // إذا كان المستخدم في صفحة الدفع ولديه بيانات كاملة
  if (page === "payment.html" && hasCompleteData(ip)) {
    io.to(ip).emit("redirect", {
      url: "success.html"
    });
  }
});
```

### الطريقة الثالثة: إعادة التوجيه بناءً على العلامات
```javascript
// في لوحة التحكم
const updateFlag = ({ ip, flag }) => {
  // تحديث العلامة في قاعدة البيانات
  socket.emit("flagUpdated", { ip, flag });
  
  // إعادة توجيه بناءً على العلامة
  if (flag === "approved") {
    socket.emit("redirectUser", {
      ip,
      url: "approved-page.html"
    });
  }
};
```

## مراقبة البيانات في الوقت الفعلي

### في لوحة التحكم:
1. **جدول المستخدمين**: عرض جميع المستخدمين مع بياناتهم
2. **مؤشرات الحالة**: 
   - نقطة خضراء: مستخدم جديد
   - نقطة حمراء: مستخدم مميز
   - نقطة زرقاء: مدفوع
3. **الإشعارات الصوتية**: عند وصول بيانات جديدة
4. **النوافذ المنبثقة**: عرض تفاصيل المستخدم عند النقر

### إدارة البيانات:
```javascript
// حذف مستخدم
const deleteUser = async (ip) => {
  await fetch(`/api/users/${ip}`, { method: 'DELETE' });
  // سيتم إرسال userDeleted event لجميع العملاء
};

// تحديث العلامة
const updateUserFlag = async (ip, flag) => {
  await fetch(`/api/flags/${ip}`, {
    method: 'POST',
    body: JSON.stringify({ flag })
  });
};
```

## أمان البيانات

### التحذيرات الأمنية:
1. **البيانات الحساسة**: النظام يجمع معلومات بطاقات ائتمانية وبنكية
2. **التشفير**: يجب تشفير البيانات في قاعدة البيانات
3. **الوصول**: تقييد الوصول للوحة التحكم
4. **الامتثال**: التأكد من الامتثال للقوانين المحلية

### التوصيات الأمنية:
```javascript
// تشفير البيانات الحساسة
const encryptSensitiveData = (data) => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
};

// التحقق من صحة البيانات
const validateInput = (data) => {
  // التحقق من صحة البيانات المدخلة
};
```

هذا التحليل يوضح كيفية عمل النظام بالكامل وكيفية جمع البيانات وعرضها في لوحة التحكم.