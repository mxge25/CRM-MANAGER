(() => {
  const translations = {
    ar: {
      pageTitle: 'Mr Manager CRM — نظام إدارة فريق المبيعات الميداني',
      brandSub: 'إدارة المبيعات الميدانية',
      navShowcase: 'جولة في النظام',
      navFeatures: 'المميزات',
      navHow: 'كيف يعمل',
      navDownload: 'التحميل',
      navCta: 'دخول لوحة التحكم',
      heroBadge: 'نظام إدارة المبيعات الميدانية — أونلاين وأوفلاين',
      heroTitle: 'أدِر فريق مبيعاتك الميداني.. <span class="text-gradient">لحظة بلحظة</span>',
      heroLead: 'منظومة متكاملة تربط المندوب في الميدان بالمهندس والإدارة في المكتب: تسجيل الزيارات والعملاء بدون إنترنت، تتبع حي على خرائط مصر، بطاقة عميل موحّدة، ومحادثات فريق فورية.',
      heroCtaDownload: 'تحميل التطبيقات',
      heroCtaDashboard: 'فتح لوحة التحكم',
      pillOffline: 'عمل أوفلاين 100%',
      pillGps: 'تتبع GPS وخرائط مصر',
      pillChat: 'بطاقة عميل موحّدة وشات فريق',
      mockNavOverview: 'نظرة عامة',
      mockNavVisits: 'الزيارات',
      mockNavGps: 'تتبع GPS',
      mockNavTeam: 'الفريق',
      mockNavProfile: 'البروفايل',
      mockKpiVisits: 'زيارات اليوم',
      mockKpiActive: 'مندوبون متصلون',
      mockKpiOpps: 'فرص مفتوحة',
      mockMapTitle: 'خريطة الميدان — القاهرة والجيزة',
      mockMapHybrid: 'هجينة أونلاين/أوفلاين',
      mockPin1: 'أحمد · المعادي',
      mockPin2: 'كريم · مدينة نصر',
      mockPin3: 'محمود · الشيخ زايد',
      mockClientAvatar: 'ش',
      mockClientName: 'شركة النور للتوريدات',
      mockClientMeta: 'فرصة بيع · عرض سعر مبدئي',
      mockStatusHot: 'مهتم جداً',
      phoneAppTitle: 'المندوب الميداني',
      phoneSynced: 'تمت المزامنة',
      phoneCardTitle: 'بطاقة العميل',
      phoneCardFollow: 'متابعة 12س',
      phoneCardSub: '3 زيارات مسجلة · 0100••••281',
      actCall: 'اتصال',
      actWa: 'واتساب',
      actChat: 'شات المهندس',
      phoneRemTitle: 'تذكير موعد قادم',
      phoneRemTime: 'بعد ساعة واحدة · تأكيد التعاقد',
      showcaseEyebrow: 'ثلاث واجهات مترابطة',
      showcaseTitle: 'منظومة واحدة.. ثلاث تجارب متكاملة',
      showcaseDesc: 'سواء كنت في الميدان بدون شبكة أو تدير الفريق من المكتب أو من هاتفك، كل بياناتك ومحادثاتك متزامنة في نفس اللحظة.',
      tabSales: 'تطبيق المندوب',
      tabAdmin: 'تطبيق الإدارة والمهندس',
      tabWeb: 'لوحة تحكم الويب',
      salesPanelTitle: 'رفيق المندوب في كل زيارة ميدانية',
      salesPanelDesc: 'مصمم للعمل السريع في الشارع والمناطق ضعيفة الشبكة. يحفظ العميل والزيارة والمرفقات محلياً ويرسلها تلقائياً عند عودة الإنترنت.',
      salesBullet1: 'تسجيل العملاء والملاحظات الصوتية والصور أوفلاين بالكامل عبر SQLite',
      salesBullet2: 'تذكيرات محلية تلقائية قبل الموعد بـ 24 ساعة و12 ساعة وساعة واحدة',
      salesBullet3: 'خريطة مصر هجينة تعمل أوفلاين وأونلاين مع تحديد موقع الزيارة بدقة',
      salesBullet4: 'دردشة خاصة مع المهندس المسؤول بضغطة زر أو فتح اتصال وواتساب مباشرة',
      goDownload: 'انتقل للتحميل',
      stageOfflineReady: 'جاهز أوفلاين',
      stageVisit1Title: 'مؤسسة الأمل التجارية',
      stageVisit1Sub: 'مرفق صوتي (0:42) · 2 صورة موقع',
      stageVisit1Sync: 'تم الحفظ محلياً وجاري المزامنة...',
      stageChatIn: 'م. طارق: ممتاز، ابعتله عرض باقة الشركات',
      stageChatOut: 'تمام يا هندسة، حطيت الموعد بكره 2م',
      adminPanelTitle: 'قوة الإدارة والمهندس من هاتفك الأندرويد',
      adminPanelDesc: 'تابع الزيارات، راجع بطاقة العميل الموحّدة وفرص البيع، ووجّه المندوبين في دردشة خاصة مع سجل مراجعة شفاف من أي مكان.',
      adminBullet1: 'بطاقة عميل موحّدة تجمع كل سجلات نفس الرقم مع فرصة البيع والخطوة الجاية',
      adminBullet2: 'دردشة فريق خاصة لكل عميل مع تمييز الرسائل المعدّلة وسجل المحذوف للمدير',
      adminBullet3: 'إدارة المنتجات وحالات المتابعة وبيانات التواصل وأرقام المهندسين',
      adminBullet4: 'إشعارات فورية واستعراض مسارات الفريق بدون الحاجة للكمبيوتر',
      stageAdminRole: 'حساب المهندس',
      stageUnifiedCard: 'بطاقة موحدة',
      stageOppTitle: 'مجمع الفتح الصناعي',
      stageOppStage: 'مرحلة التفاوض',
      stageOppNext: 'الخطوة الجاية: زيارة معاينة فنية الخميس',
      stageAdminMsg1: 'تم تعديل الموعد للساعة 4 مساءً <em class="edited-tag">(معدلة)</em>',
      stageAdminMsg2: 'رسالة محذوفة من المندوب (ظاهرة للمراجعة)',
      webPanelTitle: 'مركز قيادة متكامل على المتصفح',
      webPanelDesc: 'واجهة ويب سريعة على Chrome وأجهزة المكتب لمتابعة الأداء لحظياً عبر WebSocket، وإدارة حسابات الفريق، وخريطة الـ GPS الحية.',
      webBullet1: 'متابعة الخريطة الحية ونقاط تواجد المندوبين وتقارير الزيارات بالوقت الفعلي',
      webBullet2: 'إدارة كاملة لحسابات المندوبين والمهندسين وصلاحيات الدخول',
      webBullet3: 'ربط أرقام المهندسين في البروفايل لتوجيه دردشات الفريق بسهولة',
      webBullet4: 'يعمل مباشرة عبر HTTPS محمي على خادمك الخاص بدون تثبيت إضافي',
      openWebNow: 'فتح لوحة التحكم الآن',
      webStat1Label: 'معدل إغلاق الزيارات',
      webStat2Label: 'تحديث WebSocket',
      webStat2Val: 'متصل الآن',
      featEyebrow: 'قدرات حقيقية',
      featTitle: 'مصمم للعمل الميداني الحقيقي',
      featDesc: 'كل ميزة مبنية لحل تحدي فعلي يواجه فرق المبيعات والهندسة على الأرض.',
      bento1Tag: 'Offline-First',
      bento1Title: 'العمل الأوفلاين الذكي والمزامنة التلقائية',
      bento1Desc: 'لا تفقد أي عميل أو زيارة بسبب انقطاع الشبكة. يُحفظ كل سجل ومرفق في قاعدة بيانات محلية على الهاتف وتتم المزامنة صامتة فور عودة الاتصال.',
      syncLocal: 'حفظ محلي SQLite',
      syncServer: 'مزامنة VPS فورية',
      bento2Title: 'خرائط مصر الهجينة وتتبع GPS',
      bento2Desc: 'رصد دقيق لمواقع الزيارات وتحركات الفريق على خرائط سريعة تدعم وضع الأوفلاين والأونلاين مع PostGIS.',
      bento3Title: 'بطاقة العميل الموحّدة وفرص البيع',
      bento3Desc: 'تجمع كل زيارات نفس رقم العميل للمندوب المسجّل في ملف واحد يعرض فرصة البيع والخطوة القادمة بوضوح.',
      bento4Tag: 'Team Chat',
      bento4Title: 'دردشة فريق خاصة وشفافة',
      bento4Desc: 'قناة تواصل مباشرة بين المندوب والمهندس مع أزرار اتصال وواتساب سريعة، وتمييز الرسائل المعدّلة، وإبقاء رسالة المندوب المحذوفة ظاهرة للإدارة للمراجعة.',
      bentoCallBtn: 'اتصال مباشر',
      bentoWaBtn: 'فتح واتساب',
      bentoEditTag: 'علامة تعديل',
      bentoAuditTag: 'سجل مراجعة الإدارة',
      bento5Title: 'تذكيرات متابعة ذكية',
      bento5Desc: 'جدولة تنبيهات محلية تلقائية على هاتف المندوب قبل كل موعد بـ 24 ساعة و12 ساعة وساعة واحدة لضمان عدم ضياع أي متابعة.',
      bento6Title: 'استضافة خاصة وآمنة',
      bento6Desc: 'بيانات شركتك وعملائك محفوظة بالكامل على خادمك الخاص (Fastify + PostgreSQL + HTTPS) بعيداً عن أي قيود خارجية.',
      howEyebrow: 'البداية في دقائق',
      howTitle: 'كيف تبدأ العمل على النظام؟',
      step1Title: 'حمّل التطبيق أو افتح الداشبورد',
      step1Desc: 'نزّل تطبيق المندوب أو تطبيق الإدارة للأندرويد من الأسفل، أو ادخل مباشرة على لوحة تحكم الويب من Chrome.',
      step2Title: 'سجّل الدخول وابدأ فوراً',
      step2Desc: 'استخدم بيانات حسابك المنشأة من لوحة الإدارة؛ وسيبدأ التطبيق بالمزامنة وجدولة التنبيهات تلقائياً.',
      step3Title: 'تابع الفريق وتواصل لحظياً',
      step3Desc: 'تصل الزيارات والملاحظات والخريطة إلى الإدارة فورياً عبر WebSocket مع تواصل مستمر عبر دردشة الفريق.',
      dlEyebrow: 'روابط التحميل المباشرة',
      dlTitle: 'مركز التحميل والوصول السريع',
      dlDesc: 'اختر النسخة المناسبة لدورك في الفريق. ملفات الأندرويد بصيغة APK جاهزة للتثبيت المباشر، ولوحة الويب تعمل فوراً من أي متصفح.',
      dlSalesTitle: 'تطبيق المندوب (Android)',
      dlSalesF1: 'تسجيل العملاء والزيارات أوفلاين 100%',
      dlSalesF2: 'خرائط مصر الهجينة وتحديد الموقع',
      dlSalesF3: 'تنبيهات المواعيد 24 / 12 / 1 ساعة',
      dlSalesF4: 'شات مباشر مع المهندس واتصال وواتساب',
      dlSalesF5: 'جديد: حفظ مرحلة البيع و«تم التعاقد» من بطاقة العميل',
      dlSalesBtn: 'تحميل APK المندوب',
      dlAdminTitle: 'تطبيق الإدارة والمهندس (Android)',
      dlAdminF1: 'متابعة المندوبين والزيارات من الموبايل',
      dlAdminF2: 'بطاقة العميل الموحّدة وفرص البيع',
      dlAdminF3: 'إدارة المنتجات والحالات والفريق',
      dlAdminF4: 'دردشة فريق مع سجل المراجعة للمدير',
      dlAdminF5: 'جديد: استقبال عملاء الموقع وتوزيعهم على المندوبين',
      dlAdminBtn: 'تحميل APK الإدارة',
      dlWebMeta: 'Chrome / أي متصفح',
      dlWebTitle: 'لوحة تحكم الويب',
      dlWebF1: 'شاشة كاملة للتحليلات والخريطة الحية',
      dlWebF2: 'إدارة المستخدمين وأرقام المهندسين',
      dlWebF3: 'تحديثات لحظية فورية عبر WebSocket',
      dlWebF4: 'تعمل مباشرة بدون تحميل أو تثبيت',
      dlWebBtn: 'فتح لوحة التحكم الآن',
      installGuideTitle: 'دليل التثبيت السريع على أندرويد (3 خطوات)',
      inst1Title: 'حمّل ملف الـ APK المناسب',
      inst1Desc: 'اختر «تطبيق المندوب» لفريق المبيعات الميداني، أو «تطبيق الإدارة» لحساب المهندس والمدير.',
      inst2Title: 'اسمح بالتثبيت على أندرويد',
      inst2Desc: 'عند فتح الملف، وافق على خيار «السماح من هذا المصدر» إذا طلب النظام ذلك ثم اضغط تثبيت. لو عندك نسخة قديمة، ثبّت الجديدة فوقها من غير ما تمسحها عشان بياناتك تفضل موجودة.',
      inst3Title: 'سجّل الدخول وابدأ العمل',
      inst3Desc: 'أدخل اسم المستخدم وكلمة المرور المنشأة من لوحة التحكم، وفعّل أذونات الموقع والإشعارات.',
      footerTag: 'نظام إدارة المبيعات الميدانية — مصمم للعمل المتواصل.',
      footerCopy: '© 2026 Mr Manager CRM. جميع الحقوق محفوظة.'
    },
    en: {
      pageTitle: 'Mr Manager CRM — Field Sales Management System',
      brandSub: 'Field Sales Management',
      navShowcase: 'System Tour',
      navFeatures: 'Features',
      navHow: 'How It Works',
      navDownload: 'Downloads',
      navCta: 'Open Dashboard',
      heroBadge: 'Field Sales CRM — Online & Offline',
      heroTitle: 'Manage Your Field Sales Team.. <span class="text-gradient">Real-Time</span>',
      heroLead: 'An integrated platform connecting field reps with engineers and management: 100% offline client & visit logging, live Egypt GPS maps, unified customer cards, and private team chat.',
      heroCtaDownload: 'Download Apps',
      heroCtaDashboard: 'Open Web Dashboard',
      pillOffline: '100% Offline-First',
      pillGps: 'Live GPS & Egypt Maps',
      pillChat: 'Unified Card & Team Chat',
      mockNavOverview: 'Overview',
      mockNavVisits: 'Visits',
      mockNavGps: 'GPS Tracking',
      mockNavTeam: 'Team',
      mockNavProfile: 'Profile',
      mockKpiVisits: 'Today Visits',
      mockKpiActive: 'Active Reps',
      mockKpiOpps: 'Open Deals',
      mockMapTitle: 'Field Map — Cairo & Giza',
      mockMapHybrid: 'Hybrid Online/Offline',
      mockPin1: 'Ahmed · Maadi',
      mockPin2: 'Karim · Nasr City',
      mockPin3: 'Mahmoud · Zayed',
      mockClientAvatar: 'N',
      mockClientName: 'Al-Nour Supplies Co.',
      mockClientMeta: 'Sales Opportunity · Initial Quote',
      mockStatusHot: 'Very Interested',
      phoneAppTitle: 'Field Sales App',
      phoneSynced: 'Synced',
      phoneCardTitle: 'Customer Card',
      phoneCardFollow: 'Follow-up 12h',
      phoneCardSub: '3 logged visits · 0100••••281',
      actCall: 'Call',
      actWa: 'WhatsApp',
      actChat: 'Engineer Chat',
      phoneRemTitle: 'Upcoming Reminder',
      phoneRemTime: 'In 1 hour · Contract Confirmation',
      showcaseEyebrow: 'Three Connected Experiences',
      showcaseTitle: 'One Platform.. Three Dedicated Apps',
      showcaseDesc: 'Whether working offline on the road, managing from Android, or monitoring from Chrome, all visits and chats stay synced in real time.',
      tabSales: 'Sales Rep App',
      tabAdmin: 'Admin & Engineer App',
      tabWeb: 'Web Dashboard',
      salesPanelTitle: 'Built for Reps on Every Field Visit',
      salesPanelDesc: 'Engineered for fast capture in low-connectivity areas. Saves clients, visits, voice notes, and photos locally and syncs automatically.',
      salesBullet1: '100% offline client, voice note, and photo capture powered by local SQLite',
      salesBullet2: 'Automatic local reminders scheduled 24h, 12h, and 1h before each meeting',
      salesBullet3: 'Hybrid Egypt map supporting both offline tiles and live GPS pinpointing',
      salesBullet4: 'Direct private chat with the assigned engineer plus 1-tap Call & WhatsApp',
      goDownload: 'Go to Downloads',
      stageOfflineReady: 'Offline Ready',
      stageVisit1Title: 'Al-Amal Trading Est.',
      stageVisit1Sub: 'Voice note (0:42) · 2 site photos',
      stageVisit1Sync: 'Saved locally & syncing automatically...',
      stageChatIn: 'Eng. Tarek: Great, send them the enterprise offer',
      stageChatOut: 'Done Engineer, scheduled tomorrow at 2 PM',
      adminPanelTitle: 'Full Admin & Engineer Power on Android',
      adminPanelDesc: 'Monitor field visits, inspect unified customer opportunity cards, and guide sales reps through private audited chat anywhere.',
      adminBullet1: 'Unified customer card grouping all phone records with opportunity & next step',
      adminBullet2: 'Private client team chat showing edited tags and audit view of deleted rep messages',
      adminBullet3: 'Manage products, follow-up statuses, company profile, and engineer contacts',
      adminBullet4: 'Instant push notifications and live team visibility right from your phone',
      stageAdminRole: 'Engineer Account',
      stageUnifiedCard: 'Unified Card',
      stageOppTitle: 'Al-Fath Industrial Complex',
      stageOppStage: 'Negotiation',
      stageOppNext: 'Next step: Technical site inspection Thursday',
      stageAdminMsg1: 'Meeting updated to 4:00 PM <em class="edited-tag">(edited)</em>',
      stageAdminMsg2: 'Deleted rep message (preserved for admin audit)',
      webPanelTitle: 'Complete Command Center on Your Browser',
      webPanelDesc: 'Fast browser dashboard for Chrome and desktop teams with live WebSocket telemetry, user management, and real-time GPS tracking.',
      webBullet1: 'Live field map tracking, rep locations, and real-time visit analytics',
      webBullet2: 'Full team account administration and role-based access control',
      webBullet3: 'Link engineer phone numbers to admin accounts for seamless team chat',
      webBullet4: 'Runs over secured HTTPS directly on your private VPS',
      openWebNow: 'Open Web Dashboard',
      webStat1Label: 'Visit Closure Rate',
      webStat2Label: 'WebSocket Feed',
      webStat2Val: 'Connected',
      featEyebrow: 'Field-Proven Capabilities',
      featTitle: 'Built for Real Field Operations',
      featDesc: 'Every module solves a practical challenge faced by field sales teams and technical supervisors.',
      bento1Tag: 'Offline-First',
      bento1Title: 'Smart Offline Mode & Silent Sync',
      bento1Desc: 'Never lose a lead to weak signal. Records and attachments queue safely on the device and sync automatically once back online.',
      syncLocal: 'Local SQLite Queue',
      syncServer: 'Instant VPS Sync',
      bento2Title: 'Hybrid Egypt Maps & GPS Tracking',
      bento2Desc: 'Accurate visit geolocation and team tracking over fast maps with PostGIS backend support.',
      bento3Title: 'Unified Customer Card & Opportunities',
      bento3Desc: 'Groups every visit tied to a customer phone number for the rep, highlighting the active deal and next step.',
      bento4Tag: 'Team Chat',
      bento4Title: 'Private & Transparent Team Chat',
      bento4Desc: 'Direct rep-to-engineer channel with quick Call/WhatsApp actions, edited indicators, and admin audit visibility for deleted rep messages.',
      bentoCallBtn: 'Direct Call',
      bentoWaBtn: 'WhatsApp',
      bentoEditTag: 'Edited Badge',
      bentoAuditTag: 'Admin Audit Trail',
      bento5Title: 'Smart Follow-Up Reminders',
      bento5Desc: 'On-device notifications triggered 24h, 12h, and 1h ahead of every scheduled visit so no follow-up slips.',
      bento6Title: 'Private Self-Hosted Security',
      bento6Desc: 'Your data stays 100% on your own server (Fastify + PostgreSQL + HTTPS) with full ownership and zero third-party lock-in.',
      howEyebrow: 'Ready in Minutes',
      howTitle: 'How to Get Started',
      step1Title: 'Download the App or Open Web',
      step1Desc: 'Grab the Sales Rep or Admin Android APK below, or open the Web Dashboard right in Chrome.',
      step2Title: 'Sign In & Start Working',
      step2Desc: 'Log in with the credentials created by your admin; offline storage and reminders initialize automatically.',
      step3Title: 'Track & Collaborate Live',
      step3Desc: 'Visits, notes, and locations flow live via WebSocket while reps and engineers coordinate via team chat.',
      dlEyebrow: 'Direct Access & Downloads',
      dlTitle: 'Download & Quick Access Hub',
      dlDesc: 'Choose the right build for your role. Android APKs are ready for direct installation, and the Web Dashboard runs in any modern browser.',
      dlSalesTitle: 'Sales Rep App (Android)',
      dlSalesF1: '100% offline client & visit logging',
      dlSalesF2: 'Hybrid Egypt offline & online map',
      dlSalesF3: 'Smart 24h / 12h / 1h reminders',
      dlSalesF4: 'Engineer chat, Call & WhatsApp links',
      dlSalesF5: 'New: save the deal stage, including won, from the customer card',
      dlSalesBtn: 'Download Sales APK',
      dlAdminTitle: 'Admin & Engineer App (Android)',
      dlAdminF1: 'Manage reps & visits on Android',
      dlAdminF2: 'Unified customer cards & deals',
      dlAdminF3: 'Products, statuses & team setup',
      dlAdminF4: 'Team chat with admin audit log',
      dlAdminF5: 'New: receive website leads and assign them to reps',
      dlAdminBtn: 'Download Admin APK',
      dlWebMeta: 'Chrome / Any Browser',
      dlWebTitle: 'Web Dashboard',
      dlWebF1: 'Full-screen analytics & live map',
      dlWebF2: 'Manage users & engineer directory',
      dlWebF3: 'Real-time updates via WebSocket',
      dlWebF4: 'Instant access with no install',
      dlWebBtn: 'Open Web Dashboard',
      installGuideTitle: 'Quick Android Installation Guide (3 Steps)',
      inst1Title: 'Download the matching APK',
      inst1Desc: 'Pick "Sales Rep App" for field reps, or "Admin & Engineer App" for managers.',
      inst2Title: 'Allow installation on Android',
      inst2Desc: 'Open the downloaded file, allow "Install from this source" if prompted, and tap Install. If you have an older version, install over it without removing it, so your data stays.',
      inst3Title: 'Sign in and enable permissions',
      inst3Desc: 'Log in using the account provided by your admin and grant Location & Notification permissions.',
      footerTag: 'Field Sales Management System — Built for continuous field execution.',
      footerCopy: '© 2026 Mr Manager CRM. All rights reserved.'
    }
  };

  let currentLang = 'ar';

  const langToggle = document.getElementById('langToggle');
  const langToggleLabel = document.getElementById('langToggleLabel');

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;
    if (langToggleLabel) {
      langToggleLabel.textContent = lang === 'ar' ? 'EN' : 'AR';
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || dict[key] === undefined) return;
      if (key === 'heroTitle' || key === 'stageAdminMsg1') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
    });
  }

  // Role Showcase Tabs
  const roleTabs = document.querySelectorAll('[data-role-tab]');
  const rolePanels = document.querySelectorAll('[data-role-panel]');

  roleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-role-tab');
      roleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      rolePanels.forEach((panel) => {
        const match = panel.getAttribute('data-role-panel') === target;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

  // Android Install Accordion
  const installToggle = document.getElementById('installToggle');
  const installGuide = document.getElementById('installGuide');
  if (installToggle && installGuide) {
    installToggle.addEventListener('click', () => {
      const expanded = installToggle.getAttribute('aria-expanded') === 'true';
      installToggle.setAttribute('aria-expanded', String(!expanded));
      installGuide.hidden = expanded;
    });
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.hidden = expanded;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Sticky Navbar Shadow on Scroll
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
