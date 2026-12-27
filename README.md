# Mr Manager CRM — Landing Page & App Downloads

الصفحة التعريفية ومركز تحميل تطبيقات نظام **Mr Manager CRM** لإدارة المبيعات الميدانية.

- **لوحة تحكم الويب:** https://admin.mr-manager.site
- **رابط GitHub Pages:** https://mxge25.github.io/CRM-MANAGER/
- **إصدارات تطبيقات Android (APK):**
  - `mr-manager-sales.apk` (`com.salescrm.crm_mobile`) — تطبيق المندوب الأوفلاين
  - `mr-manager-admin.apk` (`com.salescrm.crm_dashboard`) — تطبيق الإدارة والمهندس

## صفحات التحميل

- المندوب: https://mxge25.github.io/CRM-MANAGER/sales/ (`mr-manager-sales.apk`)
- الإدارة والفريق (SpaceStack OS): https://mxge25.github.io/CRM-MANAGER/os/ (`spacestack-os.apk`)

الروابط كلها بتشاور على `releases/latest`، فأي إصدار جديد لازم يترفع فيه الملفات التلاتة: `mr-manager-sales.apk` و`mr-manager-admin.apk` (للروابط القديمة) و`spacestack-os.apk`.

## ربط النطاق الرئيسي `mr-manager.site`

1. من إعدادات DNS في مسجل الدومين، أضف سجلات `A` التالية للنطاق الجذري `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
2. وأضف سجل `CNAME` لـ `www` يشير إلى `mxge25.github.io`.
3. في **Settings → Pages → Custom domain** اكتب `mr-manager.site` واضغط **Save** ثم فعّل **Enforce HTTPS**.
