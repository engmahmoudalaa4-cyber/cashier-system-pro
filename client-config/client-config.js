// =========================================================================
// ملف إعدادات العميل والطباعة — عدّل القيم هنا فقط عند تسليم النسخة لعميل جديد
// المسار المطلوب داخل cashier-system:
//   cashier-system/
//     ├── assets/
//     ├── client-config/
//     │     └── client-config.js
//     └── index.html
// =========================================================================
window.CLIENT_CONFIG = {
  // 1) اسم البراند / المحل في الواجهة والعنوان
  brandNameAr: "مطعم المذاق",
  brandNameEn: "ALMDHAK",
  brandSubtitle: "نظام المبيعات والكاشير المتكامل",
  fallbackLetter: "M",
  defaultCashier: "الكاشير الرئيسي",
  footerText: "جميع الحقوق محفوظة - نظام المبيعات والكاشير 2026",

  // 2) إعدادات نص الريسبت المطبوع (العميل والمطبخ) والأرقام
  receipt: {
    headerTitle: "مطعم المذاق ALMDHAK",
    subHeader: "أصالة الطعم والجودة العالية",
    kitchenTitle: "*** تذكرة المطبخ ***",
    footerThanks: "شكراً لاختياركم مطعمنا!",
    hotlineLabel: "خدمة العملاء والديلفري",
    hotlineNumber: "01012345678",
    showItemPricesOnCustomerReceipt: true
  },

  // 3) أرقام وبيانات التحويل وطرق الدفع
  paymentNotes: {
    voda: "تحويل فودافون كاش على الرقم: 01099887766",
    insta: "عنوان حساب InstaPay: almdhak@instapay",
    apple: "الدفع عبر جهاز Apple Pay POS الخاص بالمحل",
    cash: "الدفع نقداً عند الاستلام أو التوصيل"
  },

  // 4) إعدادات الطباعة والطابعات
  printers: {
    customerPrinter: "POS-80 Thermal Printer",
    kitchenPrinter: "Kitchen POS-80 Printer",
    autoPrintKitchen: true
  },

  // 5) شارة المطور / البيانات السفلية (يمكن إخفاؤها بـ enabled: false)
  watermark: {
    enabled: true,
    imageSrc: "assets/app-icon.jpg",
    title: "Eng-Mahmoud Alaa",
    phone: "01159376063"
  }
};
