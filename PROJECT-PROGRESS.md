# PROJECT-PROGRESS.md — خطة إنجاز مشروع «رحلة الحرمين»

> هذا الملف هو مرجع التقدم التنفيذي للمشروع. النسب أدناه تقديرية لإدارة العمل وليست إعلان جاهزية إنتاجية. يتم تحديثها فقط بعد تحقق فعلي من الإنجاز والاختبارات ذات الصلة.

## الحالة الحالية

- **المرحلة الحالية:** المرحلة 7 — الاختبارات والإطلاق — **INTERNAL ENGINEERING 100٪ / EXTERNAL LAUNCH GATES OPEN**
- **إنجاز المرحلة 4 المثبت:** **85٪** — الإغلاق الداخلي وبوابة الإصدار المالي مكتملان؛ **15٪ تفعيل خارجي مؤجل رسميًا إلى بوابة ما قبل الإطلاق في Phase 7**
- **المرحلة السابقة:** المرحلة 6 — تطبيق الجوال — **100٪ DONE / CLOSED**
- **آخر حزمة مدمجة:** Phase 7 Post-Audit Security Alignment — **DONE / CLOSED / MERGED** عبر PR #100 إلى `main@1e51f13de00c96f6bcd954314fa558be815b8110`؛ exact head `fe7d410e2591d8a74f5471db47927e2b4ec0dd52` اجتاز GitHub CI #624 / run `37484144117` = **SUCCESS (66/66)**.
- **الحزمة الحالية:** لا توجد حزمة تنفيذ داخلية مفتوحة بعد PR #100. المراجعة اللاحقة للإطلاق أغلقت انحراف Production schema، وعزلت Preview عن Production في `DATABASE_URL` و`AUTH_SECRET` مع مفاتيح Preview مستقلة لـMFA/التسعير، ورفعت Next.js إلى `16.3.8`، وشددت CSP، وثبتت تأخير التسوية تاريخيًا داخل `ProviderPayable.settlementDelayBusinessDaysSnapshot`، ومحاذاة Expo/lockfile. Production أصبحت عند **33 Prisma migrations مكتملة**، وآخر Vercel Production deployment على merge commit `1e51f13...` = **READY** بلا Runtime Errors بعد النشر. **الهندسة الداخلية للمرحلة 7 مكتملة 100٪**؛ المتبقي حواجز إطلاق خارجية/تشغيلية فقط: real money activation، Sentry، domain/Maps، durable backup، ومتطلبات المتاجر.
- **المتبقي في المرحلة 6:** **0٪** — المرحلة مغلقة 100٪
- **نسبة المشروع الإجمالية التقديرية:** يعاد تثبيتها ضمن Audit المرحلة 7؛ المرجع التنفيذي الحالي هو نسب المراحل المثبتة أدناه
- **طريقة قياس Phase 7:** لا تُستخدم أوزان حزم داخلية بعد الآن. الحالة الرسمية تفصل بين **اكتمال الهندسة الداخلية = 100٪** وبين **حواجز الإطلاق الخارجية المفتوحة**، حتى لا تختلط نسبة البرمجة بجاهزية الإطلاق التجاري.
- **آخر تحديث:** 2026-10-06

## مراحل الإنجاز المعتمدة

| المرحلة | نسبة الإنجاز الحالية | العمل | متى نعتبرها منجزة؟ |
|---|---:|---|---|
| **1. تثبيت النسخة الحالية** | **100٪ — DONE** | مراجعة الويب، قاعدة البيانات، Vercel، Supabase، الاختبارات، الصفحات الموجودة وإزالة أي أعطال أو بيانات تجريبية ظاهرة | نسخة ويب مستقرة يمكن عرضها للعميل بدون أخطاء |
| **2. إكمال بوابات مقدمي الخدمات** | **100٪ — DONE** | السكن + النقل + **الحج والعمرة**، الخدمات، الأسعار، التوفر والسعة، الحجوزات، الموظفين والصلاحيات | أُغلقت P2-A وP2-B وP2-C وP2-D وP2-E وP2-F وP2-G مع أدلة CI/الأمن/Preview والـcleanup |
| **3. إكمال تجربة العميل** | **100٪ — DONE** | الرئيسية، البحث الموحد والمتخصص، التصفية، المقارنة، تفاصيل الخدمة، السكن، النقل، الحج، العمرة، الرحلات الشاملة، الحجز، و«رحلتي» — بدون دفع حقيقي | العميل يستطيع التصفح بدون حساب ثم البحث والمقارنة وبدء الحجز وتسجيل الدخول عند الحاجة وإنشاء الحجز ومتابعته في «رحلتي» |
| **4. المالية والدفع الحقيقي** | **85٪ — VERIFIED / 15٪ DEFERRED** | البنية المالية الداخلية، الإلغاء/الاسترداد الداخلي، العمولات، المستحقات، التسويات، طلبات الصرف والوثائق المالية مثبتة؛ التفعيل الخارجي الحقيقي مؤجل | لا تُرفع إلى 100٪ إلا بعد بوابة التكامل الخارجي الحقيقي قبل الإطلاق |
| **5. لوحة التحكم المركزية** | **100٪ — DONE** | P5-A/P5-B/P5-C/P5-D/P5-E مغلقة ومثبتة ببوابات CI/Browser/PostgreSQL/Preview | الإدارة تستطيع تشغيل المنصة كاملة من لوحة واحدة دون بيانات أو روابط تجريبية |
| **6. تطبيق الجوال** | **100٪ — DONE / CLOSED** | P6-A إلى P6-F مكتملة ومندمجة؛ EAS مربوط، Android internal APK وiOS simulator build ناجحان، وبوابات CI/Preview/Codex مغلقة | Android وiPhone يؤديان الوظائف الأساسية نفسها الموجودة في الويب ضمن الحدود المعتمدة، مع بقاء النشر العام والتفعيل المالي الخارجي لبوابة Phase 7 |
| **7. الاختبارات والإطلاق** | **INTERNAL 100٪ / EXTERNAL GATES OPEN** | P7-A/P7-F/P7-G/P7-H مغلقة، وPR #100 أغلق post-audit security/Production alignment مع CI #624 = 66/66، Production = 33 migrations، Vercel READY، وPreview/Production secrets isolated. لا توجد حزمة تنفيذ داخلية مفتوحة؛ المتبقي خارجي فقط (Sentry، domain/Maps، durable backup، real money activation، stores) | تُغلق جاهزية الإطلاق التجاري بعد حل الحواجز الخارجية ثم إعادة تشغيل بوابة الإطلاق النهائية على Production المتكامل |

## ترتيب التنفيذ

الترتيب المعتمد ثابت ما لم يصدر قرار موثق بتغييره:

**1 → 2 → 3 → 4 → 5 → 6 → 7**

لا تبدأ مرحلة جديدة كمسار رئيسي قبل إغلاق المرحلة السابقة أو توثيق سبب الاستثناء.

### قرار الانتقال من Phase 4 إلى Phase 5 — 2026-10-02

- Phase 1 وPhase 2 وPhase 3 مغلقة **100٪** ولا توجد لها حزمة تنفيذية مفتوحة.
- أُغلقت P4-B وP4-C وP4-D وP4-E ودُمجت في `main`; آخر دمج P4-E هو `fe8e0eb6b38e4a1efaebf05d1d2013b1da369819`.
- Phase 4 مثبتة عند **85٪**. الـ15٪ المتبقية ليست نقصًا داخليًا في المنصة؛ هي تفعيل خارجي حقيقي للدفع/الاسترداد/الصرف وقرارات إنتاج، ولذلك أُجلت رسميًا إلى بوابة ما قبل الإطلاق في Phase 7.
- أُغلقت PRs Phase 2 القديمة #50 و#47 و#43 و#28 باعتبارها مدمجة أو superseded؛ لا تمثل عملًا متبقيًا.
- أُغلقت Issues القديمة #5 (Phase 2B) و#2 (Admin login) باعتبارهما مكتملتين/superseded؛ **عدد Issues المفتوحة بعد التنظيف = 0**.
- PRs #36 و#33 و#25 ليست نقصًا في المراحل 1–4؛ هي مواد تخطيط/تصميم/نطاق تخص المراحل اللاحقة وتبقى منفصلة.
- Phase 5 أصبحت المسار التنفيذي الرئيسي ابتداءً من هذا القرار.
- مرجع قرار التأجيل: `docs/decisions/PHASE4-EXTERNAL-ACTIVATION-DEFERRED-2026-10-02.md`.
- مرجع تدقيق Phase 5: `docs/implementation/PHASE5-CENTRAL-ADMIN-AUDIT-2026-10-02.md`.

### إغلاق P5-C — Content & Offers Governance — 2026-10-03

- **الحالة:** DONE / CLOSED؛ ارتفعت Phase 5 من **90٪ إلى 94٪**، والحزمة التالية هي **P5-D — Reports, Monitoring & Alerts**.
- **Implementation head:** `58a6a8ed3720f1f2baf5499bf35be813f55b80b8`.
- **CI:** GitHub CI #523 / run `37124863388` = SUCCESS، ويشمل P5-C unit/security، PostgreSQL release gate، Browser acceptance، وبوابات الانحدار المطلوبة.
- **Vercel:** exact-head Preview `dpl_ECj9GEGDEJ7ZtL8BbevAAi62o4XN` = READY على نفس SHA.
- **المحتوى والعروض:** إدارة فعلية لمحتوى تحريري وعروض مميزة مرتبطة بخدمات حقيقية، مع Draft/Published/Archived، نافذة ظهور زمنية، ETag، تدقيق، RLS، وعدم تغيير سعر/سعة/توافر مقدم الخدمة.
- **دليل Test DB:** إنشاء حساب disposable من الـPreview ظهر في Supabase Test فقط، ثم رُفع مؤقتًا إلى ADMIN ووصل تسجيل الدخول إلى حد MFA، ما يثبت استمرار فرض MFA على الحسابات ذات الصلاحية.
- **قرار الاختبار:** لا يُطلب إدخال MFA يدويًا للحسابات التجريبية المؤقتة؛ إثبات ADMIN+MFA الوظيفي يتم عبر Browser acceptance الآلي الناجح. هذا القرار لا يغيّر أو يعطل MFA في Production أو للحسابات الإدارية الحقيقية.
- **النظافة والأمان:** runtime error/fatal = لا شيء، Vercel toolbar threads المفتوحة = صفر، cleanup للمستخدم/MFA/audit/rate-limit المؤقت = صفر، ولا Production mutation ولا تفعيل أموال خارجية ولا كشف أسرار.

### تفعيل P5-D — Reports, Monitoring & Alerts — 2026-10-03

- الفرع: `ai/phase-5-p5d-reports-monitoring-alerts`.
- تم اعتماد تصميم وخطة التنفيذ قبل أي تعديل إنتاجي.
- التقارير ستكون read-only ومبنية على حقائق موجودة؛ لا جدول Alert/Notification جديد ولا بيانات demo.
- الفترات المعتمدة: 7/30/90 يومًا فقط.
- المالية تظهر فقط مع `VIEW_FINANCE`، والمبالغ تبقى مفصولة حسب العملة.
- التنبيهات مشتقة من حالات حقيقية مثل `ATTENTION_REQUIRED` و`UNDER_REVIEW` و`REQUIRES_RECONCILIATION`.
- سياسة الاختبار المعتمدة: لا TOTP يدوي للحسابات التجريبية المؤقتة؛ MFA الحقيقي يبقى مفروضًا، وBrowser acceptance الآلي هو الدليل الوظيفي.
- أول خطوة تنفيذية: Task 1 — تثبيت عقود التقارير وquery semantics بالاختبارات أولًا.

### إغلاق P5-D — Reports, Monitoring & Alerts — 2026-10-03

- **الحالة:** DONE / CLOSED؛ ارتفعت Phase 5 من **94٪ إلى 98٪**، والمتبقي **P5-E — Central Admin Release Gate** بوزن 2٪.
- **Implementation head:** `b0dd21a25dd29f0ced8d1a708a23d3ff4cf4ae9b`.
- **CI:** GitHub CI #530 / run `37138187804` = SUCCESS على نفس SHA، ويشمل P5-D unit/security، Browser acceptance، PostgreSQL reports gate، وكل بوابات الانحدار الحالية.
- **Vercel:** exact-head Preview redeploy `dpl_8ww5kBCVFo9oXsSKoYTkmjTGGjwM` = READY على نفس SHA.
- **التقارير:** مسار حقيقي `/admin/reports` بفترات 7/30/90 يومًا، تقارير تشغيل/دعم/محتوى، مالية محمية بـ `VIEW_FINANCE` ومفصولة حسب العملة، وتنبيهات «يحتاج متابعة» مشتقة من الحالات الحقيقية دون جدول Alert/Notification جديد.
- **MFA:** حسابات الإدارة الحقيقية ما زالت خلف ADMIN + MFA؛ لا TOTP يدوي للحسابات التجريبية المؤقتة، والـBrowser acceptance الآلي هو الإثبات الوظيفي.
- **تصحيح Preview:** أول تسجيل disposable كشف أن فرع P5-D كان يرث `DATABASE_URL` العام للـPreview والمتجه إلى Production. أنشئ CUSTOMER تجريبي واحد فقط، وتبين أن لديه صفر bookings/audits/MFA/rate-limit ثم حُذف فورًا إلى صفر. بعد ذلك نُقلت metadata للأسرار الحساسة الموجودة أصلًا (`DATABASE_URL`/`AUTH_SECRET`/`MFA_ENCRYPTION_KEY`) من فرع P5-C المغلق إلى P5-D بتغيير `gitBranch`/target عبر Vercel API **دون قراءة أو إعادة إرسال القيم السرية**.
- **إثبات العزل بعد التصحيح:** إعادة نشر نفس SHA ثم إنشاء CUSTOMER disposable ثانٍ ظهر في Supabase Test فقط، وProduction أعاد صفرًا. حُذف حساب Test وجميع آثاره إلى صفر؛ العدد النهائي للحسابين التجريبيين في Production = صفر.
- **النظافة:** Preview runtime error/fatal = لا شيء، Vercel toolbar threads = صفر، PR review threads = صفر، ولا تم تفعيل أي دفع/استرداد/صرف خارجي.

### إغلاق P5-E — Central Admin Release Gate — 2026-10-04

- **الحالة:** DONE / CLOSED؛ ارتفعت Phase 5 من **98٪ إلى 100٪ DONE**.
- **Release candidate head:** `422950ca4a80b777b62e49ecf9f3af6b1118595f`.
- **CI:** GitHub CI #535 يشمل P5-E contract، integrated ADMIN+MFA Browser acceptance، وread-only central-admin release audit بعد بوابات P5-A/B/C/D.
- **Vercel:** exact-head Git Preview `dpl_6aP3TGiq7r7ijK8pVcftiTjkunYM` = READY ومربوط بنفس SHA.
- **Preview isolation:** الأسرار الحساسة branch-scoped على P5-E دون قراءة قيمها؛ علامة مؤقتة في Supabase Test ظهرت عبر exact-head Preview ثم حُذفت إلى صفر. Production لم تُعدّل، ولا يوجد فيها جدول `EditorialContent` الحالي.
- **الأمان:** ADMIN + MFA باقٍ كحد الدخول الإداري الحقيقي، والمالية محمية بـ `VIEW_FINANCE`، ولا fake notification/demo runtime truth.
- **النظافة:** runtime error/fatal = صفر، review/toolbar threads = صفر، Test disposable state = صفر، ولا external money activation.
- **التالي:** Phase 6 — Mobile App — هو المسار التالي في الخطة، دون بدء تنفيذ جديد ضمن commit الإغلاق هذا.

### إغلاق P6-A — Mobile Customer Auth & API Foundation — 2026-10-04

- **الحالة:** DONE / CLOSED؛ ارتفعت Phase 6 من **25٪ إلى 40٪ ACTIVE**.
- **Implementation head:** `fa2cd9ed0aa55ca9378c31f33ca65e3994023c20`.
- **CI:** GitHub CI #538 / run `37185594869` = SUCCESS على exact head، وهو المرجع للـfull Vitest/PostgreSQL 17 gates التي لا يمكن إغلاقها محليًا دون قاعدة حقيقية.
- **Vercel:** Git Preview `dpl_3mmvi5strt9tnH5L1FjjcAv7og4e` = READY على نفس SHA.
- **Mobile Auth:** CUSTOMER-only bearer token بعلامة issuer/audience مستقلة، Mobile v1 login/register/me، ورفض ADMIN دون كشف نوع الحساب.
- **Native app:** SecureStore للتوكن فقط، fail-closed `EXPO_PUBLIC_API_BASE_URL`، `credentials: omit`، واستعادة جلسة/login/register/account/logout عربية/RTL.
- **Web security:** web cookie/CSRF/trusted-origin semantics بقيت كما هي؛ Security Gate يسمح فقط بمساري Mobile POST المحددين ويثبت عدم استخدام cookie/session bypass.
- **Preview smoke:** root = HTTP 200؛ `/api/mobile/v1/auth/me` دون token = 401؛ login/register بمدخل ناقص = 400 دون fixture mutation.
- **Preview isolation:** علامة مؤقتة في Supabase Test ظهرت عبر exact-head Preview ثم حُذفت إلى صفر؛ Production لم تُعدّل ولا تحتوي جدول `EditorialContent` الحالي.
- **النظافة:** runtime error/fatal = صفر، GitHub review threads = صفر، Vercel toolbar threads = صفر، ولا external money activation.
- **التالي:** P6-C — Mobile Booking & Availability — **PLAN REQUIRED / NOT STARTED**.


### إغلاق P6-B — Mobile Discovery & Service Details — 2026-10-04

- **الحالة:** DONE / CLOSED؛ ارتفعت Phase 6 من **40٪ إلى 55٪ ACTIVE**، والحزمة التالية هي **P6-C — Mobile Booking & Availability**.
- **Implementation head:** `56afb263278676980269a6dc39b0936e63fe1fd7`.
- **CI:** GitHub CI #540 / run `37191957326` = SUCCESS على exact implementation head، بما في ذلك full tests، isolated PostgreSQL migrations، build، Mobile TypeScript/Expo، Browser/E2E، وبوابات PostgreSQL والإصدار السابقة.
- **Vercel:** exact-head redeploy `dpl_LLZCg9RPrkg4GNQ1aurBLybNS6gv` = READY على نفس SHA بعد نقل branch-scoped `DATABASE_URL`/`AUTH_SECRET`/`MFA_ENCRYPTION_KEY` من P6-A إلى P6-B بتغيير metadata فقط دون فك تشفير أو قراءة القيم.
- **Mobile Discovery:** تصفح مجهول للسكن والنقل والحج/العمرة والرحلات الشاملة، مع فلاتر الخادم وcursor pagination وتفاصيل authoritative من نفس read models المستخدمة في الويب.
- **Mobile UI:** رئيسية اكتشاف عربية/RTL، نتائج بفلاتر وحالات loading/error/empty، وتفاصيل تعرض السعر/التوفر/البرنامج/المكونات دون اختلاق بيانات. زر «متابعة الحجز» معطّل ضمن P6-B ولا ينشئ حجزًا.
- **Preview smoke:** root = 200؛ قوائم stays/transport/campaigns/packages = 200؛ campaign kind غير صالح = 400؛ stay detail مجهول = 404؛ الفحص read-only ولم ينشئ fixtures.
- **الأمان والنطاق:** لا Prisma مباشر داخل Mobile discovery adapters، لا أسرار/PII، لا ADMIN/provider mobile access، ولا booking/payment/refund/payout/nearest-me/map/compare activation.
- **النظافة:** runtime error/fatal = صفر، GitHub review threads = صفر، Vercel toolbar threads = صفر، ولا Production mutation ولا external money activation.
- **التالي:** P6-C — Mobile Booking & Availability — **PLAN REQUIRED / NOT STARTED**.

### إغلاق P6-C — Mobile Booking & Availability — 2026-10-04

- **الحالة:** DONE / CLOSED؛ ارتفعت Phase 6 من **55٪ إلى 70٪ ACTIVE**، والحزمة التالية هي **P6-D — My Trips & Account**.
- **Candidate implementation head:** `39fd66985074d6f3cc5205348d4c00cc3c49f49f`؛ PR #73 فُتح Draft وكان mergeable.
- **CI:** GitHub CI #542 / run `37199205684` = SUCCESS على exact candidate head، بما يشمل connected PostgreSQL/full tests/build/mobile/browser/release gates.
- **Vercel:** exact-head redeploy `dpl_5cqVmKG6DmGw7bVBanbpwmA4bsnC` = READY على نفس SHA بعد نقل branch-scoped Test metadata لـ `DATABASE_URL` و`AUTH_SECRET` و`MFA_ENCRYPTION_KEY` و`BOOKING_HOLD_MINUTES` دون قراءة القيم السرية.
- **Mobile Booking:** تدفق عربي/RTL حقيقي للاختيار → Server Review authoritative → idempotent create → شاشة نجاح صادقة للسكن والنقل والحج/العمرة والرحلات الشاملة.
- **Preview smoke:** تسجيل CUSTOMER عبر Mobile v1 = PASS؛ stay availability = PASS؛ المراجعة أعادت `800 SAR` من الخادم؛ create = PASS؛ إعادة نفس idempotency key أعادت نفس reference؛ lifecycle = `HOLDING`؛ لا PaymentAttempt.
- **دليل قاعدة Test:** حجز واحد + سجل idempotency واحد فقط؛ نافذتا السكن انخفضتا مرة واحدة `4 → 3`؛ `PaymentAttempt=0`؛ `Refund=0`.
- **التنظيف:** المستخدم والحجز وidempotency/allocation والتوفر والسعر والوحدة والسكن والمزود المؤقتة عادت جميعها إلى صفر. Production لم تُعدّل.
- **الأمان:** CUSTOMER bearer هو سلطة الهوية الوحيدة؛ السعر/السعة/المزود/المستخدم لا تُقبل كسلطة من العميل؛ لا ADMIN/provider native booking؛ لا payment/refund/bank/payout activation.
- **النظافة:** runtime error/fatal = صفر، GitHub review threads = صفر، Vercel toolbar threads = صفر.
- **الدمج الفعلي:** PR #73 دُمج في `main` عند `cfa47994b782bbf43ba53575b251f34bc7ac9d4d`. بعد الدمج ظهرت مراجعة Codex على head `c6c5ae22` وفيها **2×P1 + 5×P2**؛ لذلك لا يُسمح ببدء تنفيذ P6-D قبل إغلاق تصحيح post-merge.
- **بوابة post-merge hardening:** الفرع `ai/phase-6-p6c-post-merge-hardening` مبني من `main@cfa47994`. الإصلاحات المحلية تعالج: تحويل minor units قبل العرض؛ رفض النقل الذي بدأ في availability/review/create/package-create؛ توحيد حد package selections إلى 32؛ إبقاء `maxGuests=null` صالحًا وفق نموذج المزود؛ مسح الجلسة وإعادة login عبر bounded return path عند 401؛ تمرير `PRICING_TOKEN_CONFIG` إلى 503؛ والتحقق الداخلي من كمية INDIVIDUAL دون كشف العدد للعميل.
- **دليل hardening المحلي:** focused = **8 ملفات / 55 اختبارًا PASS**؛ expanded P6/P3-E/security = **29 ملفًا / 174 اختبارًا PASS**؛ changed-file ESLint = 0 errors؛ Mobile TypeScript PASS؛ Root TypeScript PASS بعد Prisma generate مؤقت ثم restore؛ production webpack build PASS مع **88/88** صفحة؛ Expo Doctor **21/21 PASS**؛ Metro clean-cache وصل إلى ready على المنفذ 8094 ثم أُوقف.
- **نظافة Test DB:** البادئة `p6c_smoke_20261004*` = صفر في users/providers/accommodations/units/windows/prices/idempotency. Production لم تُعدّل.
- **حساب التقدم:** تبقى Phase 6 عند **70٪ ACTIVE** لأن P6-C دُمجت فعليًا، لكن الـ70٪ لا تعني أن بوابة hardening مغلقة. **P6-D PAUSED** حتى نجاح exact-head CI + Vercel Preview + مراجعة/logs للـhardening PR ودمجه.

## المرحلة 1 — مغلقة 100٪

**تاريخ الإغلاق:** 2026-09-20

الهدف كان تثبيت النسخة الحالية وتجهيزها كخط أساس نهائي ومستقر قبل الانتقال إلى استكمال بوابات مقدمي الخدمات.

- [x] مراجعة تشغيل الويب والصفحات الأساسية آليًا عبر Browser Smoke والـE2E المعتمد.
- [x] مطابقة قاعدة Supabase النشطة مع migrations المعتمدة حتى `20260920003000_harden_supabase_postgres_only`.
- [x] التحقق من Vercel Preview على رأس المرحلة — PASS.
- [x] تشغيل بوابات الجودة المناسبة على رأس المرحلة — CI PASS، بما يشمل migrations/lint/tests/build/browser smoke/Release Gates/E2E.
- [x] التحقق من عزل Fixtures / Demo data — Fail-Closed في production ويتطلب تفعيلًا صريحًا خارجها.
- [x] تطبيق حماية Supabase PostgreSQL-only على البيئة النشطة: RLS على 29/29 جدول تطبيق، وإزالة منح `anon` و`authenticated` المباشرة.
- [x] توثيق القرارات والمخاطر الحالية في `AI-HANDOFF.md` ووثائق التنفيذ.
- [x] تنفيذ live smoke يدوي على Preview بعد alignment النشط للمسارات `/`, `/login`, `/provider/login` — PASS عبر متصفح المستخدم.
- [x] توثيق حماية الاستعادة المناسبة للخطة الحالية: Supabase Free لا يوفر Scheduled Backups للمشروع، لذلك أُنشئت نسخة تطبيق خارجية يدوية في `D:\Backups\RehelhAlharamin-2026-09-20` تحتوي `schema.sql` بحجم 65,229 بايت و`data.sql` بحجم 15,975 بايت، ثم حُذف حساب النسخ المؤقت ونُظفت الأسرار المحلية.

### ما أُنجز منذ 85٪ حتى الإغلاق

- إعادة تشغيل بيئة Supabase الاختبارية واستخدامها كبيئة rehearsal.
- تطبيق migrations المتأخرة الخاصة بـMFA والدورة المالية بنجاح على Test.
- اكتشاف تعرض جداول `public` افتراضيًا لأدوار Supabase Data API رغم قرار PostgreSQL-only.
- إضافة migration دفاعية متوافقة مع vanilla PostgreSQL CI لإغلاق هذا المسار.
- تحقق أمني على Test ثم على Supabase النشط: RLS مفعّل على جداول التطبيق، ومنح `anon`/`authenticated` المباشرة على الجداول = `0`.
- تطبيق migrations السبعة المتأخرة بالترتيب على `RehelhAlharamin` بعد موافقة صريحة.
- مطابقة سجل Prisma إلى 14 migration مطبقة حتى `20260920003000_harden_supabase_postgres_only` مع checksums مطابقة لملفات المستودع.
- بقاء البيانات التشغيلية الأساسية كما كانت بعد التغيير: 5 مستخدمين، 3 سجلات سكن، 2 نقل، 0 حجوزات، 0 مقدمي خدمات.
- Supabase Security Advisor بعد hardening لا يعرض خطأ `RLS Disabled in Public`؛ المتبقي INFO فقط لعدم وجود RLS policies، وهو متوقع لأن Supabase Data API غير مستخدم.
- نجاح CI الكامل وVercel Preview على رأس المرحلة، مع Browser smoke وRelease Gates وE2E ناجحة.
- تحقق live يدوي من الصفحة الرئيسية وصفحة دخول العميل وصفحة دخول مقدم الخدمة على Preview المنشور — PASS.
- إنشاء نسخة استعادة خارجية لتطبيق `public` عبر `pg_dump` داخل Docker، ثم إزالة دور النسخ المؤقت `backup_ro_20260920` والتحقق من عدم بقائه.

## المرحلة 2 — مغلقة 100٪

الهدف: إكمال بوابات مقدمي الخدمات للسكن والنقل والحج والعمرة حتى يستطيع مقدم الخدمة إدارة النشاط من التسجيل والاعتماد وحتى تنفيذ الحجوزات، مع إغلاق الفجوات المتبقية في الأسعار والتوفر والسعة والموظفين والصلاحيات.

### سجل إغلاق P2-A — 2026-09-21

- أُغلقت P2-A عند **80٪** بعد اكتمال أدلة الإصدار المطلوبة. P2-A **DONE**، بينما P2-B غير نشطة ولم تبدأ.
- تحت Node `v22.23.2` وpnpm `11.19.0`: نجح الانحدار المركز للمهام 1–7 (`11` ملفات و`127` اختبارًا)، ونجح `pnpm.cmd lint` و`node --check scripts/e2e-provider-campaign-gate.mjs`.
- فشل `pnpm.cmd exec tsc --noEmit`، وكذلك `pnpm.cmd build` بعد نجاح التجميع، بسبب مراجع المسارات الثمانية المعروفة والقديمة في `.next/dev/types/validator.ts`. لم تُعدّل هذه الآثار المولدة ضمن Task 8.
- `DATABASE_URL` غير موجود محليًا؛ لذلك توقف `node scripts/e2e-provider-campaign-gate.mjs` قبل أي assertion برسالة `DATABASE_URL is required` ولم يطبع `PROVIDER_CAMPAIGN_GATE: PASS`. كما تبقى أعطال PostgreSQL المعروفة الموروثة من Task 7 في `pricing-postgres-integration` و`financial-lifecycle-postgres` و`financial-policy` غير قابلة للتحقق محليًا من دون عنوان PostgreSQL معزول وصالح.
- لا يوجد في Task 8 ادعاء بنجاح GitHub CI أو PostgreSQL 17 release gate أو Vercel Preview أو smoke يدوي. لم يتم push أو merge أو تعديل `main` أو حالة PR.

**أدلة إغلاق P2-A:**

1. [x] GitHub Actions CI نجح للرأس المدفوع `12733e80c5bd9a7520581925d49ab4028a7f73fa`، بما يشمل `PROVIDER_CAMPAIGN_GATE: PASS`.
2. [x] Vercel Preview للرأس نفسه نجح.
3. [x] أُجري smoke يدوي ناجح على Preview لمسار HAJJ_UMRAH: فتح البوابة، تحميل `/provider/services` بعد تطبيق migration، فتح نموذج الإنشاء، إنشاء UMRAH DRAFT حقيقي، فتح التفاصيل، وظهوره في القائمة؛ لم تظهر رسالة عدم التوفر، ونُظفت البيانات المؤقتة بالكامل.
4. [x] دليل smoke اليدوي السابق للسكن والنقل محفوظ كما هو ولم يُعاد تشغيله.

وتبقى نسبة **20٪** للأعمال اللاحقة في Phase 2؛ لا يوجد دليل إصدار غير محلول ضمن إغلاق P2-A.

### سجل إغلاق P2-B — 2026-09-22

- أُغلقت P2-B — Campaign commerce عند **DONE** بعد اكتمال أدلة الإصدار على implementation HEAD `cca77e369f6715ceb6406fc96c1a10fac93f8207`.
- الأدلة المؤكدة: GitHub CI run **#231 SUCCESS**، migration PostgreSQL المعزول **PASS**، اختبارات/build/browser/security وP2-A/P2-B release gates **PASS**، وVercel Preview **SUCCESS** على الرأس نفسه.
- Preview smoke اليدوي **PASS**: Arabic/RTL campaign، Program Days، إنشاء السعر واستمراره، عرض minor-unit، PATCH إلى `30050 = 300.50`، `version=2` وAuditLog؛ وStrong `X-Resource-ETag`.
- Smoke السعة **PASS**: `40 -> 50`، `reserved=0`، `available=40 -> 50`، `version=1`، وAuditLog. كما ثبتت صلاحيات read-only، منع التعديل بعد `non-DRAFT`، وعدم كسر regression للسكن/النقل.
- تنظيف Preview الصفري الدقيق: `CampaignPrice`, `CampaignCapacity`, `CampaignProgramDay`, `AuditLog`, `Campaign`, `Accommodation`, `TransportService`, `ProviderMembershipPermission`, `ProviderMembership`, `ProviderOrganization`, `User`.
- ارتفعت Phase 2 من **80٪ إلى 85٪** بإضافة وزن P2-B البالغ 5 نقاط؛ المتبقي **15٪**. القاعدة العامة لتقدم المشروع محفوظة، ولا يعني ذلك دمجًا في `main`.
- الخطوة التالية المحددة: **P2-C — Members, roles and permissions self-service**. لم يبدأ التنفيذ.

### سجل إغلاق P2-C — 2026-09-23

- أُغلقت P2-C — Members, roles and permissions self-service عند **DONE** على implementation HEAD `f1b763c5ac2dfa2e72eaf8c5603a9729c37f23af`.
- GitHub CI **#236 SUCCESS** على الرأس نفسه: migrations، lint، **68 ملف اختبار / 409 اختبارات**، build، Mobile/Expo، Playwright، Release Gate 4، customer/admin E2E، Provider Portal، Campaign P2-A/P2-B، وRelease Gate 3 security كلها PASS.
- Vercel deployment على الرأس نفسه **SUCCESS**، والـManual Preview smoke على الكود نفسه **PASS** للأدوار OWNER/ADMIN/MANAGER/STAFF، MFA، CSRF، Trusted Origin، cross-tenant 404، إدارة الدور والتفعيل/التعطيل، وعدم تسريب حقول المصادقة الحساسة.
- إصلاحا الإغلاق المثبتان: محاذاة صلاحيات UI مع الخادم (`9c8a754`) وعزل تزامن العضو في `x-provider-member-version` (`f1b763c`).
- تحقق cleanup مباشر في قاعدة Preview بالبادئة `p2c-smoke-20260923-0948`: صفر صفوف في `User`, `ProviderOrganization`, `ProviderMembership`, `ProviderMembershipPermission`, و`AuditLog`.
- المراجعة المستقلة للفرق الكامل من `7b86700` إلى `f1b763c`: لا Critical ولا Important. ملاحظتا hardening Minor فقط: malformed member-version قد يصل إلى 500 بدل 400، وسباق duplicate attach المتزامن قد يعتمد على unique constraint وينتهي 500 بدل 409 للطلب الخاسر؛ لا تمنحان صلاحيات ولا تسربان بيانات.
- ارتفعت Phase 2 من **85٪ إلى 90٪**؛ المتبقي **10٪**. الحزمة التالية هي **P2-D — Provider profile self-service** ولم تبدأ.
- هذا الإغلاق لا يعني merge إلى `main`، ولا يوجد merge مصرح به.

### سجل إغلاق P2-D — 2026-09-23

- أُغلقت P2-D — Provider profile self-service عند **DONE** على implementation HEAD `4d5e543f9894c99e6e8b2181814ca7ec30ebf9c2`.
- أضيفت تعديلات الملف التي يملكها مقدم الخدمة فقط، مع بقاء الاسم القانوني والنوع وحالة/نسخة الاعتماد تحت تحكم الإدارة، وحُفظت ضوابط `MANAGE_PROFILE` + MFA + Trusted Origin + CSRF + tenant isolation + `x-provider-profile-version`.
- GitHub CI **#243 SUCCESS**: **75 ملف اختبار / 444 اختبارًا PASS**، migrations المعزولة، lint، build، Mobile/Expo، Playwright، Release Gate 4، customer/admin E2E، Provider Portal، Provider Campaign gate، وRelease Gate 3 security كلها PASS.
- Vercel deployment على الرأس النهائي `4d5e543` أصبح **READY**.
- Manual Preview smoke الموثق **PASS** على `269c462` للأدوار OWNER/ADMIN/MANAGER/STAFF، مع MFA/CSRF/Trusted Origin/cross-tenant 404/concurrency/field-boundaries/document submission وعدم تسريب الحقول الحساسة. بعد هذا الـsmoke لم يُضف سلوك توسعة؛ التغييرات اللاحقة شددت التحقق من تواريخ المستندات ووصلت فحص pre-MFA في Release Gate، وغطتها الاختبارات والـCI.
- cleanup مباشر للبادئة `p2d-smoke-20260923-1623`: صفر صفوف متبقية في المستخدمين، مقدمي الخدمات، العضويات، الصلاحيات، المستندات، التدقيق، MFA، ومتطلبات المستندات المؤقتة.
- المراجعة المستقلة النهائية على `4d5e543`: لا actionable correctness regression؛ وأكدت tenant-scoped permissions وMFA وTrusted Origin وCSRF والتحقق من الحقول والتزامن.
- ارتفعت Phase 2 من **90٪ إلى 93٪**؛ المتبقي **7٪** موزع على P2-E = 4٪، P2-F = 1٪، P2-G = 2٪.
- هذا الإغلاق لا يعني merge إلى `main`، ولا يوجد merge مصرح به.

### سجل إغلاق P2-E — 2026-09-24

- أُغلقت **P2-E — Booking operations and fulfillment** على implementation HEAD `a2b54b42dd467febf7becd7d5eb8e58837c2f059`.
- Exact-head Vercel Preview كان **READY**، وفحص OWNER/ADMIN/MANAGER/STAFF وMFA وCSRF وTrusted Origin وcross-tenant 404 وtiming/version guards وعدم تسريب الحقول الحساسة **PASS**.
- اختبار واجهة HOLDING/CONFIRMED على Preview **PASS**، واختبارات P2-E المستهدفة **5 ملفات / 34 اختبارًا PASS**.
- cleanup للبادئة `p2e-preview-final-20260924c` تحقق بصفر صفوف في users/providers/memberships/bookings/stays/units/audits/MFA، و`git status` عاد CLEAN.
- ارتفعت Phase 2 من **93٪ إلى 97٪**.

### سجل إغلاق P2-F — 2026-09-24

- أُغلقت **P2-F — Unified portal UX and navigation** على implementation commit `10676db`.
- توحدت الملاحة حسب الصلاحيات، ودخلت حملات الحج والعمرة في مؤشرات لوحة المزود، وعُرّبت حالات الخدمات، وصارت روابط الأسعار/التوفر للسكن والنقل تظهر فقط مع صلاحيات القراءة المناسبة.
- قبول P2-F المستهدف **2 ملفات / 17 اختبارًا PASS**، وانحدار بوابة المزود **9 ملفات / 91 اختبارًا PASS**، وlint و`git diff --check` PASS.
- TypeScript المحلي بقي محجوبًا بالـPrisma Client المولّد القديم الموروث من P2-E لأن `DATABASE_URL` غير متاح لـ`prisma generate`; لا توجد diagnostics جديدة خاصة بـP2-F. الإغلاق النهائي للـbuild/CI/Preview يقع ضمن P2-G.
- ارتفعت Phase 2 من **97٪ إلى 98٪**؛ المتبقي فقط **P2-G = 2٪**.

### سجل إغلاق P2-G — 2026-09-24

- أُغلقت **P2-G — Release Gate, security and Preview verification** على HEAD `52e126453959e7982d8fe2983e5a7263a52b6d36`.
- GitHub CI run **#252 SUCCESS** على نفس الرأس؛ نجحت PostgreSQL isolated migrations وlint وtests وbuild وMobile TypeScript/Expo/EAS/Doctor وPlaywright وRelease Gate 4 وcustomer/admin E2E وProvider Portal وCampaign gate وRelease Gate 3 security.
- Vercel exact-head Preview `haramain-journey-r0v1pr826-rehelh.vercel.app` أصبح **READY** على نفس SHA.
- Authenticated Preview smoke لمسار P2-F كان **PASS** على `040cf4d` قبل patch Expo فقط؛ لم يتغير كود الويب بعده، والـCI/Vercel النهائيان على `52e1264` نجحا.
- cleanup للبادئة `p2g-preview-final-20260924a` تحقق بصفر users/providers/memberships/services، ثم أزيل deployment المساعد المؤقت وتأكدت إزالته بـ404.
- PR #51 بقي **Draft / open** ولم يتم merge إلى `main`.
- ارتفعت Phase 2 من **98٪ إلى 100٪ DONE**؛ لا توجد حزمة متبقية في المرحلة 2.

تم تفعيل المرحلة 3 بتكليف صريح في 2026-09-24. لا يجيز هذا التفعيل merge إلى `main` ولا بدء Phase 4.

## المرحلة 3 — مغلقة 100٪

**تاريخ التفعيل:** 2026-09-24
**وثيقة التصميم:** `docs/superpowers/specs/2026-09-24-phase-3-customer-experience-design.md`
**تصميم P3-B:** `docs/superpowers/specs/2026-09-25-p3b-accommodation-transport-experience-design.md`
**خطة P3-B:** `docs/superpowers/plans/2026-09-25-p3b-accommodation-transport-experience.md`
**تصميم P3-C:** `docs/superpowers/specs/2026-09-25-p3c-hajj-umrah-customer-experience-design.md`
**خطة P3-C:** `docs/superpowers/plans/2026-09-25-p3c-hajj-umrah-customer-experience.md`
**Execution status:** Phase 3 = 100% DONE. Phase 4 = 65% ACTIVE; P4-B is DONE and merged; P4-C is at SPEC REVIEW; P4-A external activation remains deferred.

| الحزمة | الوزن | الحالة الحالية |
|---|---:|---|
| P3-A — Public Discovery & Unified Search | 3٪ | **DONE** — public browsing + unified search + specialized routing + protected booking boundary |
| P3-B — Accommodation & Transport Experience | 4٪ | **DONE** — truthful scalable stays/transport discovery, details, verified location, optional comparison |
| P3-C — Hajj & Umrah Customer Experience | 4٪ | **DONE** — anonymous Hajj/Umrah discovery, authoritative price/capacity, itinerary, comparison, protected booking handoff |
| P3-D — Comprehensive Trips & Packages | 4٪ | **DONE** — real comprehensive-trip domain, truthful composition/price/availability, details/timeline, comparison, protected booking boundary |
| P3-E — Booking Journey & Auth Handoff | 5٪ | **DONE** — auth handoff, authoritative review, atomic/idempotent booking creation, exact-head CI/Vercel/Preview closure |
| P3-F — «رحلتي» | 3٪ | **DONE** — owner-scoped history/detail, safe snapshots, truthful lifecycle, exact-head CI/Vercel/Preview closure |
| P3-G — Customer Release Gate | 2٪ | **DONE** — final integrated customer release gate + exact-head CI/Vercel/Preview verification + zero cleanup |

تسلسل التقدم المعتمد: **75 → 78 → 82 → 86 → 90 → 95 → 98 → 100٪**.
حدود المرحلة ثابتة: **لا دفع حقيقي، لا استرداد مالي، لا تسويات، لا عمولات، ولا سياسة إلغاء/استرداد إنتاجية داخل Phase 3**؛ هذه تخص Phase 4.

### سجل إغلاق P3-A — 2026-09-24

- أُغلقت **P3-A — Public Discovery & Unified Search** على implementation HEAD `8b40e6fdad11e336ee8375ed4b73c2247ffb00a6`، وارتفعت Phase 3 من **75٪ إلى 78٪**.
- GitHub CI run **#254 SUCCESS** على نفس الرأس: Prisma generate، PostgreSQL 17 isolated migrations، lint، full tests، build، Mobile/Expo/EAS/Doctor، Playwright browser smoke، Release Gate 4، customer/admin E2E، Provider Portal، Campaign gate، وRelease Gate 3 security كلها PASS.
- Vercel exact-head Preview `haramain-journey-e0i3juczx-rehelh.vercel.app` أصبح **READY** على نفس SHA.
- Preview smoke بدون جلسة تطبيق: `/` و`/stays` و`/transport` و`/umrah` و`/hajj` و`/packages` أعادت 200 مع المحتوى العام الصحيح؛ `/booking` أعاد 307 إلى `/login`.
- اختبارات P3-A المركزة محليًا: **6 ملفات / 32 اختبارًا PASS**. Node 22.23.2: lint PASS، TypeScript PASS بعد توليد Prisma Client من الـschema الحالي، production build PASS، و`git diff --check` PASS.
- لم تُنشأ أي fixtures مؤقتة في Preview أثناء P3-A؛ لذلك لا توجد صفوف اختبار أو cleanup لقاعدة البيانات في هذا الإغلاق.
- عند إغلاق P3-A لم يكن P3-B قد بدأ؛ صُمم وخُطط له لاحقًا ثم أُغلق في سجل P3-B أدناه. لم يبدأ أي عمل مالي من Phase 4 ضمن P3-A.

### سجل إغلاق P3-B — 2026-09-25

- أُغلقت **P3-B — Accommodation & Transport Experience** على implementation HEAD `2c73e21e2cbd13bb30a32be1766371e5cf4c5cf9`، وارتفعت Phase 3 من **78٪ إلى 82٪**.
- GitHub CI run **#265 SUCCESS** على نفس implementation HEAD: PostgreSQL 17 migrations، lint، **103 ملفات / 581 اختبارًا PASS**، production build، Mobile TypeScript/Expo/EAS/Doctor، Playwright **8/8 PASS**، `CUSTOMER_P3B_GATE: PASS`، Release Gate 4، customer/admin E2E، Provider Portal، Campaign gate، وRelease Gate 3 security كلها PASS.
- Vercel exact-head Preview `haramain-journey-qhc92rcdt-rehelh.vercel.app` أصبح **READY** على نفس SHA.
- Preview smoke على implementation lineage قبل إصلاحات hardening النهائية أثبت: progressive loading من 20 نتيجة مع cursor، تسعير INDIVIDUAL فقط، فلاتر الضيوف/النوع/سعة النقل، صفحات التفاصيل، المقارنة الاختيارية، بقاء `/booking` محميًا، graceful route fallback، و`Cache-Control: private, no-store` عند استخدام موقع العميل. إصلاحات الإغلاق اللاحقة اقتصرت على deterministic duplicate pricing، verified-only public location، وحد أقصى **30 ليلة** للبحث العام، وغطاها CI #265 والاختبارات المركزة والمراجعة المستقلة النهائية.
- cleanup للبادئة `p3b-preview-20260925-1305-2685e1b` تحقق بصفر بقايا في `AvailabilityWindow`, `AccommodationUnit`, `PricePlan`, `Accommodation`, `TransportService`, `AuditLog`, `ProviderMembershipPermission`, `ProviderMembership`, `ProviderOrganization`, و`User`. كما حُذفت fixtures فحص الأسعار `p3b-review-price-20260925-*` وتأكد صفر بقاياها.
- الاختبارات المركزة النهائية لـP3-B: **16 ملفًا / 65 اختبارًا PASS**، و`git diff --check` PASS.
- المراجعة المستقلة النهائية على `2c73e21`: **لا Critical ولا Important**؛ تحققت من التسعير، الإحداثيات الموثقة فقط، حد 30 ليلة، خصوصية الموقع، SQL/cursors، tenant isolation، graceful Maps failure، وحدود booking/auth.
- لم يبدأ P3-C ولا P3-E ولا Phase 4 عند إغلاق P3-B؛ بدأ P3-C لاحقًا وأُغلق في السجل التالي.

### سجل إغلاق P3-C — 2026-09-25

- أُغلقت **P3-C — Hajj & Umrah Customer Experience** على implementation HEAD `7de4672a7c165b057c141088a497d0d8bcb72e75`، وارتفعت Phase 3 من **82٪ إلى 86٪**.
- GitHub CI run **#271 SUCCESS** (run id `36146315324`) على نفس implementation HEAD: migrations، lint، full tests، P3-C unit/security gate، production build، Mobile/Expo/EAS/Doctor، Browser smoke، P3-B gate، `CUSTOMER_P3C_GATE: PASS`، financial lifecycle، customer/admin E2E، Provider Portal، Provider Campaign، وRelease Gate 3 security كلها PASS.
- Vercel exact-head Preview `haramain-journey-dc9xfm0md-rehelh.vercel.app` أصبح **READY** على deployment `dpl_J6Y8Rnf9moi4UNoSfjWskvaftj6x` لنفس SHA.
- Preview smoke على الرأس نفسه أكد `/hajj` كصفحة عامة HTTP 200 مع فلاتر الحج العربية المتوقعة؛ `/umrah` وحدّ `/booking` غطتهما Browser/E2E CI على نفس SHA، مع بقاء `/booking` محميًا وإعادة الضيف إلى `/login`. قد تعترض Vercel Deployment Protection الطلب الخارجي قبل التطبيق في بعض المحاولات.
- بوابة P3-C PostgreSQL أثبتت فصل الحج عن العمرة، السعر والسعة الموثوقين، استبعاد draft/unapproved/sold-out/insufficient-capacity، تفاصيل البرنامج والمقارنة، وعدم تعديل `reservedCapacity` أو إنشاء `Booking` أثناء القراءة.
- cleanup للبادئة الفريدة `p3c-gate-*` يثبت صفر بقايا في `CampaignProgramDay`, `CampaignPrice`, `CampaignCapacity`, `Campaign`, `AuditLog`, `ProviderMembershipPermission`, `ProviderMembership`, `ProviderOrganization`, و`User` قبل إعلان `CUSTOMER_P3C_GATE: PASS`.
- المراجعة المستقلة النهائية: **لا Critical ولا Important متبقية**؛ أُغلقت ملاحظة إثبات cleanup، وتحققت المراجعة من visibility/type isolation، price/capacity truth، itinerary contiguity، query/cursor safety، compare revalidation، provider privacy، وحد P3-E للحجز.
- لم يبدأ P3-D ولا P3-E ولا Phase 4. الحزمة التالية هي **P3-D — PLAN REQUIRED / لم تبدأ**. PR #55 بقي Draft ولم يتم merge إلى `main`.

### سجل إغلاق P3-D — 2026-09-26

- أُغلقت **P3-D — Comprehensive Trips & Packages** على implementation HEAD `e98bed6e0de514ae73ce92e964cde2e30f23d3d9`، وارتفعت Phase 3 من **86٪ إلى 90٪**.
- GitHub CI run **#278 SUCCESS** (run id `36214618687`) على نفس الرأس: PostgreSQL 17 migrations، lint، full tests، P3-D unit/security، production build، Mobile/Expo/EAS/Doctor، Browser smoke، P3-B/P3-C/P3-D PostgreSQL gates، Release Gate 4، customer/admin E2E، Provider Portal، Provider Campaign، وRelease Gate 3 security كلها PASS.
- Vercel exact-head Preview `haramain-journey-h6cm78g4q-rehelh.vercel.app` أصبح **READY** على deployment `dpl_sJ6o7cNwZYQDXvKHxBUXKpWkRJ5W` لنفس SHA. `/packages` أعادت HTTP 200؛ Browser acceptance على نفس SHA يثبت retired legacy offer وحدّ `/booking` المحمي.
- الاختبارات المركزة النهائية لـP3-D: **12 ملفًا / 36 اختبارًا PASS**، و`git diff --check` PASS. التحقق المحلي السابق أعطى TypeScript/ESLint/build exit 0.
- بوابة `CUSTOMER_P3D_GATE` أثبتت الحقيقة الحية للأسعار والتوفر، fail-closed للمكونات المخفية/العملة المختلطة، عدم أي mutation للحجز/المخزون/المال أثناء القراءة، ثم cleanup بصفر fixtures قبل PASS.
- Supabase: migration الباقات الأساسية طُبقت أولًا على Test ثم النشط وسجل Prisma يطابق checksum المستودع. ملاحظة المراجعة الوحيدة ذات الأهمية — غياب RLS الصريح على الجدولين الجديدين — أُغلقت بمigration `20260926031500_harden_p3d_comprehensive_trips`; النشط الآن **0** جداول تطبيق `public` بلا RLS، و`anon/authenticated` بلا DML على جدولي P3-D.
- المراجعة النهائية: **لا Critical ولا Important متبقية**؛ تحققت من schema invariants، tenant isolation، cross-provider read-only composition، source-of-truth pricing/availability، chronology، hidden ids، static-offer retirement، booking boundary، وعدم تسرب P3-E/Phase 4.
- لم يبدأ P3-E أو P3-F أو P3-G أو Phase 4. الحزمة التالية **P3-E — PLAN REQUIRED / لم تبدأ**. Draft PR #56 بقي غير مدموج إلى `main`.

### سجل إغلاق P3-E — 2026-09-26

- أُغلقت **P3-E — Booking Journey & Auth Handoff** على implementation HEAD `c9d04e3c67766668cc4e48747987ba7e2e698fa0`، وارتفعت Phase 3 من **90٪ إلى 95٪**.
- GitHub CI run **#288 SUCCESS** (run id `36248596765`) على نفس الرأس، وVercel deployment `dpl_CkXB74RfjBjYybkZkEUaCi4VhsuF` = **READY** ومربوط بنفس SHA.
- exact-head Preview smoke: المسار المجهول وصل إلى `/login`؛ ثم باستخدام signed CUSTOMER smoke session غير منتهية الصلاحية وصل نفس الـPreview إلى `/booking/review` وأنشأ الحجز وعرض حالة النجاح. أُعيد إنشاء صف المستخدم المؤقت فقط لأن cleanup سابقًا كان قد حذفه، ثم حُذف مجددًا بعد الفحص.
- إثبات قاعدة البيانات: حجز `CAMPAIGN` واحد، `APPROVED`، quantity `1`، total `1200 SAR`، `reservedCapacity=1`، و`BookingIdempotency=1`، مع `PaymentAttempt=0` و`Refund=0`.
- cleanup النهائي: booking/idempotency/allocations/user/campaign/price/capacity/provider/PaymentAttempt/Refund الخاصة بالـfixture كلها **0**.
- المراجعة المستقلة النهائية: **NO CRITICAL OR IMPORTANT FINDINGS** بعد إصلاحات customerType package pricing، تطابق Review/Create، Business بدون public INDIVIDUAL quote، transport `travelDate`، وإعادة التحقق من انتهاء الحملة عند Create.
- حدود Phase 4 بقيت مغلقة: لا دفع حقيقي، لا refund execution، لا settlements/commissions/payouts/webhooks مالية.
- الحزمة التالية **P3-F — «رحلتي» — PLAN REQUIRED / لم تبدأ**. لا يعني هذا الإغلاق merge إلى `main` أو بدء P3-F تلقائيًا.

### سجل إغلاق P3-F — 2026-09-28

- أُغلقت **P3-F — «رحلتي»** على implementation HEAD `817ebe1e9ef4e499738c1aba0b5987d0ea8cbc9a`، وارتفعت Phase 3 من **95٪ إلى 98٪**.
- GitHub CI run **#295 SUCCESS** (run id `36376609587`) على نفس الرأس؛ TypeScript/ESLint/Prisma validate/build والبوابات الآلية المطلوبة خضراء.
- Vercel exact-head deployment `dpl_DUZBufVsPQyNNH8u4RiujRHcTC8M` = **READY** ومربوط بنفس SHA. ضُبطت متغيرات Preview الخاصة بفرع P3-F فقط، ولم تتغير Production.
- authenticated Preview smoke أنشأ حجز CAMPAIGN حقيقيًا عبر P3-E (quantity 2, total 2200 SAR, HOLDING)، وأثبت ظهور حجوزات المالك في `/trips`، فلتر PACKAGE، تفاصيل المرجع/السعر/الحالة، package component privacy، وعدم ظهور أي دفع/Refund/إلغاء مالي.
- cross-customer booking وunknown booking أعادا **HTTP 404** بنفس رسالة عدم الإتاحة، ولم يظهر حجز العميل الثاني في قائمة العميل الأول.
- قبل cleanup: مستخدمان مؤقتان و3 حجوزات، مع `PaymentAttempt=0` و`Refund=0`. بعد cleanup: users/bookings/idempotency/payments/refunds/campaign/price/capacity/package/provider/auth-rate-limit الخاصة بالـfixture كلها **0**.
- المراجعة المستقلة النهائية: **NO CRITICAL OR IMPORTANT FINDINGS** بعد إصلاح legacy transport حتى لا تُعرض أوقات live mutable كحقائق تاريخية. الملاحظة المتبقية Minor فقط حول cursor غير موقّع، مع بقاء owner scoping مانعًا لتسريب عميل آخر.
- حدود Phase 4 بقيت مغلقة: لا دفع حقيقي، لا refund execution، لا settlements/commissions/payouts/webhooks مالية.
- الحزمة التالية **P3-G — Customer Release Gate — PLAN REQUIRED / لم تبدأ**. لا يعني هذا الإغلاق merge إلى `main` أو بدء Phase 4.

### سجل إغلاق P3-G — 2026-09-28

- أُغلقت **P3-G — Customer Release Gate** على implementation HEAD `6ff9ebd5ef947dc748adf316ffd09c3769bc5d7c`، وارتفعت Phase 3 من **98٪ إلى 100٪ DONE**.
- GitHub CI run **#302 SUCCESS** (run id `36404208281`) على الرأس نفسه؛ نجحت isolated PostgreSQL migrations وlint وfull tests وP3-C/P3-D/P3-E/P3-F/P3-G unit/security contracts وbuild وMobile/Expo/EAS/Doctor وBrowser smoke وP3-E/P3-F/P3-G browser acceptance وP3-B/P3-C/P3-D/P3-E/P3-F gates و**E2E Customer Phase 3 release gate** وRelease Gate 4 وcustomer/admin E2E وProvider Portal/Campaign وRelease Gate 3 security.
- Vercel exact-head deployment `dpl_6We6KYuVFUJhsHSUK5Bd4XTf3aVN` = **READY** ومربوط بنفس SHA.
- authenticated Preview verification على exact-head أكمل المسار العام → auth handoff → booking review/create → «رحلتي» → التفاصيل. الحجز `cmul2tm7t000704jp177p4cyj` ثبت quantity 2 وtotal 2200 SAR وlifecycle `HOLDING`، بلا أي إجراء دفع/Refund/إلغاء مالي. عميل ثانٍ رأى حجز المالك ومعرفًا غير موجود كـHTTP 404 مع نفس رسالة عدم الإتاحة للمستخدم.
- قبل cleanup: مستخدمان مؤقتان وحجز واحد، reserved capacity = 2، مع `PaymentAttempt=0` و`Refund=0`. بعد cleanup: users/bookings/idempotency/allocations/payment attempts/refunds/campaign price/capacity/campaign/provider/auth-rate-limit الخاصة بالـfixture كلها **0**.
- آخر مراجعة مستقلة للفرع خرجت **NO CRITICAL OR IMPORTANT FINDINGS** بعد hardening لعزل cleanup وثقة الأدلة. التغييرات اللاحقة اقتصرت على normalization لأدلة review/trips/isolation/quantity/non-enumerating 404، وغطاها exact-head CI #302 بالكامل.
- لا Schema أو Feature منتج جديدة أضيفت في P3-G؛ حدود Phase 4 بقيت مغلقة. لا يعني هذا الإغلاق merge إلى `main` ولا تفعيل Phase 4.

## المرحلة 4 — المالية والدفع الحقيقي — 65٪ ACTIVE

**آخر تحديث:** 2026-09-29
**خط الأساس المعتمد:** 55٪
**قرار المالك:** الربط الفعلي مع شركة الدفع الخارجية ومفاتيح Sandbox/Live يؤجل إلى آخر بوابة قبل الإطلاق.

| الحزمة | الوزن | الحالة الحالية |
|---|---:|---|
| P4-B — Financial Cancellation & Refund Execution | 10٪ | **DONE** — internal cancellation/refund lifecycle, truthful customer UX, PostgreSQL/Browser/E2E gates, Preview smoke, and zero cleanup verified |
| P4-C — Financial Ledger, Commissions & Provider Payables | 10٪ | **DONE** — immutable ledger, commissions/payables/reconciliation, exact-head CI/Vercel, active Preview migration/security/smoke, and zero cleanup verified |
| P4-D — Settlements, Payouts & Financial Documents | 7٪ | NOT STARTED |
| P4-E — Financial Release Gate | 3٪ | NOT STARTED |
| P4-A — Real Payment Gateway & Webhooks | 15٪ | **INTERNAL IMPLEMENTATION VERIFIED / EXTERNAL ACTIVATION DEFERRED** |

### P4-C documentation closure — 2026-09-29

- **Status:** P4-C — Financial Ledger, Commissions & Provider Payables — **DONE / CLOSED**; Phase 4 moves **65٪ → 75٪**.
- **Implementation head:** `9c8c2330cb252bc73429430f78c7c37469b5d0ee`; GitHub CI #405 / `36586693403` = SUCCESS; exact-head Vercel deployment `dpl_9KLkqu2XhkBd69kTWrJK6ZSBM1q8` = READY.
- **Delivered:** immutable balanced ledger, commission rules and allocation snapshots, provider payable truth, reversals/reconciliation, safe finance read models/telemetry, deterministic historical adoption, verified payment truth before fulfillment recognition, zero-value boundary handling, and savepoint-backed atomic fulfillment finance writes.
- **Shared Preview DB:** P4-A history reconciled without duplicate DDL; P4-C migration applied successfully with repository-matching checksums. All 7 P4-C tables have RLS and no direct `anon`/`authenticated` DML; guard triggers/functions are hardened.
- **Adoption:** Preview contained no historical booking/payment/cancellation/terminal-fulfillment facts, so adoption was a verified no-op and no financial assumptions were invented.
- **Transactional DB smoke:** balanced POSTED ledger succeeded; immutability, non-zero amount, balance, and currency guards rejected invalid writes; reconciliation insert succeeded; full smoke transaction rolled back.
- **Cleanup:** all P4-C finance tables verified at zero rows after closure smoke.
- **Review:** no remaining Critical or Important findings; no payout/settlement execution and no public finance-authoring route introduced.
- **Next package:** P4-D — Settlements, Payouts & Financial Documents — **PLAN REQUIRED / NOT STARTED**. External P4-A payment-provider activation remains deferred.

ترتيب التقدم التنفيذي المعتمد بعد قرار تأجيل الربط الخارجي: **55 → 65 → 75 → 82 → 85 → 100٪**. لا تُمنح نقاط P4-A الخمس عشرة إلا بعد الربط الخارجي الحقيقي واختبار Sandbox/Preview والـcleanup والمراجعة النهائية في بوابة ما قبل الإطلاق.

### إغلاق P4-C — 2026-09-29
- الاتجاه المعتمد: نظام محاسبي كامل موزع على P4-C + P4-D؛ P4-C هي النواة المحاسبية وP4-D للتسويات والتحويلات والمستندات.
- المواصفة: `docs/superpowers/specs/2026-09-29-p4c-financial-ledger-commissions-payables-design.md`.
- الحالة: **DONE / CLOSED**؛ Phase 4 أصبحت **75٪** بعد إغلاق CI/Vercel/Preview migration/security/smoke/cleanup.
- لا Tap خارجي، لا payout فعلي، ولا نسب عمولة إنتاجية مخترعة في هذه المرحلة.

حالة P4-A الداخلية: الكود والعقد المحايد للمزود وTap adapter وHosted Checkout `src_all` والتحقق من HMAC والـidempotency وreconciliation وتجربة العميل وبوابات PostgreSQL/Browser/E2E منفذة ومتحققة على exact-head `bed8cf2ec47e2ca6ca131f04eefd8e9eb50bd05b`. GitHub CI Run #304 = SUCCESS وVercel Preview exact-head = READY. لا يوجد `TAP_SECRET_KEY` حقيقي محفوظ ولا اتصال خارجي فعلي ولا Production activation.

### سجل إغلاق P4-B — 2026-09-28
- Implementation HEAD: `1bb6cbf3e0863f90361f89558643962b9422224c`; PR #61 بقي Open/Ready أثناء التحقق.
- GitHub CI Run #307 (`36453240262`) = SUCCESS على exact-head، بما فيه P4-B unit/security + browser acceptance + PostgreSQL Release Gate 4 + E2E P4-B cancellation gate.
- Vercel Preview exact-head `dpl_HjKCiHzKiEJwjU8dFtWAJPxsjUSY` = READY. تم ضبط `CANCELLATION_QUOTE_MINUTES=5` على Preview لهذا الفرع فقط بعد فشل fail-closed 503؛ Production لم يتغير.
- قاعدة Preview النشطة تمت مواءمتها مع migration الملتزمة `20260928130000_add_p4a_payment_provider_correlation` بعد تحقق عدم وجود أكثر من محاولة دفع مفتوحة للحجز الواحد.
- authenticated smoke أثبت: full refund 1200 SAR → CANCELLED + Refund REQUESTED؛ replay بنفس المفتاح بلا أثر مكرر؛ cross-customer = unknown = 404؛ zero-refund بلا Refund row؛ وصفحتا «رحلتي» عرضتا الحقيقة دون ادعاء تحويل/استرداد مكتمل.
- cleanup النهائي = صفر users/bookings/payment attempts/quotes/cancellations/refunds/allocations للبادئة المؤقتة.
- final self-review: لا Critical ولا Important. Minor مؤجل: quote المنتهي يحتاج طلب/تحديث quote جديد بدل التجديد الصامت.
- نتيجة الإغلاق: Phase 4 انتقلت **55٪ → 65٪**. الربط الخارجي الحقيقي في P4-A ما زال مؤجلًا ولا تُحتسب نقاطه الـ15 حتى بوابة ما قبل الإطلاق.

## طريقة تحديث التقدم

عند كل إنجاز موثق:

1. يحدث بند المرحلة ذات الصلة.
2. تحدث نسبة المرحلة بناءً على العمل المثبت، لا على التقدير الزمني فقط.
3. تسجل الاختبارات أو الأدلة في `AI-HANDOFF.md` عندما تكون هناك مهمة هندسية نشطة.
4. عند وصول المرحلة إلى 100٪ توضع علامة **DONE** ويحدد تاريخ الإغلاق.
5. عند إغلاق مرحلة 100٪ تُسجل المرحلة التالية في الخطة فقط، ولا تُفعّل كمسار عمل إلا بتكليف صريح جديد.

## العلاقة مع مصادر الحقيقة الأخرى

- `AGENTS.md`: قواعد تشغيل الوكلاء والهندسة.
- `AI-HANDOFF.md`: المهمة الهندسية النشطة والمالك والفرع والاختبارات.
- `RELEASE_POLICY.md`: معنى الاستقرار والجاهزية للإنتاج وسياسة الفروع.
- `PROJECT-PROGRESS.md`: خريطة المراحل ونسب التقدم وموقع المشروع الحالي.

إذا تعارضت نسبة تقديرية هنا مع حالة Git أو الاختبارات أو متطلبات الإنتاج، تكون حالة Git والاختبارات والوثائق الهندسية الملزمة هي المرجع الأعلى.
