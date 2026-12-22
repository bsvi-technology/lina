/* لينا — نص الصفحات القانونية (الخصوصية، الشروط، حذف الحساب)
   عربي وإنجليزي في مكان واحد، عشان تعديل الكلام ما يحتاجش نلمس كود التطبيق.
   كل بلوك: ['h', نص] عنوان فرعي، ['p', نص] فقرة، ['ul', [بنود]] قايمة، ['summary', نص] صندوق مختصر، ['mail'] عنوان التواصل. */
window.LINA_LEGAL = {
    version: '1.0',
    updated_ar: 'آخر تحديث: 20 ديسمبر 2026 · الإصدار 1.0',
    updated_en: 'Last updated: 20 December 2026 · Version 1.0',
    contact: 'technologybsvi@gmail.com',
    controller_ar: 'BSVI Technology',
    controller_en: 'BSVI Technology',

    ar: {
        privacy: {
            title: 'سياسة الخصوصية',
            blocks: [
                ['summary', 'الخلاصة في سطور: بياناتك محفوظة على سيرفرات في لندن (المملكة المتحدة). اللي بيشوف قايمتك إنت وشريكك بس. مفيش إعلانات ومفيش تتبع ومفيش بيع بيانات. تقدر تنزّل نسخة من بياناتك أو تمسح حسابك في أي وقت. المسؤول عن بياناتك: BSVI Technology.'],
                ['h', '١. مين المسؤول عن بياناتك'],
                ['p', 'BSVI Technology هي المسؤولة عن بياناتك (Data Controller) في تطبيق لينا. أي سؤال أو طلب بخصوص بياناتك يتبعت على الإيميل اللي في آخر الصفحة. لو المسؤول عن البيانات اتغيّر، بنحدّث الصفحة دي وبنبلغك في التطبيق.'],
                ['h', '٢. إيه البيانات اللي بنجمعها'],
                ['p', 'البيانات اللي إنت بتكتبها أو بترفعها بنفسك:'],
                ['ul', [
                    'الإيميل: عشان تدخل بكود 6 أرقام. مفيش باسورد في لينا.',
                    'الاسم، رقم الموبايل، المحافظة (اختياري)، ونوع الحساب (عريس أو عروسة أو تاجر).',
                    'محتوى قايمتك: البنود والأسعار واللي اتدفع والميزانية والودائع وسجل تغيير الأسعار.',
                    'صور الفواتير ومستندات الضمان اللي بترفعها.',
                    'قائمة المنقولات: الأسماء، أرقام البطاقات، صور البطاقات، بيانات الشهود والتوقيعات.',
                    'لو ضفت شريك: اسمه ورقمه وكود الربط بين الحسابين.',
                    'لينك المشاركة للقراءة فقط، لو عملته بنفسك.',
                    'الشكاوي والاقتراحات اللي بتبعتها، ومعاها بيانات التواصل لو كتبتها.',
                    'لو حساب تاجر: اسم المتجر والمنتجات والصور والأسعار اللي بتنشرها.'
                ]],
                ['p', 'بيانات بتتجمع تلقائيًا:'],
                ['ul', [
                    'سجلات تقنية عند مزودي الخدمة (زي وقت الطلب وعنوان IP) لأغراض الأمان ومنع إساءة الاستخدام. مش بنستخدمها في التتبع أو الإعلانات.',
                    'نسخة من بياناتك محفوظة على تليفونك نفسه (عشان التطبيق يشتغل من غير نت): القايمة في تخزين المتصفح، وصور الفواتير في مساحة مخصصة على الجهاز.'
                ]],
                ['p', 'مش بنجمع: جهات الاتصال، الرسايل، الموقع الجغرافي، أو سجل التصفح. الكاميرا بتفتح بس لما إنت تضغط «صوّر البطاقة» أو ترفع فاتورة.'],
                ['h', '٣. فين بياناتك بتتخزن بالظبط'],
                ['ul', [
                    'قاعدة البيانات والملفات: Supabase، على سيرفرات Amazon Web Services في منطقة eu-west-2 (لندن، المملكة المتحدة). المشروع رقم avscreodkuvxhujsynmr.',
                    'البيانات بتتنقل مشفرة (HTTPS) وبتتخزن مشفرة عند المزود.',
                    'ملفات التطبيق نفسه (الصفحات والأكواد والصور) بتتقدم من استضافة ثابتة على Surge (surge.sh) وGitHub Pages، ومفيش فيها أي بيانات مستخدمين.',
                    'كود الدخول بيتبعت بإيميل من Brevo (شركة بريد فرنسية).',
                    'مفيش أي خدمة تحليلات أو إعلانات أو تتبع مربوط بالتطبيق.'
                ]],
                ['h', '٤. مين يقدر يشوف بياناتك'],
                ['ul', [
                    'إنت وشريكك المربوط بحسابك، وبس. المنع ده مطبّق جوه قاعدة البيانات نفسها (Row Level Security)، يعني أي حساب تاني بيفتح التطبيق مش بيوصل لبنودك ولا لصورك.',
                    'لينك المشاركة: لو عملت لينك «قراءة فقط» وبعته لحد، اللي معاه اللينك يقرأ البنود والأسعار والإجمالي والميزانية، ومش بيشوف صور الفواتير ولا صور البطاقات. تقدر تلغيه في أي وقت من التطبيق.',
                    'إدارة التطبيق (BSVI Technology): من لوحة الإدارة بيشوف بيانات الحساب الأساسية (الإيميل، الاسم، نوع الحساب، وهل الحساب موقوف) والرسايل اللي بعتها في الشكاوي والاقتراحات. محتوى قايمتك مش ظاهر في اللوحة.',
                    'لو احتاج صاحب التطبيق يتدخل تقنيًا (دعم طلبته إنت، أو إصلاح عطل)، ممكن يبقى له وصول لقاعدة البيانات. ده بيحصل في أضيق الحدود وبالقدر اللي المشكلة تحتاجه.',
                    'مزودو الخدمة اللي بيعالجوا البيانات بالنيابة عننا: Supabase (قاعدة البيانات والتخزين) وBrevo (إرسال كود الدخول). مش بيبيعوا بياناتك ولا بيستخدموها لأغراضهم.'
                ]],
                ['p', 'مش بنبيع بياناتك، ولا بنأجّرها، ولا بنشاركها مع أي معلن.'],
                ['h', '٥. الكوكيز والتخزين على جهازك'],
                ['p', 'التطبيق نفسه مش بيحط كوكيز تتبع. بيستخدم تخزين المتصفح على جهازك عشان يحفظ قايمتك ويشتغل من غير نت، والـservice worker بيخزّن ملفات التطبيق عشان يفتح بسرعة. مزود قاعدة البيانات بيحط كوكي أمان (__cf_bm) على دومين الـAPI لمنع الهجمات الآلية، وده مش للتتبع.'],
                ['h', '٦. قد إيه بنحتفظ بالبيانات'],
                ['ul', [
                    'طول ما حسابك شغال.',
                    'كود الدخول: 15 دقيقة وبعدها ينتهي تلقائيًا.',
                    'بعد حذف الحساب: البيانات بتتشال من قاعدة البيانات خلال 30 يوم كحد أقصى، والنسخ الاحتياطي بتتدور في نفس المدة.',
                    'رسايل الشكاوي: بنحتفظ بيها لحد ما المشكلة تتحل، وبعدها بنمسحها أو بنخليها من غير أي بيانات تعرّف.'
                ]],
                ['h', '٧. حقوقك'],
                ['ul', [
                    'تعرف إيه البيانات اللي عندنا عنها.',
                    'تصحح أي بيانات غلط: من الإعدادات في التطبيق، أو بمراسلتنا.',
                    'تنزّل نسخة من بياناتك: الإعدادات ← «نزّل نسخة من بياناتي».',
                    'تحذف حسابك وبياناتك: من صفحة «حذف الحساب» في التطبيق أو بمراسلتنا.',
                    'تسحب موافقتك: يعني تحذف حسابك أو تبطّل تستخدم التطبيق.',
                    'لو مش راضي عن ردنا، من حقك تشتكي للجهة المختصة بحماية البيانات في بلدك.'
                ]],
                ['p', 'بنرد على أي طلب خلال 7 أيام عمل، وبننفّذه خلال 30 يوم من التأكد إن الطلب جاي من صاحب الحساب.'],
                ['h', '٨. أمان البيانات'],
                ['ul', [
                    'الاتصال مشفر بالكامل (HTTPS).',
                    'الدخول بكود لمرة واحدة على إيميلك، مفيش باسورد يتسرق.',
                    'قاعدة البيانات بتمنع أي حساب إنه يقرأ أو يعدّل بيانات حساب تاني.',
                    'مفيش نظام في الدنيا آمن 100%. لو حصل اختراق بيأثر على بياناتك، بنبلغك وبنبلغ الجهات المختصة زي ما القانون بيطلب.'
                ]],
                ['h', '٩. الأطفال'],
                ['p', 'لينا للبالغين 18 سنة أو أكتر. مش بنجمع بيانات أطفال عن قصد، ولو عرفنا إن فيه حساب لطفل بنقفله ونمسح بياناته.'],
                ['h', '١٠. التغييرات على السياسة'],
                ['p', 'لو غيرنا حاجة، بنحدّث التاريخ والإصدار فوق، وبنبلغك في التطبيق قبل التنفيذ بوقت معقول. استمرارك في استخدام لينا بعد التحديث معناه إنك موافق على النسخة الجديدة.'],
                ['h', '١١. التواصل'],
                ['p', 'أي سؤال أو طلب بخصوص بياناتك:'],
                ['mail']
            ]
        },
        terms: {
            title: 'شروط الاستخدام',
            blocks: [
                ['summary', 'باختصار: لينا أداة تنظيم قايمة التجهيز والمنقولات، مش استشارة قانونية أو مالية. حسابك مسؤوليتك، ومحتواك ملكك.'],
                ['h', '١. الخدمة'],
                ['p', 'لينا تطبيق بيساعدك إنت وشريكك تنظّموا قايمة التجهيز والميزانية والفواتير والضمانات، وبتطلّع قائمة منقولات جاهزة للطباعة. لينا مش مكتب محامين ومش استشارة قانونية أو مالية. قائمة المنقولات اللي بتطلعها لازم تتوثق رسميًا عند الجهة المختصة عشان تبقى سارية، والتطبيق بيقولك ده في مكانه.'],
                ['h', '٢. حسابك'],
                ['ul', [
                    'لازم يكون عندك إيميل صحيح تقدر تدخل عليه، وعمرك 18 سنة أو أكتر.',
                    'إنت مسؤول عن جهازك وعن الإيميل بتاعك، لأن الدخول بيتم بكود بيوصل عليهم.',
                    'حساب واحد للشخص. متعملش حسابات بغرض إساءة استخدام الخدمة.',
                    'لو حسيت إن حد دخل على حسابك، غيّر الوصول لإيميلك وكلّمنا.'
                ]],
                ['h', '٣. الاستخدام المقبول'],
                ['p', 'ممنوع تستخدم لينا في أي حاجة مخالفة للقانون، أو تنشر محتوى مسيء، أو تحاول تخترق التطبيق أو توصل لبيانات حساب تاني، أو تستخدمه لإرسال رسايل مزعجة للتجار أو للمستخدمين.'],
                ['h', '٤. المحتوى بتاعك'],
                ['p', 'كل اللي بتكتبه أو ترفعه على لينا بيفضل ملكك. إنت بتدينا إذن محدود إننا نخزّنه ونعالجه بالشكل اللي الخدمة محتاجاه بس، زي ما هو موضّح في سياسة الخصوصية. إنت مسؤول عن إن البيانات اللي بترفعها (زي صور البطاقات أو بيانات الشهود) ليك حق استخدامها.'],
                ['h', '٥. التجار'],
                ['p', 'التاجر مسؤول عن صحة بيانات متجره ومنتجاته وأسعاره. لينا بتوصّل الطرفين بس، ومش طرف في أي بيع أو اتفاق بين التاجر والعميل، ومش مسؤولة عن جودة المنتجات أو الالتزام بالتوصيل.'],
                ['h', '٦. الخدمة «زي ما هي»'],
                ['p', 'بنحاول نخلي لينا شغالة وآمنة على طول، بس مش بنضمن إنها هتشتغل من غير انقطاع أو من غير أخطاء. ممكن نطوّر أو نغيّر أو نوقف جزء من الخدمة، وبنبلغك قبل أي تغيير مؤثر.'],
                ['h', '٧. حدود المسؤولية'],
                ['p', 'في حدود اللي القانون بيسمح بيه، مسؤوليتنا عن أي خسارة ناتجة عن استخدام التطبيق محدودة. ده مش بيقلل من حقوقك اللي القانون بيديهالك.'],
                ['h', '٨. إيقاف الحساب'],
                ['p', 'لو خالفت الشروط دي، ممكن نوقف حسابك أو نقفله. بنحاول نبلغك قبلها إلا لو فيه خطر على مستخدمين تانيين أو على الخدمة.'],
                ['h', '٩. تغييرات الشروط'],
                ['p', 'لو غيرنا الشروط، بنحدّث التاريخ والإصدار وبنبلغك في التطبيق. استمرارك في الاستخدام بعد التحديث معناه إنك موافق.'],
                ['h', '١٠. القانون الحاكم'],
                ['p', 'الشروط دي بتخضع لقوانين جمهورية مصر العربية، وأي نزاع بيتحل في المحاكم المختصة.'],
                ['h', '١١. التواصل'],
                ['mail']
            ]
        },
        delete: {
            title: 'حذف الحساب والبيانات',
            blocks: [
                ['summary', 'تقدر تمسح بياناتك من تليفونك في ثانية، وتطلب حذف حسابك بالكامل. الحذف بيشمل القايمة والصور وروابط المشاركة، وبيتم خلال 30 يوم كحد أقصى.'],
                ['h', 'إيه اللي بيتمسح'],
                ['ul', [
                    'الحساب والإيميل المسجل بيه.',
                    'قايمتك وكل بنودها وأسعارها والميزانية والودائع وسجل تغيير الأسعار.',
                    'صور الفواتير ومستندات الضمان وصور البطاقات.',
                    'روابط المشاركة للقراءة فقط.',
                    'ربط الشريك وكود الدعوة.',
                    'بيانات المتجر والمنتجات، لو كنت تاجر.',
                    'النسخة المحفوظة على تليفونك.'
                ]],
                ['h', 'إيه اللي ممكن يفضل بعد الحذف'],
                ['ul', [
                    'رسايل الشكاوي والاقتراحات اللي بعتها: بنمسحها كمان لو طلبت، أو بنخليها من غير أي بيانات تعرّف.',
                    'سجلات محاسبية أو قانونية لو القانون بيلزمنا نحتفظ بيها لمدة معينة.',
                    'نسخ احتياطي عند مزود الخدمة: بتتدور خلال 30 يوم كحد أقصى.'
                ]],
                ['h', 'طريقة الحذف'],
                ['p', '١) من التطبيق: الإعدادات ← «حذف الحساب». هتلاقي زرارين: واحد بيمسح بيانات التليفون، وواحد بيبعت طلب حذف الحساب من السيرفر.'],
                ['p', '٢) بالإيميل: ابعت من نفس الإيميل المسجل في لينا على technologybsvi@gmail.com بعنوان «حذف حساب لينا». بنتأكد إن الطلب جاي من صاحب الحساب، وبنأكدلك الاستلام خلال 7 أيام عمل، والتنفيذ خلال 30 يوم.'],
                ['h', 'قبل ما تحذف'],
                ['ul', [
                    'نزّل نسخة من بياناتك الأول: الإعدادات ← «نزّل نسخة من بياناتي».',
                    'لو عندك شريك مربوط، الحذف بيقطع الربط والقايمة المشتركة بتتقسم. قوله قبل ما تحذف.',
                    'بعد الحذف مفيش رجوع: مش هتقدر ترجّع الحساب أو بياناته.'
                ]],
                ['h', 'حذف حاجات معينة بس'],
                ['p', 'لو عايز تمسح بند أو صورة فاتورة أو لينك مشاركة من غير ما تمسح الحساب كله، ده بيتم من التطبيق على طول. وفي زرار «فك الربط» في صفحة الشريك لو عايز توقف المشاركة مع حد.'],
                ['h', 'تواصل'],
                ['mail']
            ]
        }
    },

    en: {
        privacy: {
            title: 'Privacy Policy',
            blocks: [
                ['summary', 'In short: your data is stored on servers in London, United Kingdom. Only you and your partner can see your list. No ads, no tracking, no selling data. You can download a copy of your data or delete your account at any time. The data controller is BSVI Technology.'],
                ['h', '1. Who is responsible for your data'],
                ['p', 'BSVI Technology is the data controller for Lina. Any question or request about your data goes to the email at the bottom of this page. If the controller changes, we update this page and tell you in the app.'],
                ['h', '2. What we collect'],
                ['p', 'What you write or upload yourself:'],
                ['ul', [
                    'Your email: used to sign you in with a 6-digit code. Lina has no password.',
                    'Your name, mobile number, governorate (optional) and account type (groom, bride or merchant).',
                    'Your list: items, prices, what is paid, budget, deposits and the price-change log.',
                    'Invoice photos and warranty documents you upload.',
                    'The marriage property deed: names, ID numbers, ID photos, witness details and signatures.',
                    'If you add a partner: their name, their number and the linking code.',
                    'The read-only share link, if you create one.',
                    'Complaints and suggestions you send, with contact details if you write them.',
                    'For a merchant account: shop name, products, photos and prices you publish.'
                ]],
                ['p', 'Collected automatically:'],
                ['ul', [
                    'Technical logs at our providers (such as request time and IP address) for security and abuse prevention. Not used for tracking or advertising.',
                    'A copy of your data on your own phone so the app works offline: the list in browser storage, and invoice photos in a storage area on the device.'
                ]],
                ['p', 'We do not collect your contacts, messages, location or browsing history. The camera opens only when you press "Take ID photo" or upload an invoice.'],
                ['h', '3. Where your data is stored'],
                ['ul', [
                    'Database and files: Supabase, hosted on Amazon Web Services in region eu-west-2 (London, United Kingdom). Project reference avscreodkuvxhujsynmr.',
                    'Data travels encrypted (HTTPS) and is encrypted at rest by the provider.',
                    'The app files themselves (pages, code, images) are served from static hosting on Surge (surge.sh) and GitHub Pages, and contain no user data.',
                    'The sign-in code is sent by email through Brevo, a French email provider.',
                    'No analytics, advertising or tracking service is connected to the app.'
                ]],
                ['h', '4. Who can see your data'],
                ['ul', [
                    'You and the partner linked to your account, and nobody else. This is enforced inside the database itself (Row Level Security), so any other account opening the app cannot reach your items or photos.',
                    'Share link: if you create a read-only link and send it to someone, whoever has the link can read the items, prices, totals and budget, but not the invoice photos or ID photos. You can revoke it at any time in the app.',
                    'App administration (BSVI Technology): the admin panel shows basic account data (email, name, account type, whether the account is suspended) and the messages you send us in complaints and suggestions. Your list content is not shown there.',
                    'If the app owner has to step in technically (support you asked for, or fixing a fault), they may have access to the database. That happens only as far as the problem needs.',
                    'Service providers processing data on our behalf: Supabase (database and storage) and Brevo (sending the sign-in code). They do not sell your data or use it for their own purposes.'
                ]],
                ['p', 'We do not sell, rent or share your data with any advertiser.'],
                ['h', '5. Cookies and storage on your device'],
                ['p', 'The app sets no tracking cookies. It uses your browser storage to keep your list and work offline, and a service worker caches the app files so it opens fast. Our database provider sets a security cookie (__cf_bm) on the API domain to block automated attacks; it is not for tracking.'],
                ['h', '6. How long we keep it'],
                ['ul', [
                    'While your account is active.',
                    'Sign-in codes: 15 minutes, then they expire automatically.',
                    'After you delete your account: data is removed from the database within 30 days at most, and backups roll off in the same period.',
                    'Support messages: kept until the issue is resolved, then deleted or stripped of anything identifying.'
                ]],
                ['h', '7. Your rights'],
                ['ul', [
                    'Know what data we hold about you.',
                    'Correct anything wrong: in the app settings, or by emailing us.',
                    'Download a copy of your data: Settings, then "Download my data".',
                    'Delete your account and data: the "Delete account" page in the app, or by emailing us.',
                    'Withdraw your consent: that means deleting your account or stopping using the app.',
                    'If you are not satisfied with our answer, you can complain to the data protection authority in your country.'
                ]],
                ['p', 'We answer any request within 7 working days and carry it out within 30 days of confirming it comes from the account holder.'],
                ['h', '8. Security'],
                ['ul', [
                    'The connection is fully encrypted (HTTPS).',
                    'Sign-in is a one-time code sent to your email, so there is no password to steal.',
                    'The database refuses to let any account read or change another account\'s data.',
                    'No system is 100% secure. If a breach affects your data, we tell you and we notify the authorities as the law requires.'
                ]],
                ['h', '9. Children'],
                ['p', 'Lina is for adults of 18 or over. We do not knowingly collect children\'s data; if we learn an account belongs to a child, we close it and delete the data.'],
                ['h', '10. Changes to this policy'],
                ['p', 'If something changes, we update the date and version above and tell you in the app a reasonable time before it takes effect. Continuing to use Lina after an update means you accept the new version.'],
                ['h', '11. Contact'],
                ['p', 'Any question or request about your data:'],
                ['mail']
            ]
        },
        terms: {
            title: 'Terms of Use',
            blocks: [
                ['summary', 'In short: Lina is a tool for organising your wedding preparation list and property deed. It is not legal or financial advice. Your account is your responsibility, and your content stays yours.'],
                ['h', '1. The service'],
                ['p', 'Lina helps you and your partner keep the preparation list, budget, invoices and warranties in one place, and produces a printable marriage property deed. Lina is not a law firm and gives no legal or financial advice. A deed produced here must be formally notarised by the competent authority to be valid, and the app tells you so where it matters.'],
                ['h', '2. Your account'],
                ['ul', [
                    'You need a working email address and you must be 18 or over.',
                    'You are responsible for your device and your email, because sign-in is a code sent to them.',
                    'One account per person. Do not create accounts to abuse the service.',
                    'If you think someone got into your account, secure your email and contact us.'
                ]],
                ['h', '3. Acceptable use'],
                ['p', 'Do not use Lina for anything unlawful, to publish abusive content, to break into the app or reach another account\'s data, or to send nuisance messages to merchants or other users.'],
                ['h', '4. Your content'],
                ['p', 'Everything you write or upload stays yours. You give us a limited permission to store and process it only as the service needs, as described in the Privacy Policy. You are responsible for having the right to upload what you upload, such as ID photos or witness details.'],
                ['h', '5. Merchants'],
                ['p', 'A merchant is responsible for the accuracy of their shop, products and prices. Lina only connects the two sides; it is not a party to any sale or agreement between a merchant and a customer, and is not responsible for product quality or delivery.'],
                ['h', '6. The service "as is"'],
                ['p', 'We work to keep Lina running and secure, but we cannot promise it will never be interrupted or free of errors. We may improve, change or stop part of the service, and we tell you before any significant change.'],
                ['h', '7. Limits of liability'],
                ['p', 'To the extent the law allows, our liability for any loss caused by using the app is limited. This does not take away rights the law gives you.'],
                ['h', '8. Suspending an account'],
                ['p', 'If you break these terms we may suspend or close your account. We try to tell you first, unless there is a risk to other users or to the service.'],
                ['h', '9. Changes to the terms'],
                ['p', 'If the terms change, we update the date and version and tell you in the app. Continuing to use the app after an update means you accept it.'],
                ['h', '10. Governing law'],
                ['p', 'These terms are governed by the laws of the Arab Republic of Egypt, and any dispute is settled in the competent courts.'],
                ['h', '11. Contact'],
                ['mail']
            ]
        },
        delete: {
            title: 'Delete your account and data',
            blocks: [
                ['summary', 'You can clear your data from your phone in a second, and ask for your account to be deleted. Deletion covers the list, photos and share links, and is completed within 30 days at most.'],
                ['h', 'What gets deleted'],
                ['ul', [
                    'The account and the email registered to it.',
                    'Your list, its items and prices, the budget, deposits and the price-change log.',
                    'Invoice photos, warranty documents and ID photos.',
                    'Read-only share links.',
                    'The partner link and the invite code.',
                    'Shop and product data, if you are a merchant.',
                    'The copy saved on your phone.'
                ]],
                ['h', 'What may remain'],
                ['ul', [
                    'Support messages you sent us: we delete those too if you ask, or keep them with nothing identifying.',
                    'Accounting or legal records we are required to keep for a set period.',
                    'Backups at our provider: they roll off within 30 days at most.'
                ]],
                ['h', 'How to delete'],
                ['p', '1) In the app: Settings, then "Delete account". You get two buttons: one clears the data on this phone, and one sends a request to delete the account on the server.'],
                ['p', '2) By email: write from the same email registered in Lina to technologybsvi@gmail.com with the subject "Delete my Lina account". We confirm the request comes from the account holder, acknowledge within 7 working days, and complete it within 30 days.'],
                ['h', 'Before you delete'],
                ['ul', [
                    'Download a copy of your data first: Settings, then "Download my data".',
                    'If you have a linked partner, deleting breaks the link and splits the shared list. Tell them before you delete.',
                    'After deletion there is no way back: the account and its data cannot be restored.'
                ]],
                ['h', 'Deleting only some things'],
                ['p', 'To remove an item, an invoice photo or a share link without deleting the whole account, do it in the app directly. There is also an "Unlink" button on the partner page if you want to stop sharing with someone.'],
                ['h', 'Contact'],
                ['mail']
            ]
        }
    }
};
