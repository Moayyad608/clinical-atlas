# Clinical Reasoning Atlas: ملخص التسليم (صفحة واحدة)

**الهدف:** موقع لطلاب الطب (سنة خامسة، تدريب وامتحانات) يعلّم التفكير السريري. لكل جهاز: الشكوى الرئيسية، approach عند السرير، الأمراض، جدول تفريق، الفخاخ، حالات محاكاة، مراجع. بدأ بمجسم 3D ثم **حذفه المستخدم نهائياً، فلا يُعاد أي أثر له**. الآن هو موقع صور وجداول.

**التقنية:** React + TypeScript + Vite + Tailwind + lucide، روابط hash. النشر على GitHub Pages عبر `.github/workflows/deploy.yml` ينشئه المستخدم يدوياً من الموقع (السحب لا يرفع المجلد المخفي). `vite base './'`. الريبو لازم Public للـ Pages المجاني، والبديل للخاص Cloudflare أو Netlify.

**المحتوى (11 وحدة):** heart, lungs, liver, stomach (الجهاز الهضمي العلوي مع البنكرياس), intestines, spleen, kidneys, bladder, brain, spine, headneck. كل وحدة هي `OrganClinicalModule` في `src/data/organs/*.ts` وحالاتها في `cases/` (3 حالات، 4 قرارات، 4 خيارات تُخلط كل محاولة، مع debrief). المراجع روابط بحث PubMed وUpToDate بلا PMID مختلقة. **تنبيه:** الأرقام الطبية كُتبت من الذاكرة ولم تُراجَع مقابل الإرشادات، وتحتاج مراجعة طبيب.

**التصميم:** ورق مخطط مثل مخطط المريض، حبر أزرق وقلم أحمر وهايلايتر أصفر للأرقام (`src/lib/format.tsx`)، خطا Literata وIBM Plex Sans، وضع داكن وفاتح، بحث Ctrl+K. التبويبات: Overview, Bedside approach, Pathologies, Compare, Pearls, Practice cases, Image atlas, References. جداول زمنية وأشجار قرار في `src/data/figures.ts`.

**الصور (مبنية، تنتظر المحتوى):** المستخدم رفض رسوماتي، وطلب أفضل الصور من أي موقع. تُجلب من Wikipedia وCommons (`src/lib/wiki.ts`, `src/data/imagery.ts`)، وتتقدمها صور منتقاة يدوياً:
- ChatGPT (عادي مع بحث، ليس Deep research) يرجع لكل موضوع JSON فيه `topic` بصيغة `module/topic-id` (مثل `heart/acs` أو `heart/anatomy`) و`commons_picks` (أسماء `File:` من Commons مع `type` و`caption` و`look_for`) و`other_sources` (صفحات مواقع أخرى بلا روابط مباشرة).
- يضع المستخدم الملف في `src/data/picks/` بأي اسم (يقبل JSON داخل ```). عند التشغيل يُتحقق من كل اسم على Commons ويُحذف الخاطئ، وتظهر المنتقاة أولاً مع نوعها وسطر "Look for" ثم صور مقال ويكيبيديا، وتظهر `other_sources` كبطاقات روابط.
- جاهز: `heart-acs.json` (8 صور، 4 روابط). **المتبقي:** بقية المواضيع (كل مرض وanatomy لكل جهاز، معرّفاتها في `src/data/imagery.ts`). تجربة Deep research الأولى فشلت (0 searches، verified مزيف). اختياري: سكربت يحمّل الصور عند النشر.

**أسئلة معلّقة:** أي إرشادات يعتمد (AHA/ACC أم ESC أم السعودية)؟ واجهة عربية؟ من يراجع الأرقام؟ اسم أو شعار؟

**حالة التحقق:** `tsc` والبناء ينجحان، و207 صفحة تُعرض في اختبار الخادم بلا أخطاء، وخط الصور اختُبر بـ API وهمي. **لم يُر الموقع في متصفح، ولم تُجرَّب Wikimedia فعلياً** (بيئتي لا تصل إليها)، فاطلب لقطات شاشة.

**عند الرفع فوق ريبو قديم:** احذف `src/figures/PlateView.tsx` و`plates.ts` و`Ecg.tsx` إن وُجدت (غير مستخدمة).

**تفضيلات المستخدم:** عربي خليجي مبسّط، غير تقني، فأعطه خطوات GitHub بالنقر. يرسل لقطات شاشة. يريد الحذف الكامل لا الإخفاء، ويفضّل أن أعمل أنا بدل أن يعمل هو.
