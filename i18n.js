const LEGAL_I18N = {
  ar: {
    dir: 'rtl',
    navPrivacy: 'سياسة الخصوصية',
    navTerms: 'شروط الاستخدام',
    navDelete: 'حذف الحساب',
    pTitle: 'Ur Chat — سياسة الخصوصية',
    tTitle: 'Ur Chat — شروط وأحكام الاستخدام',
    dTitle: 'Ur Chat — حذف الحساب والبيانات',
    sub: 'سارية المفعول: 20 ديسمبر 2026 • الإصدار 1.0.9',
    footer: '© 2026 AlphaX Project. جميع الحقوق محفوظة. • Ur Chat v1.0.9 • سارية المفعول: 20 ديسمبر 2026',
    pContact: 'التواصل الرسمي لطلبات الخصوصية والبيانات',
    tContact: 'التواصل الرسمي للدعم والاستفسارات القانونية',
    dContact: 'طلب حذف الحساب عبر البريد الإلكتروني (لغير المثبّتين للتطبيق)',
    pills: [
      ['تشفير E2EE', 'محادثات خاصة مشفّرة بالكامل'],
      ['بدون بيع بيانات', 'لا إعلانات ولا شبكات تتبّع'],
      ['حذف بمرحلتين', '30 يوماً للتراجع ثم حذف نهائي'],
      ['موقع مموّه', 'إزاحة ~220م وخيار الإخفاء الكامل'],
    ],
    privacy: [
      ['1. المقدمة ونطاق السياسة', 'تُصدر <strong>AlphaX Project</strong> («نحن») سياسة الخصوصية هذه لتوضيح كيفية جمع المعلومات واستخدامها وحمايتها عند استخدام تطبيق <strong>Ur Chat</strong> («الخدمة»). تحكم هذه السياسة بياناتك الشخصية وأذونات جهازك وخيارات التحكم المتاحة لك.'],
      ['2. البيانات التي نعالجها', 'نعتمد مبدأ تقليل البيانات ونعالج فقط المعلومات اللازمة لتشغيل الخدمة:', ['<strong>معلومات الحساب:</strong> الاسم المعروض، اسم المستخدم الفريد، البريد الإلكتروني، والصورة الشخصية (اختيارية).', '<strong>محتوى التواصل:</strong> الرسائل الخاصة (مشفّرة من طرف إلى طرف)، رسائل الغرف العامة، القصص، والوسائط التي تختار إرسالها.', '<strong>بيانات الأمان والتشغيل:</strong> رمز إشعارات الجهاز (FCM) لإيصال التنبيهات، وسجلات البلاغات والحظر لحماية المجتمع.']],
      ['3. الموقع الجغرافي (ما يُرسل وما يراه الآخرون)', 'الوصول إلى الموقع اختياري تماماً ولا يُفعَّل إلا عند منح الإذن واستخدام الاستكشاف القريب أو الخريطة أو مشاركة الموقع:', ['<strong>الأذونات:</strong> <code>ACCESS_FINE_LOCATION</code> و<code>ACCESS_COARSE_LOCATION</code>.', '<strong>ما يُرسل إلى الخادم:</strong> إحداثيات موقعك عند تفعيل الميزة لحساب المسافة وترتيب المستخدمين القريبين.', '<strong>ما يراه الآخرون:</strong> مسافة تقريبية ودبوساً مموّهاً على الخريطة (بإزاحة تقارب 220 متراً) — لا يُكشف عنوانك الدقيق أو إحداثياتك الخام، ويمكنك إخفاء موقعك فوراً من إعدادات الخصوصية.']],
      ['4. أذونات الجهاز وتحديث الإصدار 1.0.9', 'يطلب Ur Chat الأذونات الضرورية فقط عند استخدام الميزة المرتبطة بها:', ['<strong>الكاميرا (CAMERA):</strong> لمكالمات الفيديو، القصص، وتحديث الصورة الشخصية.', '<strong>الميكروفون (RECORD_AUDIO):</strong> للرسائل الصوتية ومكالمات الصوت والفيديو.', '<strong>الصور والوسائط (<code>READ_MEDIA_IMAGES</code> / <code>READ_MEDIA_VISUAL_USER_SELECTED</code>):</strong> لعرض صور معرض جهازك داخل منتقي القصص واختيار الصور ومقاطع الفيديو لمشاركتها في المحادثات أو القصص (بما في ذلك الوصول المحدود لصور محددة فقط على أندرويد 14+).', '<strong>الإشعارات (POST_NOTIFICATIONS):</strong> لتنبيهات الرسائل الجديدة والمكالمات الواردة.', '<strong>البصمة (USE_BIOMETRIC):</strong> اختيارية لقفل التطبيق محلياً فقط؛ لا تغادر بيانات البصمة جهازك.', '<strong>الشبكة:</strong> لتشغيل الاتصال بالخدمة بأمان.'], 'ملاحظة: بدءاً من الإصدار <strong>1.0.9</strong>، أُزيلت أذونات البلوتوث وحالة الهاتف ومشاركة الشاشة وإعفاء البطارية وتثبيت التطبيقات من مصادر خارجية من ملف التطبيق النهائي. قد تكون إصدارات أقدم قد احتوت على بعضها كإعدادات افتراضية لمكتبات مدمجة.'],
      ['5. التشفير وأمان البيانات', 'نحمي بياناتك وفق معايير أمان حديثة:', ['الرسائل الخاصة محمية بتشفير من طرف إلى طرف (E2EE) باستخدام <strong>X25519</strong> و<strong>AES-256-GCM</strong>، والمفاتيح الخاصة محفوظة محلياً داخل Android Keystore — <strong>ولا يمكن لـ AlphaX Project فك تشفيرها أو قراءتها</strong>.', 'جميع الاتصالات مشفّرة عبر HTTPS / TLS فقط.', 'نحن لا نبيع بياناتك الشخصية ولا نشاركها مع أي شبكات إعلانية أو جهات تتبّع.']],
      ['6. مزوّدو الخدمة والغرض الدقيق من كل SDK', 'نستخدم مزوّدي بنية تحتية موثوقين لتشغيل الميزات الأساسية فقط:', ['<strong>Supabase:</strong> المصادقة، قاعدة البيانات، تخزين الوسائط، الغرف، وحالة الهدايا ومزايا الحساب (ولا يعالج بيانات البطاقات البنكية مطلقاً؛ أي فواتير مستقبلية تتم عبر أنظمة المتجر المعتمدة مثل Google Play / App Store).', '<strong>Firebase Cloud Messaging (Google):</strong> إيصال الإشعارات الفورية للرسائل والمكالمات.', '<strong>Agora:</strong> تشغيل مكالمات الصوت والفيديو الفورية فقط أثناء الاتصال.', '<strong>GIPHY (عبر بروكسي التطبيق الآمن):</strong> جلب الصور المتحركة عند استخدامك لأيقونة GIF داخل المحادثة.', '<strong>المساعد الذكي (Ur AI):</strong> يعالج فقط الرسائل التي ترسلها مباشرةً إلى المساعد، ولا يصل أبداً إلى رسائلك الخاصة المشفّرة (E2EE).']],
      ['7. الاحتفاظ بالبيانات وحذف الحساب والنسخ الاحتياطية', 'يمكنك حذف حسابك في أي وقت من داخل التطبيق أو عبر صفحة <a href="./delete-account.html">حذف الحساب</a>:', ['<strong>خلال 30 يوماً (قابل للاسترجاع):</strong> يُسجَّل خروجك فوراً ويُخفى ملفك عن الآخرين (يظهر كـ «مستخدم غير متاح») ويُزال من الخريطة والاستكشاف. تبقى البيانات محفوظة مؤقتاً فقط لإلغاء الحذف بتسجيل الدخول مجدداً.', '<strong>بعد 30 يوماً (حذف نهائي):</strong> يُحذف ملفك وبيانات الدخول والوسائط والقصص والإعدادات نهائياً من الأنظمة النشطة ولا يمكن استرجاعها.', '<strong>النسخ الاحتياطية الآلية:</strong> تنتهي صلاحيتها وتُحذف تلقائياً خلال <strong>30 إلى 90 يوماً</strong> كحد أقصى. لا يمكن فك تشفير الرسائل المشفّرة (E2EE) من طرفنا حتى داخل النسخ الاحتياطية.', '<strong>سجلات الأمان ومنع الاحتيال:</strong> قد يُحتفظ بشكل منفصل بحد أدنى من السجلات غير القابلة للتعريف الشخصي فقط للمدة التي تلزم بها القوانين أو حماية المجتمع ومنع التحايل على الحظر.']],
      ['8. خصوصية القُصّر والتحديثات', 'تطبيق Ur Chat غير مخصّص للأطفال دون سن 13 عاماً، ولا نجمع عن قصد بيانات شخصية منهم. قد نحدّث هذه السياسة دورياً مع توحيد تاريخ السريان ورقم الإصدار في جميع الصفحات واللغات.'],
    ],
    terms: [
      ['1. قبول الشروط والأهلية', 'يمثّل استخدامك لتطبيق <strong>Ur Chat</strong> المقدّم من <strong>AlphaX Project</strong> عبر الرابط المستقل <code>terms.html</code> موافقةً قانونية على هذه الشروط وسياسة الخصوصية. يجب أن يكون عمرك 13 عاماً على الأقل (أو السن القانوني المطلوب في بلدك).'],
      ['2. أمان الحساب وحذف الحساب (فترة الـ 30 يوماً)', 'أنت مسؤول عن حماية بيانات الدخول وعن جميع الأنشطة الصادرة من حسابك. يمكنك طلب حذف الحساب عبر <strong>الإعدادات ← الحساب ← حذف الحساب</strong> أو عبر صفحة <a href="./delete-account.html">حذف الحساب</a> مع فترة سماح <strong>30 يوماً</strong> للاسترجاع، ثم حذف نهائي. بالنسبة للحسابات الموقوفة أو المخالفة، قد يُحتفظ بحد أدنى من سجلات الأمان غير القابلة للتعريف لمنع تكرار الانتهاكات والتحايل على الحظر. أبلغنا فوراً عبر <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a> عند الاشتباه بأي استخدام غير مصرّح به.'],
      ['3. المحتوى المولّد بالمستخدم (UGC) وعدم التسامح المطلق', 'نطبّق سياسة عدم تسامح مطلق تجاه المحتوى المسيء في الغرف العامة والقصص والمحادثات. يُحظر:', ['التحرش، التنمر، التهديد، أو خطاب الكراهية والتمييز.', 'المحتوى الإباحي، العنيف، غير القانوني، أو الضار بالقُصّر.', 'الاحتيال، انتحال الشخصية، السبام، أو الروابط الضارة.', 'انتهاك خصوصية الآخرين أو حقوق الملكية الفكرية.']],
      ['4. الغرف الصوتية العامة والمكالمات واستثناءات الأمان', 'تتحمّل المسؤولية الكاملة عن محتواك في الغرف الصوتية العامة، البث المباشر، القصص، والمحادثات الخاصة. يُمنع تسجيل المكالمات أو البث أو إعادة نشر محادثات وصور الآخرين دون موافقتهم الصريحة المسبقة، ويُستثنى من ذلك فقط ما يقتضيه الامتثال القانوني أو توثيق البلاغات الأمنية الجسيمة لحماية المستخدمين.'],
      ['5. العملات والهدايا الافتراضية والاسترداد وحظر المقامرة', 'جميع الهدايا، النقاط، الرتب، الإطارات، ومزايا VIP والعناصر الرقمية داخل التطبيق مخصصة للاستخدام الترفيهي فقط:', ['ليس لها أي قيمة نقدية حقيقية، وغير قابلة للتحويل أو البيع أو التداول خارج التطبيق.', '<strong>غير قابلة للاسترداد النقدي</strong> إلا بما تفرضه قواعد فوترة المتجر (Google Play / App Store) والقانون الإلزامي.', 'يُحظر الاحتيال في الشحن أو تقديم طلبات استرداد تعسفية (Chargebacks)، ويحتفظ المشروع بحق تعليق الحساب والرصيد الافتراضي عند ثبوت ذلك.', 'جميع الألعاب المصغّرة (مثل عجلة الحظ أو ألعاب الحفلات) مجانية/ترفيهية فقط، وخالية تماماً من أي قمار أو مراهنة أو تحويل جوائز إلى أموال حقيقية.']],
      ['6. الملكية الفكرية والتعويض وإجراءات إشعار الإزالة (DMCA)', 'جميع علامات وتصاميم وبرمجيات Ur Chat مملوكة حصرياً لـ <strong>AlphaX Project</strong>. تمنحنا ترخيصاً محدوداً وغير حصري وعالمياً وخالياً من الرسوم لعرض وتوصيل المحتوى المنشور في الغرف العامة والقصص ضمن نطاق تشغيل الخدمة فقط. تقرّ بعدم انتهاك حقوق الغير وتلتزم بتعويض AlphaX Project عن أي أضرار أو مطالبات ناتجة عن مخالفاتك. لتقديم بلاغ انتهاك حقوق نشر (DMCA)، أرسل بريداً إلى <a href="mailto:urchat26@gmail.com?subject=DMCA%20Takedown%20Notice">urchat26@gmail.com</a> يتضمن: (1) اسمك ومعلومات التواصل، (2) وصف العمل المحمي وإثبات الملكية، (3) رابط أو موقع المحتوى المخالف، (4) إقرار بصحة البلاغ بحسن نية.'],
      ['7. الإشراف، حظر الأجهزة، وحدود المساعد الذكي (Ur AI)', 'تحتفظ <strong>AlphaX Project</strong> بحق مراجعة البلاغات والتحذير أو الكتم أو تعليق الحساب أو حظر الجهاز عند الإساءة. تُميَّز ردود المساعد الآلي <strong>Ur AI</strong> بوضوح عن البشر؛ وهي لا تُعد تعهداً رسمياً أو استشارة طبية أو قانونية أو مالية ملزمة، كما يُحظر التلاعب بها أو إساءة استخدامها لتجاوز قواعد الأمان أو توليد محتوى ضار.'],
      ['8. إخلاء الضمانات وسقف المسؤولية والقانون الواجب التطبيق', 'تُقدَّم الخدمة «كما هي» و«حسب التوفر» دون ضمانات بعدم الانقطاع. إلى أقصى حد يسمح به القانون، لا تتحمّل <strong>AlphaX Project</strong> أي مسؤولية عن أضرار غير مباشرة أو عرضية أو تبعية، ويُحدَّد سقف المسؤولية الإجمالية المباشرة بمبلغ لا يتجاوز ما دفعه المستخدم للخدمة (إن وُجد) خلال الأشهر الستة الأخيرة. تخضع هذه الشروط لقوانين جمهورية العراق بصفتها بلد تشغيل مشروع AlphaX Project، مع حفظ حقوق المستهلك الإلزامية في بلد إقامة المستخدم، ويُفضَّل حل أي نزاع ودياً عبر <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a> قبل أي إجراء رسمي.'],
    ],
    delete: [
      ['1. الحذف المباشر من داخل التطبيق (الأسرع)', 'إذا كان التطبيق مثبتاً لديك، يمكنك حذف حسابك فوراً عبر:', ['افتح <strong>Ur Chat</strong> وانتقل إلى <strong>الملف الشخصي ← الإعدادات ← الحساب</strong>.', 'اضغط على <strong>حذف الحساب</strong> وأكّد الطلب.', 'يُسجَّل خروجك فوراً ويُخفى ملفك عن الآخرين (يظهر كـ «مستخدم غير متاح»).']],
      ['2. طلب الحذف عبر الويب أو البريد (بعد إلغاء التثبيت)', 'إذا قمت بإلغاء تثبيت التطبيق أو تعذّر عليك تسجيل الدخول، أرسل طلباً إلى <a href="mailto:urchat26@gmail.com?subject=Ur%20Chat%20-%20Account%20Deletion%20Request">urchat26@gmail.com</a> يتضمن:', ['<strong>عنوان الرسالة:</strong> Ur Chat - Account Deletion Request', '<strong>المحتوى:</strong> اسم المستخدم (@username) أو البريد الإلكتروني المسجّل في الحساب.']],
      ['3. المدة الزمنية وما يُحذف', 'مواعيد الاستجابة والحذف واضحة ومحددة:', ['<strong>زمن الرد الأولي:</strong> خلال <strong>7 أيام عمل</strong> كحد أقصى للطلبات المرسلة عبر البريد.', '<strong>فترة التراجع (30 يوماً):</strong> يمكنك إلغاء الحذف بتسجيل الدخول خلال 30 يوماً.', '<strong>الحذف النهائي:</strong> بعد 30 يوماً تُحذف بيانات الحساب والملف والوسائط والقصص والإعدادات نهائياً من الأنظمة النشطة، وتنتهي صلاحية النسخ الاحتياطية الآلية خلال <strong>30 إلى 90 يوماً</strong>.']],
    ],
  },
  en: {
    dir: 'ltr',
    navPrivacy: 'Privacy Policy',
    navTerms: 'Terms of Service',
    navDelete: 'Delete Account',
    pTitle: 'Ur Chat — Privacy Policy',
    tTitle: 'Ur Chat — Terms of Service',
    dTitle: 'Ur Chat — Account & Data Deletion',
    sub: 'Effective: December 20, 2026 • Version 1.0.9',
    footer: '© 2026 AlphaX Project. All rights reserved. • Ur Chat v1.0.9 • Effective: December 20, 2026',
    pContact: 'Official Privacy & Data Requests',
    tContact: 'Official Support & Legal Inquiries',
    dContact: 'Request Account Deletion by Email (Uninstalled Users)',
    pills: [
      ['E2EE Messaging', 'Private chats encrypted end-to-end'],
      ['No Data Selling', 'No ad networks or trackers'],
      ['2-Stage Deletion', '30-day recovery, then permanent erase'],
      ['Fuzzed Map Pins', '~220m offset & instant hide toggle'],
    ],
    privacy: [
      ['1. Overview & Scope', '<strong>AlphaX Project</strong> ("we", "our", "us") publishes this Privacy Policy to explain how information is collected, used, protected, and deleted when you use <strong>Ur Chat</strong> (the "Service").'],
      ['2. Information We Collect (Data Minimization)', 'We collect only the information needed to operate core features:', ['<strong>Account Information:</strong> Display name, unique username, email address, and optional profile photo.', '<strong>Communications Content:</strong> End-to-end encrypted direct messages, public room messages, stories, and media you choose to share.', '<strong>Safety & Technical Signals:</strong> Push notification token (FCM) for delivery, and report/block records used solely for community safety.']],
      ['3. Location Data (What Is Sent & What Others See)', 'Location access is entirely optional and active only when you enable Nearby discovery, the live map, or chat location sharing:', ['<strong>Permissions:</strong> <code>ACCESS_FINE_LOCATION</code> and <code>ACCESS_COARSE_LOCATION</code>.', '<strong>Sent to our servers:</strong> Your coordinates when you enable these features to calculate distance and display nearby users.', '<strong>Visible to others:</strong> Only an approximate distance and a privacy-fuzzed map pin (~220m offset) — never your exact address or raw GPS coordinates. Hide anytime in Privacy Settings.']],
      ['4. Device Permissions & Version 1.0.9 Update', 'Ur Chat requests permissions strictly when you use the related feature:', ['<strong>Camera (CAMERA):</strong> Video calls, stories, and avatar updates.', '<strong>Microphone (RECORD_AUDIO):</strong> Voice notes and voice/video calls.', '<strong>Photos & Media (<code>READ_MEDIA_IMAGES</code> / <code>READ_MEDIA_VISUAL_USER_SELECTED</code>):</strong> Displaying your device gallery inside the Story Gallery picker and selecting images or videos to share in chats or stories (including Android 14+ limited photo access).', '<strong>Notifications (POST_NOTIFICATIONS):</strong> New messages and incoming call alerts.', '<strong>Biometrics (USE_BIOMETRIC):</strong> Optional local app lock only; never leaves your device.', '<strong>Network:</strong> Secure connection to the Service.'], 'Version notice: Starting in <strong>1.0.9</strong>, Bluetooth, Phone State, Screen Capture, Battery Optimization Exemption, and Unknown-App Install permissions were explicitly removed from the manifest. Earlier pre-1.0.9 builds may have included some via bundled SDK defaults.'],
      ['5. Encryption & Data Security', 'We protect your data using modern security standards:', ['Direct messages use E2EE (<strong>X25519</strong> + <strong>AES-256-GCM</strong>) with private keys stored in Android Keystore — <strong>AlphaX Project cannot decrypt or read them</strong>.', 'All traffic uses HTTPS / TLS only.', 'We never sell, rent, or share personal data with advertisers or data brokers.']],
      ['6. Service Providers & Exact SDK Purpose', 'Core service providers used strictly to deliver functionality:', ['<strong>Supabase:</strong> Authentication, database, media storage, live rooms, and gift/VIP state (never processes bank card details; any store-billed purchases are handled separately by Google Play / App Store).', '<strong>Firebase Cloud Messaging (Google):</strong> Push notification delivery for messages and calls.', '<strong>Agora:</strong> Real-time voice and video calling solely during active calls.', '<strong>GIPHY (via our secure app proxy):</strong> Fetching GIFs only when you tap the GIF picker in chat.', '<strong>AI Assistant (Ur AI):</strong> Processes only messages sent directly to the assistant; it never accesses your E2EE direct messages.']],
      ['7. Data Retention, Backups & Account Deletion', 'Delete your account anytime in-app or via our <a href="./delete-account.html">Account Deletion page</a>:', ['<strong>30-day grace period (recoverable):</strong> You are signed out immediately, your profile is hidden ("User Unavailable"), and removed from Nearby and the map. Data is temporarily kept solely so you can cancel by signing back in.', '<strong>After 30 days (permanent deletion):</strong> Your profile, credentials, stored media, avatar, stories, and settings are permanently erased from active systems and cannot be recovered.', '<strong>Automated backups:</strong> Expire and rotate out automatically within <strong>30 to 90 days</strong>. E2EE direct messages remain undecryptable by us even inside backups.', '<strong>Security & anti-fraud records:</strong> Minimal non-identifying records may be retained separately only for as long as required by law or platform safety obligations.']],
      ['8. Children’s Privacy & Updates', 'Ur Chat is not directed to children under 13, and we do not knowingly collect personal data from them. Effective dates and version numbers are kept consistent across all languages and pages.'],
    ],
    terms: [
      ['1. Acceptance & Eligibility', 'By using <strong>Ur Chat</strong>, provided by <strong>AlphaX Project</strong> (hosted at standalone URL <code>terms.html</code>), you agree to these Terms of Service and our Privacy Policy. You must be at least 13 years old (or the minimum legal age in your jurisdiction).'],
      ['2. Account Security & Deletion (30-Day Grace Period)', 'You are responsible for safeguarding your login credentials and all activity under your account. You may delete your account via <strong>Settings → Account → Delete Account</strong> or our <a href="./delete-account.html">Account Deletion page</a> with a <strong>30-day grace period</strong> for recovery, followed by permanent erasure. For suspended or violating accounts, minimal non-identifying safety records may be retained to prevent repeat abuse or ban evasion. Report unauthorized access immediately to <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. User-Generated Content (UGC) & Zero Tolerance', 'We enforce strict zero tolerance for objectionable content across rooms, stories, and chats. Prohibited:', ['Harassment, bullying, threats, hate speech, or discrimination.', 'Sexually explicit, violent, illegal, or child-endangering content.', 'Fraud, impersonation, spam, phishing, or malicious links.', 'Privacy or intellectual property infringement.']],
      ['4. Public Voice Rooms, Calls & Safety Exceptions', 'You are solely responsible for content shared in public voice rooms, live streams, stories, and private chats. Recording calls, broadcasts, or redistributing others’ private messages or media without explicit consent is prohibited, except where required for legal compliance or documenting serious safety reports.'],
      ['5. Virtual Coins, Gifts, Refunds & No Gambling', 'All virtual coins, gifts, ranks, frames, VIP perks, and digital items inside Ur Chat are for entertainment only:', ['They carry no real-world monetary value and cannot be transferred, sold, or traded outside the app.', 'They are <strong>non-refundable and non-convertible to cash</strong> except where required by app store billing rules (Google Play / App Store) or mandatory law.', 'Payment fraud and unjustified chargebacks are prohibited and may result in account suspension and forfeiture of virtual balances.', 'All mini-games (such as Lucky Spin or party games) are entertainment-only with no real-money gambling, wagering, or cash-out of virtual prizes.']],
      ['6. Intellectual Property, Indemnification & DMCA Takedown', 'All Ur Chat trademarks, designs, code, and branding belong exclusively to <strong>AlphaX Project</strong>. You grant us a limited, non-exclusive, worldwide, royalty-free license to host and display public room and story content solely to operate the Service. You represent that your content does not infringe third-party rights and agree to indemnify AlphaX Project from claims arising out of your violations. To submit a copyright/DMCA takedown notice, email <a href="mailto:urchat26@gmail.com?subject=DMCA%20Takedown%20Notice">urchat26@gmail.com</a> with: (1) your contact information, (2) description and proof of ownership of the copyrighted work, (3) link/location of the infringing content, and (4) a good-faith statement of accuracy.'],
      ['7. Moderation, Device Bans & AI Assistant (Ur AI) Limits', '<strong>AlphaX Project</strong> may review reports and warn, mute, suspend, terminate accounts, or <strong>restrict abusive devices</strong>. Automated replies from <strong>Ur AI</strong> are clearly distinguished from humans, do not constitute official commitments or professional advice, and may not be manipulated or abused to bypass safety rules or generate harmful content.'],
      ['8. Disclaimers, Liability Cap & Governing Law', 'The Service is provided “AS IS” and “AS AVAILABLE” without warranties of uninterrupted operation. To the fullest extent permitted by law, <strong>AlphaX Project</strong> shall not be liable for indirect, incidental, or consequential damages, and total direct liability is capped at the amount you paid to the Service (if any) during the preceding six (6) months. These Terms are governed by the laws of the Republic of Iraq (AlphaX Project’s place of operation), without limiting mandatory consumer rights in your country of residence. Both parties agree to attempt amicable resolution via <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a> before formal claims.'],
    ],
    delete: [
      ['1. Delete Directly In-App (Fastest)', 'If Ur Chat is still installed on your device:', ['Open <strong>Ur Chat</strong> and go to <strong>Profile → Settings → Account</strong>.', 'Tap <strong>Delete Account</strong> and confirm your request.', 'You are signed out immediately and your profile is hidden ("User Unavailable").']],
      ['2. Request Deletion via Email (If Uninstalled)', 'If you uninstalled Ur Chat or cannot sign in, email <a href="mailto:urchat26@gmail.com?subject=Ur%20Chat%20-%20Account%20Deletion%20Request">urchat26@gmail.com</a> with:', ['<strong>Subject:</strong> Ur Chat - Account Deletion Request', '<strong>Details:</strong> Your registered username (@username) or email address.']],
      ['3. Processing Timeline & What Gets Deleted', 'Clear response and deletion schedule:', ['<strong>Initial response time:</strong> Within <strong>7 business days</strong> for email requests.', '<strong>30-day recovery window:</strong> Sign back in within 30 days to cancel deletion.', '<strong>Permanent removal:</strong> After 30 days, your profile, credentials, media, stories, and settings are permanently deleted from active systems. Automated backups expire within <strong>30 to 90 days</strong>.']],
    ],
  },
  tr: {
    dir: 'ltr',
    navPrivacy: 'Gizlilik Politikası',
    navTerms: 'Kullanım Koşulları',
    pTitle: 'Ur Chat — Gizlilik Politikası',
    tTitle: 'Ur Chat — Kullanım Koşulları',
    sub: 'Yürürlük: 20 Aralık 2026 • Sürüm 1.0.9',
    pContact: 'Resmi Gizlilik ve Veri Talepleri',
    tContact: 'Resmi Destek ve Yasal Sorular',
    pills: [
      ['E2EE Şifreleme', 'Uçtan uca şifreli özel sohbetler'],
      ['Veri Satışı Yok', 'Reklam ağı veya izleyici yok'],
      ['2 Aşamalı Silme', '30 gün geri alma, sonra kalıcı silme'],
      ['Bulanık Konum', '~220m sapma ve anında gizleme'],
    ],
    privacy: [
      ['1. Genel Bakış', '<strong>AlphaX Project</strong> olarak <strong>Ur Chat</strong> uygulamasında kişisel verilerinizi korumayı taahhüt ediyoruz.'],
      ['2. Topladığımız Veriler', 'Yalnızca temel özellikler için gereken minimum verileri işleriz:', ['<strong>Hesap Bilgileri:</strong> Ad, kullanıcı adı, e-posta ve isteğe bağlı profil fotoğrafı.', '<strong>İletişim İçeriği:</strong> Uçtan uca şifreli özel mesajlar, oda mesajları, hikayeler ve medya.', '<strong>Güvenlik Sinyalleri:</strong> Bildirim tokenı (FCM), rapor ve engelleme kayıtları.']],
      ['3. Konum Verileri', 'Konum erişimi tamamen isteğe bağlıdır:', ['<strong>İzinler:</strong> <code>ACCESS_FINE_LOCATION</code> ve <code>ACCESS_COARSE_LOCATION</code>.', '<strong>Sunucuya gönderilen:</strong> Mesafe hesaplamak için yalnızca özellik açıldığında koordinatlar.', '<strong>Diğerlerinin gördüğü:</strong> Yaklaşık mesafe ve ~220m kaydırılmış harita pini; tam adres asla gösterilmez.']],
      ['4. İzinler ve 1.0.9 Güncellemesi', 'Yalnızca gerekli izinler istenir:', ['<strong>Kamera / Mikrofon / Fotoğraflar:</strong> Aramalar, sesli notlar ve medya paylaşımı.', '<strong>Bildirimler:</strong> Yeni mesaj ve arama uyarıları.', '<strong>Biyometri:</strong> Yalnızca yerel uygulama kilidi; cihazdan ayrılmaz.'], 'Not: <strong>1.0.9</strong> sürümüyle Bluetooth, telefon durumu, ekran yakalama, pil muafiyeti ve bilinmeyen uygulama yükleme izinleri kaldırılmıştır.'],
      ['5. Şifreleme ve Güvenlik', 'Özel mesajlar <strong>X25519</strong> ve <strong>AES-256-GCM</strong> ile uçtan uca şifrelenir; tüm trafik HTTPS/TLS kullanır ve verileriniz satılmaz.'],
      ['6. Altyapı Sağlayıcıları', 'Yalnızca hizmeti çalıştırmak için:', ['<strong>Supabase:</strong> Kimlik doğrulama, veritabanı ve depolama.', '<strong>Firebase Cloud Messaging:</strong> Anlık bildirimler.', '<strong>Agora:</strong> Sesli ve görüntülü aramalar.']],
      ['7. Hesap Silme (30 Günlük Süreç)', '<strong>Ayarlar → Hesap → Hesabı Sil</strong> üzerinden silebilirsiniz:', ['<strong>İlk 30 gün (geri alınabilir):</strong> Oturum kapatılır, profil gizlenir (“Kullanıcı Kullanılamıyor”). Giriş yaparak iptal edebilirsiniz.', '<strong>30 gün sonra (kalıcı):</strong> Profil, medya, hikayeler ve ayarlar aktif sistemlerden kalıcı olarak silinir.']],
      ['8. Çocukların Gizliliği', 'Ur Chat 13 yaşından küçükler için tasarlanmamıştır ve bu kişilerden bilerek veri toplamaz.'],
    ],
    terms: [
      ['1. Kabul ve Uygunluk', '<strong>AlphaX Project</strong> tarafından sunulan Ur Chat’i kullanarak bu koşulları kabul etmiş olursunuz (en az 13 yaş).'],
      ['2. Hesap Güvenliği', 'Giriş bilgilerinizin gizliliğinden siz sorumlusunuz. Yetkisiz erişim için: <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. Sıfır Tolerans Politikası', 'Taciz, nefret söylemi, şiddet, müstehcen içerik, dolandırıcılık, spam ve gizlilik ihlalleri kesinlikle yasaktır.'],
      ['4. Odalar ve Aramalar', 'Paylaştığınız içerikten siz sorumlusunuz. İzinsiz kayıt veya yeniden paylaşım yasaktır.'],
      ['5. Güvenlik ve Moderasyon', 'Kullanıcıları engelleyebilir ve bildirebilirsiniz. Ekibimiz uyarı, susturma veya askıya alma uygulayabilir.'],
      ['6. Fikri Mülkiyet', 'Ur Chat markası ve yazılımı <strong>AlphaX Project</strong>’e aittir.'],
      ['7. Sorumluluk Reddi', 'Hizmet “olduğu gibi” sunulur. Bir maddenin geçersizliği diğerlerini etkilemez.'],
      ['8. Değişiklikler', 'Koşullar zamanla güncellenebilir; uygulamayı kullanmaya devam etmeniz kabul anlamına gelir.'],
    ],
  },
  ku: {
    dir: 'rtl',
    navPrivacy: 'سیاسەتی تایبەتمەندی',
    navTerms: 'مەرجەکانی بەکارهێنان',
    pTitle: 'Ur Chat — سیاسەتی تایبەتمەندی',
    tTitle: 'Ur Chat — مەرجەکانی بەکارهێنان',
    sub: 'بەرواری کاریپێکردن: 20 کانوونی یەکەم 2026 • وەشانی 1.0.9',
    pContact: 'پەیوەندی فەرمی بۆ تایبەتمەندی و داتا',
    tContact: 'پەیوەندی فەرمی بۆ پشتگیری و یاسا',
    pills: [
      ['نهێنیکردنی E2EE', 'نامەی تایبەتی بە تەواوی نهێنیکراو'],
      ['بێ فرۆشتنی داتا', 'بێ ڕیکلام و شوێنکەوتن'],
      ['سڕینەوەی ٢ قۆناغ', '٣٠ ڕۆژ بۆ گەڕاندنەوە، پاشان هەمیشەیی'],
      ['شوێنی شاردراوە', 'دووری نزیکەیی ~220م'],
    ],
    privacy: [
      ['1. پێشەکی', '<strong>AlphaX Project</strong> پابەندە بە پاراستنی تایبەتمەندی و زانیارییەکانت لە ئەپی <strong>Ur Chat</strong>.'],
      ['2. ئەو زانیارییانەی کۆیدەکەینەوە', 'تەنیا زانیارییە سەرەکییەکان کۆدەکەینەوە:', ['ناو، ناوی بەکارهێنەر، ئیمەیڵ و وێنەی پرۆفایل (ئارەزوومەندانە).', 'نامە تایبەتە نهێنیکراوەکان، نامەی ژوورەکان و چیرۆکەکان.', 'نیشانەی ئاگادارکردنەوە (FCM) و تۆماری ڕاپۆرت و بلۆک.']],
      ['3. شوێنی جوگرافی', 'شوێن بە تەواوی ئارەزوومەندانەیە و تەنیا بۆ نزیکەکان و نەخشە بەکاردێت. کەسانی تر تەنیا دووری نزیکەیی و خاڵێکی نیشاندراو بە لادانی ~220م دەبینن، نەک ناونیشانی وردت.'],
      ['4. مۆڵەتەکانی ئامێر (وەشانی 1.0.9)', 'تەنیا کامێرا، مایکرۆفۆن، وێنە، ئاگادارکردنەوە، پەنجەمۆری ناوخۆیی و ئینتەرنێت داوا دەکرێن.', null, 'لە وەشانی <strong>1.0.9</strong>ـەوە مۆڵەتی بلوتوس، دۆخی تەلەفۆن، هاوبەشکردنی شاشە، پاتری و دامەزراندنی ئەپی دەرەکی لابراون.'],
      ['5. نهێنیکردن و سەلامەتی', 'نامە تایبەتەکان بە <strong>X25519</strong> و <strong>AES-256-GCM</strong> دەپارێزرێن و داتاکانت نافرۆشرێن.'],
      ['6. خزمەتگوزارییە دەرەکییەکان', 'تەنیا Supabase، Firebase Cloud Messaging و Agora بۆ کارکردنی ئەپەکە بەکاردێن.'],
      ['7. سڕینەوەی هەژمار (٣٠ ڕۆژ)', 'لە <strong>ڕێکخستن ← هەژمار ← سڕینەوەی هەژمار</strong>:', ['لە ماوەی ٣٠ ڕۆژدا دەتوانیت بە چوونەژوورەوە بیگەڕێنیتەوە.', 'دوای ٣٠ ڕۆژ پرۆفایل و وێنە و چیرۆک و ڕێکخستنەکان بە هەمیشەیی دەسڕدرێنەوە.']],
      ['8. تایبەتمەندی منداڵان', 'ئەم ئەپە بۆ خوار ١٣ ساڵ نییە.'],
    ],
    terms: [
      ['1. قبوڵکردنی مەرجەکان', 'بەکارهێنانی Ur Chat بە واتای قبوڵکردنی مەرجەکانە (تەمەن لانیکەم ١٣ ساڵ).'],
      ['2. بەرپرسیارییەتی هەژمار', 'پاراستنی وشەی نهێنی بەرپرسیارییەتی تۆیە. پەیوەندی: <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. یاساکانی کۆمەڵگا', 'هەراسانکردن، قسەی ڕق و کینە، توندوتیژی، فێڵ، سپام و پێشێلکردنی تایبەتمەندی بە توندی قەدەغەن.'],
      ['4. ژوور و پەیوەندییەکان', 'تۆمارکردنی پەیوەندی یان بڵاوکردنەوەی وێنە و نامەی خەڵک بێ ڕەزامەندی قەدەغەیە.'],
      ['5. سەلامەتی و بەڕێوەبردن', 'دەتوانیت بلۆک و ڕاپۆرت بکەیت؛ تیمی ئێمە ڕاپۆرتەکان پێداچوونەوە دەکات.'],
      ['6. خاوەندارێتی هزری', 'هەموو مافی Ur Chat هی <strong>AlphaX Project</strong>ـە.'],
      ['7. بێبەرپرسیارییەتی', 'خزمەتگوزاری «وەک خۆی» پێشکەش دەکرێت.'],
      ['8. گۆڕانکارییەکان', 'مەرجەکان لەوانەیە بە تێپەڕبوونی کات نوێ بکرێنەوە.'],
    ],
  },
  fa: {
    dir: 'rtl',
    navPrivacy: 'سیاست حفظ حریم خصوصی',
    navTerms: 'شرایط استفاده',
    pTitle: 'Ur Chat — سیاست حفظ حریم خصوصی',
    tTitle: 'Ur Chat — شرایط استفاده',
    sub: 'تاریخ اجرا: 20 دسامبر 2026 • نسخه 1.0.9',
    pContact: 'تماس رسمی برای درخواست‌های حریم خصوصی',
    tContact: 'تماس رسمی پشتیبانی و امور حقوقی',
    pills: [
      ['رمزگذاری E2EE', 'گفتگوهای خصوصی کاملاً رمزگذاری‌شده'],
      ['بدون فروش داده', 'بدون شبکه تبلیغاتی یا ردیابی'],
      ['حذف دو مرحله‌ای', '۳۰ روز بازیابی، سپس حذف دائمی'],
      ['موقعیت محوشده', 'انحراف ~۲۲۰ متر و پنهان‌سازی فوری'],
    ],
    privacy: [
      ['1. مقدمه', '<strong>AlphaX Project</strong> متعهد به حفاظت از حریم خصوصی و داده‌های شما در برنامه <strong>Ur Chat</strong> است.'],
      ['2. اطلاعاتی که جمع‌آوری می‌کنیم', 'تنها اطلاعات ضروری برای اجرای سرویس پردازش می‌شود:', ['نام، نام کاربری، ایمیل و تصویر پروفایل (اختیاری).', 'پیام‌های خصوصی رمزگذاری‌شده، پیام‌های اتاق‌ها و استوری‌ها.', 'توکن اعلان (FCM) و سوابق گزارش و مسدودسازی.']],
      ['3. داده‌های موقعیت مکانی', 'دسترسی به موقعیت کاملاً اختیاری است و فقط برای کشف افراد نزدیک و نقشه استفاده می‌شود. کاربران دیگر فقط فاصله تقریبی و موقعیت محوشده (~۲۲۰ متر انحراف) را می‌بینند و هرگز آدرس دقیق شما نمایش داده نمی‌شود.'],
      ['4. مجوزهای دستگاه (نسخه 1.0.9)', 'فقط مجوزهای ضروری مانند دوربین، میکروفون، رسانه، اعلان‌ها، اثر انگشت محلی و اینترنت درخواست می‌شوند.', null, 'از نسخه <strong>1.0.9</strong> مجوزهای بلوتوث، وضعیت تلفن، اشتراک صفحه، معافیت باتری و نصب برنامه از منابع ناشناس حذف شده‌اند.'],
      ['5. رمزگذاری و امنیت', 'پیام‌های خصوصی با <strong>X25519</strong> و <strong>AES-256-GCM</strong> رمزگذاری می‌شوند و داده‌های شما فروخته یا با تبلیغ‌دهندگان به اشتراک گذاشته نمی‌شوند.'],
      ['6. ارائه‌دهندگان زیرساخت', 'فقط از Supabase، Firebase Cloud Messaging و Agora برای عملکرد اصلی استفاده می‌شود.'],
      ['7. حذف حساب کاربری (۳۰ روز)', 'از طریق <strong>تنظیمات ← حساب ← حذف حساب</strong>:', ['در ۳۰ روز اول قابل بازیابی است (با ورود مجدد لغو می‌شود).', 'پس از ۳۰ روز، پروفایل، رسانه‌ها، استوری‌ها و تنظیمات به صورت دائمی حذف می‌شوند.']],
      ['8. حریم خصوصی کودکان', 'Ur Chat برای افراد زیر ۱۳ سال طراحی نشده است.'],
    ],
    terms: [
      ['1. پذیرش شرایط', 'استفاده از Ur Chat به منزله پذیرش این شرایط و سیاست حریم خصوصی است (حداقل سن ۱۳ سال).'],
      ['2. امنیت حساب', 'مسئولیت حفظ اطلاعات ورود با شماست. تماس: <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. سیاست عدم تحمل', 'آزار، نفرت‌پراکنی، خشونت، محتوای غیراخلاقی، کلاهبرداری، هرزنامه و نقض حریم خصوصی اکیداً ممنوع است.'],
      ['4. اتاق‌ها و تماس‌ها', 'ضبط تماس یا انتشار محتوای دیگران بدون رضایت صریح مجاز نیست.'],
      ['5. ایمنی و نظارت', 'امکان مسدودسازی و گزارش تخلفات فراهم است و تیم نظارت بررسی و اقدام می‌کند.'],
      ['6. مالکیت معنوی', 'تمام حقوق برند و نرم‌افزار Ur Chat متعلق به <strong>AlphaX Project</strong> است.'],
      ['7. سلب مسئولیت', 'سرویس «همانگونه که هست» ارائه می‌شود.'],
      ['8. تغییرات', 'شرایط ممکن است به‌روزرسانی شوند و ادامه استفاده به منزله پذیرش است.'],
    ],
  },
  fr: {
    dir: 'ltr',
    navPrivacy: 'Confidentialité',
    navTerms: 'Conditions',
    pTitle: 'Ur Chat — Politique de confidentialité',
    tTitle: 'Ur Chat — Conditions d’utilisation',
    sub: 'En vigueur : 20 décembre 2026 • Version 1.0.9',
    pContact: 'Contact officiel confidentialité et données',
    tContact: 'Support officiel et questions juridiques',
    pills: [
      ['Chiffrement E2EE', 'Messages privés chiffrés de bout en bout'],
      ['Aucune vente', 'Sans réseaux publicitaires ni traceurs'],
      ['Suppression 2 étapes', '30 jours de grâce, puis définitive'],
      ['Position floutée', 'Décalage ~220m et masquage immédiat'],
    ],
    privacy: [
      ['1. Présentation', '<strong>AlphaX Project</strong> protège vos données personnelles lorsque vous utilisez <strong>Ur Chat</strong>.'],
      ['2. Données collectées', 'Minimisation stricte :', ['Nom affiché, identifiant, e-mail et photo facultative.', 'Messages privés E2EE, salons publics, stories et médias.', 'Jeton FCM et journaux de signalement/blocage.']],
      ['3. Données de localisation', 'Optionnelle : utilisée uniquement pour À proximité et la carte. Les autres utilisateurs ne voient qu’une distance approximative et un point décalé d’environ 220 m, jamais votre adresse exacte.'],
      ['4. Autorisations (v1.0.9)', 'Seules les autorisations nécessaires sont demandées (Caméra, Micro, Médias, Notifications, Biométrie locale, Réseau).', null, 'Depuis la version <strong>1.0.9</strong>, Bluetooth, état du téléphone, capture d’écran, exemption batterie et installation d’APK sont supprimés.'],
      ['5. Sécurité & chiffrement', 'Chiffrement E2EE (<strong>X25519</strong> + <strong>AES-256-GCM</strong>), HTTPS/TLS uniquement, aucune vente de données.'],
      ['6. Prestataires', 'Supabase (auth/BDD), Firebase Cloud Messaging (alertes) et Agora (appels audio/vidéo).'],
      ['7. Suppression du compte (30 jours)', 'Via <strong>Paramètres → Compte → Supprimer le compte</strong> :', ['Pendant 30 jours : masqué (« Utilisateur indisponible »), récupérable en se reconnectant.', 'Après 30 jours : suppression définitive du profil, médias, stories et paramètres des systèmes actifs.']],
      ['8. Mineurs & mises à jour', 'Ur Chat n’est pas destiné aux moins de 13 ans.'],
    ],
    terms: [
      ['1. Acceptation', 'En utilisant Ur Chat (<strong>AlphaX Project</strong>), vous acceptez ces conditions (13 ans minimum).'],
      ['2. Sécurité du compte', 'Protégez vos identifiants. Contact : <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. Tolérance zéro', 'Harcèlement, haine, violence, contenus explicites, fraude, spam et violations de vie privée interdits.'],
      ['4. Salons & appels', 'Enregistrement ou redistribution sans consentement explicite interdits.'],
      ['5. Modération', 'Blocage et signalement disponibles dans l’application ; suspension en cas de violation.'],
      ['6. Propriété intellectuelle', 'Tous les droits Ur Chat appartiennent à <strong>AlphaX Project</strong>.'],
      ['7. Garanties', 'Service fourni « tel quel ». La nullité d’une clause n’affecte pas les autres.'],
      ['8. Modifications', 'Ces conditions peuvent évoluer ; l’usage continu vaut acceptation.'],
    ],
  },
  de: {
    dir: 'ltr',
    navPrivacy: 'Datenschutz',
    navTerms: 'Nutzungsbedingungen',
    pTitle: 'Ur Chat — Datenschutzrichtlinie',
    tTitle: 'Ur Chat — Nutzungsbedingungen',
    sub: 'Gültig ab: 20. Dezember 2026 • Version 1.0.9',
    pContact: 'Offizielle Datenschutzanfragen',
    tContact: 'Offizieller Support & Rechtliches',
    pills: [
      ['E2EE-Schutz', 'Ende-zu-Ende verschlüsselte Chats'],
      ['Kein Datenverkauf', 'Keine Werbenetzwerke oder Tracker'],
      ['2-Stufen-Löschung', '30 Tage Widerruf, dann dauerhaft'],
      ['Verschwommener Ort', '~220m Versatz & sofort ausblendbar'],
    ],
    privacy: [
      ['1. Überblick', '<strong>AlphaX Project</strong> schützt deine persönlichen Daten bei der Nutzung von <strong>Ur Chat</strong>.'],
      ['2. Erhobene Daten', 'Nur das Nötigste:', ['Anzeigename, Benutzername, E-Mail und optionales Profilbild.', 'E2EE-Privatnachrichten, Raumnachrichten, Stories und Medien.', 'FCM-Token sowie Melde- und Sperrprotokolle.']],
      ['3. Standortdaten', 'Freiwillig: Nur für „In der Nähe“ und die Live-Karte. Andere sehen nur eine ungefähre Distanz und einen um ca. 220 m versetzten Pin – niemals deine genaue Adresse.'],
      ['4. Berechtigungen (v1.0.9)', 'Nur erforderliche Berechtigungen (Kamera, Mikrofon, Medien, Benachrichtigungen, lokale Biometrie, Netzwerk).', null, 'Ab Version <strong>1.0.9</strong> wurden Bluetooth, Telefonstatus, Bildschirmaufnahme, Akku-Ausnahme und Fremd-APK-Installation entfernt.'],
      ['5. Verschlüsselung & Sicherheit', 'E2EE (<strong>X25519</strong> + <strong>AES-256-GCM</strong>), ausschließlich HTTPS/TLS, kein Datenverkauf.'],
      ['6. Dienstleister', 'Supabase (Auth/DB), Firebase Cloud Messaging (Push) und Agora (Anrufe).'],
      ['7. Kontolöschung (30 Tage)', 'Über <strong>Einstellungen → Konto → Konto löschen</strong>:', ['30 Tage lang wiederherstellbar (Profil verborgen als „Nutzer nicht verfügbar“).', 'Nach 30 Tagen endgültige Löschung von Profil, Medien, Stories und Einstellungen aus aktiven Systemen.']],
      ['8. Jugendschutz', 'Ur Chat richtet sich nicht an Kinder unter 13 Jahren.'],
    ],
    terms: [
      ['1. Zustimmung', 'Mit der Nutzung von Ur Chat (<strong>AlphaX Project</strong>) akzeptierst du diese Bedingungen (Mindestalter 13 Jahre).'],
      ['2. Kontosicherheit', 'Schütze deine Zugangsdaten. Kontakt: <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. Null-Toleranz-Regel', 'Belästigung, Hassrede, Gewalt, explizite Inhalte, Betrug, Spam und Datenschutzverstöße sind verboten.'],
      ['4. Räume & Anrufe', 'Aufnahme oder Weiterverbreitung ohne ausdrückliche Zustimmung ist untersagt.'],
      ['5. Moderation', 'Blockier- und Meldefunktionen sind direkt in der App verfügbar.'],
      ['6. Geistiges Eigentum', 'Alle Rechte an Ur Chat liegen bei <strong>AlphaX Project</strong>.'],
      ['7. Haftungsausschluss', 'Der Dienst wird „wie besehen“ bereitgestellt.'],
      ['8. Änderungen', 'Bedingungen können aktualisiert werden; Weiternutzung gilt als Zustimmung.'],
    ],
  },
  es: {
    dir: 'ltr',
    navPrivacy: 'Privacidad',
    navTerms: 'Términos de uso',
    pTitle: 'Ur Chat — Política de privacidad',
    tTitle: 'Ur Chat — Términos de uso',
    sub: 'Vigente: 20 de diciembre de 2026 • Versión 1.0.9',
    pContact: 'Solicitudes oficiales de privacidad',
    tContact: 'Soporte oficial y consultas legales',
    pills: [
      ['Cifrado E2EE', 'Chats privados cifrados de extremo a extremo'],
      ['Sin venta de datos', 'Sin redes publicitarias ni rastreadores'],
      ['Borrado en 2 fases', '30 días para recuperar, luego definitivo'],
      ['Ubicación difuminada', 'Desfase ~220m y ocultación instantánea'],
    ],
    privacy: [
      ['1. Resumen', '<strong>AlphaX Project</strong> protege tus datos personales cuando utilizas <strong>Ur Chat</strong>.'],
      ['2. Datos recopilados', 'Minimización estricta:', ['Nombre, usuario, correo y foto de perfil opcional.', 'Mensajes privados E2EE, salas, historias y medios.', 'Token FCM y registros de reportes/bloqueos.']],
      ['3. Datos de ubicación', 'Totalmente opcional. Otros usuarios solo ven una distancia aproximada y un pin desfasado (~220 m), nunca tu dirección exacta.'],
      ['4. Permisos (v1.0.9)', 'Solo se solicitan los permisos necesarios (Cámara, Micrófono, Medios, Notificaciones, Biometría local, Red).', null, 'Desde la versión <strong>1.0.9</strong> se eliminaron Bluetooth, estado del teléfono, captura de pantalla, exención de batería e instalación externa.'],
      ['5. Seguridad y cifrado', 'E2EE (<strong>X25519</strong> + <strong>AES-256-GCM</strong>), solo HTTPS/TLS y sin venta de datos.'],
      ['6. Proveedores', 'Supabase (auth/BD), Firebase Cloud Messaging (alertas) y Agora (llamadas).'],
      ['7. Eliminación de cuenta (30 días)', 'Desde <strong>Ajustes → Cuenta → Eliminar cuenta</strong>:', ['Durante 30 días: recuperable iniciando sesión (perfil oculto).', 'Después de 30 días: eliminación permanente de perfil, medios, historias y ajustes de los sistemas activos.']],
      ['8. Menores y cambios', 'Ur Chat no está dirigido a menores de 13 años.'],
    ],
    terms: [
      ['1. Aceptación', 'Al usar Ur Chat (<strong>AlphaX Project</strong>), aceptas estos términos (mínimo 13 años).'],
      ['2. Seguridad', 'Eres responsable de tu cuenta. Contacto: <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. Tolerancia cero', 'Se prohíben el acoso, odio, violencia, contenido explícito, estafas, spam e infracciones de privacidad.'],
      ['4. Salas y llamadas', 'Prohibido grabar o compartir contenido ajeno sin permiso explícito.'],
      ['5. Moderación', 'Puedes bloquear y reportar dentro de la app; nuestro equipo actúa ante infracciones.'],
      ['6. Propiedad intelectual', 'Todos los derechos de Ur Chat pertenecen a <strong>AlphaX Project</strong>.'],
      ['7. Exención', 'El servicio se ofrece “tal cual” y “según disponibilidad”.'],
      ['8. Actualizaciones', 'Podemos actualizar estos términos; seguir usando la app implica aceptación.'],
    ],
  },
  ru: {
    dir: 'ltr',
    navPrivacy: 'Конфиденциальность',
    navTerms: 'Условия',
    pTitle: 'Ur Chat — Политика конфиденциальности',
    tTitle: 'Ur Chat — Условия использования',
    sub: 'Действует с: 20 декабря 2026 • Версия 1.0.9',
    pContact: 'Официальные запросы по данным',
    tContact: 'Официальная поддержка и правовые вопросы',
    pills: [
      ['Шифрование E2EE', 'Сквозное шифрование личных чатов'],
      ['Без продажи данных', 'Без рекламных сетей и трекеров'],
      ['Удаление в 2 этапа', '30 дней на отмену, затем навсегда'],
      ['Скрытая геолокация', 'Смещение ~220м и мгновенное скрытие'],
    ],
    privacy: [
      ['1. Обзор', '<strong>AlphaX Project</strong> защищает ваши персональные данные при использовании <strong>Ur Chat</strong>.'],
      ['2. Собираемые данные', 'Только необходимый минимум:', ['Имя, логин, email и фото профиля (необязательно).', 'Личные сообщения E2EE, чаты комнат, истории и медиа.', 'Токен уведомлений FCM и записи жалоб/блокировок.']],
      ['3. Геолокация', 'Полностью необязательна. Другие пользователи видят только примерное расстояние и метку со смещением (~220 м) — никогда не ваш точный адрес.'],
      ['4. Разрешения (v1.0.9)', 'Запрашиваются только нужные разрешения (Камера, Микрофон, Медиа, Уведомления, локальная биометрия, Сеть).', null, 'Начиная с версии <strong>1.0.9</strong> удалены Bluetooth, состояние телефона, запись экрана, исключение батареи и установка APK.'],
      ['5. Шифрование и защита', 'E2EE (<strong>X25519</strong> + <strong>AES-256-GCM</strong>), только HTTPS/TLS, данные не продаются.'],
      ['6. Провайдеры', 'Supabase (авторизация/БД), Firebase Cloud Messaging (уведомления) и Agora (звонки).'],
      ['7. Удаление аккаунта (30 дней)', 'Через <strong>Настройки → Аккаунт → Удалить аккаунт</strong>:', ['В течение 30 дней: можно восстановить входом (профиль скрыт).', 'Через 30 дней: полное удаление профиля, медиа, историй и настроек из активных систем.']],
      ['8. Дети и обновления', 'Ur Chat не предназначен для детей младше 13 лет.'],
    ],
    terms: [
      ['1. Принятие условий', 'Используя Ur Chat (<strong>AlphaX Project</strong>), вы принимаете эти условия (минимум 13 лет).'],
      ['2. Безопасность аккаунта', 'Берегите данные входа. Контакт: <a href="mailto:urchat26@gmail.com">urchat26@gmail.com</a>.'],
      ['3. Нулевая терпимость', 'Запрещены травля, вражда, насилие, откровенный контент, мошенничество, спам и нарушение приватности.'],
      ['4. Комнаты и звонки', 'Запрещена запись или распространение чужих материалов без согласия.'],
      ['5. Модерация', 'Блокировка и жалобы доступны прямо в приложении.'],
      ['6. Интеллектуальная собственность', 'Все права на Ur Chat принадлежат <strong>AlphaX Project</strong>.'],
      ['7. Отказ от гарантий', 'Сервис предоставляется «как есть».'],
      ['8. Изменения', 'Условия могут обновляться; дальнейшее использование означает согласие.'],
    ],
  },
};

let currentPage = 'privacy';

function initLegalPage(page) {
  currentPage = page;
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('lang');
  const saved = localStorage.getItem('urchat_legal_lang');
  const initial = (fromUrl && LEGAL_I18N[fromUrl]) ? fromUrl : (saved && LEGAL_I18N[saved]) ? saved : 'ar';
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = initial;
  setLang(initial);
}


// Synced v1.0.9+12 parity overrides (AR/EN exact match)
if (typeof LEGAL_I18N !== "undefined") {
  LEGAL_I18N.ar.privacy = [{"h":"1. المقدمة ونطاق السياسة","b":"<p>تُصدر <strong>AlphaX Project</strong> («نحن») سياسة الخصوصية هذه لتوضيح كيفية جمع المعلومات واستخدامها وحمايتها عند استخدام تطبيق <strong>Ur Chat</strong> («الخدمة»). تحكم هذه السياسة بياناتك الشخصية وأذونات جهازك وخيارات التحكم المتاحة لك.</p>"},{"h":"2. البيانات التي نعالجها","b":"<p>نعتمد مبدأ تقليل البيانات ونعالج فقط المعلومات اللازمة لتشغيل الخدمة:</p><ul><li><strong>معلومات الحساب:</strong> الاسم المعروض، اسم المستخدم الفريد، البريد الإلكتروني، والصورة الشخصية (اختيارية).</li><li><strong>محتوى التواصل:</strong> الرسائل الخاصة (مشفّرة من طرف إلى طرف)، رسائل الغرف العامة، القصص، والوسائط التي تختار إرسالها.</li><li><strong>بيانات الأمان والتشغيل:</strong> رمز إشعارات الجهاز (FCM) لإيصال التنبيهات، وسجلات البلاغات والحظر لحماية المجتمع.</li></ul>"},{"h":"3. الموقع الجغرافي (ما يُرسل، من يستلمه، مدة الحفظ، وإخفاء الموقع)","b":"<p>الوصول إلى الموقع اختياري تماماً ولا يُفعَّل إلا عند منح الإذن واستخدام «بالقرب» أو الخريطة أو مشاركة الموقع:</p><ul><li><strong>الأذونات:</strong> <code>ACCESS_FINE_LOCATION</code> و<code>ACCESS_COARSE_LOCATION</code> (لدقة حساب المسافة ومشاركة الموقع داخل المحادثة).</li><li><strong>ما يغادر الجهاز ومن يستلمه:</strong> تُرسل إحداثيات موقعك عبر HTTPS إلى <strong>Supabase</strong> فقط عند تفعيل الميزة.</li><li><strong>مدة الاحتفاظ:</strong> يُحتفظ بآخر موقع مُرسل فقط حتى تقوم بتحديثه أو إخفائه أو حذف حسابك (بعد مهلة 30 يوماً).</li><li><strong>ما يراه الآخرون:</strong> مسافة تقريبية ودبوس مموّه على الخريطة (بإزاحة تقارب 220 متراً) — لا يُكشف عنوانك الدقيق أو إحداثياتك الخام.</li><li><strong>خيار إخفاء الموقع:</strong> تفعيله من إعدادات الخصوصية يخفي دبوسك فوراً عن الخريطة ويزيلك من نتائج الظهور للآخرين عليها.</li></ul>"},{"h":"4. أذونات الجهاز وتحديث الإصدار 1.0.9","b":"<p>يطلب Ur Chat الأذونات الضرورية فقط عند استخدام الميزة المرتبطة بها:</p><ul><li><strong>الكاميرا (CAMERA):</strong> لمكالمات الفيديو، القصص، وتحديث الصورة الشخصية.</li><li><strong>الميكروفون (RECORD_AUDIO):</strong> للرسائل الصوتية ومكالمات الصوت والفيديو.</li><li><strong>الصور والوسائط:</strong> لاختيار الصور ومقاطع الفيديو ومشاركتها.</li><li><strong>الإشعارات (POST_NOTIFICATIONS):</strong> لتنبيهات الرسائل الجديدة والمكالمات الواردة.</li><li><strong>البصمة (USE_BIOMETRIC):</strong> اختيارية لقفل التطبيق محلياً فقط؛ لا تغادر بيانات البصمة جهازك.</li><li><strong>الشبكة:</strong> لتشغيل الاتصال بالخدمة بأمان.</li></ul><div class=\"note\">ملاحظة: بدءاً من الإصدار <strong>1.0.9</strong>، أُزيلت أذونات البلوتوث وحالة الهاتف ومشاركة الشاشة وإعفاء البطارية وتثبيت التطبيقات من مصادر خارجية من ملف التطبيق النهائي. قد تكون إصدارات أقدم قد احتوت على بعضها كإعدادات افتراضية لمكتبات مدمجة.</div>"},{"h":"5. التشفير من طرف إلى طرف ونطاقه الفعلي","b":"<p>نحمي بياناتك بوضوح دون مبالغة أو وعود غير دقيقة:</p><ul><li>الرسائل الخاصة (الفردية والمجموعات الخاصة) محمية بتشفير من طرف إلى طرف (E2EE) باستخدام <strong>X25519</strong> و<strong>AES-256-GCM</strong>، والمفاتيح الخاصة محفوظة محلياً داخل Android Keystore — <strong>ولا يمكن لـ AlphaX Project فك تشفيرها أو قراءتها</strong>.</li><li><strong>نطاق التشفير:</strong> لا ينطبق E2EE على الغرف العامة، القصص، بيانات الملف الشخصي، رموز الإشعارات، إشارات المكالمات، أو البلاغات المرسلة للمراجعة.</li><li>جميع الاتصالات مشفّرة عبر HTTPS / TLS فقط، ولا نبيع بياناتك الشخصية أو نشاركها مع شبكات إعلانية.</li></ul>"},{"h":"6. مزوّدو الخدمة وما يستلمه كل مزوّد","b":"<p>نستخدم مزوّدي بنية تحتية موثوقين لتشغيل الميزات الأساسية فقط:</p><ul><li><strong>Supabase:</strong> يستلم البريد الإلكتروني للمصادقة، بيانات الملف الشخصي، محتوى الغرف والقصص والوسائط، نصوص الرسائل الخاصة المشفّرة (غير قابلة للقراءة من طرفنا)، آخر موقع جغرافي (عند التفعيل)، سجلات البلاغات والحظر، وأرصدة العناصر الافتراضية (لا يعالج أو يخزّن بيانات البطاقات البنكية).</li><li><strong>Firebase Cloud Messaging (Google):</strong> يستلم رمز إشعارات الجهاز (FCM Token) وبيانات توصيل التنبيهات فقط.</li><li><strong>Agora:</strong> يستلم بث جلسة الصوت/الفيديو المؤقت وبيانات الاتصال اللازمة للمكالمة فقط (لا نحتفظ بتسجيلات المكالمات).</li><li><strong>GIPHY (عبر بروكسي التطبيق الآمن):</strong> يستلم نص عبارة البحث عن صور GIF فقط بدون بريدك أو ملفك الشخصي.</li><li><strong>المساعد الذكي (Ur AI):</strong> يعالج فقط الرسائل التي ترسلها مباشرةً إلى المساعد، ولا يصل أبداً إلى رسائلك الخاصة المشفّرة (E2EE).</li></ul>"},{"h":"7. الاحتفاظ بالبيانات وحذف الحساب (آلية الـ 30 يوماً)","b":"<p>يمكنك حذف حسابك في أي وقت من داخل التطبيق أو عبر صفحة <a href=\"./delete-account.html\">حذف الحساب</a>:</p><ul><li><strong>فوراً عند الطلب:</strong> يُسجَّل خروجك مباشرةً، ويُخفى ملفك عن الآخرين (يظهر كـ «مستخدم غير متاح»)، وتُزال من «بالقرب» والخريطة.</li><li><strong>خلال 30 يوماً (قابل للاسترجاع):</strong> تُحفظ بيانات الحساب مؤقتاً (الملف الشخصي، بيانات الدخول، الإعدادات، والرصيد الافتراضي) فقط لتتمكن من إلغاء الحذف بتسجيل الدخول مجدداً.</li><li><strong>بعد 30 يوماً (ما يُحذف نهائياً):</strong> الملف الشخصي، بيانات الدخول، الصورة الشخصية، القصص، الوسائط التي رفعتها، الإعدادات الشخصية، وأي رصيد عملات افتراضي غير مستخدم.</li><li><strong>الرسائل والوسائط المشتركة:</strong> تبقى الرسائل الخاصة المشفّرة (E2EE) غير قابلة للقراءة من طرفنا وقد تبقى كنص مشفّر لدى الطرف الآخر في المحادثة؛ أما رسائل الغرف العامة فقد تُزال هويتها أو يُحتفظ بها بقدر الحاجة للحفاظ على تسلسل المحادثات.</li><li><strong>البلاغات وسجلات الأمان:</strong> قد يُحتفظ بشكل منفصل بحد أدنى من سجلات البلاغات ومنع إساءة الاستخدام والاحتيال غير القابلة للتعريف الشخصي فقط للمدة التي تلزم بها القوانين أو حماية المجتمع.</li><li><strong>النسخ الاحتياطية الآلية:</strong> تنتهي صلاحيتها وتُحذف تلقائياً خلال <strong>30 إلى 90 يوماً</strong> كحد أقصى (وتبقى الرسائل المشفّرة E2EE غير قابلة لفك التشفير حتى داخلها).</li></ul>"},{"h":"8. خصوصية القُصّر والتحديثات","b":"<p>تطبيق Ur Chat غير مخصّص للأطفال دون سن 13 عاماً، ولا نجمع عن قصد بيانات شخصية منهم. قد نحدّث هذه السياسة دورياً مع توحيد تاريخ السريان ورقم الإصدار في جميع الصفحات واللغات.</p>"}];
  LEGAL_I18N.en.privacy = [{"h":"1. Overview & Scope","b":"<p><strong>AlphaX Project</strong> (\"we\", \"our\", \"us\") publishes this Privacy Policy to explain how information is collected, used, protected, and deleted when you use <strong>Ur Chat</strong> (the \"Service\").</p>"},{"h":"2. Information We Collect (Data Minimization)","b":"<p>We collect only the information needed to operate core features:</p><ul><li><strong>Account Information:</strong> Display name, unique username, email address, and optional profile photo.</li><li><strong>Communications Content:</strong> End-to-end encrypted direct messages, public room messages, stories, and media you choose to share.</li><li><strong>Safety & Technical Signals:</strong> Push notification token (FCM) for delivery, and report/block records used solely for community safety.</li></ul>"},{"h":"3. Location Data (What Leaves Device, Recipient, Retention &amp; Hide Option)","b":"<p>Location access is entirely optional and active only when you enable Nearby, the live map, or in-chat location sharing:</p><ul><li><strong>Permissions:</strong> <code>ACCESS_FINE_LOCATION</code> and <code>ACCESS_COARSE_LOCATION</code> (for accurate distance calculation and optional in-chat location sharing).</li><li><strong>What leaves the device &amp; recipient:</strong> Your coordinates are transmitted over HTTPS to <strong>Supabase</strong> only when you enable these features.</li><li><strong>Retention:</strong> Only your latest submitted position is kept until you update it, hide your location, or delete your account (after the 30-day grace period).</li><li><strong>Visible to others:</strong> Only an approximate distance and a privacy-fuzzed map pin (~220m offset) — never your exact address or raw GPS coordinates.</li><li><strong>Hide Location option:</strong> Turning on Hide Location in Privacy Settings immediately removes your pin from the live map and hides your location from other users on the map.</li></ul>"},{"h":"4. Device Permissions & Version 1.0.9 Update","b":"<p>Ur Chat requests permissions strictly when you use the related feature:</p><ul><li><strong>Camera (CAMERA):</strong> Video calls, stories, and avatar updates.</li><li><strong>Microphone (RECORD_AUDIO):</strong> Voice notes and voice/video calls.</li><li><strong>Photos & Media:</strong> Gallery selection for chats and stories.</li><li><strong>Notifications (POST_NOTIFICATIONS):</strong> New messages and incoming call alerts.</li><li><strong>Biometrics (USE_BIOMETRIC):</strong> Optional local app lock only; never leaves your device.</li><li><strong>Network:</strong> Secure connection to the Service.</li></ul><div class=\"note\">Version notice: Starting in <strong>1.0.9</strong>, Bluetooth, Phone State, Screen Capture, Battery Optimization Exemption, and Unknown-App Install permissions were explicitly removed from the manifest. Earlier pre-1.0.9 builds may have included some via bundled SDK defaults.</div>"},{"h":"5. End-to-End Encryption &amp; Exact Scope","b":"<p>We describe encryption strictly for what it protects:</p><ul><li>Direct messages (1-on-1 and private group chats) use E2EE (<strong>X25519</strong> + <strong>AES-256-GCM</strong>) with private keys stored locally in Android Keystore — <strong>AlphaX Project cannot decrypt or read them</strong>.</li><li><strong>Scope note:</strong> E2EE does NOT apply to public rooms, stories, profile metadata, push notification tokens, call signaling, or moderation reports submitted for review.</li><li>All traffic between the app and our servers uses HTTPS / TLS only. We never sell or share personal data with ad networks.</li></ul>"},{"h":"6. Infrastructure Providers &amp; What Each Receives","b":"<p>Core service providers used strictly to deliver functionality:</p><ul><li><strong>Supabase:</strong> Receives authentication email, profile info, public room/story/media content, encrypted DM ciphertexts (unreadable to us), latest location (only if enabled), report/block records, and virtual coin/gift balances (never processes or stores bank card details).</li><li><strong>Firebase Cloud Messaging (Google):</strong> Receives device push token (FCM Token) and delivery metadata only.</li><li><strong>Agora:</strong> Receives temporary real-time audio/video session streams and connection metadata solely to operate active calls (we do not store call recordings).</li><li><strong>GIPHY (via our secure app proxy):</strong> Receives only GIF search query text, without your email or profile details.</li><li><strong>AI Assistant (Ur AI):</strong> Processes only messages sent directly to the assistant; it never accesses your E2EE direct messages.</li></ul>"},{"h":"7. Data Retention &amp; Account Deletion (30-Day Process)","b":"<p>Delete your account anytime in-app or via our <a href=\"./delete-account.html\">Account Deletion page</a>:</p><ul><li><strong>Immediately upon request:</strong> You are signed out, your profile is hidden (\"User Unavailable\"), and you are removed from Nearby and the live map.</li><li><strong>During the 30-day grace period (recoverable):</strong> Account data (profile, credentials, settings, and virtual balance) is temporarily kept solely so you can cancel deletion by signing back in.</li><li><strong>After 30 days (permanently deleted):</strong> Your profile, login credentials, avatar, stories, uploaded media, personal settings, and any unused virtual coin balance are permanently erased from active systems.</li><li><strong>Direct &amp; public room messages:</strong> E2EE direct messages remain unreadable to us and may remain as unreadable ciphertext on the other participant's device/thread; public room messages may be anonymized or retained only as needed to preserve room thread integrity.</li><li><strong>Reports &amp; safety records:</strong> Minimal non-identifying abuse, moderation, and fraud-prevention records may be retained separately only as required by law or platform safety.</li><li><strong>Automated backups:</strong> Expire and rotate out automatically within <strong>30 to 90 days</strong> (and E2EE messages remain unreadable to us inside backups).</li></ul>"},{"h":"8. Children’s Privacy & Updates","b":"<p>Ur Chat is not directed to children under 13, and we do not knowingly collect personal data from them. Effective dates and version numbers are kept consistent across all languages and pages.</p>"}];
  LEGAL_I18N.ar.delete = [{"h":"1. الحذف المباشر من داخل التطبيق (الأسرع)","b":"<p>إذا كان التطبيق مثبتاً لديك، يمكنك حذف حسابك فوراً عبر:</p><ul><li>افتح <strong>Ur Chat</strong> وانتقل إلى <strong>الملف الشخصي ← الإعدادات ← الحساب</strong>.</li><li>اضغط على <strong>حذف الحساب</strong> وأكّد الطلب.</li><li>يُسجَّل خروجك فوراً ويُخفى ملفك عن الآخرين (يظهر كـ «مستخدم غير متاح»).</li></ul>"},{"h":"2. طلب الحذف عبر الويب أو البريد (بعد إلغاء التثبيت)","b":"<p>إذا قمت بإلغاء تثبيت التطبيق أو تعذّر عليك تسجيل الدخول، أرسل طلباً إلى <a href=\"mailto:urchat26@gmail.com?subject=Ur%20Chat%20-%20Account%20Deletion%20Request\">urchat26@gmail.com</a> يتضمن:</p><ul><li><strong>عنوان الرسالة:</strong> Ur Chat - Account Deletion Request</li><li><strong>المحتوى:</strong> اسم المستخدم (@username) أو البريد الإلكتروني المسجّل في الحساب.</li></ul>"},{"h":"3. المدة الزمنية وما يُحذف","b":"<p>مواعيد الاستجابة والحذف واضحة ومحددة:</p><ul><li><strong>زمن الرد الأولي:</strong> خلال <strong>7 أيام عمل</strong> كحد أقصى للطلبات المرسلة عبر البريد.</li><li><strong>فترة التراجع (30 يوماً):</strong> يمكنك إلغاء الحذف بتسجيل الدخول خلال 30 يوماً.</li><li><strong>الحذف النهائي (بعد 30 يوماً):</strong> تُحذف نهائياً من الأنظمة النشطة: الملف الشخصي، بيانات الدخول، الصورة الشخصية، القصص، الوسائط التي رفعتها، الإعدادات الشخصية، وأي رصيد عملات افتراضي غير مستخدم.</li><li><strong>ما قد يبقى:</strong> تبقى الرسائل الخاصة المشفّرة (E2EE) غير قابلة للقراءة وقد تبقى كنص مشفّر لدى الطرف الآخر؛ وقد تُزال هوية رسائل الغرف العامة أو يُحتفظ بها لحفظ تسلسل المحادثات؛ ويُحتفظ بحد أدنى من سجلات البلاغات والأمان فقط عند الإلزام القانوني. تنتهي النسخ الاحتياطية الآلية خلال <strong>30 إلى 90 يوماً</strong>.</li></ul>"}];
  LEGAL_I18N.en.delete = [{"h":"1. Delete Directly In-App (Fastest)","b":"<p>If Ur Chat is still installed on your device:</p><ul><li>Open <strong>Ur Chat</strong> and go to <strong>Profile → Settings → Account</strong>.</li><li>Tap <strong>Delete Account</strong> and confirm your request.</li><li>You are signed out immediately and your profile is hidden (\"User Unavailable\").</li></ul>"},{"h":"2. Request Deletion via Email (If Uninstalled)","b":"<p>If you uninstalled Ur Chat or cannot sign in, email <a href=\"mailto:urchat26@gmail.com?subject=Ur%20Chat%20-%20Account%20Deletion%20Request\">urchat26@gmail.com</a> with:</p><ul><li><strong>Subject:</strong> Ur Chat - Account Deletion Request</li><li><strong>Details:</strong> Your registered username (@username) or email address.</li></ul>"},{"h":"3. Processing Timeline & What Gets Deleted","b":"<p>Clear response and deletion schedule:</p><ul><li><strong>Initial response time:</strong> Within <strong>7 business days</strong> for email requests.</li><li><strong>30-day recovery window:</strong> Sign back in within 30 days to cancel deletion.</li><li><strong>Permanent removal (after 30 days):</strong> Your profile, login credentials, avatar, stories, uploaded media, personal settings, and any unused virtual coin balance are permanently deleted from active systems.</li><li><strong>What may remain:</strong> E2EE direct messages remain unreadable to us and may remain as unreadable ciphertext on the other participant's device/thread; public room messages may be anonymized or retained only to preserve thread integrity; minimal non-identifying safety/report records may be retained where required by law. Automated backups expire within <strong>30 to 90 days</strong>.</li></ul>"}];
}

function setLang(lang) {
  const d = LEGAL_I18N[lang] || LEGAL_I18N.en;
  localStorage.setItem('urchat_legal_lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = d.dir;
  document.getElementById('navPrivacy').textContent = d.navPrivacy;
  document.getElementById('navTerms').textContent = d.navTerms;
  const navDel = document.getElementById('navDelete');
  if (navDel) navDel.textContent = d.navDelete || LEGAL_I18N.en.navDelete;
  document.getElementById('pageTitle').textContent =
    currentPage === 'privacy' ? d.pTitle : currentPage === 'terms' ? d.tTitle : (d.dTitle || LEGAL_I18N.en.dTitle);
  document.getElementById('pageSubtitle').textContent = d.sub;
  document.getElementById('contactTitle').textContent =
    currentPage === 'privacy' ? d.pContact : currentPage === 'terms' ? d.tContact : (d.dContact || LEGAL_I18N.en.dContact);
  const foot = document.getElementById('pageFooter');
  if (foot) foot.textContent = d.footer || LEGAL_I18N.en.footer;

  const pillsEl = document.getElementById('pills');
  if (pillsEl) {
    pillsEl.innerHTML = d.pills.map(p => `<div class="pill"><strong>${p[0]}</strong><span>${p[1]}</span></div>`).join('');
  }

  const list = currentPage === 'privacy'
    ? d.privacy
    : currentPage === 'terms'
      ? d.terms
      : (d.delete || LEGAL_I18N.en.delete);
  document.getElementById('sections').innerHTML = list.map(s => {
    const title = s[0];
    const body = s[1] ? `<p>${s[1]}</p>` : '';
    const items = Array.isArray(s[2]) ? `<ul>${s[2].map(i => `<li>${i}</li>`).join('')}</ul>` : '';
    const note = s[3] ? `<div class="note">${s[3]}</div>` : '';
    return `<section class="card"><h2>${title}</h2>${body}${items}${note}</section>`;
  }).join('');
}
