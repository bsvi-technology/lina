/* لينا — تطبيق قايمة تجهيز الجواز
   كود جديد بالكامل (vanilla JS، من غير build). بيشتغل أوفلاين وبيزامن لما يبقى فيه حساب. */
(function () {
    'use strict';

    window.__LINA_VER__ = 'v179';
    var SUPABASE_URL = 'https://avscreodkuvxhujsynmr.supabase.co';
    var SUPABASE_KEY = 'sb_publishable_sQX40u4OcPvBwTkOqsFeuQ_E5Y14SeZ';
    var ADMIN_EMAIL = 'bassemmoustafa44@gmail.com';
    var KEY = 'lina.app.v2';
    var TOKEN_KEY = 'sb-avscreodkuvxhujsynmr-auth-token';

    /* ---------------- i18n ---------------- */

    var STR = {
        ar: {
            app: 'Lina',
            tagline: 'قايمة تجهيز الجواز لك ولشريكك في مكان واحد',
            home: 'الرئيسية', doc: 'المنقولات', journey: 'رحلتنا', market: 'التجار', settings: 'الإعدادات',
            budget: 'الميزانية', paid: 'اتدفع', left: 'فاضل من الميزانية',
            committed: 'محجوز لمشتريات مؤكدة', available: 'المتاح للشراء',
            addItem: 'ضيف بند', items: 'بند', noItems: 'مفيش بنود لسه. ابدأ ببند واحد وخلّص.',
            all: 'الكل', name: 'الاسم', phone: 'رقم الموبايل', accountType: 'نوع الحساب',
            groom: 'عريس', bride: 'عروسة', merchant: 'تاجر',
            partnerName: 'اسم الشريك (اختياري)', weddingDate: 'تاريخ الجواز (اختياري)',
            start: 'يلا نبدأ', save: 'حفظ', cancel: 'إلغاء', close: 'تمام', edit: 'تعديل', remove: 'شيل',
            itemName: 'اسم البند', category: 'القسم', qty: 'العدد', price: 'السعر', who: 'مين هيدفع',
            paidFlag: 'جيبناه خلاص', notBought: 'لسه مجيبناهوش', priority: 'أساسي', note: 'ملاحظات', brand: 'الماركة', brandPh: 'اختياري — اكتبها أو اختار من المقترح', boughtQ: 'اتجبناه؟',
            invoice: 'الفاتورة', invoiceAdd: 'ارفع فاتورة', invoiceChange: 'تغيير الفاتورة', invoiceNone: 'مفيش فاتورة',
            warranty: 'الضمان', warrantyYears: 'سنين الضمان', warrantyPlace: 'مكان الضمان',
            history: 'سجل تغيير السعر', noHistory: 'مفيش تغييرات في السعر',
            priceChanged: 'السعر اتغيّر من {from} لـ {to}',
            profile: 'بياناتي', theme: 'الثيم', language: 'اللغة',
            themeDark: 'ليلي', themeBride: 'وردي', themeGroom: 'أسود وأصفر', themeLight: 'نهاري',
            partner: 'الشريك', addPartner: 'ضيف شريك', inviteCode: 'كود الدعوة',
            shareWhatsapp: 'ابعت الكود على واتساب', copyCode: 'انسخ الكود',
            partnerPending: 'الكود ده لسه محدش استخدمه، ومفيش ربط لحد ما شريكك يكتبه ويوافق.',
            itemNameRequired: 'اكتب اسم البند.',
            unlink: 'فك الربط',
            unlinkAsk: 'تفك الربط؟ القايمة هتتقسم تاني: كل واحد هيفضل شايف اللي هو ضافه، والتعديلات الجديدة مش هتتنقل.',
            accountTypeTitle: 'نوع الحساب',
            switchRole: 'غيّر نوع الحساب',
            settingsTitle: 'الإعدادات', account: 'الحساب', signIn: 'دخول', signOut: 'خروج',
            email: 'الإيميل', password: 'الباسورد', signUp: 'حساب جديد',
            admin: 'لوحة التحكم', adminOnly: 'الصفحة دي لصاحب التطبيق بس.',
            merchantsTitle: 'تجار ومحلات', merchantEmpty: 'مفيش منتجات لسه.',
            addProduct: 'ضيف منتج', productName: 'اسم المنتج', delivery: 'التوصيل', discount: 'الخصم',
            images: 'صور', saveProduct: 'حفظ المنتج',
            docTitle: 'قائمة المنقولات', docFullName: 'الاسم بالكامل', docId: 'رقم البطاقة',
            docGroomId: 'بطاقة العريس', docBrideId: 'بطاقة العروسة',
            docUpload: 'ارفع صورة البطاقة', docCamera: 'صوّر البطاقة',
            downloadPdf: 'تحميل PDF', print: 'طباعة',
            preparing: 'بنجهّز الملف…', pdfDone: 'الملف اتنزّل ({n} صفحة)',
            total: 'الإجمالي', totalWords: 'الإجمالي كتابةً', date: 'التاريخ',
            exported: 'اتنزّل', install: 'ثبّت Lina', installed: 'التطبيق مثبّت',
            required: 'اكتب اسمك الأول.', phoneBad: 'رقم الموبايل لازم أرقام من 8 لـ 15.',
            saved: 'اتحفظ', deleted: 'اتحذف', itemSaved: 'البند اتحفظ',
            journeyTitle: 'رحلتنا مبتنتهيش بالجواز',
            journeySub: 'بعد الجواز: شهر العسل، خروجات، متابعة حمل، ولادة، مستلزمات البيبي، وحضانات.',
            officialLink: 'اللينك الرسمي', call: 'اتصال', phoneUnknown: 'الرقم مش متأكد منه',
            backup: 'نسخة احتياطية', exportData: 'نزّل نسخة من بياناتي', importData: 'رجّع نسخة',
            yes: 'أيوه', no: 'لأ'
        },
        en: {
            app: 'Lina',
            tagline: 'Your wedding preparation list, in one place',
            home: 'Home', doc: 'Deed', journey: 'Our journey', market: 'Vendors', settings: 'Settings',
            budget: 'Budget', paid: 'Paid', left: 'Left in budget',
            committed: 'Committed, unpaid', available: 'Available to buy',
            addItem: 'Add item', items: 'items', noItems: 'No items yet. Start with one.',
            all: 'All', name: 'Name', phone: 'Mobile number', accountType: 'Account type',
            groom: 'Groom', bride: 'Bride', merchant: 'Merchant',
            partnerName: 'Partner name (optional)', weddingDate: 'Wedding date (optional)',
            start: 'Let\'s start', save: 'Save', cancel: 'Cancel', close: 'Done', edit: 'Edit', remove: 'Delete',
            itemName: 'Item name', category: 'Category', qty: 'Qty', price: 'Price', who: 'Owner',
            paidFlag: 'Bought', notBought: 'Not bought yet', priority: 'Essential', note: 'Notes', brand: 'Brand', brandPh: 'Optional — type it or pick one', boughtQ: 'Bought?',
            invoice: 'Invoice', invoiceAdd: 'Attach invoice', invoiceChange: 'Change invoice', invoiceNone: 'No invoice',
            warranty: 'Warranty', warrantyYears: 'Warranty years', warrantyPlace: 'Warranty place',
            history: 'Price history', noHistory: 'No price changes',
            priceChanged: 'Price changed from {from} to {to}',
            profile: 'My details', theme: 'Theme', language: 'Language',
            themeDark: 'Night', themeBride: 'Pink', themeGroom: 'Black & yellow', themeLight: 'Day',
            partner: 'Partner', addPartner: 'Add partner', inviteCode: 'Invite code',
            shareWhatsapp: 'Send the code on WhatsApp', copyCode: 'Copy code',
            partnerPending: 'Nobody used this code yet. Nothing is linked until your partner enters it and agrees.',
            itemNameRequired: 'Write the item name.',
            unlink: 'Unlink',
            unlinkAsk: 'Unlink the two accounts? The list splits again: each of you keeps what they added, and new changes stop moving across.',
            accountTypeTitle: 'Account type',
            switchRole: 'Change account type',
            settingsTitle: 'Settings', account: 'Account', signIn: 'Sign in', signOut: 'Sign out',
            email: 'Email', password: 'Password', signUp: 'Create account',
            admin: 'Admin panel', adminOnly: 'This page is for the app owner only.',
            merchantsTitle: 'Vendors & shops', merchantEmpty: 'No products yet.',
            addProduct: 'Add product', productName: 'Product name', delivery: 'Delivery', discount: 'Discount',
            images: 'Photos', saveProduct: 'Save product',
            docTitle: 'Marriage property deed', docFullName: 'Full name', docId: 'ID number',
            docGroomId: 'Groom ID', docBrideId: 'Bride ID',
            docUpload: 'Upload ID photo', docCamera: 'Take ID photo',
            downloadPdf: 'Download PDF', print: 'Print',
            preparing: 'Preparing the file…', pdfDone: 'Downloaded ({n} pages)',
            total: 'Total', totalWords: 'Total in words', date: 'Date',
            exported: 'Downloaded', install: 'Install Lina', installed: 'App installed',
            required: 'Write your first name.', phoneBad: 'Phone must be 8 to 15 digits.',
            saved: 'Saved', deleted: 'Deleted', itemSaved: 'Item saved',
            journeyTitle: 'Our journey does not end at the wedding',
            journeySub: 'After the wedding: honeymoon, outings, pregnancy checkups, delivery, baby supplies, nurseries.',
            officialLink: 'Official link', call: 'Call', phoneUnknown: 'Number not confirmed',
            backup: 'Backup', exportData: 'Download my data', importData: 'Restore a backup',
            yes: 'Yes', no: 'No'
        }
    };

    var CATS = [
        { id: 'appliances', ar: 'أجهزة كهربائية', en: 'Appliances' },
        { id: 'kitchen', ar: 'مطبخ وسفرة', en: 'Kitchen & dining' },
        { id: 'bedroom', ar: 'غرفة نوم', en: 'Bedroom' },
        { id: 'salon', ar: 'صالون واستقبال', en: 'Living room' },
        { id: 'textiles', ar: 'سجاد وستائر', en: 'Rugs & curtains' },
        { id: 'gold', ar: 'شبكة ودهب', en: 'Gold' },
        { id: 'clothes', ar: 'ملابس وأحذية', en: 'Clothes' },
        { id: 'other', ar: 'مستلزمات تانية', en: 'Other' }
    ];

    /* ماركات مقترحة للأقسام اللي الماركة فيها معنى — اقتراح بس، والكتابة اليدوية شغالة */
    var BRAND_CATS = { appliances: 1, gold: 1, other: 1 };
    var BRAND_SUGGEST = {
        appliances: ['توشيبا', 'سامسونج', 'LG', 'بيكو', 'زانوسي', 'فريش', 'كريازي', 'شارب', 'هاير', 'بوش'],
        gold: ['BTC', 'داماس', 'لازوردي', 'طاهرة', 'صوليتير', 'جولد سيتي'],
        other: ['ايكيا', 'هوم سنتر', 'دريم', 'بيت الحبايب']
    };
    function brandList(cat) {
        var out = [];
        var keys = cat && BRAND_SUGGEST[cat] ? [cat] : Object.keys(BRAND_SUGGEST);
        keys.forEach(function (k) { out = out.concat(BRAND_SUGGEST[k]); });
        return out;
    }

    /* ---------------- القايمة المعيارية (٧٠ بند) ---------------- */

    function stdList() { return window.LINA_CHECKLIST || []; }
    function stdItem(key) {
        var l = stdList();
        for (var i = 0; i < l.length; i++) if (l[i].key === key) return l[i];
        return null;
    }
    function itemName(it) {
        if (it.std) {
            var c = stdItem(it.std);
            if (c) return lang() === 'en' ? c.en : c.ar;
        }
        return it.name;
    }
    function stdProgress() {
        var l = stdList(), have = {}, done = 0, added = 0;
        S.items.forEach(function (it) { if (it.std) { have[it.std] = true; if (it.paid) done++; } });
        l.forEach(function (c) { if (have[c.key]) added++; });
        return { total: l.length, added: added, done: done };
    }
    function importStandardList() {
        var l = stdList(), have = {}, added = 0;
        S.items.forEach(function (it) { if (it.std) have[it.std] = true; });
        l.forEach(function (c) {
            if (have[c.key]) return;
            S.items.push({
                id: uid(), std: c.key, name: c.ar, cat: c.cat, qty: 1, price: 0, who: '',
                paid: false, done: false, priority: false, note: '', invoice: null,
                warranty: { years: '', place: '' }, history: []
            });
            added++;
        });
        save();
        if (LINK.id && getSession()) {
            S.items.forEach(function (it) { if (!it.v) touchItem(it, true); });
        }
        render();
        toast(added
            ? (lang() === 'en' ? 'Added ' + added + ' items to your list' : 'اتضاف ' + added + ' بند للقايمة')
            : (lang() === 'en' ? 'Every standard item is already in your list' : 'كل بنود القايمة المعيارية موجودة عندك خلاص'));
    }

    /* ---------------- state ---------------- */

    function defaults() {
        return {
            v: 2,
            profile: null,
            budget: 0,
            items: [],
            products: [],
            merchant: null,
            settings: { lang: '' }
        };
    }

    var S = load();
    setTimeout(function () { refreshSession(); }, 800);
    setTimeout(function () { hydrateAccountProfile(); }, 1400);
    setTimeout(function () { hydrateConsent(); }, 1500);
    setTimeout(function () { if (typeof pushInvoices === 'function') pushInvoices(); }, 2600);
    setTimeout(function () { migrateInvoices(); }, 0);

    function bucketKey() {
        var s = getSession();
        return KEY + (s && s.userId ? ':' + s.userId : ':guest');
    }

    function load() {
        try {
            var raw = localStorage.getItem(bucketKey());
            if (!raw) {
                // مفيش نقل أوتوماتيك لبيانات الجهاز: بنسأل صاحبها الأول
                var session0 = getSession();
                var guestRaw = localStorage.getItem(KEY + ':guest') || localStorage.getItem(KEY);
                if (session0 && session0.userId && guestRaw) {
                    try {
                        var g = JSON.parse(guestRaw);
                        if (g && g.profile && !g.claimedBy) window.__linaGuestClaim = g;
                    } catch (e2) { /* ignore */ }
                }
            }
            if (!raw) {
                // migrate from the old platform profile if present
                var legacy = JSON.parse(localStorage.getItem('lina.profile.v1') || 'null');
                var fresh = defaults();
                if (legacy && legacy.name) {
                    fresh.profile = {
                        name: legacy.name,
                        phone: legacy.phone || '',
                        accountType: legacy.accountType || 'groom',
                        partnerName: legacy.partnerName || '',
                        weddingDate: legacy.weddingDate || '',
                        idNumber: ''
                    };
                }
                return fresh;
            }
            var parsed = JSON.parse(raw);
            var base = defaults();
            base.profile = parsed.profile || null;
            base.budget = parsed.budget || 0;
            base.items = parsed.items || [];
            base.products = parsed.products || [];
            base.merchant = parsed.merchant || null;
            base.settings = parsed.settings || base.settings;
            /* الحاجات اللي بتتكتب وقت التشغيل: من غير السطور دي كانت بتضيع مع أول تحديث للصفحة */
            base.deposit = parsed.deposit || null;
            base.deedSerial = parsed.deedSerial || '';
            base.deedReviewedSig = parsed.deedReviewedSig || '';
            base.journey = parsed.journey || {};
            base.budgetLines = parsed.budgetLines || [];
            base.hypoBudget = Number(parsed.hypoBudget) || 0;
            return base;
        } catch (e) {
            return defaults();
        }
    }

    function save() {
        try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) { toast('مش قادر أحفظ'); }
        if (typeof scheduleShareSync === 'function') scheduleShareSync();
    }

    /* ---------------- invoice files: IndexedDB, not localStorage ---------------- */
    var INV_DB = 'lina-files', INV_STORE = 'invoices';
    function invDb() {
        return new Promise(function (res, rej) {
            if (!window.indexedDB) { rej(new Error('no-idb')); return; }
            var rq = indexedDB.open(INV_DB, 2);
            rq.onupgradeneeded = function () {
                if (!rq.result.objectStoreNames.contains(INV_STORE)) rq.result.createObjectStore(INV_STORE);
            };
            rq.onblocked = function () { rej(new Error('idb-blocked')); };
            rq.onsuccess = function () { res(rq.result); };
            rq.onerror = function () { rej(rq.error); };
        });
    }
    function invPut(id, obj) {
        return invDb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction(INV_STORE, 'readwrite');
                tx.objectStore(INV_STORE).put(obj, id);
                tx.oncomplete = function () { db.close(); res(true); };
                tx.onerror = function () { db.close(); rej(tx.error); };
            });
        });
    }
    function invGet(id) {
        return invDb().then(function (db) {
            return new Promise(function (res, rej) {
                var tx = db.transaction(INV_STORE, 'readonly');
                var rq = tx.objectStore(INV_STORE).get(id);
                rq.onsuccess = function () { db.close(); res(rq.result || null); };
                rq.onerror = function () { db.close(); rej(rq.error); };
            });
        });
    }
    function invDel(id) {
        if (!id) return Promise.resolve(false);
        return invDb().then(function (db) {
            return new Promise(function (res) {
                var tx = db.transaction(INV_STORE, 'readwrite');
                tx.objectStore(INV_STORE).delete(id);
                tx.oncomplete = function () { db.close(); res(true); };
                tx.onerror = function () { db.close(); res(false); };
            });
        });
    }
    function newInvId() { return 'inv' + Date.now() + Math.floor(Math.random() * 1000); }

    /* صور الفواتير بتروح كمان على Supabase Storage عشان تفضل مع صاحبها لو غيّر الموبايل.
       النسخة المحلية بتفضل موجودة لحد ما الرفع يتأكد، فمفيش فاتورة بتضيع. */
    function invBucketPath(id) {
        var sess = getSession();
        if (!sess || !sess.userId) return '';
        return sess.userId + '/' + id;
    }

    function invUpload(id, rec) {
        var sess = getSession();
        if (!sess || !sess.token || !rec || !rec.data) return Promise.resolve(false);
        var path = invBucketPath(id);
        if (!path) return Promise.resolve(false);
        return fetch(rec.data).then(function (r) { return r.blob(); }).then(function (blob) {
            return fetch(SUPABASE_URL + '/storage/v1/object/lina-invoices/' + path, {
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer ' + sess.token,
                    'apikey': SUPABASE_KEY,
                    'Content-Type': rec.type || blob.type || 'application/octet-stream',
                    'x-upsert': 'true'
                },
                body: blob
            });
        }).then(function (r) {
            if (!r.ok) return false;
            (S.items || []).forEach(function (item) {
                if (item.invoice && item.invoice.id === id) item.invoice.remote = path;
            });
            save();
            return true;
        }).catch(function () { return false; });
    }

    function invSignedUrl(path) {
        var sess = getSession();
        if (!sess || !sess.token) return Promise.resolve('');
        return fetch(SUPABASE_URL + '/storage/v1/object/sign/lina-invoices/' + path, {
            method: 'POST',
            headers: { 'Authorization': 'Bearer ' + sess.token, 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ expiresIn: 3600 })
        }).then(function (r) { return r.json(); }).then(function (j) {
            if (!j || !j.signedURL) return '';
            return SUPABASE_URL + '/storage/v1' + j.signedURL;
        }).catch(function () { return ''; });
    }

    /* أي فاتورة محفوظة محليًا ولسه مش مرفوعة، بنرفعها في الخلفية */
    function pushInvoices() {
        var jobs = [];
        (S.items || []).forEach(function (item) {
            var inv = item && item.invoice;
            if (!inv || !inv.id || inv.remote) return;
            jobs.push(invGet(inv.id).then(function (rec) {
                if (!rec || !rec.data) return false;
                return invUpload(inv.id, rec);
            }).catch(function () { return false; }));
        });
        return Promise.all(jobs);
    }

    function invRemoveRemote(inv) {
        var sess = getSession();
        if (!inv || !inv.remote || !sess || !sess.token) return Promise.resolve(false);
        return fetch(SUPABASE_URL + '/storage/v1/object/lina-invoices/' + inv.remote, {
            method: 'DELETE',
            headers: { 'Authorization': 'Bearer ' + sess.token, 'apikey': SUPABASE_KEY }
        }).catch(function () { return null; });
    }
    /* move any invoice base64 still sitting in localStorage into IndexedDB (once) */
    function migrateInvoices() {
        var moved = 0, jobs = [];
        (S.items || []).forEach(function (item) {
            var inv = item && item.invoice;
            if (!inv || !inv.data) return;
            var id = inv.id || newInvId();
            jobs.push(invPut(id, { name: inv.name, type: inv.type, data: inv.data }).then(function () {
                item.invoice = { name: inv.name, type: inv.type, id: id };
                moved++;
            }).catch(function () {}));
        });
        if (!jobs.length) return Promise.resolve(0);
        return Promise.all(jobs).then(function () { if (moved) save(); return moved; });
    }
    function paintInvoice(box, inv) {
        if (!box) return;
        box.innerHTML = '';
        if (!inv) return;
        if (String(inv.type || '').indexOf('image') === 0) {
            var thumb = h('img', 'thumb');
            box.appendChild(thumb);
            if (inv.data) thumb.src = inv.data;
            else if (inv.id) invGet(inv.id).then(function (rec) {
                if (rec && rec.data) { thumb.src = rec.data; return; }
                /* مفيش نسخة على الجهاز؟ نجيبها من السيرفر */
                if (inv.remote) invSignedUrl(inv.remote).then(function (u) { if (u) thumb.src = u; });
            }).catch(function () {
                if (inv.remote) invSignedUrl(inv.remote).then(function (u) { if (u) thumb.src = u; });
            });
        }
        box.appendChild(h('span', 'tiny', inv.name || ''));
    }

    /* صورة الفاتورة نفسها: من الجهاز الأول، ولو مش موجودة من السيرفر */
    function invoiceSrc(inv) {
        if (!inv) return Promise.resolve('');
        if (inv.data) return Promise.resolve(inv.data);
        if (inv.id) {
            return invGet(inv.id).then(function (rec) {
                if (rec && rec.data) return rec.data;
                return inv.remote ? invSignedUrl(inv.remote) : '';
            }).catch(function () { return inv.remote ? invSignedUrl(inv.remote) : ''; });
        }
        return inv.remote ? invSignedUrl(inv.remote) : Promise.resolve('');
    }

    /* تفتح الصورة بحجمها الكامل */
    function openInvoice(inv, itemName) {
        invoiceSrc(inv).then(function (src) {
            if (!src) { toast(lang() === 'en' ? 'Could not open the photo' : 'مش قادر أفتح الصورة'); return; }
            var isImg = String((inv && inv.type) || '').indexOf('image') === 0 || src.indexOf('data:image') === 0;
            if (!isImg) {
                var w = window.open('', '_blank');
                if (w) w.location.href = src;
                else toast(lang() === 'en' ? 'Could not open the file' : 'مش قادر أفتح الملف');
                return;
            }
            var back = h('div', 'inv-view');
            var head = h('div', 'inv-view-head');
            head.appendChild(h('div', 'inv-view-name', itemName || (inv && inv.name) || ''));
            var close = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Close' : 'إغلاق');
            close.type = 'button';
            head.appendChild(close);
            var img = h('img', 'inv-view-img');
            img.alt = itemName || '';
            img.src = src;
            back.appendChild(head);
            back.appendChild(img);
            close.addEventListener('click', function () { back.remove(); });
            back.addEventListener('click', function (e) { if (e.target === back) back.remove(); });
            document.body.appendChild(back);
        });
    }

    function reloadState() {
        S = load();
        applyTheme();
        render();
        hydrateAccountProfile();
        try { syncStart(); } catch (e) { /* ignore */ }
    }

    /* اللغة على الجهاز: بتفضل محفوظة حتى قبل ما يكون فيه حساب، وبتتطبّق على شاشات الدخول */
    var LANG_KEY = 'lina.lang';
    function deviceLang() {
        try {
            var v = localStorage.getItem(LANG_KEY);
            if (v === 'en' || v === 'ar') return v;
            /* مفيش اختيار محفوظ: بنمشي على لغة الجهاز، والإنجليزي بياخد إنجليزي من أول فتحة */
            var n = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
            if (n.indexOf('en') === 0) return 'en';
            return '';
        } catch (e) { return ''; }
    }
    function rememberLang(code) {
        try { localStorage.setItem(LANG_KEY, code === 'en' ? 'en' : 'ar'); } catch (e) { /* ignore */ }
    }
    function lang() {
        var v = (S && S.settings && S.settings.lang) || deviceLang();
        return v === 'en' ? 'en' : 'ar';
    }
    function setLang(code) {
        var c = code === 'en' ? 'en' : 'ar';
        S.settings = S.settings || {};
        S.settings.lang = c;
        rememberLang(c);
        try { save(); } catch (e) { /* ignore */ }
        applyTheme();
    }
    function t(key) {
        var pack = STR[lang()] || STR.ar;
        return pack[key] != null ? pack[key] : (STR.ar[key] || key);
    }
    function catName(id) {
        for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i][lang()];
        return id;
    }
    function isRTL() { return lang() === 'ar'; }

    /* ---------------- helpers ---------------- */

    function uid() {
        return 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    function descFor(item) {
        if (!item) return null;
        if (lang() === 'en') {
            if (item.description_en) return { text: item.description_en, ar: false };
            var ar = item.description_ar || item.description;
            return ar ? { text: ar, ar: true } : null;
        }
        var a = item.description_ar || item.description;
        return a ? { text: a, ar: false } : null;
    }
    function renderDesc(card, item) {
        var d = descFor(item);
        if (!d) return;
        var p = h('p', d.ar ? 'muted desc-ar' : 'muted', d.text);
        if (d.ar) { p.setAttribute('dir', 'rtl'); p.setAttribute('lang', 'ar'); }
        card.appendChild(p);
    }

    function itemsCount(n) {
        n = Number(n) || 0;
        if (lang() === 'en') return n + (n === 1 ? ' item' : ' items');
        if (n === 1) return 'بند واحد';
        if (n === 2) return 'بندين';
        if (n >= 3 && n <= 10) return n + ' بنود';
        return n + ' بند';
    }
    function money(n) {
        var v = Number(n) || 0;
        return v.toLocaleString('en-US', { maximumFractionDigits: 0 });
    }
    function cur() { return lang() === 'en' ? 'EGP' : 'ج.م'; }
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function $(sel, root) { return (root || document).querySelector(sel); }
    function h(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    }
    function svg(path) {
        var ns = 'http://www.w3.org/2000/svg';
        var s = document.createElementNS(ns, 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('aria-hidden', 'true');
        var p = document.createElementNS(ns, 'path');
        p.setAttribute('d', path);
        s.appendChild(p);
        return s;
    }
    var ICON = {
        home: 'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z',
        doc: 'M6 2h8l4 4v16H6zM14 2v4h4',
        journey: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
        market: 'M4 7h16l-1.5 12h-13zM9 7V5a3 3 0 016 0v2',
        menu: 'M3 5h18v2H3zM3 11h18v2H3zM3 17h18v2H3z',
        settings: 'M12 8a4 4 0 100 8 4 4 0 000-8zm9 4l-2 .5-.6 1.4 1.2 1.7-1.6 1.6-1.7-1.2-1.4.6L15 19h-2l-.5-2-1.4-.6-1.7 1.2L7.8 16l1.2-1.7-.6-1.4L6 12v-2l2-.5.6-1.4L7.4 6.4 9 4.8l1.7 1.2 1.4-.6L13 3h2l.5 2 1.4.6 1.7-1.2 1.6 1.6-1.2 1.7.6 1.4L21 10z',
        plus: 'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z',
        back: 'M10 6l-6 6 6 6V6zm10 0l-6 6 6 6V6z'
    };

    function toast(text) {
        var el = h('div', 'toast', text);
        document.body.appendChild(el);
        setTimeout(function () { el.remove(); }, 3000);
    }

    /* لوحات الألوان: موف خفيف / أزرق وأسود / أبيض وأسود — وكل واحدة بتسيب شخصية العروسة والعريس */
    var PALETTES = [
        { id: '', ar: 'لوك العروسة/العريس', en: 'Bride / groom look', colors: ['#2a1220', '#e889a8'] },
        { id: 'mauve', ar: 'موف خفيف', en: 'Light mauve', colors: ['#f6eef3', '#b98bb0'] },
        { id: 'blue', ar: 'أزرق وأسود', en: 'Blue and black', colors: ['#05070d', '#3f7dff'] },
        { id: 'mono', ar: 'أبيض وأسود', en: 'White and black', colors: ['#ffffff', '#111111'] }
    ];
    function paletteId() { return (S && S.settings && S.settings.palette) || ''; }
    function setPalette(id) {
        S.settings = S.settings || {};
        S.settings.palette = id || '';
        save();
        applyTheme();
        render();
    }
    function openPaletteSheet() {
        openSheet(lang() === 'en' ? 'Colour look' : 'شكل الألوان', function (sheet, close) {
            sheet.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Pick the colours of the whole app. Your bride or groom look stays as it is.'
                : 'اختار ألوان التطبيق كلها. لوك العروسة أو العريس بيفضل زي ما هو.'));
            PALETTES.forEach(function (pl) {
                var row = h('button', 'palette-row' + (paletteId() === pl.id ? ' is-on' : ''));
                row.type = 'button';
                var chip = h('span', 'palette-chip');
                chip.style.background = 'linear-gradient(135deg, ' + pl.colors[0] + ' 50%, ' + pl.colors[1] + ' 50%)';
                row.appendChild(chip);
                row.appendChild(h('span', 'palette-name', lang() === 'en' ? pl.en : pl.ar));
                if (paletteId() === pl.id) row.appendChild(h('span', 'palette-tick', '✓'));
                row.addEventListener('click', function () { setPalette(pl.id); close(); });
                sheet.appendChild(row);
            });
        });
    }

    /* كارت «قريبًا»: شكل واحد في كل مكان، ولافتة واحدة بس، والزرار مش بيعمل حاجة */
    function comingCard(titleAr, titleEn, bodyAr, bodyEn, btnAr, btnEn) {
        var en = lang() === 'en';
        var card = h('div', 'card stack');
        var top = h('div', 'row');
        top.appendChild(h('h2', '', en ? titleEn : titleAr));
        top.appendChild(h('div', 'spacer'));
        top.appendChild(h('span', 'badge', en ? 'Coming soon' : 'قريبًا'));
        card.appendChild(top);
        card.appendChild(h('p', 'muted', en ? bodyEn : bodyAr));
        var btn = h('button', 'btn btn-soft btn-sm', en ? btnEn : btnAr);
        btn.type = 'button';
        btn.disabled = true;
        btn.style.opacity = '.55';
        card.appendChild(btn);
        return card;
    }

    function openSheet(title, build) {
        var back = h('div', 'sheet-back');
        var sheet = h('div', 'sheet');
        var head = h('div', 'sheet-head');
        head.appendChild(h('h2', '', title));
        var close = h('button', 'icon-btn', t('close'));
        close.type = 'button';
        close.addEventListener('click', function () { back.remove(); });
        head.appendChild(close);
        sheet.appendChild(head);
        build(sheet, function () { back.remove(); });
        fixDateInputs(sheet);
        back.appendChild(sheet);
        back.addEventListener('click', function (e) { if (e.target === back) back.remove(); });
        document.getElementById('overlay-root').appendChild(back);
        return back;
    }

    /* تواريخ dd/mm/yyyy في التطبيق العربي (المتصفح بياخد الشكل من lang بتاع الحقل) */
    function fixDateInputs(scope) {
        try {
            var root = scope || document;
            Array.prototype.slice.call(root.querySelectorAll('input[type=date]')).forEach(function (i) {
                if (!i.getAttribute('lang')) i.setAttribute('lang', 'en-GB');
            });
        } catch (e) { /* ignore */ }
    }

    function applyTheme() {
        var th = (S.settings && S.settings.theme) || '';
        /* شاشة الدخول: لو مفيش ثيم في الحساب، نستخدم آخر ثيم محفوظ على الجهاز */
        if (!th) {
            try { th = localStorage.getItem('lina.lastTheme') || ''; } catch (e) { th = ''; }
        } else {
            try { localStorage.setItem('lina.lastTheme', th); } catch (e) { /* ignore */ }
        }
        if (roleOf() === 'merchant' && th !== 'light' && th !== 'merchant') th = 'merchant';
        /* لو لسه مختارش عريس ولا عروسة: شكل محايد للعرض بس، من غير ما يتحفظ أي دور أو ثيم */
        if (!(S.settings && S.settings.lang) && deviceLang()) {
            S.settings = S.settings || {};
            S.settings.lang = deviceLang();
        }
        document.documentElement.setAttribute('data-theme', th || 'neutral');
        document.documentElement.setAttribute('data-palette', paletteId());
        document.documentElement.setAttribute('lang', lang());
        document.documentElement.setAttribute('dir', isRTL() ? 'rtl' : 'ltr');
    }

    /* ---------------- totals ---------------- */

    /* الشاشة الإعدادية بتظهر مرة واحدة بس: لما الميزانية وتاريخ الجواز متسجلين، القايمة هي الرئيسية */
    function setupComplete() {
        var hasBudget = Number(S.budget) > 0;
        var hasDate = !!(S.profile && S.profile.weddingDate);
        return hasBudget && hasDate;
    }

    /* البند داخل قايمة المنقولات اللي بتتمضي ولا لأ: العلامة بتتحكم في ده */
    function inDeed(it) {
        if (it.deed === true) return true;
        if (it.deed === false) return false;
        /* بنود قديمة قبل الخانة دي: اللي اتضاف بإيده بيفضل في القايمة، وبنود القايمة المعيارية لأ */
        return !it.std;
    }

    function totals() {
        var budget = Number(S.budget) || 0;
        /* إجمالي القايمة = كل البنود. اللي بيتخصم من الميزانية = اللي اتجاب بس */
        var total = 0, paid = 0, committed = 0;
        for (var i = 0; i < S.items.length; i++) {
            var it = S.items[i];
            if (!inDeed(it)) continue;
            var line = (Number(it.price) || 0) * (Number(it.qty) || 1);
            total += line;
            if (it.paid) paid += line;
        }
        var available = budget - paid;
        return {
            budget: budget,
            total: total,
            paid: paid,
            committed: committed,
            left: budget - paid,
            available: available,
            over: paid + committed > budget ? paid + committed - budget : 0,
            spentLeft: total - paid
        };
    }

    /* ---------------- router ---------------- */

    var routes = {};

    function go(hash) {
        if (location.hash === hash) render();
        else location.hash = hash;
    }

    var setupWasComplete = null;

    function render() {
        applyTheme();
        /* أول شاشة بعد الإعداد لازم تبدأ من فوق */
        try {
            var scNow = setupComplete();
            if (setupWasComplete === false && scNow) window.__linaTopPending = true;
            setupWasComplete = scNow;
        } catch (e) { /* ignore */ }
        /* المسار من غير أي query: #/delete?cancel=... لازم يوصل لصفحة الحذف */
        var path = (location.hash || '#/').replace(/^#/, '').split('?')[0];
        /* شيت مفتوح من شاشة تانية مايفضلش عارض الشاشة الجديدة */
        var entered = window.__linaPath !== path;
        if (entered) {
            window.__linaPath = path;
            var ovRoot = document.getElementById('overlay-root');
            if (ovRoot) ovRoot.innerHTML = '';
            document.body.classList.remove('has-docbar');
        }
        /* الصفحات القانونية بتتفتح من غير حساب: لازم تقدر تقرا الخصوصية والشروط قبل ما تعمل حساب */
        /* لوحة المالك كمان مسار مفتوح من غير جلسة مستخدم: هي بتعمل بوابة لوحدها */
        var isDemoMerchant = path.indexOf('/merchant/demo') === 0;
        var isLegal = (path === '/privacy' || path === '/terms' || path === '/delete' || path === '/admin') || isDemoMerchant;
        if (!isLegal) {
            if (!S.profile && path !== '/start') path = '/start';
            if (S.profile && path === '/start') path = '/';
        }
        /* اللي ميزانيته وتاريخه متسجلين بيفتح على القايمة، مش على شاشة الإعداد */
        try {
            if ((path === '/' || path === '') && getSession() && S.profile && S.profile.accountType !== 'merchant' && setupComplete()) {
                path = '/list';
                if (location.hash !== '#/list') {
                    try { history.replaceState(null, '', '#/list'); } catch (e) { location.hash = '#/list'; }
                }
            }
        } catch (e) { /* ignore */ }
        var parts = path.split('/').filter(Boolean);
        var root = parts[0] || '';
        var view = routes[root] || routes[''];
        var app = document.getElementById('app');
        var gateSess = getSession();
        /* مسار لوحة المالك مالوش علاقة بجلسة المستخدم: بيدخل بهوية الإدمن لوحده */
        if (path === '/admin') { renderAdmin(app); return; }
        /* شاشة الدور أول حاجة في كل فتحة للتطبيق، حتى لو فيه جلسة أو دور محفوظ */
        /* اللي سجّل خلاص وعدّى التسجيل بيدخل على القايمة على طول: لا صورة ولا اختيار دور ولا دخول */
        try {
            var pType = S.profile && S.profile.accountType;
            if (gateSess && (pType === 'bride' || pType === 'groom' || pType === 'merchant')) {
                roleGateDone = true;
                sessionRole = pType;
            }
        } catch (e) { /* ignore */ }
        if (!isLegal && !roleGateDone) { renderRoleGate(app); return; }
        if (!gateSess && !isLegal) { renderAuthGate(app); return; }
        if (gateSess) { gateMode = 'signin'; gateCtx = null; }
        setTimeout(function () { fixDateInputs(document); }, 0);
        if (gateSess && gateSess.userId) markCodeOk(gateSess.userId);
        app.innerHTML = '';
        if (path !== '/start' && (gateSess || !isLegal || isDemoMerchant)) {
            /* الشريط العلوي: أدوات التحكم ناحية الشريط الجانبي، واللوجو وكلامه في الناحية التانية.
               العربي: الأدوات يمين واللوجو شمال. الإنجليزي: العكس. */
            var bar = h('div', 'topbar');
            var ctl = h('div', 'topbar-ctl');
            ctl.id = 'topbarCtl';
            var menuBtn = h('button', 'icon-btn menu-btn');
            menuBtn.type = 'button';
            menuBtn.setAttribute('aria-label', lang() === 'en' ? 'Menu' : 'القائمة');
            menuBtn.appendChild(svg(ICON.menu));
            menuBtn.addEventListener('click', function () { openSidebar(); });
            ctl.appendChild(menuBtn);
            var isMerchant = S.profile && S.profile.accountType === 'merchant';
            var roleTag = h('span', 'topbar-role', isMerchant
                ? (lang() === 'en' ? 'Merchant' : 'تاجر')
                : (roleOf() === 'bride'
                    ? (lang() === 'en' ? 'Bride' : 'عروسة')
                    : (lang() === 'en' ? 'Groom' : 'عريس')));
            ctl.appendChild(roleTag);
            /* مفتاح اللغة في الشريط العلوي: ظاهر في كل شاشة، ومكتوب باللغة اللي هيوديك ليها */
            var topLangBtn = h('button', 'lang-pill', lang() === 'en' ? 'العربية' : 'English');
            topLangBtn.type = 'button';
            topLangBtn.setAttribute('aria-label', lang() === 'en' ? 'Switch to Arabic' : 'التبديل للإنجليزي');
            topLangBtn.addEventListener('click', function () {
                setLang(lang() === 'en' ? 'ar' : 'en');
                render();
            });
            ctl.appendChild(topLangBtn);
            var topThemeBtn = h('button', 'theme-pill', lang() === 'en' ? 'Theme' : 'الثيم');
            topThemeBtn.type = 'button';
            topThemeBtn.setAttribute('aria-label', lang() === 'en' ? 'Theme' : 'الثيم');
            topThemeBtn.addEventListener('click', function () { openPaletteSheet(); });
            ctl.appendChild(topThemeBtn);
            bar.appendChild(ctl);
            bar.appendChild(h('div', 'spacer'));
            var brand = h('div', 'topbar-brand');
            var logo = h('img', 'topbar-logo');
            logo.src = './icons/icon-192.png';
            logo.alt = 'Lina';
            brand.appendChild(logo);
            var wordmark = h('div');
            wordmark.appendChild(h('div', 'topbar-name', 'Lina'));
            wordmark.appendChild(h('div', 'topbar-tag', lang() === 'en' ? 'Wedding prep list' : 'قايمة تجهيز الجواز'));
            brand.appendChild(wordmark);
            bar.appendChild(brand);
            app.appendChild(bar);
        }
        var nav = buildSidebar(path, root);
        document.body.classList.remove('has-docbar');
        view(app, parts.slice(1));
        var foot = h('div', 'app-foot');
        foot.appendChild(h('span', '', lang() === 'en' ? 'Design and development: BSVI Technology' : 'تصميم وتطوير: BSVI Technology'));
        var legalRow = h('div', 'app-foot-legal');
        [['#/privacy', lang() === 'en' ? 'Privacy' : 'الخصوصية'],
         ['#/terms', lang() === 'en' ? 'Terms' : 'الشروط'],
         ['#/delete', lang() === 'en' ? 'Delete account' : 'حذف الحساب']].forEach(function (pair) {
            var a = h('a', '', pair[1]);
            a.href = pair[0];
            legalRow.appendChild(a);
        });
        foot.appendChild(legalRow);
        app.appendChild(foot);
        if (path !== '/start' && (gateSess || !isLegal)) app.appendChild(nav);
        syncInstallFab(app);
        /* الشاشة الجديدة تبدأ من فوق: هيدر القايمة وزرار إضافة بند يبانوا من غير تمرير */
        if (entered || window.__linaTopPending) {
            window.__linaTopPending = false;
            try { window.scrollTo(0, 0); } catch (e) {}
        }
    }

    window.addEventListener('hashchange', render);

    /* ---------------- start (onboarding) ---------------- */

    var GOVS = [
        ['القاهرة', 30.04, 31.24], ['الجيزة', 30.01, 31.21], ['الإسكندرية', 31.20, 29.92],
        ['القليوبية', 30.46, 31.18], ['الشرقية', 30.59, 31.50], ['الدقهلية', 31.04, 31.38],
        ['كفر الشيخ', 31.11, 30.94], ['الغربية', 30.79, 31.00], ['المنوفية', 30.55, 31.01],
        ['البحيرة', 31.03, 30.47], ['دمياط', 31.42, 31.81], ['بورسعيد', 31.26, 32.30],
        ['الإسماعيلية', 30.60, 32.27], ['السويس', 29.97, 32.53], ['شمال سيناء', 31.13, 33.80],
        ['جنوب سيناء', 28.24, 33.62], ['الفيوم', 29.31, 30.84], ['بني سويف', 29.07, 31.10],
        ['المنيا', 28.09, 30.75], ['أسيوط', 27.18, 31.18], ['سوهاج', 26.56, 31.69],
        ['قنا', 26.16, 32.72], ['الأقصر', 25.69, 32.64], ['أسوان', 24.09, 32.90],
        ['البحر الأحمر', 27.26, 33.81], ['الوادي الجديد', 25.44, 30.55], ['مطروح', 31.35, 27.24]
    ];

    function govCoord(name) {
        var target = String(name || '').trim();
        for (var i = 0; i < GOVS.length; i++) if (GOVS[i][0] === target) return GOVS[i];
        return null;
    }

    function nearestGovs(name, count) {
        var base = govCoord(name);
        if (!base) return [];
        var out = [];
        for (var i = 0; i < GOVS.length; i++) {
            if (GOVS[i][0] === base[0]) continue;
            var dLat = (GOVS[i][1] - base[1]) * 111;
            var dLon = (GOVS[i][2] - base[2]) * 111 * Math.cos(base[1] * Math.PI / 180);
            out.push({ name: GOVS[i][0], km: Math.round(Math.sqrt(dLat * dLat + dLon * dLon)) });
        }
        out.sort(function (a, b) { return a.km - b.km; });
        return out.slice(0, count || 3);
    }

    function govSelect(current) {
        var sel = h('select', 'select');
        var ph = h('option', '', lang() === 'en' ? 'Choose your governorate' : 'اختار محافظتك');
        ph.value = '';
        sel.appendChild(ph);
        GOVS.forEach(function (g) {
            var o = h('option', '', g[0]);
            o.value = g[0];
            if (current === g[0]) o.selected = true;
            sel.appendChild(o);
        });
        return sel;
    }

    function cityOf(obj) {
        var c = String((obj && (obj.city || obj.area)) || '');
        if (/كل المحافظات|أي محافظة|اى محافظة|جميع المحافظات|^مصر$/.test(c.trim())) return '';
        for (var i = 0; i < GOVS.length; i++) if (c.indexOf(GOVS[i][0]) > -1) return GOVS[i][0];
        return c ? c.trim() : '';
    }

    function splitByCity(list, myCity, nearNames) {
        var same = [], near = [];
        list.forEach(function (item) {
            var c = cityOf(item);
            if (!c) { same.push(item); return; }
            if (myCity && c === myCity) { same.push(item); return; }
            if (nearNames.indexOf(c) > -1) { near.push(item); return; }
        });
        return { same: same, near: near };
    }

    /* اسم القايمة بيختلف حسب الطرف: العروسة «جهازي» والعريس «تجهيزي» */
    function listLabel() {
        var en = lang() === 'en';
        if (roleOf() === 'bride') return en ? 'My trousseau' : 'جهازي';
        return en ? 'My preparation' : 'تجهيزي';
    }

    /* ترتيب الشريط الجانبي زي ما صاحب المشروع طلبه بالحرف */
    function sidebarItems() {
        var en = lang() === 'en';
        /* التاجر له شريط خاص بيه: كل شغله في مركز التاجر */
        if (S.profile && S.profile.accountType === 'merchant') {
            return {
                nav: [
                    ['#/merchant', en ? 'Dashboard' : 'لوحة التحكم'],
                    ['#/merchant/orders', en ? 'Orders' : 'الطلبات'],
                    ['#/merchant/products', en ? 'Products' : 'المنتجات'],
                    ['#/merchant/offers', en ? 'Offers' : 'العروض'],
                    ['#/merchant/shipping', en ? 'Shipping' : 'الشحن'],
                    ['#/merchant/reports', en ? 'Reports' : 'التقارير'],
                    ['#/merchant/reviews', en ? 'Reviews' : 'التقييمات'],
                    ['#/merchant/shop', en ? 'Shop details' : 'بيانات المتجر'],
                    ['#/merchant/preview', en ? 'Store preview' : 'معاينة المتجر']
                ],
                after: false,
                rest: [
                    ['#/feedback', en ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات'],
                    ['#/settings', t('settings')]
                ]
            };
        }
        return {
            nav: [
                ['#/', t('home')],
                ['#/list', listLabel()],
                ['#/budget', en ? 'The budget' : 'الميزانية'],
                ['#/doc', en ? 'The deed' : 'قائمة المنقولات'],
                ['#/warranty', en ? 'Warranty and invoice photos' : 'الضمان وصور الفواتير']
            ],
            after: true,
            rest: [
                ['#/partner', en ? 'Add a partner' : 'اضافه شريك'],
                ['#/merchant', en ? 'Sell on Lina' : 'بيع على لينا'],
                ['#/feedback', en ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات'],
                ['#/settings', t('settings')]
            ]
        };
    }

    function buildSidebar(path, root) {
        var wrap = h('div', 'sidebar');
        var scrim = h('div', 'sidebar-scrim');
        var panel = h('aside', 'sidebar-panel');
        var head = h('div', 'sidebar-head');
        head.appendChild(h('b', '', lang() === 'en' ? 'Menu' : 'القائمة'));
        var closeBtn = h('button', 'icon-btn', '×');
        closeBtn.type = 'button';
        closeBtn.addEventListener('click', function () { wrap.classList.remove('is-open'); });
        head.appendChild(closeBtn);
        panel.appendChild(head);

        var items = sidebarItems();
        function link(pair) {
            var a = h('a', 'sidebar-link');
            a.href = pair[0];
            a.textContent = pair[1];
            if (('#' + path) === pair[0]) a.className = 'sidebar-link is-on';
            a.addEventListener('click', function () { wrap.classList.remove('is-open'); });
            panel.appendChild(a);
        }
        items.nav.forEach(link);

        /* شهر العسل والتجار وبعد جوازنا: نفس الشكل بالظبط في الشريط، وعليهم «قريبًا»، ومش بيفتحوا حاجة */
        if (items.after) [
            [lang() === 'en' ? 'Honeymoon' : 'شهر العسل'],
            [lang() === 'en' ? 'Merchants — buy what you still need' : 'تجار — تشتري اللي ناقصك'],
            [lang() === 'en' ? 'After our wedding' : 'بعد جوازنا']
        ].forEach(function (pair) {
            var soon = h('div', 'sidebar-link sidebar-soon');
            soon.setAttribute('aria-disabled', 'true');
            soon.appendChild(h('span', 'sidebar-soon-text', pair[0]));
            soon.appendChild(h('span', 'badge', lang() === 'en' ? 'Coming soon' : 'قريبًا'));
            panel.appendChild(soon);
        });

        /* بعد جوازنا مابقاش زرار بيفتح صفحة: بقى زي شهر العسل والتجار بالظبط، وعليه «قريبًا» */

        items.rest.forEach(link);

        /* «ضيف بند» اتشال من آخر الشريط: الإضافة بتبقى من شاشة القايمة نفسها */
        if (getSession()) {
            var outBtn = h('button', 'btn btn-ghost btn-wide sidebar-logout', lang() === 'en' ? 'Sign out' : 'خروج من الحساب');
            outBtn.type = 'button';
            outBtn.addEventListener('click', function () {
                wrap.classList.remove('is-open');
                signOut();
                render();
            });
            panel.appendChild(outBtn);
        }

        wrap.appendChild(scrim);
        wrap.appendChild(panel);
        scrim.addEventListener('click', function () { wrap.classList.remove('is-open'); });
        return wrap;
    }

    function openSidebar() {
        var sb = document.querySelector('.sidebar');
        if (sb) sb.classList.add('is-open');
    }

    routes['start'] = function (root) {
        var en = lang() === 'en';
        var card = h('div', 'card stack');
        card.style.marginTop = '18px';
        card.appendChild(h('h1', '', en ? 'Who are you?' : 'إنت مين؟'));
        card.appendChild(h('p', 'muted', en
            ? 'Pick your side so the app opens in your colours, then write your name and your phone number.'
            : 'اختار جانبك عشان التطبيق يفتح بألوانك، وبعدها اكتب اسمك ورقم تليفونك.'));

        var accountType = roleOf();
        if (accountType === 'merchant' || !accountType) accountType = '';

        var roleRow = h('div', 'stack');
        roleRow.style.gap = '10px';
        [['groom', en ? 'Groom' : 'عريس', en ? 'Black & gold' : 'أسود وذهبي', 'rg-groom'],
         ['bride', en ? 'Bride' : 'عروسة', en ? 'Soft rose' : 'وردي هادي', 'rg-bride']].forEach(function (row) {
            var b = h('button', 'rg-card ' + row[3]);
            b.type = 'button';
            b.dataset.role = row[0];
            b.style.width = '100%';
            var sw = h('span', 'rg-swatch');
            b.appendChild(sw);
            var txt = h('span');
            txt.appendChild(h('b', '', row[1]));
            txt.appendChild(h('span', 'rg-sub2', row[2]));
            b.appendChild(txt);
            if (accountType === row[0]) b.className += ' is-on';
            b.addEventListener('click', function () {
                accountType = row[0];
                Array.prototype.forEach.call(roleRow.children, function (c) {
                    c.className = 'rg-card ' + (c.dataset.role === 'groom' ? 'rg-groom' : 'rg-bride');
                    if (c.dataset.role === row[0]) c.className += ' is-on';
                });
                /* الاختيار نفسه هو اللحظة اللي بنحفظ فيها الدور والثيم */
                S.settings.roleChosen = true;
                S.settings.pendingRole = row[0];
                S.settings.theme = row[0];
                save();
                applyTheme();
                paintBtn();
            });
            roleRow.appendChild(b);
        });
        card.appendChild(roleRow);

        var nameInput = textInput(en ? 'Your name' : 'اسمك', 'text', en ? 'Your name' : 'اكتب اسمك');
        var phoneInput = textInput(en ? 'Your phone' : 'رقم تليفونك', 'tel', '01xxxxxxxxx');
        if (S.profile) {
            if (S.profile.name) nameInput.input.value = S.profile.name;
            if (S.profile.phone) phoneInput.input.value = S.profile.phone;
        }
        card.appendChild(nameInput.wrap);
        card.appendChild(phoneInput.wrap);

        var citySel = h('select', 'select');
        var phOpt = h('option', '', en ? 'Choose your governorate (optional)' : 'اختار محافظتك (اختياري)');
        phOpt.value = '';
        citySel.appendChild(phOpt);
        GOVS.forEach(function (g) {
            var o = h('option', '', g[0]);
            o.value = g[0];
            citySel.appendChild(o);
        });
        if (S.profile && S.profile.city) citySel.value = S.profile.city;
        card.appendChild(field(en ? 'Your governorate' : 'محافظتك', citySel));

        var err = h('p', 'error', '');
        card.appendChild(err);
        var btn = h('button', 'btn btn-wide', en ? 'Start' : 'ابدأ');
        btn.type = 'button';
        card.appendChild(btn);

        function ready() {
            var name = nameInput.input.value.trim();
            var phone = phoneInput.input.value.trim().replace(/[\s\-()]/g, '').replace(/^\+/, '');
            return !!accountType && name.length >= 2 && /^[0-9]{8,15}$/.test(phone);
        }
        function paintBtn() {
            btn.disabled = !ready();
            btn.style.opacity = btn.disabled ? '.55' : '1';
        }
        paintBtn();
        nameInput.input.addEventListener('input', paintBtn);
        phoneInput.input.addEventListener('input', paintBtn);

        btn.addEventListener('click', function () {
            err.textContent = '';
            var name = nameInput.input.value.trim();
            var phone = phoneInput.input.value.trim().replace(/[\s\-()]/g, '');
            if (!accountType) { err.textContent = en ? 'Pick groom or bride first.' : 'اختار عريس ولا عروسة الأول.'; return; }
            if (name.length < 2) { nameInput.input.className = 'input bad'; err.textContent = t('required'); return; }
            if (!/^[0-9]{8,15}$/.test(phone.replace(/^\+/, ''))) { phoneInput.input.className = 'input bad'; err.textContent = t('phoneBad'); return; }
            S.profile = {
                name: name,
                phone: phone,
                accountType: accountType,
                partnerName: '',
                weddingDate: '',
                city: citySel.value || '',
                idNumber: ''
            };
            S.settings.roleChosen = true;
            S.settings.pendingRole = accountType;
            S.settings.theme = accountType;
            save();
            if (typeof syncProfile === 'function') syncProfile();
            applyTheme();
            toast((en ? 'Welcome ' : 'أهلاً ') + name);
            go('#/');
        });

        root.appendChild(card);
    };

    function field(labelText, node) {
        var wrap = h('div', 'field');
        wrap.appendChild(h('div', 'label', labelText));
        wrap.appendChild(node);
        return wrap;
    }

    function textInput(labelText, type, placeholder) {
        if (type === 'date') return dateField(labelText);
        var wrap = h('div', 'field');
        wrap.appendChild(h('div', 'label', labelText));
        var input = h('input', 'input');
        input.type = type;
        input.placeholder = placeholder || '';
        if (type === 'tel') input.inputMode = 'tel';
        wrap.appendChild(input);
        return { wrap: wrap, input: input };
    }

    /* تاريخ بصيغة يوم/شهر/سنة في كل المتصفحات: خانة نص ظاهرة + تقويم المتصفح وراها */
    var NATIVE_DATE_VALUE = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    function isoToDMY(iso) {
        var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
        return m ? m[3] + '/' + m[2] + '/' + m[1] : '';
    }
    function dmyToISO(txt) {
        var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(txt || '').trim());
        if (!m) return '';
        var d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
        if (mo < 1 || mo > 12 || d < 1 || d > 31 || y < 1900) return '';
        var dt = new Date(Date.UTC(y, mo - 1, d));
        if (dt.getUTCDate() !== d || dt.getUTCMonth() !== mo - 1) return '';
        return String(y) + '-' + (mo < 10 ? '0' : '') + mo + '-' + (d < 10 ? '0' : '') + d;
    }
    function dateField(labelText) {
        var wrap = h('div', 'field');
        wrap.appendChild(h('div', 'label', labelText));
        var row = h('div', 'date-field');
        var vis = h('input', 'input date-text');
        vis.type = 'text';
        vis.setAttribute('inputmode', 'numeric');
        vis.setAttribute('autocomplete', 'off');
        vis.setAttribute('dir', 'ltr');
        vis.placeholder = 'dd/mm/yyyy';
        vis.maxLength = 10;
        var native = h('input', 'date-native');
        native.type = 'date';
        native.setAttribute('aria-label', 'calendar');
        native.setAttribute('tabindex', '-1');
        var btn = h('span', 'date-btn', '▾');
        row.appendChild(vis);
        row.appendChild(btn);
        row.appendChild(native);
        wrap.appendChild(row);

        var syncing = false;
        function paint() {
            if (syncing) return;
            syncing = true;
            vis.value = isoToDMY(NATIVE_DATE_VALUE.get.call(native));
            syncing = false;
        }
        Object.defineProperty(native, 'value', {
            configurable: true,
            get: function () { return NATIVE_DATE_VALUE.get.call(native); },
            set: function (v) {
                NATIVE_DATE_VALUE.set.call(native, v || '');
                paint();
            }
        });
        native.addEventListener('change', paint);
        native.addEventListener('input', paint);
        vis.addEventListener('input', function () {
            if (syncing) return;
            var raw = vis.value;
            if (raw.indexOf('/') === -1) {
                var dg = raw.replace(/[^0-9]/g, '').slice(0, 8);
                var out = dg.slice(0, 2);
                if (dg.length > 2) out += '/' + dg.slice(2, 4);
                if (dg.length > 4) out += '/' + dg.slice(4, 8);
                raw = out;
            }
            syncing = true;
            vis.value = raw.slice(0, 10);
            syncing = false;
            var iso = dmyToISO(vis.value);
            if (iso) {
                NATIVE_DATE_VALUE.set.call(native, iso);
                native.dispatchEvent(new Event('input', { bubbles: false }));
                native.dispatchEvent(new Event('change', { bubbles: false }));
            } else {
                NATIVE_DATE_VALUE.set.call(native, '');
            }
        });
        vis.addEventListener('blur', function () {
            var iso = dmyToISO(vis.value);
            if (!iso && vis.value) { vis.classList.add('bad'); } else { vis.classList.remove('bad'); }
            paint();
        });
        paint();
        return { wrap: wrap, input: native, visible: vis };
    }

    function pickAvatar() {
        var inp = h('input');
        inp.type = 'file';
        inp.accept = 'image/*';
        inp.style.display = 'none';
        inp.addEventListener('change', function () {
            var f = inp.files && inp.files[0];
            if (!f) return;
            shrinkImage(f, function (dataUrl) {
                S.profile.photo = dataUrl;
                save();
                toast(lang() === 'en' ? 'Photo saved' : 'صورتك اتحفظت');
                render();
            });
        });
        document.body.appendChild(inp);
        inp.click();
        setTimeout(function () { if (inp.parentNode) inp.parentNode.removeChild(inp); }, 60000);
    }

    /* ---------------- home ---------------- */

    var activeCat = 'all';

    routes['list'] = function (root) {
        var tot = totals();
        root.appendChild(h('h1', '', listLabel()));
        var head = h('div', 'card row');
        var headMain = h('div', 'item-main');
        headMain.appendChild(h('div', 'item-name', money(tot.total) + ' ' + cur() + ' · ' + itemsCount(S.items.filter(inDeed).length)));
        headMain.appendChild(h('div', 'item-sub', (Number(S.budget) || 0)
            ? ((lang() === 'en' ? 'Available to buy: ' : 'المتاح للشراء: ') + money(tot.available) + ' ' + cur()
                + (tot.committed > 0 ? (lang() === 'en' ? ' · committed, unpaid: ' : ' · محجوز ولم يُدفع: ') + money(tot.committed) + ' ' + cur() : ''))
            : (lang() === 'en' ? 'No budget set yet' : 'لسه محددتش ميزانية')));
        head.appendChild(headMain);
        var headActs = h('div', 'row row-wrap');
        headActs.style.gap = '8px';
        /* إضافة بند من فوق القايمة نفسها، ظاهرة من غير تمرير وبتشتغل مع أي فلتر */
        var addTop = h('button', 'btn btn-sm');
        addTop.type = 'button';
        addTop.appendChild(svg(ICON.plus));
        addTop.appendChild(h('span', '', lang() === 'en' ? 'Add item' : 'إضافة بند'));
        addTop.addEventListener('click', function () { openItem(null); });
        headActs.appendChild(addTop);
        head.appendChild(headActs);
        root.appendChild(head);


        /* كام بند خلص من القايمة */
        var doneCount = S.items.filter(function (it) { return it.paid; }).length;
        if (S.items.length) {
            var progCard = h('div', 'card stack');
            var progRow = h('div', 'row');
            progRow.appendChild(h('b', '', lang() === 'en' ? 'Bought so far' : 'اللي خلص'));
            progRow.appendChild(h('div', 'spacer'));
            progRow.appendChild(h('span', 'tiny', doneCount + ' / ' + S.items.length + (lang() === 'en' ? ' items' : ' بند')));
            progCard.appendChild(progRow);
            var progBar = h('div', 'progress');
            var progFill = h('i');
            progFill.style.width = Math.round(doneCount / S.items.length * 100) + '%';
            progBar.appendChild(progFill);
            progCard.appendChild(progBar);
            root.appendChild(progCard);
        }

        /* القايمة المعيارية: تتحط مرة واحدة، وبتتضاف اللي ناقص منها بس */
        var prog = stdProgress();
        if (prog.added < prog.total) {
            var stdCard = h('div', 'card stack');
            stdCard.appendChild(h('h2', '', lang() === 'en' ? 'The standard list' : 'القايمة المعيارية'));
            stdCard.appendChild(h('p', 'muted', (lang() === 'en'
                ? 'Seventy items every Egyptian home starts with, sorted into the same sections. '
                : 'سبعين بند كل بيت مصري بيبدأ بيهم، مقسّمين على نفس الأقسام. ')
                + (prog.added
                    ? (lang() === 'en' ? 'You already have ' : 'عندك منهم ') + prog.added + '.'
                    : (lang() === 'en' ? 'Nothing added yet.' : 'لسه مضفتش حاجة.'))));
            var stdBtn = h('button', 'btn btn-soft btn-sm', (lang() === 'en'
                ? 'Add the ' + (prog.total - prog.added) + ' missing items'
                : 'ضيف الـ' + (prog.total - prog.added) + ' بند الناقصين'));
            stdBtn.type = 'button';
            stdBtn.addEventListener('click', function () { importStandardList(); });
            stdCard.appendChild(stdBtn);
            stdCard.appendChild(h('div', 'tiny', lang() === 'en'
                ? 'You can edit, rename or delete any of them, and they never overwrite what you already added.'
                : 'تقدر تعدّل أو تسمّي أو تشيل أي بند منهم، ومش بيلمس اللي انت ضفته بنفسك.'));
            root.appendChild(stdCard);
        }

        var chips = h('div', 'chips');
        var allChip = h('button', 'chip' + (activeCat === 'all' ? ' is-on' : ''), t('all'));
        allChip.type = 'button';
        allChip.addEventListener('click', function () { activeCat = 'all'; render(); });
        chips.appendChild(allChip);
        var missChip = h('button', 'chip' + (activeCat === 'todo' ? ' is-on' : ''),
            (lang() === 'en' ? 'Still missing' : 'ناقص إيه') + ' (' + (S.items.length - doneCount) + ')');
        missChip.type = 'button';
        missChip.addEventListener('click', function () { activeCat = 'todo'; render(); });
        chips.appendChild(missChip);
        CATS.forEach(function (c) {
            var chip = h('button', 'chip' + (activeCat === c.id ? ' is-on' : ''), c[lang()]);
            chip.type = 'button';
            chip.addEventListener('click', function () { activeCat = c.id; render(); });
            chips.appendChild(chip);
        });
        root.appendChild(chips);

        /* لو القايمة فاضية نعرض شاشة البداية مهما كان الفلتر */
        if (!S.items.length) activeCat = 'all';
        var shown = S.items.filter(function (it) {
            if (activeCat === 'todo') return !it.paid;
            /* بند من غير قسم (بيانات قديمة أو جاية من نسخة تانية) مايختفيش من «الكل» */
            return activeCat === 'all' || !it.cat || it.cat === activeCat;
        });
        if (!shown.length && activeCat === 'todo') {
            var allDone = h('div', 'card stack');
            allDone.appendChild(h('b', '', lang() === 'en' ? 'Nothing is missing' : 'مفيش حاجة ناقصة'));
            allDone.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Every item in your list is marked bought.'
                : 'كل بند في قايمتك متعلّم إنه اتجاب.'));
            root.appendChild(allDone);
            return;
        }
        if (!shown.length) {
            var empty = h('div', 'empty');
            empty.appendChild(h('div', 'empty-ico', '+'));
            empty.appendChild(h('b', '', lang() === 'en' ? 'Your list is empty' : 'قايمتك لسه فاضية'));
            empty.appendChild(h('span', '', lang() === 'en'
                ? 'Add the first item and Lina keeps the price, the invoice and the warranty for you.'
                : 'ابدأ بأول بند، وLina هتحفظ لك السعر والفاتورة والضمان.'));
            empty.style.cursor = 'pointer';
            empty.addEventListener('click', function () { openItem(null); });
            root.appendChild(empty);
            var emptyStd = h('button', 'btn btn-soft btn-wide', lang() === 'en'
                ? 'Or start from the 70 standard items'
                : 'أو ابدأ من القايمة المعيارية (٧٠ بند)');
            emptyStd.type = 'button';
            emptyStd.style.marginTop = '10px';
            emptyStd.addEventListener('click', function () { importStandardList(); });
            root.appendChild(emptyStd);
            return;
        }
        /* أي بند قسنه مش معروف (بيانات قديمة) ينزل تحت «مستلزمات تانية» بدل ما يختفي */
        var known = {};
        CATS.forEach(function (c) { known[c.id] = 1; });
        function catOf(it) { return known[it.cat] ? it.cat : 'other'; }
        CATS.forEach(function (c) {
            var group = shown.filter(function (it) { return catOf(it) === c.id; });
            if (!group.length) return;
            root.appendChild(h('div', 'cat-title', c[lang()]));
            group.forEach(function (it) { root.appendChild(itemRow(it)); });
        });
    };

    routes[''] = function (root) {
        var p = S.profile || {};
        if (p.accountType === 'merchant') {
            /* حساب التاجر بيفتح على مركز التاجر على طول */
            go('#/merchant');
            return;
        }
        var tot = totals();

        if (window.__linaGuestClaim) {
            var claimCard = h('div', 'card stack');
            claimCard.appendChild(h('h2', '', lang() === 'en' ? 'A list on this phone' : 'في قايمة على الجهاز ده'));
            var guestName = (window.__linaGuestClaim.profile && window.__linaGuestClaim.profile.name) || '';
            claimCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'There is a list saved on this phone' + (guestName ? ' for ' + guestName : '') + '. Do you want to move it into this account?'
                : 'فيه قايمة محفوظة على التليفون ده' + (guestName ? ' لـ«' + guestName + '»' : '') + '. تحب تنقلها للحساب ده؟'));
            var claimRow = h('div', 'row row-wrap');
            var claimYes = h('button', 'btn btn-sm', lang() === 'en' ? 'Yes, move it here' : 'أيوه، انقلها');
            claimYes.type = 'button';
            claimYes.addEventListener('click', function () {
                var g = window.__linaGuestClaim;
                var session = getSession();
                g.claimedBy = session.userId;
                try { localStorage.setItem(bucketKey(), JSON.stringify(g)); } catch (e) {}
                try { localStorage.setItem(KEY + ':guest', JSON.stringify({ claimedBy: session.userId })); } catch (e) {}
                window.__linaGuestClaim = null;
                reloadState();
                toast(lang() === 'en' ? 'Moved into your account' : 'اتنقلت لحسابك');
            });
            claimRow.appendChild(claimYes);
            var claimNo = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'No, leave it' : 'لأ، سيبها');
            claimNo.type = 'button';
            claimNo.addEventListener('click', function () {
                try { localStorage.removeItem(KEY + ':guest'); } catch (e) {}
                window.__linaGuestClaim = null;
                render();
            });
            claimRow.appendChild(claimNo);
            claimCard.appendChild(claimRow);
            root.appendChild(claimCard);
        }

        if (!p.city) {
            var cityBanner = h('div', 'card stack');
            cityBanner.appendChild(h('h2', '', lang() === 'en' ? 'Pick your governorate' : 'اختار محافظتك'));
            var bannerSel = govSelect('');
            cityBanner.appendChild(bannerSel);
            var bannerBtn = h('button', 'btn btn-soft btn-sm', t('save'));
            bannerBtn.type = 'button';
            bannerBtn.addEventListener('click', function () {
                if (!bannerSel.value) { toast(lang() === 'en' ? 'Pick a governorate first.' : 'اختار محافظة الأول'); return; }
                S.profile.city = bannerSel.value;
                save();
                syncProfile();
                toast(t('saved'));
                render();
            });
            cityBanner.appendChild(bannerBtn);
            root.appendChild(cityBanner);
        }

        var hero = h('div', 'hero');
        var top = h('div', 'hero-top');
        var av = h('div', 'avatar');
        if (p.photo) {
            av.style.backgroundImage = 'url(' + p.photo + ')';
            av.style.backgroundSize = 'cover';
            av.style.backgroundPosition = 'center';
        } else {
            av.textContent = '';
        }
        av.style.cursor = 'pointer';
        av.title = lang() === 'en' ? 'Change my photo' : 'غيّر صورتي';
        av.addEventListener('click', function () { pickAvatar(); });
        top.appendChild(av);
        var who = h('div');
        who.appendChild(h('div', 'hero-name', p.name));
        who.appendChild(h('div', 'hero-meta', [p.phone, p.city].filter(Boolean).join(' · ')));
        top.appendChild(who);
        hero.appendChild(top);

        var boxes = h('div', 'money-row');
        var moneyPairs = [['budget', tot.budget], ['paid', tot.paid]];
        if (tot.committed > 0) moneyPairs.push(['committed', tot.committed]);
        moneyPairs.push(['available', tot.available]);
        moneyPairs.forEach(function (pair) {
            var box = h('div', 'money-box');
            var isOver = pair[0] === 'available' && tot.over > 0;
            box.appendChild(h('span', '', isOver ? (lang() === 'en' ? 'Over budget' : 'تجاوز الميزانية') : t(pair[0])));
            box.appendChild(h('b', '', (tot.budget ? money(isOver ? tot.over : pair[1]) : '—') + (tot.budget ? ' ' + cur() : '')));
            if (isOver) box.style.color = 'var(--warn)';
            boxes.appendChild(box);
        });
        hero.appendChild(boxes);

        var bar = h('div', 'progress');
        var fill = h('i');
        fill.style.width = Math.min(100, tot.budget > 0 ? Math.round(tot.paid / tot.budget * 100) : 0) + '%';
        bar.appendChild(fill);
        hero.appendChild(bar);
        hero.appendChild(h('div', 'tiny', (lang() === 'en' ? 'List total: ' : 'إجمالي القايمة: ') + money(tot.total) + ' ' + cur() + ' · ' + itemsCount(S.items.filter(inDeed).length)));
        root.appendChild(hero);
        var syncCard = syncStrip();
        if (syncCard) root.appendChild(syncCard);

        /* عدّاد الجواز: عدد الأيام لتاريخ الجواز، ولو مفيش تاريخ بنطلبه هنا */
        var wDate = (p.weddingDate ? String(p.weddingDate).slice(0, 10) : '');
        var daysLeft = null;
        if (wDate) {
            var wd = new Date(wDate + 'T00:00:00');
            if (!isNaN(wd.getTime())) {
                var today0 = new Date();
                today0.setHours(0, 0, 0, 0);
                daysLeft = Math.round((wd.getTime() - today0.getTime()) / 86400000);
            }
        }
        var cdCard = h('div', 'card stack countdown');
        if (daysLeft === null) {
            cdCard.appendChild(h('h2', '', lang() === 'en' ? 'Wedding countdown' : 'عدّاد الجواز'));
            cdCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Pick your wedding date and Lina counts the days for you.'
                : 'حدّد تاريخ الجواز وLina هتعدّ الأيام اللي فاضلة.'));
            var cdField = dateField(lang() === 'en' ? 'Wedding date' : 'تاريخ الجواز');
            var cdInput = cdField.input;
            cdCard.appendChild(cdField.wrap);
            var cdSave = h('button', 'btn btn-soft btn-sm', t('save'));
            cdSave.type = 'button';
            cdSave.addEventListener('click', function () {
                if (!cdInput.value) { toast(lang() === 'en' ? 'Pick a date first.' : 'اختار تاريخ الأول'); return; }
                S.profile.weddingDate = cdInput.value;
                save();
                syncProfile();
                toast(t('saved'));
                render();
            });
            cdCard.appendChild(cdSave);
        } else {
            var cdTop = h('div', 'row cd-row');
            cdTop.appendChild(h('div', 'cd-num', String(Math.abs(daysLeft))));
            var cdSide = h('div', 'item-main');
            cdSide.appendChild(h('div', 'cd-label', daysLeft > 0
                ? (lang() === 'en' ? (daysLeft === 1 ? 'day to go' : 'days to go') : 'يوم فاضل على الفرح')
                : (daysLeft === 0
                    ? (lang() === 'en' ? 'The day is here' : 'النهاردة الفرح ❤️')
                    : (lang() === 'en' ? 'days since the wedding' : 'يوم عدّوا على الفرح'))));
            cdSide.appendChild(h('div', 'item-sub', formatDeedDate(wDate, false)));
            cdTop.appendChild(cdSide);
            cdCard.appendChild(cdTop);
        }
        root.appendChild(cdCard);

        var budCard = h('div', 'card row');
        var budMain = h('div', 'item-main');
        budMain.appendChild(h('div', 'item-name', lang() === 'en' ? 'My budget' : 'ميزانيتي'));
        var budInput = h('input', 'input');
        budInput.type = 'number';
        budInput.placeholder = lang() === 'en' ? 'Write any amount' : 'اكتب أي مبلغ';
        budInput.value = S.budget ? String(S.budget) : '';
        budMain.appendChild(budInput);
        budCard.appendChild(budMain);
        var budSave = h('button', 'btn btn-soft btn-sm', t('save'));
        budSave.type = 'button';
        budSave.addEventListener('click', function () {
            S.budget = Number(budInput.value) || 0;
            save();
            toast(t('saved'));
            render();
        });
        budCard.appendChild(budSave);
        root.appendChild(budCard);

        var actions = h('div', 'row row-wrap');
        actions.style.margin = '18px 0 8px';
        var add = h('button', 'btn');
        add.type = 'button';
        add.appendChild(svg(ICON.plus));
        add.appendChild(h('span', '', t('addItem')));
        add.addEventListener('click', function () { openItem(null); });
        actions.appendChild(add);
        var showList = h('button', 'btn btn-soft');
        showList.type = 'button';
        showList.textContent = lang() === 'en' ? 'Show the list' : 'اعرض القايمة';
        showList.addEventListener('click', function () { go('#/list'); });
        actions.appendChild(showList);
        root.appendChild(actions);

        var hint = h('p', 'muted', lang() === 'en'
            ? 'The list itself opens on its own screen: show it, review it, or download the PDF from there.'
            : 'القايمة نفسها ليها شاشة لوحدها: اعرضها أو راجعها أو حمّل الـPDF من هناك.');
        root.appendChild(hint);
    };

    function renderMerchantHome(root) {
        var p = S.profile;
        var hero = h('div', 'hero');
        var top = h('div', 'hero-top');
        top.appendChild(h('div', 'avatar', (p.name || 'ت').trim().charAt(0)));
        var who = h('div');
        who.appendChild(h('div', 'hero-name', p.name));
        who.appendChild(h('div', 'hero-meta', p.phone || ''));
        who.appendChild(h('div', 'tiny', lang() === 'en' ? 'Merchant account' : 'حساب تاجر'));
        top.appendChild(who);
        top.appendChild(h('div', 'spacer'));
        var gear = h('button', 'icon-btn');
        gear.type = 'button';
        gear.appendChild(svg(ICON.settings));
        gear.addEventListener('click', function () { go('#/settings'); });
        top.appendChild(gear);
        hero.appendChild(top);

        var loading = h('div', 'tiny', lang() === 'en' ? 'Loading your shop…' : 'بنجيب متجرك…');
        hero.appendChild(loading);
        root.appendChild(hero);

        var actions = h('div', 'row row-wrap');
        actions.style.margin = '14px 0';
        var shopBtn = h('button', 'btn', lang() === 'en' ? 'My shop' : 'متجري');
        shopBtn.type = 'button';
        shopBtn.addEventListener('click', function () { go('#/market'); });
        actions.appendChild(shopBtn);
        var browseBtn = h('button', 'btn btn-ghost', lang() === 'en' ? 'Browse the market' : 'اتفرج على السوق');
        browseBtn.type = 'button';
        browseBtn.addEventListener('click', function () { go('#/market'); });
        actions.appendChild(browseBtn);
        root.appendChild(actions);

        var stats = h('div', 'stack');
        root.appendChild(stats);

        myShop().then(function (shop) {
            loading.remove();
            if (!shop) {
                var empty = h('div', 'empty');
                empty.appendChild(h('div', 'empty-ico', '+'));
                empty.appendChild(h('b', '', lang() === 'en' ? 'Create your shop' : 'اعمل متجرك'));
                empty.appendChild(h('span', '', lang() === 'en'
                    ? 'Add your business name, area and phone so customers can find you.'
                    : 'ضيف اسم النشاط والمنطقة والتليفون عشان العملاء يلاقوك.'));
                var create = h('button', 'btn', lang() === 'en' ? 'Create my shop' : 'اعمل متجري');
                create.type = 'button';
                create.addEventListener('click', function () { openShopSheet(null); });
                empty.appendChild(create);
                stats.appendChild(empty);
                return;
            }
            var box = h('div', 'money-row');
            [['products', (shop.merchant_products || []).length], ['published', shop.published ? 1 : 0]].forEach(function (pair) {
                var b = h('div', 'money-box');
                b.appendChild(h('span', '', pair[0] === 'products'
                    ? (lang() === 'en' ? 'Products' : 'منتجات')
                    : (lang() === 'en' ? 'Published' : 'منشور')));
                b.appendChild(h('b', '', pair[0] === 'published' ? (pair[1] ? (lang() === 'en' ? 'Yes' : 'أيوه') : (lang() === 'en' ? 'No' : 'لأ')) : money(pair[1])));
                box.appendChild(b);
            });
            var card = h('div', 'card stack');
            card.appendChild(h('h2', '', shop.business_name));
            card.appendChild(h('p', 'muted', [shopCatName(shop.category), shop.area, shop.city, shop.phone].filter(Boolean).join(' · ')));
            card.appendChild(box);
            var addBtn = h('button', 'btn btn-wide', t('addProduct'));
            addBtn.type = 'button';
            addBtn.addEventListener('click', function () { openProductForm(shop.id); });
            card.appendChild(addBtn);
            stats.appendChild(card);

            (shop.merchant_products || []).forEach(function (pr) {
                var row = h('div', 'card row');
                if (pr.image_url) {
                    var im = h('img', 'thumb');
                    im.src = pr.image_url;
                    row.appendChild(im);
                }
                var main = h('div', 'item-main');
                main.appendChild(h('div', 'item-name', pr.name));
                var sub = h('div', 'item-sub');
                var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                main.appendChild(sub);
                row.appendChild(main);
                var pacts = h('div', 'row row-wrap');
                var editP = h('button', 'btn btn-ghost btn-sm', t('edit'));
                editP.type = 'button';
                editP.addEventListener('click', function () { openProductForm(shop.id, pr); });
                pacts.appendChild(editP);
                var delP = h('button', 'btn btn-ghost btn-sm', t('remove'));
                delP.type = 'button';
                delP.addEventListener('click', function () {
                    if (!confirm(lang() === 'en' ? 'Delete this product?' : 'تحذف المنتج ده؟')) return;
                    delP.disabled = true;
                    deleteShopProduct(pr.id).then(function (res) {
                        delP.disabled = false;
                        if (!res.ok) { toast('مش قادر أحذف المنتج دلوقتي. جرّب تاني.'); return; }
                        toast(t('deleted'));
                        render();
                    });
                });
                pacts.appendChild(delP);
                row.appendChild(pacts);
                stats.appendChild(row);
            });
        });
    }


    var syncRenderTimer = null;
    function renderSyncSoon() {
        if (syncRenderTimer) return;
        syncRenderTimer = setTimeout(function () { syncRenderTimer = null; try { render(); } catch (e) { /* ignore */ } }, 400);
    }

    /* شارة صغيرة على البند تقول حالته الحقيقية، مش وعد */
    function syncBadge(it) {
        var st = syncStateOf(it.id);
        if (!st || st === 'synced') return null;
        var en = lang() === 'en';
        var map = {
            pending: [en ? 'On this phone · not synced yet' : 'على التليفون · لسه متزامنش', 'badge warn'],
            sending: [en ? 'Syncing…' : 'بيزامن…', 'badge'],
            failed: [en ? 'Sync failed — will retry' : 'المزامنة فشلت — هنعيد', 'badge danger'],
            conflict: [en ? 'Conflict — review' : 'فيه تعارض — راجعه', 'badge danger']
        };
        var m = map[st];
        if (!m) return null;
        var b = h('button', 'item-sync ' + m[1], m[0]);
        b.type = 'button';
        if (st === 'conflict') {
            b.addEventListener('click', function (e) { e.stopPropagation(); openConflictSheet(it.id); });
        } else if (st === 'failed') {
            b.addEventListener('click', function (e) { e.stopPropagation(); kickSync(0); });
        } else {
            b.addEventListener('click', function (e) { e.stopPropagation(); });
        }
        return b;
    }

    /* شريط على الرئيسية: كام تعديل مستني، وكام فشل، وفيه كام تعارض */
    function syncStrip() {
        if (!LINK.id || !getSession()) return null;
        var c = syncCounts();
        if (!c.pending && !c.failed && !c.conflict) return null;
        var en = lang() === 'en';
        var card = h('div', 'card stack');
        var msg;
        if (c.conflict) msg = en ? c.conflict + ' item(s) changed on the other phone and need review.' : c.conflict + ' بند اتغيّر من الجهاز التاني ومحتاج مراجعة.';
        else if (c.failed) msg = en ? c.failed + ' change(s) did not reach the server yet. They are safe on this phone.' : c.failed + ' تعديل لسه موصلش للسيرفر. محفوظ على التليفون ومش هيضيع.';
        else msg = en ? c.pending + ' change(s) waiting to sync.' : c.pending + ' تعديل مستني المزامنة.';
        card.appendChild(h('b', '', en ? 'Sync status' : 'حالة المزامنة'));
        card.appendChild(h('p', 'muted', msg));
        var row = h('div', 'row row-wrap');
        if (c.pending || c.failed) {
            var retry = h('button', 'btn btn-sm', en ? 'Try now' : 'جرّب دلوقتي');
            retry.type = 'button';
            retry.addEventListener('click', function () { kickSync(0); toast(en ? 'Trying now' : 'بنحاول دلوقتي'); });
            row.appendChild(retry);
        }
        if (c.conflict) {
            var list = conflictsMap(), first = null;
            for (var k in list) { if (list[k]) { first = k; break; } }
            if (first) {
                var open = h('button', 'btn btn-sm btn-soft', en ? 'Review conflict' : 'راجع التعارض');
                open.type = 'button';
                open.addEventListener('click', function () { openConflictSheet(first); });
                row.appendChild(open);
            }
        }
        card.appendChild(row);
        return card;
    }

    function itemRow(it) {
        var row = h('div', 'item' + (it.paid ? ' is-done' : ''));
        var main = h('div', 'item-main');
        var name = h('div', 'item-name');
        name.appendChild(h('span', 'nm-txt', itemName(it)));
        if (it.paid) name.appendChild(h('span', 'badge ok', t('paidFlag')));
        main.appendChild(name);
        var sub = h('div', 'item-sub');
        sub.appendChild(h('span', '', t('qty') + ': ' + money(it.qty || 1)));
        if (it.pricedAt) sub.appendChild(h('span', 'tiny', (lang() === 'en' ? 'priced ' : 'السعر بتاريخ ') + formatDeedDate(String(it.pricedAt).slice(0, 10), false)));
        if (it.invoice) sub.appendChild(h('span', '', '📎 ' + t('invoice')));
        if (it.warranty && (it.warranty.until || it.warranty.years || it.warranty.place)) {
            var wUntil = it.warranty.until ? String(it.warranty.until).slice(0, 10) : '';
            var wTxt = '';
            if (wUntil) {
                wTxt = (lang() === 'en' ? 'Warranty to ' : 'ضمان لحد ') + formatDeedDate(wUntil, false);
                var wDays = Math.ceil((new Date(wUntil + 'T23:59:59').getTime() - Date.now()) / 86400000);
                if (wDays < 0) sub.appendChild(h('span', 'badge danger', lang() === 'en' ? 'Warranty ended' : 'الضمان خلص'));
                else if (wDays <= 30) sub.appendChild(h('span', 'badge warn', lang() === 'en' ? 'Warranty ends soon' : 'الضمان قرب يخلص'));
            } else if (it.warranty.years) {
                wTxt = money(it.warranty.years) + ' ' + (lang() === 'en' ? 'y warranty' : 'سنة ضمان');
            }
            if (it.warranty.place) wTxt += (wTxt ? ' · ' : '') + it.warranty.place;
            if (wTxt) sub.appendChild(h('span', '', '🛡 ' + wTxt));
        }
        if (it.brand) sub.appendChild(h('span', '', '🏷 ' + it.brand));
        if (it.history && it.history.length) sub.appendChild(h('span', 'badge', '↕ ' + it.history.length));
        main.appendChild(sub);
        var sb = syncBadge(it);
        if (sb) main.appendChild(sb);
        row.appendChild(main);
        var price = h('div', 'item-price', it.price ? money(it.price) : '—');
        row.appendChild(price);
        /* علامة الصح: البند داخل قايمة المنقولات ولا لأ */
        var onList = inDeed(it);
        var mark = h('button', 'deed-mark' + (onList ? ' is-on' : ''));
        mark.type = 'button';
        mark.title = lang() === 'en' ? 'Add to the signed list' : 'ضيفه في القائمة';
        mark.appendChild(h('span', 'dm-box', onList ? '✓' : ''));
        mark.appendChild(h('span', 'dm-lbl', lang() === 'en' ? 'Add to the list' : 'ضيفه في القائمة'));
        mark.addEventListener('click', function (e) {
            e.stopPropagation();
            it.deed = !inDeed(it);
            touchItem(it);
            render();
        });
        main.appendChild(mark);
        var editHint = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Edit' : 'تعديل');
        editHint.type = 'button';
        editHint.addEventListener('click', function (e) {
            e.stopPropagation();
            openItem(it.id);
        });
        row.appendChild(editHint);
        row.addEventListener('click', function () { openItem(it.id); });
        return row;
    }

    /* ---------------- item editor ---------------- */

    function openItem(id) {
        var existing = null;
        for (var i = 0; i < S.items.length; i++) if (S.items[i].id === id) existing = S.items[i];
        /* النسخة اللي التعديل اتبنى عليها، قبل أي تغيير */
        if (existing && LINK.id && !baseGet(id)) baseSet(id, cleanPayload(existing));
        var draft = existing ? JSON.parse(JSON.stringify(existing)) : {
            id: uid(), name: '', cat: activeCat === 'all' ? 'other' : activeCat, qty: 1, price: 0,
            who: '', paid: false, priority: false, note: '', invoice: null, warranty: { years: '', place: '' }, history: [], deed: true
        };

        openSheet(existing ? t('edit') : t('addItem'), function (sheet, close) {
            var nameInput = textInput(t('itemName'), 'text', '');
            nameInput.input.value = draft.name;
            sheet.appendChild(nameInput.wrap);

            var catSel = h('select', 'select');
            CATS.forEach(function (c) {
                var o = h('option', '', c[lang()]);
                o.value = c.id;
                if (draft.cat === c.id) o.selected = true;
                catSel.appendChild(o);
            });
            sheet.appendChild(field(t('category'), catSel));

            /* الماركة: اختيارية، وبتظهر للأقسام اللي الماركة فيها معنى (أجهزة، دهب، مستلزمات) */
            var brandInput = h('input', 'input');
            brandInput.type = 'text';
            brandInput.setAttribute('list', 'lina-brand-list');
            brandInput.placeholder = t('brandPh');
            brandInput.value = draft.brand || '';
            var brandDl = h('datalist');
            brandDl.id = 'lina-brand-list';
            function fillBrands(cat) {
                brandDl.innerHTML = '';
                brandList(cat).forEach(function (b) { var o = h('option'); o.value = b; brandDl.appendChild(o); });
            }
            fillBrands(draft.cat);
            var brandField = field(t('brand'), brandInput);
            function paintBrand() {
                brandField.style.display = BRAND_CATS[catSel.value] ? '' : 'none';
                fillBrands(catSel.value);
            }
            catSel.addEventListener('change', paintBrand);
            paintBrand();
            sheet.appendChild(brandField);
            sheet.appendChild(brandDl);

            var goldRow = h('div', 'row');
            var gramsInput = textInput(lang() === 'en' ? 'Weight (gram)' : 'الوزن (جرام)', 'number', '');
            gramsInput.input.value = (draft.gold && draft.gold.grams) || '';
            var karatSel = h('select', 'select');
            ['18', '21', '24'].forEach(function (k) {
                var ko = h('option', '', k);
                ko.value = k;
                if (draft.gold && String(draft.gold.karat) === k) ko.selected = true;
                karatSel.appendChild(ko);
            });
            goldRow.appendChild(gramsInput.wrap);
            goldRow.appendChild(field(lang() === 'en' ? 'Karat' : 'العيار', karatSel));
            var goldField = field(lang() === 'en' ? 'Gold details' : 'بيانات الدهب (وزن وعيار)', goldRow);
            goldField.style.display = draft.cat === 'gold' ? '' : 'none';
            catSel.addEventListener('change', function () {
                goldField.style.display = catSel.value === 'gold' ? '' : 'none';
            });
            sheet.appendChild(goldField);

            var row1 = h('div', 'row');
            var qtyInput = textInput(t('qty'), 'number', '1');
            qtyInput.input.value = draft.qty || 1;
            var priceInput = textInput(t('price'), 'number', '0');
            priceInput.input.value = draft.price || '';
            row1.appendChild(qtyInput.wrap);
            row1.appendChild(priceInput.wrap);
            sheet.appendChild(row1);

            /* اتجبناه ولا لسه: ده اللي بيحدد السعر ينزل من الميزانية ولا لأ */
            var boughtState = !!draft.paid;
            var boughtRow = h('div', 'row row-wrap');
            var buyYes = h('button', 'btn btn-sm');
            buyYes.type = 'button';
            buyYes.appendChild(h('span', '', t('paidFlag')));
            var buyNo = h('button', 'btn btn-sm');
            buyNo.type = 'button';
            buyNo.appendChild(h('span', '', t('notBought')));
            function paintBought() {
                buyYes.className = 'btn btn-sm' + (boughtState ? '' : ' btn-soft');
                buyNo.className = 'btn btn-sm' + (boughtState ? ' btn-soft' : '');
            }
            buyYes.addEventListener('click', function () { boughtState = true; paintBought(); });
            buyNo.addEventListener('click', function () { boughtState = false; paintBought(); });
            boughtRow.appendChild(buyYes);
            boughtRow.appendChild(buyNo);
            paintBought();
            sheet.appendChild(field(t('boughtQ'), boughtRow));

            var wy = textInput(lang() === 'en' ? 'Warranty until' : 'الضمان لحد امتى', 'date', '');
            wy.input.value = (draft.warranty && draft.warranty.until) || '';
            var wp = textInput(t('warrantyPlace'), 'text', '');
            wp.input.value = draft.warranty && draft.warranty.place || '';
            var war = h('div', 'row');
            war.appendChild(wy.wrap);
            war.appendChild(wp.wrap);
            sheet.appendChild(field(t('warranty'), war));

            var invRow = h('div', 'row');
            var invBtn = h('button', 'btn btn-soft btn-sm', draft.invoice ? t('invoiceChange') : t('invoiceAdd'));
            invBtn.type = 'button';
            var fileInput = h('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*,application/pdf';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var f = fileInput.files && fileInput.files[0];
                if (!f) return;
                if (f.size > 12 * 1024 * 1024) { toast(lang() === 'en' ? 'File is bigger than 12MB' : 'الملف أكبر من 12 ميجا'); return; }
                var reader = new FileReader();
                reader.onload = function () {
                    var id = newInvId();
                    invPut(id, { name: f.name, type: f.type, data: String(reader.result) }).then(function () {
                        if (draft.invoice && draft.invoice.id) { invRemoveRemote(draft.invoice); invDel(draft.invoice.id); }
                        draft.invoice = { name: f.name, type: f.type, id: id };
                        invBtn.textContent = t('invoiceChange');
                        paintInvoice(sheet.querySelector('.lp-inv-preview'), draft.invoice);
                        toast(t('saved'));
                        /* بنرفع نسخة على السيرفر كمان، والنسخة المحلية بتفضل زي ما هي */
                        invUpload(id, { name: f.name, type: f.type, data: String(reader.result) });
                    }).catch(function () {
                        // لو التخزين الكبير مش متاح، نحفظ الفاتورة جوه البند نفسه بدل ما تضيع
                        draft.invoice = { name: f.name, type: f.type, data: String(reader.result) };
                        invBtn.textContent = t('invoiceChange');
                        paintInvoice(sheet.querySelector('.lp-inv-preview'), draft.invoice);
                        toast(lang() === 'en' ? 'Saved with the item' : 'الفاتورة اتحفظت مع البند');
                    });
                };
                reader.onerror = function () { toast(lang() === 'en' ? 'Could not read that file' : 'مش قادر أقرا الملف ده'); };
                reader.readAsDataURL(f);
            });
            invBtn.addEventListener('click', function () { fileInput.click(); });
            invRow.appendChild(invBtn);
            invRow.appendChild(fileInput);
            if (draft.invoice) {
                var rm = h('button', 'btn btn-ghost btn-sm', t('remove'));
                rm.type = 'button';
                rm.addEventListener('click', function () {
                    if (draft.invoice) { invRemoveRemote(draft.invoice); if (draft.invoice.id) invDel(draft.invoice.id); }
                    draft.invoice = null;
                    invBtn.textContent = t('invoiceAdd');
                    paintInvoice(sheet.querySelector('.lp-inv-preview'), null);
                    rm.remove();
                });
                invRow.appendChild(rm);
            }
            sheet.appendChild(field(t('invoice'), invRow));
            var invPreview = h('div', 'row lp-inv-preview');
            paintInvoice(invPreview, draft.invoice);
            sheet.appendChild(invPreview);

            if (draft.history && draft.history.length) {
                var hist = h('div', 'stack');
                hist.appendChild(h('h3', '', t('history')));
                var myId = (getSession() || {}).userId || '';
                draft.history.slice().reverse().forEach(function (ev) {
                    var line = t('priceChanged').replace('{from}', money(ev.from)).replace('{to}', money(ev.to))
                        + ' · ' + new Date(ev.at).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn');
                    if (ev.by) {
                        line += ' · ' + (lang() === 'en' ? 'by ' : 'غيّره: ')
                            + (ev.byId && ev.byId === myId ? (lang() === 'en' ? 'you' : 'إنت') : ev.by);
                    }
                    hist.appendChild(h('div', 'kv', line));
                });
                sheet.appendChild(hist);
            }

            var err = h('p', 'error', '');
            sheet.appendChild(err);

            var saveBtn = h('button', 'btn btn-wide', t('save'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('itemNameRequired'); return; }
                var newPrice = Number(priceInput.input.value) || 0;
                if (existing && Number(existing.price) !== newPrice) {
                    draft.history = (draft.history || []).concat([{
                        at: new Date().toISOString(),
                        from: Number(existing.price) || 0,
                        to: newPrice,
                        by: (S.profile && S.profile.name) || '',
                        byId: (getSession() || {}).userId || ''
                    }]);
                }
                draft.name = name;
                var stdRef = draft.std ? stdItem(draft.std) : null;
                if (stdRef && name !== stdRef.ar && name !== stdRef.en) delete draft.std;
                draft.cat = catSel.value;
                draft.qty = Number(qtyInput.input.value) || 1;
                draft.price = newPrice;
                draft.gold = catSel.value === 'gold'
                    ? { grams: Number(gramsInput.input.value) || 0, karat: karatSel.value }
                    : null;
                if (!draft.pricedAt || (existing && Number(existing.price) !== newPrice)) draft.pricedAt = new Date().toISOString();
                draft.paid = !!boughtState;
                draft.deed = existing ? inDeed(existing) : true;
                /* الأساسي و«اتجهز» اتشالوا من الفورم: بنمسحهم من البند عند الحفظ */
                delete draft.priority;
                delete draft.done;
                var brandVal = (brandInput.value || '').trim();
                if (brandVal) draft.brand = brandVal; else delete draft.brand;
                draft.warranty = {
                    until: wy.input.value || '',
                    years: (draft.warranty && draft.warranty.years) || '',
                    place: wp.input.value.trim()
                };

                if (existing) {
                    for (var i = 0; i < S.items.length; i++) if (S.items[i].id === existing.id) S.items[i] = draft;
                } else {
                    S.items.push(draft);
                }
                var wasPrice = existing ? (Number(existing.price) || 0) : null;
                touchItem(draft, !existing);
                if (LINK.id && existing && wasPrice !== newPrice) enqueuePriceLog(draft, wasPrice, newPrice);
                close();
                toast(t('itemSaved'));
                render();
                /* الفاتورة بتترفع للسيرفر بعد الحفظ، عشان البند يكون اتحفظ خلاص والتحديث يثبت */
                if (draft.invoice && draft.invoice.id && !draft.invoice.remote) {
                    (function (invId) {
                        invGet(invId).then(function (rec) {
                            if (rec && rec.data) invUpload(invId, rec);
                        }).catch(function () {});
                    })(draft.invoice.id);
                }
            });
            sheet.appendChild(saveBtn);

            if (existing) {
                var del = h('button', 'btn btn-danger btn-wide', t('remove'));
                del.type = 'button';
                del.addEventListener('click', function () {
                    if (!confirm(lang() === 'en' ? 'Delete this item for good?' : 'تحذف البند ده خالص؟')) return;
                    S.items = S.items.filter(function (x) { return x.id !== existing.id; });
                    enqueueDelete(existing);
                    close();
                    toast(t('deleted'));
                    render();
                });
                sheet.appendChild(del);
            }
        });
    }

    /* ---------------- profile sheet ---------------- */

    function openProfile() {
        var p = S.profile;
        openSheet(t('profile'), function (sheet, close) {
            var nameInput = textInput(t('name'), 'text', '');
            nameInput.input.value = p.name || '';
            var phoneInput = textInput(t('phone'), 'tel', '');
            phoneInput.input.value = p.phone || '';
            var idInput = textInput(t('docId'), 'text', '');
            idInput.input.value = p.idNumber || '';
            var citySel = govSelect(p.city || '');
            var dateInput = textInput(t('weddingDate'), 'date', '');
            dateInput.input.value = p.weddingDate || '';
            sheet.appendChild(nameInput.wrap);
            sheet.appendChild(phoneInput.wrap);
            sheet.appendChild(idInput.wrap);
            sheet.appendChild(field(lang() === 'en' ? 'Your governorate' : 'محافظتك', citySel));
            sheet.appendChild(dateInput.wrap);

            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var saveBtn = h('button', 'btn btn-wide', t('save'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                p.name = name;
                p.phone = phoneInput.input.value.trim();
                p.idNumber = idInput.input.value.trim();
                if (citySel.value) p.city = citySel.value;
                p.weddingDate = dateInput.input.value;
                save();
                syncProfile();
                close();
                toast(t('saved'));
                render();
            });
            sheet.appendChild(saveBtn);
        });
    }

    /* ---------------- settings ---------------- */

    function buildPartnerCard() {
        var p = S.profile || {};
        if (LINK.checked && !LINK.id && (p.partnerLinkedWith || p.partnerFrom) && !LINK.clearedOnce) {
            /* السيرفر بيقول مفيش ربط خلاص: بنمسح الأثر القديم قبل ما نرسم الشاشة */
            LINK.clearedOnce = true;
            clearPartnerLocal();
            p = S.profile || {};
        }
        var card = h('div', 'card stack');
        card.appendChild(h('h2', '', t('partner')));
        card.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Every person has their own account: their own email and the 6-digit code that comes to it. The invite link never opens a shared account - it only takes your partner to make their own account, and the two accounts link only after both agree. Your list, photos and invoices are not visible to anyone else, not even your partner.'
            : 'كل واحد ليه حسابه هو بإيميله. لينك الدعوة مش بيفتح حساب مشترك — بيوصّل شريكك إنه يعمل حسابه هو بنفسه، والربط بين الحسابين بيحصل بموافقة الطرفين بس. قايمتك وصورك وفواتيرك محدش بيشوفها، ولا شريكك نفسه.'));
        if (p.partnerName) {
            card.appendChild(h('div', 'kv', p.partnerName + ' · ' + (p.partnerPhone || '')));
            if (p.inviteCode) {
                card.appendChild(h('div', 'kv', t('inviteCode') + ': ' + p.inviteCode));
                card.appendChild(h('p', 'muted', t('partnerPending')));
            } else {
                card.appendChild(h('p', 'muted', lang() === 'en' ? 'Add your partner phone so we can make the invite code.' : 'كمّل رقم شريكك عشان نعمل كود الدعوة.'));
            }
            if (p.inviteCode) {
                var wa = h('a', 'btn btn-soft', t('shareWhatsapp'));
                wa.href = whatsappLink(p);
                wa.target = '_blank';
                wa.rel = 'noopener';
                card.appendChild(wa);
            }
            var unlinkBtn = h('button', 'btn btn-danger btn-sm', t('unlink'));
            unlinkBtn.type = 'button';
            unlinkBtn.addEventListener('click', function () {
                if (!confirm(t('unlinkAsk'))) return;
                linkUnlink().then(function (res) {
                    if (!res || !res.ok) { toast(lang() === 'en' ? 'Could not unlink now. Try again.' : 'مش قادرين نفك الربط دلوقتي. جرّب تاني.'); return; }
                    S.profile.partnerName = '';
                    S.profile.partnerPhone = '';
                    S.profile.inviteCode = '';
                    S.profile.partnerFrom = null;
                    S.profile.partnerLinkedWith = '';
                    save();
                    toast(lang() === 'en' ? 'Unlinked' : 'اتفك الربط');
                    render();
                });
            });
            card.appendChild(unlinkBtn);
            var changeBtn = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Change partner details' : 'تعديل بيانات الشريك');
            changeBtn.type = 'button';
            changeBtn.addEventListener('click', openPartnerSheet);
            card.appendChild(changeBtn);
        } else {
            var addP = h('button', 'btn btn-soft', t('addPartner'));
            addP.type = 'button';
            addP.addEventListener('click', openPartnerSheet);
            card.appendChild(addP);
        }
        var haveCode = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'I have an invite code' : 'عندي كود دعوة');
        haveCode.type = 'button';
        haveCode.addEventListener('click', openAcceptInvite);
        card.appendChild(haveCode);
        if (p.partnerLinkedWith) {
            card.appendChild(h('p', 'ok', (lang() === 'en' ? 'Linked with ' : 'مربوط مع ') + p.partnerLinkedWith
                + (lang() === 'en' ? '. The list is one for both of you now.' : '. القايمة بقت واحدة للطرفين.')));
        }
        if (p.partnerFrom && p.partnerFrom.code) {
            card.appendChild(h('div', 'kv', (lang() === 'en' ? 'Linked with code ' : 'مربوط بكود ') + p.partnerFrom.code + (p.partnerFrom.ownerName ? ' — ' + p.partnerFrom.ownerName : '')));
            card.appendChild(h('p', 'muted', lang() === 'en' ? 'You accepted this link yourself. Nothing of yours is shared.' : 'الربط ده إنت اللي قبلته بنفسك. مفيش أي حاجة من بياناتك بتتشارك.'));
            var unlink = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'Remove the link' : 'إلغاء الربط');
            unlink.type = 'button';
            unlink.addEventListener('click', function () {
                S.profile.partnerFrom = null;
                S.profile.partnerName = '';
                S.profile.partnerPhone = '';
                S.profile.inviteCode = '';
                save();
                toast(lang() === 'en' ? 'Link removed. Access is cut now.' : 'الربط اتلغى. الوصول اتقطع دلوقتي.');
                render();
            });
            card.appendChild(unlink);
        }
        return card;
    }

    routes['log'] = function (root) {
        /* الضمان وصور الفواتير: مدخل مستقل في الشريط تحت «قائمة المنقولات» */
        var en0 = lang() === 'en';
        root.appendChild(h('h1', '', en0 ? 'Warranty and invoice photos' : 'الضمان وصور الفواتير'));
        root.appendChild(h('p', 'muted', en0
            ? 'Every warranty you recorded, its hotline and its photo, and the invoice photos, in one place.'
            : 'كل ضمان سجلته، وخطه الساخن وصورته، وصور الفواتير، في مكان واحد.'));

        /* ضمانات مسجّلة لوحدها */
        if (!Array.isArray(S.warranties)) S.warranties = [];
        var ownCard = h('div', 'card stack');
        var ownHead = h('div', 'row');
        ownHead.appendChild(h('h2', '', en0 ? 'My warranties' : 'ضماناتي'));
        ownHead.appendChild(h('div', 'spacer'));
        var addW = h('button', 'btn btn-sm', en0 ? 'Add a warranty' : 'إضافة ضمان');
        addW.type = 'button';
        addW.addEventListener('click', function () { openWarrantySheet(null); });
        ownHead.appendChild(addW);
        ownCard.appendChild(ownHead);
        if (!S.warranties.length) {
            ownCard.appendChild(h('p', 'muted', en0
                ? 'No warranty saved yet. Press “Add a warranty”, write the supplier and the dates, and attach a photo of the certificate.'
                : 'مفيش ضمان محفوظ لسه. اضغط «إضافة ضمان» واكتب المورد والتواريخ، وارفع صورة شهادة الضمان.'));
        } else {
            S.warranties.slice().reverse().forEach(function (w) {
                var card = h('div', 'card stack');
                var top = h('div', 'row row-wrap');
                top.appendChild(h('b', '', w.provider || (en0 ? 'Warranty' : 'ضمان')));
                var ends = warrantyEnd(w);
                if (ends) {
                    var daysLeft = Math.round((ends - new Date()) / 86400000);
                    var badgeTxt = (en0 ? 'ends ' : 'ينتهي ') + ends.toLocaleDateString(en0 ? 'en-GB' : 'ar-EG-u-nu-latn');
                    if (daysLeft < 0) badgeTxt = en0 ? 'expired' : 'خلص';
                    else if (daysLeft <= 60) badgeTxt += en0 ? ' · ' + daysLeft + ' days left' : ' · فاضل ' + daysLeft + ' يوم';
                    top.appendChild(h('span', 'badge' + (daysLeft >= 0 && daysLeft <= 60 ? ' ok' : ''), badgeTxt));
                }
                card.appendChild(top);
                var rows = [
                    [en0 ? 'Bought on' : 'تاريخ الشراء', w.boughtOn ? formatDeedDate(String(w.boughtOn).slice(0, 10), false) : ''],
                    [en0 ? 'Warranty length' : 'مدة الضمان', w.years ? (w.years + (en0 ? ' year(s)' : ' سنة')) : ''],
                    [en0 ? 'Policy number' : 'رقم البوليصة', w.policy || ''],
                    [en0 ? 'Notes' : 'ملاحظات', w.notes || '']
                ];
                rows.forEach(function (pair) {
                    if (!pair[1]) return;
                    var kv = h('div', 'kv');
                    kv.appendChild(h('span', '', pair[0]));
                    var b = h('b', '', pair[1]);
                    b.setAttribute('dir', 'auto');
                    kv.appendChild(b);
                    card.appendChild(kv);
                });
                var actions = h('div', 'row row-wrap');
                if (w.hotline) {
                    var call = h('a', 'btn btn-soft btn-sm', (en0 ? 'Hotline ' : 'الخط الساخن ') + w.hotline);
                    call.href = 'tel:' + String(w.hotline).replace(/\s/g, '');
                    actions.appendChild(call);
                }
                if (w.photo) {
                    var pic = h('img', 'idthumb');
                    pic.src = w.photo;
                    pic.alt = en0 ? 'Warranty photo' : 'صورة الضمان';
                    actions.appendChild(pic);
                }
                var edit = h('button', 'btn btn-ghost btn-sm', en0 ? 'Edit' : 'تعديل');
                edit.type = 'button';
                edit.addEventListener('click', function () { openWarrantySheet(w.id); });
                actions.appendChild(edit);
                var del = h('button', 'btn btn-ghost btn-sm', en0 ? 'Delete' : 'امسح');
                del.type = 'button';
                del.addEventListener('click', function () {
                    S.warranties = S.warranties.filter(function (x) { return x.id !== w.id; });
                    save(); render();
                });
                actions.appendChild(del);
                card.appendChild(actions);
                ownCard.appendChild(card);
            });
        }
        root.appendChild(ownCard);

        var warCard = h('div', 'card stack');
        warCard.appendChild(h('h2', '', lang() === 'en' ? 'Warranties on the list items' : 'ضمانات بنود القايمة'));
        var withWarranty = S.items.filter(function (it) { return it.warranty && (it.warranty.years || it.warranty.place); });
        if (!withWarranty.length) {
            warCard.appendChild(h('p', 'muted', lang() === 'en' ? 'No warranty recorded on any item yet. Add it from any item.' : 'مفيش ضمان متسجل على أي بند لسه. ضيفه من أي بند.'));
        } else {
            withWarranty.forEach(function (it) {
                var years = Number(it.warranty.years) || 0;
                var line = h('div', 'kv');
                var txt = it.name;
                if (years) {
                    var base = it.pricedAt ? new Date(it.pricedAt) : null;
                    if (base) {
                        var end = new Date(base);
                        end.setFullYear(end.getFullYear() + years);
                        var left = Math.round((end - new Date()) / 86400000);
                        txt += ' · ' + years + (lang() === 'en' ? ' year(s)' : ' سنة') + ' · ' + (lang() === 'en' ? 'ends ' : 'ينتهي ') + end.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn');
                        if (left < 0) txt += (lang() === 'en' ? ' (expired)' : ' (خلص)');
                        else if (left <= 60) txt += (lang() === 'en' ? ' (left ' + left + ' days)' : ' (فاضل ' + left + ' يوم)');
                    } else {
                        txt += ' · ' + years + (lang() === 'en' ? ' year(s)' : ' سنة');
                    }
                }
                if (it.warranty.place) txt += ' · ' + it.warranty.place;
                line.textContent = txt;
                warCard.appendChild(line);
            });
        }
        root.appendChild(warCard);

        /* صور الفواتير: الصورة نفسها، باسم البند وتاريخه، وتتفتح بحجمها الكامل */
        var invCard = h('div', 'card stack');
        invCard.appendChild(h('h2', '', lang() === 'en' ? 'Invoice photos' : 'صور الفواتير'));
        var withInv = S.items.filter(function (it) { return it.invoice; });
        if (!withInv.length) {
            invCard.appendChild(h('p', 'muted', lang() === 'en' ? 'No invoice photo yet. Attach it from any item.' : 'مفيش صور فواتير لسه. ارفعها من أي بند.'));
        } else {
            withInv.forEach(function (it) {
                var row = h('div', 'inv-row');
                var pic = h('img', 'inv-thumb');
                pic.alt = it.name || '';
                var isImg = String((it.invoice && it.invoice.type) || '').indexOf('image') === 0;
                invoiceSrc(it.invoice).then(function (src) {
                    if (src && isImg) { pic.src = src; }
                    else { pic.style.display = 'none'; row.classList.add('inv-row-file'); row.insertBefore(h('span', 'inv-file-icon', '📄'), row.firstChild); }
                });
                var meta = h('div', 'inv-meta');
                meta.appendChild(h('div', 'item-name', it.name || ''));
                var dateTxt = it.pricedAt ? formatDeedDate(String(it.pricedAt).slice(0, 10), false) : (it.invoice && it.invoice.name ? '' : '');
                meta.appendChild(h('div', 'item-sub', (lang() === 'en' ? 'Invoice dated ' : 'الفاتورة بتاريخ ') + (dateTxt || '—')));
                row.appendChild(pic);
                row.appendChild(meta);
                row.addEventListener('click', function () { openInvoice(it.invoice, it.name); });
                invCard.appendChild(row);
            });
        }
        root.appendChild(invCard);

    };

    /* #/warranty: نفس شاشة الضمان والفواتير، بمسار خاص بيها */
    routes['warranty'] = routes['log'];

    function warrantyEnd(w) {
        if (!w || !w.boughtOn) return null;
        var base = new Date(String(w.boughtOn).slice(0, 10));
        if (isNaN(base.getTime())) return null;
        var years = Number(w.years) || 0;
        if (!years) return null;
        base.setFullYear(base.getFullYear() + years);
        return base;
    }

    /* قراءة صورة شهادة الضمان: Tesseract.js بيشتغل جوه المتصفح، من غير مفتاح ولا سيرفر،
       والصورة بتتعالج على جهاز المستخدم. النتيجة تعبئة أولية بس، والمستخدم بيراجع ويعدّل. */
    var TESS_CDN = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';

    function ocrImage(dataUrl) {
        return loadScriptOnce(TESS_CDN)
            .then(function () {
                if (!window.Tesseract) throw new Error('no-tesseract');
                return window.Tesseract.createWorker('ara+eng', 1, { logger: function () { } });
            })
            .then(function (worker) {
                return worker.recognize(dataUrl).then(function (res) {
                    try { worker.terminate(); } catch (e) { /* ignore */ }
                    return (res && res.data && res.data.text) || '';
                }, function (err) {
                    try { worker.terminate(); } catch (e) { /* ignore */ }
                    throw err;
                });
            });
    }

    /* قراءة بطاقة الرقم القومي: مرورين — نص كامل (عربي+إنجليزي) للاسم والعنوان والتواريخ،
       ومرور أرقام بس لرقم البطاقة الـ١٤، وبعدها تحقّق من شكل الرقم قبل ما نعبّي بيه.
       كله على الجهاز، والصورة مابتطلعش من التليفون. */
    function ocrIdCard(dataUrl) {
        return loadScriptOnce(TESS_CDN).then(function () {
            if (!window.Tesseract) throw new Error('no-tesseract');
            return window.Tesseract.createWorker('ara+eng', 1, { logger: function () { } }).then(function (worker) {
                return worker.recognize(dataUrl).then(function (res) {
                    var full = (res && res.data && res.data.text) || '';
                    try { worker.terminate(); } catch (e) { /* ignore */ }
                    return full;
                }, function (err) {
                    try { worker.terminate(); } catch (e) { /* ignore */ }
                    throw err;
                });
            });
        }).then(function (full) {
            return window.Tesseract.createWorker('eng', 1, { logger: function () { } }).then(function (w2) {
                return w2.setParameters({ tessedit_char_whitelist: '0123456789', tessedit_pageseg_mode: '6' })
                    .then(function () { return w2.recognize(dataUrl); })
                    .then(function (r2) {
                        var digits = (r2 && r2.data && r2.data.text) || '';
                        try { w2.terminate(); } catch (e) { /* ignore */ }
                        return { full: full, digits: digits };
                    }, function () {
                        try { w2.terminate(); } catch (e) { /* ignore */ }
                        return { full: full, digits: '' };
                    });
            });
        }).then(function (r) { return parseIdCard(r.full, r.digits); });
    }

    /* رقم قومي مصري: ١٤ رقم، أول رقم قرن (2 أو 3)، بعده تاريخ ميلاد صحيح، وبعده كود محافظة */
    function validEgyptianId(id) {
        if (!/^[23]\d{13}$/.test(String(id || ''))) return false;
        var yy = Number(id.substr(1, 2)), mm = Number(id.substr(3, 2)), dd = Number(id.substr(5, 2));
        var year = (id[0] === '2' ? 1900 : 2000) + yy;
        var dt = new Date(Date.UTC(year, mm - 1, dd));
        if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== mm - 1 || dt.getUTCDate() !== dd) return false;
        var gov = Number(id.substr(7, 2));
        return (gov >= 1 && gov <= 35) || gov === 88;
    }

    function parseIdCard(fullText, digitsText) {
        var out = { idNumber: '', name: '', address: '', dob: '' };
        var t = String(fullText || '').replace(/[\u200e\u200f\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim();
        var d = String(digitsText || '').replace(/[^0-9]/g, ' ');

        var cands = (t.replace(/[^0-9]/g, ' ').match(/\d{14}/g) || []);
        if (!cands.length) cands = (d.match(/\d{14}/g) || []);
        if (!cands.length) {
            var joined = d.replace(/\s+/g, '');
            for (var i = 0; i + 14 <= joined.length; i++) {
                var w = joined.substr(i, 14);
                if (validEgyptianId(w)) { cands.push(w); break; }
            }
        }
        var good = cands.filter(validEgyptianId)[0];
        if (good) out.idNumber = good;

        var nm = /(?:الاسم|الاسم\s*الكامل)\s*[:\-]?\s*([\u0600-\u06FF][\u0600-\u06FF\s]{5,50})/.exec(t);
        if (nm) out.name = nm[1].replace(/[\u200e\u200f\u2066-\u2069]/g, '').replace(/\s+(العنوان|تاريخ|محل|الجنس|بطاقة|جمهورية).*$/, '').trim();

        var ad = /(?:العنوان|محل\s*الإقامة)\s*[:\-]?\s*([\u0600-\u06FF0-9\s\-]{8,90})/.exec(t);
        if (ad) out.address = ad[1].replace(/\s+(تاريخ|محل الميلاد|الجنس|بطاقة|جمهورية).*$/, '').trim();
        if (!out.address) {
            /* لو الكلمة نفسها اتقرت غلط: ناخد السطر اللي فيه شارع/عمارة/دور */
            var addrLines = String(fullText || '').split(/[\n]/).map(function (x) { return x.trim(); }).filter(Boolean);
            var streetLine = addrLines.filter(function (ln) {
                return /شارع|ش\.|عمارة|الدور|الإقامة|الاقامة/.test(ln) && !/تاريخ|بطاقة|جمهورية/.test(ln);
            })[0];
            if (streetLine) {
                out.address = streetLine.replace(/[\u200e\u200f\u2066-\u2069]/g, '')
                    .replace(/^.*?(?:العنوان|محل\s*الإقامة)\s*[:\-]?\s*/, '').trim().slice(0, 90);
            }
        }

        var dob = /(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/.exec(t);
        if (dob) out.dob = dob[3] + '-' + ('0' + dob[2]).slice(-2) + '-' + ('0' + dob[1]).slice(-2);
        return out;
    }

    /* استخراج أولي من نص الشهادة: تواريخ، رقم بوليصة، خط ساخن، مورد، وباقي السطور كملاحظات */
    function parseWarrantyText(raw) {
        var out = { boughtOn: '', policy: '', hotline: '', provider: '', notes: '', years: '' };
        var t = String(raw || '').replace(/[\u200e\u200f\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim();
        if (!t) return out;

        /* أول تاريخ في الشهادة = تاريخ الشراء */
        var dates = [];
        var m;
        var dmy = /(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})/g;
        while ((m = dmy.exec(t))) {
            var y = Number(m[3]);
            if (y < 100) y += 2000;
            if (y >= 2000 && y <= 2100 && Number(m[2]) >= 1 && Number(m[2]) <= 12 && Number(m[1]) >= 1 && Number(m[1]) <= 31) {
                dates.push(y + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2));
            }
        }
        var isoRe = /(20\d{2})-(\d{2})-(\d{2})/g;
        while ((m = isoRe.exec(t))) dates.push(m[0]);
        if (dates.length) out.boughtOn = dates.slice().sort()[0];

        /* رقم البوليصة: كلمة دالة وبعدها كود، أو كود شكله POL-1234 */
        var pol = /(POL[\-\/ ]?\d{3,15})/i.exec(t) ||
            /(?:بوليصة|بوليصه|policy|police)[^A-Za-z0-9\u0600-\u06FF]{0,12}([A-Za-z0-9\-\/]{3,20})/i.exec(t);
        if (pol) out.policy = pol[1].replace(/\s+/g, '');

        /* الخط الساخن: أرقام بعد كلمة دالة (ممكن تكون قصيرة زي 19999) */
        var hot = /(?:خط\s*ساخن|الخط\s*الساخن|hotline|helpline|tel|هاتف|تليفون)[^0-9+]{0,15}((?:\+?20)?[0-9][0-9\s\-]{3,15})/i.exec(t);
        if (hot) out.hotline = hot[1].replace(/[\s-]/g, '');
        if (!out.hotline) {
            var anyPhone = /(\+?20[\s-]?)?0?1[0-2][\s-]?\d{3,4}[\s-]?\d{4}/.exec(t);
            if (anyPhone) out.hotline = anyPhone[0].replace(/[\s-]/g, '');
        }

        /* المورد: بعد كلمة المورد/التوكيل/الشركة، وإلا أول سطر فيه حروف ومفيهوش أرقام طويلة */
        var provM = /(?:المورد|التاجر|الوكيل|توكيل|الشركة|supplier|vendor|agent|dealer|company)\s*[:\-]?\s*([^\n]{3,60})/i.exec(t);
        if (provM) {
            out.provider = provM[1].replace(/\s+(purchase|date|warranty|policy|hotline|tel|address)\b.*$/i, '').trim();
        }
        if (!out.provider) {
            var lines0 = String(raw || '').split(/[\n]/).map(function (x) { return x.trim(); }).filter(Boolean);
            out.provider = (lines0.filter(function (ln) {
                return ln.length >= 4 && ln.length <= 60 && !/\d{4}/.test(ln) &&
                    !/ضمان|تاريخ|خط ساخن|ملاحظات|warranty|date|hotline|notes|certificate/i.test(ln);
            })[0] || '');
        }

        /* مدة الضمان بالسنين: «3 years» / «٣ سنين» / «ضمان 5 سنوات» */
        var yrs = /(\d{1,2})\s*(?:years?|yrs?|سنة|سنين|سنوات|عام|أعوام)/i.exec(t) ||
            /(?:ضمان|warranty)[^0-9]{0,12}(\d{1,2})/i.exec(t);
        if (yrs) {
            var yn = Number(yrs[1]);
            if (yn >= 1 && yn <= 30) out.years = String(yn);
        }

        /* الملاحظات: باقي النص من غير السطور اللي اتاخدت */
        var used = [out.provider, out.policy, out.hotline, out.boughtOn].filter(Boolean);
        out.notes = String(raw || '')
            .split(/[\n\u2022|]/).map(function (x) { return x.trim(); }).filter(function (ln) {
                if (!ln || ln.length < 3) return false;
                if (/^(WARRANTY CERTIFICATE|شهادة ضمان)$/i.test(ln)) return false;
                return !used.some(function (u) { return u && ln.indexOf(u) > -1; });
            }).join(' · ').slice(0, 300);
        return out;
    }

    /* شيت إضافة/تعديل ضمان: المورد، تاريخ الشراء، المدة، رقم البوليصة، الخط الساخن، ملاحظات، صورة الضمان */
    function openWarrantySheet(id) {
        var en = lang() === 'en';
        if (!Array.isArray(S.warranties)) S.warranties = [];
        var cur = null;
        S.warranties.forEach(function (w) { if (w.id === id) cur = w; });
        var draft = cur ? JSON.parse(JSON.stringify(cur)) : { id: 'w' + Date.now(), provider: '', boughtOn: '', years: '', policy: '', hotline: '', notes: '', photo: '' };
        openSheet(en ? 'Warranty details' : 'بيانات الضمان', function (sheet, close) {
            var body = h('div', 'stack');
            sheet.appendChild(body);
            var provider = textInput(en ? 'Supplier / shop' : 'المورد / المحل', 'text', '');
            provider.input.value = draft.provider || '';
            body.appendChild(provider.wrap);
            /* تاريخ الشراء: خانة واحدة بسيطة يوم/شهر/سنة، ومقبولة كمان بالصيغة 2026-11-20 */
            var dateWrap = h('div', 'field');
            dateWrap.appendChild(h('div', 'label', en ? 'Purchase date (dd/mm/yyyy)' : 'تاريخ الشراء (يوم/شهر/سنة)'));
            var boughtInput = h('input', 'input');
            boughtInput.type = 'text';
            boughtInput.placeholder = 'dd/mm/yyyy';
            boughtInput.setAttribute('inputmode', 'numeric');
            boughtInput.setAttribute('dir', 'ltr');
            boughtInput.value = draft.boughtOn ? isoToDMY(draft.boughtOn) : '';
            dateWrap.appendChild(boughtInput);
            body.appendChild(dateWrap);
            var years = textInput(en ? 'Warranty length (years)' : 'مدة الضمان (سنين)', 'number', '1');
            years.input.value = draft.years || '';
            body.appendChild(years.wrap);
            var policy = textInput(en ? 'Policy number' : 'رقم البوليصة', 'text', '');
            policy.input.value = draft.policy || '';
            body.appendChild(policy.wrap);
            var hotline = textInput(en ? 'Warranty hotline' : 'الخط الساخن للضمان', 'text', '');
            hotline.input.value = draft.hotline || '';
            body.appendChild(hotline.wrap);
            var notes = textInput(en ? 'Notes' : 'ملاحظات', 'text', '');
            notes.input.value = draft.notes || '';
            body.appendChild(notes.wrap);

            var ocrBtn = null;
            var photoWrap = h('div', 'field');
            photoWrap.appendChild(h('div', 'label', en ? 'Warranty photo' : 'صورة الضمان'));
            var photoRow = h('div', 'row row-wrap');
            if (draft.photo) {
                var thumb = h('img', 'idthumb');
                thumb.src = draft.photo;
                photoRow.appendChild(thumb);
            }
            var pick = h('button', 'btn btn-soft btn-sm', en ? 'Upload warranty photo' : 'ارفع صورة الضمان');
            pick.type = 'button';
            var fileIn = h('input');
            fileIn.type = 'file';
            fileIn.accept = 'image/*';
            fileIn.style.display = 'none';
            fileIn.addEventListener('change', function () {
                var f = fileIn.files && fileIn.files[0];
                if (!f) return;
                shrinkImage(f, function (dataUrl) {
                    draft.photo = dataUrl;
                    if (thumb && thumb.parentNode) thumb.remove();
                    thumb = h('img', 'idthumb');
                    thumb.src = dataUrl;
                    photoRow.insertBefore(thumb, photoRow.firstChild);
                    if (ocrBtn) ocrBtn.disabled = false;
                    toast(t('saved'));
                });
            });
            pick.addEventListener('click', function () { fileIn.click(); });
            photoRow.appendChild(pick);
            photoRow.appendChild(fileIn);
            photoWrap.appendChild(photoRow);
            body.appendChild(photoWrap);

            /* اقرأ صورة الضمان: تعبئة أولية من الصورة، والمستخدم بيراجع ويعدّل قبل الحفظ */
            ocrBtn = h('button', 'btn btn-soft btn-sm', en ? 'Read the warranty photo' : 'اقرأ صورة الضمان');
            ocrBtn.type = 'button';
            ocrBtn.disabled = !draft.photo;
            var ocrNote = h('div', 'tiny', '');
            ocrBtn.addEventListener('click', function () {
                if (!draft.photo) {
                    toast(en ? 'Upload the photo first.' : 'ارفع صورة الضمان الأول.');
                    return;
                }
                var lbl = ocrBtn.textContent;
                ocrBtn.disabled = true;
                ocrBtn.textContent = en ? 'Reading the photo…' : 'بقرا الصورة…';
                ocrNote.textContent = '';
                ocrImage(draft.photo).then(function (text) {
                    var got = parseWarrantyText(text);
                    var any = false;
                    if (got.provider && !provider.input.value.trim()) { provider.input.value = got.provider; any = true; }
                    if (got.policy) { policy.input.value = got.policy; any = true; }
                    if (got.hotline) { hotline.input.value = got.hotline; any = true; }
                    if (got.notes && !notes.input.value.trim()) { notes.input.value = got.notes; any = true; }
                    if (got.boughtOn) { boughtInput.value = isoToDMY(got.boughtOn); any = true; }
                    if (got.years && !years.input.value.trim()) { years.input.value = got.years; any = true; }
                    ocrNote.textContent = any
                        ? (en ? 'Filled from the photo. Check every line and correct it before saving.' : 'اتعبّت من الصورة. راجع كل سطر وصححه قبل الحفظ.')
                        : (en ? 'Nothing clear came out of the photo. Fill it yourself.' : 'مفيش حاجة واضحة طلعت من الصورة. اكتب البيانات بنفسك.');
                    ocrBtn.disabled = false;
                    ocrBtn.textContent = lbl;
                }, function () {
                    ocrNote.textContent = en ? 'Could not read the photo. Fill it yourself.' : 'مش عارفين نقرا الصورة. اكتب البيانات بنفسك.';
                    ocrBtn.disabled = false;
                    ocrBtn.textContent = lbl;
                });
            });
            body.appendChild(ocrBtn);
            body.appendChild(ocrNote);

            var saveB = h('button', 'btn btn-wide', en ? 'Save warranty' : 'حفظ الضمان');
            saveB.type = 'button';
            saveB.addEventListener('click', function () {
                draft.provider = provider.input.value.trim();
                draft.years = years.input.value.trim();
                draft.policy = policy.input.value.trim();
                draft.hotline = hotline.input.value.trim();
                draft.notes = notes.input.value.trim();
                draft.boughtOn = dmyToISO(boughtInput.value) || (/^\d{4}-\d{2}-\d{2}$/.test(boughtInput.value.trim()) ? boughtInput.value.trim() : '');
                if (!draft.provider && !draft.policy && !draft.photo) {
                    toast(en ? 'Write the supplier or the policy number first.' : 'اكتب المورد أو رقم البوليصة الأول.');
                    return;
                }
                if (cur) {
                    S.warranties = S.warranties.map(function (w) { return w.id === draft.id ? draft : w; });
                } else {
                    S.warranties.push(draft);
                }
                save();
                close();
                render();
                toast(t('saved'));
            });
            body.appendChild(saveB);
        });
    }

    routes['deposit'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'Deposit record' : 'سجل العربون'));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Record what you paid as a deposit, and see what comes back if you cancel. The tiers below are the usual market practice, and what counts is what you agreed with the supplier.'
            : 'سجّل العربون اللي دفعته، وشوف بيرجع منه كام لو ألغيت. السلّم اللي تحت هو المتعارف عليه في السوق، والعبرة باللي اتفقت عليه مع المورد.'));
        if (!S.deposit) S.deposit = { amount: 0, date: todayISO(), vendor: '', total: 0 };
        var d = S.deposit;

        var card = h('div', 'card stack');
        var amtInput = textInput(lang() === 'en' ? 'Deposit paid' : 'العربون المدفوع', 'number', '0');
        amtInput.input.value = d.amount || '';
        var totInput = textInput(lang() === 'en' ? 'Total price' : 'السعر الكلي', 'number', '0');
        totInput.input.value = d.total || '';
        var rowA = h('div', 'row');
        rowA.appendChild(amtInput.wrap);
        rowA.appendChild(totInput.wrap);
        card.appendChild(rowA);
        var venInput = textInput(lang() === 'en' ? 'Paid to' : 'دفعته لمين', 'text', '');
        venInput.input.value = d.vendor || '';
        card.appendChild(venInput.wrap);
        var dateInput = textInput(lang() === 'en' ? 'Date paid' : 'تاريخ الدفع', 'date', '');
        dateInput.input.value = d.date || '';
        card.appendChild(dateInput.wrap);
        var saveBtn = h('button', 'btn btn-soft btn-sm', t('save'));
        saveBtn.type = 'button';
        saveBtn.addEventListener('click', function () {
            S.deposit = {
                amount: Number(amtInput.input.value) || 0,
                total: Number(totInput.input.value) || 0,
                vendor: venInput.input.value.trim(),
                date: dateInput.input.value
            };
            save();
            toast(t('saved'));
            render();
        });
        card.appendChild(saveBtn);
        root.appendChild(card);

        var wed = S.profile && S.profile.weddingDate ? new Date(S.profile.weddingDate) : null;
        var daysLeft = wed ? Math.round((wed - new Date()) / 86400000) : null;
        var tiers = [
            { min: 90, pct: 100, ar: 'قبل 90 يوم أو أكتر من الميعاد: يرجع 100%', en: '90 days or more before the date: 100% back' },
            { min: 45, pct: 50, ar: 'من 45 لـ90 يوم: يرجع 50%', en: '45 to 90 days: 50% back' },
            { min: 0, pct: 0, ar: 'أقل من 45 يوم: مفيش استرداد', en: 'Under 45 days: nothing comes back' }
        ];
        var calc = h('div', 'card stack');
        calc.appendChild(h('h2', '', lang() === 'en' ? 'If you cancel today' : 'لو ألغيت النهاردة'));
        if (daysLeft === null) {
            calc.appendChild(h('p', 'muted', lang() === 'en' ? 'Add the wedding date in your profile to see the number.' : 'حدّد تاريخ الجواز في بياناتك عشان نحسب لك الرقم.'));
        } else if (daysLeft < 0) {
            calc.appendChild(h('p', 'muted', lang() === 'en' ? 'The wedding date has passed.' : 'تاريخ الجواز عدّى.'));
        } else {
            var pct = 0;
            for (var i = 0; i < tiers.length; i++) { if (daysLeft >= tiers[i].min) { pct = tiers[i].pct; break; } }
            var back = Math.round((Number(d.amount) || 0) * pct / 100);
            calc.appendChild(h('div', 'kv', (lang() === 'en' ? 'Days left: ' : 'باقي على الجواز: ') + daysLeft));
            calc.appendChild(h('div', 'kv', (lang() === 'en' ? 'Tier now: ' : 'الشريحة النهاردة: ') + pct + '%'));
            calc.appendChild(h('p', 'muted', (lang() === 'en' ? 'Expected back: ' : 'المتوقع يترجع: ') + money(back) + ' ' + cur()));
        }
        tiers.forEach(function (tier) {
            calc.appendChild(h('div', 'kv', '• ' + (lang() === 'en' ? tier.en : tier.ar)));
        });
        root.appendChild(calc);

        var depAmount = Number(d.amount) || 0;
        if (!depAmount) {
            var hintCard = h('div', 'card stack');
            hintCard.appendChild(h('h2', '', lang() === 'en' ? 'Deposit receipt' : 'إيصال العربون'));
            hintCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Write the deposit amount and save, and the receipt is made for you, ready to download as PDF.'
                : 'اكتب مبلغ العربون واحفظ، والإيصال بيتكوّن لوحده وجاهز تنزّله PDF.'));
            root.appendChild(hintCard);
            return;
        }
        if (!d.serial) {
            d.serial = 'LN-DEP-' + todayISO().replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);
            S.deposit = d;
            save();
        }

        var receipt = h('div', 'doc');
        receipt.setAttribute('dir', lang() === 'en' ? 'ltr' : 'rtl');
        receipt.appendChild(h('div', 'doc-role', roleOf() === 'bride'
            ? (lang() === 'en' ? "Bride's List" : 'قايمة العروسة')
            : (lang() === 'en' ? "Groom's List" : 'قايمة العريس')));
        receipt.appendChild(h('h2', '', lang() === 'en' ? 'Deposit receipt' : 'إيصال عربون'));
        receipt.appendChild(h('div', 'doc-sub', (lang() === 'en' ? 'Receipt no. ' : 'رقم الإيصال: ') + d.serial + ' · '
            + (lang() === 'en' ? 'two copies, one for each side' : 'نسختين، نسخة للمورد ونسخة للي دفع')));

        var rTbl = h('table');
        function rRow(label, val) {
            var tr = h('tr');
            tr.appendChild(h('td', '', label));
            var td = h('td', '', val);
            td.setAttribute('dir', 'auto');
            tr.appendChild(td);
            rTbl.appendChild(tr);
        }
        rRow(lang() === 'en' ? 'Paid to' : 'اتدفع لـ', d.vendor || '—');
        rRow(lang() === 'en' ? 'Amount' : 'المبلغ', money(depAmount) + ' ' + cur());
        rRow(lang() === 'en' ? 'In words' : 'المبلغ بالحروف', numberToWords(depAmount));
        if (Number(d.total) > 0) {
            rRow(lang() === 'en' ? 'Total agreed' : 'السعر الكلي المتفق عليه', money(d.total) + ' ' + cur());
            rRow(lang() === 'en' ? 'Left after the deposit' : 'الباقي بعد العربون', money(Math.max(0, Number(d.total) - depAmount)) + ' ' + cur());
        }
        rRow(lang() === 'en' ? 'Date paid' : 'تاريخ الدفع', formatDeedDate(d.date) || '—');
        if (S.profile && S.profile.weddingDate) {
            rRow(lang() === 'en' ? 'Wedding date' : 'تاريخ الفرح', formatDeedDate(S.profile.weddingDate));
        }
        receipt.appendChild(rTbl);
        receipt.appendChild(h('p', 'muted', lang() === 'en'
            ? 'This receipt confirms the amount above was paid as a deposit on the order the two sides agreed. What comes back if the order is cancelled is whatever the two sides agreed.'
            : 'الإيصال ده بيثبت إن المبلغ اللي فوق اتدفع عربون على الطلب المتفق عليه. واللي يترجع لو الطلب اتلغى هو اللي الطرفين اتفقوا عليه.'));
        receipt.appendChild(h('p', 'muted', lang() === 'en'
            ? 'A private acknowledgement between the two sides, and it can be notarised at the real-estate registry (الشهر العقاري).'
            : 'ده إقرار عرفي بين الطرفين، ويمكن توثيقه في الشهر العقاري.'));
        var rSign = h('div', 'doc-sign');
        rSign.appendChild(h('span', '', (lang() === 'en' ? 'Paid by' : 'توقيع اللي دفع') + ': ____________'));
        rSign.appendChild(h('span', '', (lang() === 'en' ? 'Received by' : 'توقيع المستلم') + ': ____________'));
        receipt.appendChild(rSign);
        root.appendChild(receipt);

        var depBar = h('div', 'doc-bar');
        var depPdf = h('button', 'btn btn-sm', lang() === 'en' ? 'Download receipt PDF' : 'نزّل الإيصال PDF');
        depPdf.type = 'button';
        depPdf.addEventListener('click', function () {
            var depLabel = depPdf.textContent;
            depPdf.disabled = true;
            depPdf.textContent = t('preparing');
            buildDocPdf().then(function (info) {
                depPdf.disabled = false;
                depPdf.textContent = depLabel;
                toast(t('pdfDone').replace('{n}', info.pages));
            }, function () {
                depPdf.disabled = false;
                depPdf.textContent = depLabel;
                toast('مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
            });
        });
        depBar.appendChild(depPdf);
        root.appendChild(depBar);
        document.body.classList.add('has-docbar');
        (function () {
            var bh = Math.ceil(depBar.getBoundingClientRect().height);
            if (bh) document.body.style.setProperty('--docbar-h', bh + 'px');
        })();
    };

    var BUDGET_NAME_PAIRS = [
        ['القاعة والأكل', 'Venue and food'], ['الفستان والبدلة', 'The dress and the suit'],
        ['الشبكة', 'The shabka'], ['الشقة والأثاث', 'Home and furniture'], ['التصوير', 'Photography'],
        ['الدي جي والزفة', 'DJ and zafla'], ['الكوافير والميك أب', 'Hair and make-up'],
        ['الورق والمنقولات والمأذون', 'Papers and the maʾzoon'], ['النقل والانتقالات', 'Transport'],
        ['منوعات', 'Other'], ['بند جديد', 'New line']
    ];
    /* الاسم بيتخزن مرة واحدة وقت الإنشاء، فلازم يترجم وقت العرض عشان مايفضلش إنجليزي جوه واجهة عربي */
    function localizeLineName(name) {
        var txt = String(name || '');
        for (var i = 0; i < BUDGET_NAME_PAIRS.length; i++) {
            if (txt === BUDGET_NAME_PAIRS[i][0] || txt === BUDGET_NAME_PAIRS[i][1]) {
                return lang() === 'en' ? BUDGET_NAME_PAIRS[i][1] : BUDGET_NAME_PAIRS[i][0];
            }
        }
        return txt;
    }

    function budgetDefaults() {
        var en = lang() === 'en';
        return [
            { name: en ? 'Venue and food' : 'القاعة والأكل', share: 30, plan: 0, paid: 0 },
            { name: en ? 'The dress and the suit' : 'الفستان والبدلة', share: 10, plan: 0, paid: 0 },
            { name: en ? 'The shabka' : 'الشبكة', share: 20, plan: 0, paid: 0 },
            { name: en ? 'Home and furniture' : 'الشقة والأثاث', share: 20, plan: 0, paid: 0 },
            { name: en ? 'Photography' : 'التصوير', share: 5, plan: 0, paid: 0 },
            { name: en ? 'DJ and zafla' : 'الدي جي والزفة', share: 4, plan: 0, paid: 0 },
            { name: en ? 'Hair and make-up' : 'الكوافير والميك أب', share: 3, plan: 0, paid: 0 },
            { name: en ? 'Papers and the maʾzoon' : 'الورق والمنقولات والمأذون', share: 2, plan: 0, paid: 0 },
            { name: en ? 'Transport' : 'النقل والانتقالات', share: 2, plan: 0, paid: 0 },
            { name: en ? 'Other' : 'منوعات', share: 4, plan: 0, paid: 0 }
        ];
    }

    routes['budget'] = function (root) {
        var en = lang() === 'en';
        /* بعد جوازنا: فاضية ومقفولة، وعليها «قريبًا» من بره. المحتوى القديم لسه تحت في الكود
           (بيتخطّى بالـreturn) عشان يفضل موجود في تاريخ الريبو لو رجعناه. */
        root.appendChild(h('h1', '', en ? 'After our wedding' : 'بعد جوازنا'));
        var soonCard = h('div', 'card stack');
        var soonRow = h('div', 'row');
        soonRow.appendChild(h('b', '', en ? 'Coming soon' : 'قريبًا'));
        soonCard.appendChild(soonRow);
        soonCard.appendChild(h('p', 'muted', en
            ? 'This part opens after the wedding. Nothing to fill in here yet.'
            : 'الجزء ده هيفتح بعد الجواز. مفيش حاجة تتكتب هنا دلوقتي.'));
        root.appendChild(soonCard);
        return;
        /* eslint-disable no-unreachable */
        root.appendChild(h('h1', '', en ? 'The budget' : 'الميزانية'));
        root.appendChild(h('p', 'muted', en
            ? 'Your real money is the card on top. Under it is a hypothetical budget you can spread over the items to see what fits.'
            : 'فلوسك الحقيقية هي الكارت اللي فوق. وتحته ميزانية افتراضية تقدر توزّعها على البنود وتشوف فلوسك هتكمل ولا لأ.'));
        if (!Array.isArray(S.budgetLines) || !S.budgetLines.length) {
            S.budgetLines = budgetDefaults();
            save();
        }
        var blines = S.budgetLines;

        function sumOf(key) {
            return blines.reduce(function (a, l) { return a + (Number(l[key]) || 0); }, 0);
        }

        var realCash = Number(S.budget) || 0;
        var fullBudget = Number(S.hypoBudget) || 0;
        var planned = sumOf('plan');

        /* فلوسك مقابل القايمة: اللي معاك، واللي هتشتريه من البنود المعلّم عليها */
        var cash = Number(S.budget) || 0;
        var willBuy = totals().total;
        var diff = cash - willBuy;
        var moneyCard = h('div', 'card stack');
        moneyCard.appendChild(h('h2', '', en ? 'Your money and the list' : 'فلوسك والقايمة'));
        var moneyRow = h('div', 'row');
        [
            [en ? 'You have' : 'معاك', cash],
            [en ? 'You will buy' : 'هتشتري بـ', willBuy]
        ].forEach(function (pair) {
            var box = h('div', 'money-box');
            box.style.flex = '1 1 0';
            box.appendChild(h('span', '', pair[0]));
            var bb = h('b', '', money(pair[1]) + ' ' + cur());
            bb.setAttribute('dir', 'auto');
            box.appendChild(bb);
            moneyRow.appendChild(box);
        });
        moneyCard.appendChild(moneyRow);
        /* فلوسك الحقيقية: تتعدّل من هنا، وهي اللي بتتخصم منها القايمة */
        var cashInput = textInput(en ? 'Your money' : 'فلوسك اللي معاك', 'number', '0');
        cashInput.input.value = cash ? String(cash) : '';
        cashInput.input.addEventListener('change', function () {
            S.budget = Number(cashInput.input.value) || 0;
            save();
            render();
        });
        moneyCard.appendChild(cashInput.wrap);
        var diffLine = h('div', '');
        diffLine.style.cssText = 'font-weight:800;font-size:14.5px;line-height:1.7;margin-top:4px';
        if (!cash && !willBuy) {
            diffLine.textContent = en
                ? 'Write how much you have, and the list total shows up here.'
                : 'اكتب معاك كام، وإجمالي القايمة هيظهر هنا.';
            diffLine.style.color = 'var(--muted)';
            diffLine.style.fontWeight = '600';
        } else if (diff > 0) {
            diffLine.textContent = en
                ? 'You have ' + money(diff) + ' ' + cur() + ' left over after the list.'
                : 'فاضل معاك ' + money(diff) + ' ' + cur() + ' بعد القايمة.';
            diffLine.style.color = 'var(--ok)';
        } else if (diff < 0) {
            diffLine.textContent = en
                ? 'You are ' + money(-diff) + ' ' + cur() + ' short of the list.'
                : 'ناقصك ' + money(-diff) + ' ' + cur() + ' عشان تكمّل القايمة.';
            diffLine.style.color = '#c0305f';
        } else {
            diffLine.textContent = en
                ? 'Exactly enough: your money equals the list.'
                : 'معاك قد اللي هتشتريه بالظبط.';
            diffLine.style.color = 'var(--ok)';
        }
        moneyCard.appendChild(diffLine);
        moneyCard.appendChild(h('div', 'tiny', en
            ? 'The buying total counts the items you ticked on the list. Gold by grams adds no money, and unticked items do not count.'
            : 'إجمالي الشراء بيتحسب من البنود اللي معلّم عليها في القايمة. الدهب بالجرام مش بيتحسب فلوس، والبنود اللي مش معلّم عليها مش بتتحسب.'));
        var loanRow = h('div', 'row row-wrap');
        loanRow.style.alignItems = 'center';
        loanRow.style.gap = '8px';
        var loanBtn = h('button', 'btn btn-soft btn-sm', en ? 'Need a loan to finish the rest?' : 'محتاج قرض تكمل باقي حاجتك');
        loanBtn.type = 'button';
        loanBtn.addEventListener('click', function () {
            toast(en ? 'Loans are coming soon.' : 'القروض جاية قريبًا.');
        });
        loanRow.appendChild(loanBtn);
        loanRow.appendChild(h('span', 'tiny', en ? 'Coming soon' : 'قريبًا'));
        moneyCard.appendChild(loanRow);
        root.appendChild(moneyCard);

        var top = h('div', 'card stack');
        top.appendChild(h('h2', '', en ? 'A hypothetical budget over the items' : 'ميزانية افتراضية على البنود'));
        var hypoNote = h('p', 'muted', en
            ? 'This is a hypothetical budget spread over the items, to see whether your money covers it. Your real money is the card above.'
            : 'دي ميزانية افتراضية موزّعة على البنود، عشان تشوف فلوسك هتكمل ولا لأ. فلوسك الحقيقية هي الكارت اللي فوق.');
        hypoNote.style.fontSize = '12.5px';
        top.appendChild(hypoNote);
        var budInput = textInput(en ? 'Hypothetical budget' : 'الميزانية الافتراضية', 'number', '0');
        budInput.input.value = fullBudget ? String(fullBudget) : '';
        budInput.input.addEventListener('change', function () {
            S.hypoBudget = Number(budInput.input.value) || 0;
            save();
            render();
        });
        top.appendChild(budInput.wrap);
        if (!fullBudget) {
            top.appendChild(h('div', 'tiny', en
                ? 'Write a hypothetical amount and the lines get their share of it.'
                : 'اكتب مبلغ افتراضي والبنود هتاخد نصيبها منه.'));
        }
        /* فلوسك الحقيقية تغطي الافتراضية ولا لأ — بنفس الكلام الواضح */
        var coverLine = h('div', '');
        coverLine.style.cssText = 'font-weight:800;font-size:13.5px;line-height:1.7;margin-top:6px';
        var coverDiff = realCash - fullBudget;
        if (!fullBudget) {
            coverLine.textContent = en
                ? 'Write the hypothetical amount to see whether your real money covers it.'
                : 'اكتب المبلغ الافتراضي عشان تشوف فلوسك الحقيقية هتغطيه ولا لأ.';
            coverLine.style.color = 'var(--muted)';
            coverLine.style.fontWeight = '600';
        } else if (coverDiff >= 0) {
            coverLine.textContent = en
                ? 'Your real money (' + money(realCash) + ' ' + cur() + ') covers this, with ' + money(coverDiff) + ' ' + cur() + ' left over.'
                : 'فلوسك الحقيقية (' + money(realCash) + ' ' + cur() + ') بتغطي الافتراضية، وفاضل منها ' + money(coverDiff) + ' ' + cur() + '.';
            coverLine.style.color = 'var(--ok)';
        } else {
            coverLine.textContent = en
                ? 'Your real money (' + money(realCash) + ' ' + cur() + ') does not cover this: ' + money(-coverDiff) + ' ' + cur() + ' is missing.'
                : 'فلوسك الحقيقية (' + money(realCash) + ' ' + cur() + ') مش بتغطي الافتراضية: ناقص ' + money(-coverDiff) + ' ' + cur() + '.';
            coverLine.style.color = '#c0305f';
        }
        top.appendChild(coverLine);

        var nums = h('div', 'row');
        [
            [en ? 'Planned' : 'المخطط', planned],
            [en ? 'Left' : 'الفاضل', fullBudget - planned]
        ].forEach(function (pair) {
            var box = h('div', 'money-box');
            box.style.flex = '1 1 0';
            box.appendChild(h('span', '', pair[0]));
            var bb = h('b', '', money(pair[1]) + ' ' + cur());
            bb.setAttribute('dir', 'auto');
            if (pair[1] < 0) bb.style.color = '#c0305f';
            box.appendChild(bb);
            nums.appendChild(box);
        });
        top.appendChild(nums);

        var prog = h('div', 'progress');
        var pfill = h('i');
        pfill.style.width = Math.min(100, fullBudget > 0 ? Math.round(planned / fullBudget * 100) : 0) + '%';
        prog.appendChild(pfill);
        top.appendChild(prog);
        var gapMsg;
        if (planned > fullBudget) {
            gapMsg = en ? 'Your lines are ' + money(planned - fullBudget) + ' ' + cur() + ' over the budget.'
                : 'خططت أكتر من ميزانيتك بـ ' + money(planned - fullBudget) + ' ' + cur() + '.';
        } else if (planned === fullBudget && fullBudget > 0) {
            gapMsg = en ? 'Every pound of the budget is on a line.' : 'كل ميزانيتك موزّعة على البنود.';
        } else {
            gapMsg = en ? money(fullBudget - planned) + ' ' + cur() + ' still not assigned to any line.'
                : 'فاضل ' + money(fullBudget - planned) + ' ' + cur() + ' مش موزّعين على أي بند.';
        }
        top.appendChild(h('div', 'tiny', gapMsg));

        if (fullBudget > 0) {
            var autoBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Fill the lines for me' : 'وزّعها عليّ');
            autoBtn.type = 'button';
            autoBtn.addEventListener('click', function () {
                var shares = blines.reduce(function (a, l) { return a + (Number(l.share) || 0); }, 0) || 1;
                blines.forEach(function (l) {
                    l.plan = Math.round(fullBudget * (Number(l.share) || 0) / shares / 100) * 100;
                });
                save();
                render();
                toast(en ? 'Filled from your budget. Edit whatever you like.' : 'اتوزّعت على الميزانية. عدّل اللي تحبه.');
            });
            top.appendChild(autoBtn);
            top.appendChild(h('div', 'tiny', en
                ? 'The split is a starting guess from what weddings usually cost, and you can change any number.'
                : 'التقسيم ده تقدير مبدئي على حسب اللي الفرح بيتكلفه عادةً، وتقدر تغيّر أي رقم.'));
        }
        root.appendChild(top);

        var listCard = h('div', 'card stack');
        listCard.appendChild(h('h2', '', en ? 'The lines' : 'البنود'));
        blines.forEach(function (line, idx) {
            var blk = h('div', 'stack');
            blk.style.gap = '8px';
            var nameIn = textInput(en ? 'Line' : 'البند', 'text', '');
            nameIn.input.value = localizeLineName(line.name || '');
            nameIn.input.addEventListener('change', function () {
                line.name = nameIn.input.value.trim();
                save();
                render();
            });
            blk.appendChild(nameIn.wrap);

            var rowB = h('div', 'row');
            var planIn = textInput(en ? 'Planned' : 'مخطط', 'number', '0');
            planIn.wrap.style.flex = '1 1 0';
            planIn.wrap.style.minWidth = '0';
            planIn.input.value = Number(line.plan) ? String(line.plan) : '';
            planIn.input.addEventListener('change', function () {
                line.plan = Number(planIn.input.value) || 0;
                save();
                render();
            });
            planIn.wrap.style.flex = '1 1 0';
            rowB.appendChild(planIn.wrap);
            blk.appendChild(rowB);

            var delBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Delete this line' : 'امسح البند');
            delBtn.type = 'button';
            delBtn.addEventListener('click', function () {
                S.budgetLines.splice(idx, 1);
                save();
                render();
            });
            blk.appendChild(delBtn);
            listCard.appendChild(blk);
        });

        var addLine = h('button', 'btn btn-soft btn-sm', en ? '+ New line' : '+ بند جديد');
        addLine.type = 'button';
        addLine.addEventListener('click', function () {
            S.budgetLines.push({ name: en ? 'New line' : 'بند جديد', share: 0, plan: 0, paid: 0 });
            save();
            render();
        });
        listCard.appendChild(addLine);
        root.appendChild(listCard);

        var tot = totals();
        var cross = h('div', 'card stack');
        cross.appendChild(h('h2', '', en ? 'Cross-check with the list' : 'مطابقة مع القايمة'));
        [['total', en ? 'List total' : 'إجمالي القايمة'], ['paid', en ? 'Paid on the list' : 'اللي اتدفع في القايمة']].forEach(function (pair) {
            var kv = h('div', 'kv');
            kv.appendChild(h('span', '', pair[1]));
            var b = h('b', '', money(tot[pair[0]]) + ' ' + cur());
            b.setAttribute('dir', 'auto');
            kv.appendChild(b);
            cross.appendChild(kv);
        });
        cross.appendChild(h('p', 'muted', en
            ? 'The lines above are their own numbers. These two come from your list, so you can see the gap.'
            : 'البنود اللي فوق أرقامها لوحدها. السطرين دول من القايمة نفسها عشان تشوف الفرق بينهم.'));
        root.appendChild(cross);

        /* الضمان وصور الفواتير: مكانها هنا بعد الميزانية */
        window.__linaInBudget = true;
        try { routes['log'](root); } finally { window.__linaInBudget = false; }

        /* شهر العسل: بعدهم، وقريبًا */
        root.appendChild(comingCard(
            'شهر العسل', 'Honeymoon',
            'تخطيط شهر العسل: هتروحوا فين، وكام يوم، وتكلفته كام، جوه نفس الميزانية.',
            'Planning the honeymoon: where you go, how many days, and what it costs, inside the same budget.',
            'خطط شهر العسل', 'Honeymoon plans'));
    };

    routes['partner'] = function (root) {
        var en = lang() === 'en';
        var p = S.profile || {};
        var chosen = !!(p.partnerName || (p.partnerFrom && p.partnerFrom.code));
        root.appendChild(h('h1', '', en ? 'Add a partner' : 'اضافه شريك'));

        /* لحد ما هو يختار: مفيش كود ولا ربط ولا أي بيانات شريك معروضة */
        if (!chosen) {
            var pick = h('div', 'card stack');
            pick.appendChild(h('p', 'muted', en
                ? 'One list for the two of you. Choose how you want to start, and nothing is shared until you do.'
                : 'قايمة واحدة لك انت وشريكك. اختار تبدأ إزاي، ومفيش أي حاجة بتتشارك قبل ما تختار.'));
            var row = h('div', 'row row-wrap');
            var b1 = h('button', 'btn btn-sm', en ? 'I add my partner' : 'أضيف شريكي');
            b1.type = 'button';
            b1.addEventListener('click', function () { openPartnerSheet(); });
            row.appendChild(b1);
            var b2 = h('button', 'btn btn-soft btn-sm', en ? 'I have an invite code' : 'عندي كود دعوة');
            b2.type = 'button';
            b2.addEventListener('click', function () { openAcceptInvite(); });
            row.appendChild(b2);
            pick.appendChild(row);
            pick.appendChild(h('p', 'tiny', en
                ? 'The invite code and the link appear only after you choose one of these.'
                : 'كود الدعوة واللينك بيظهروا بس بعد ما تختار واحد من الاتنين.'));
            root.appendChild(pick);
            return;
        }
        root.appendChild(h('p', 'muted', en
            ? 'Your partner is set. Send them the code below, or open it yourself if you have theirs.'
            : 'شريكك متسجل. ابعتله الكود اللي تحت، أو اكتب كوده انت لو هو اللي بعتهولك.'));
        root.appendChild(buildPartnerCard());
    };

    routes['settings'] = function (root) {
        var p = S.profile;
        root.appendChild(h('h1', '', t('settingsTitle')));

        var accCard = h('div', 'card stack');
        accCard.appendChild(h('h2', '', t('account')));
        var session = getSession();
        if (session && session.email) {
            accCard.appendChild(h('div', 'kv', session.email));
            accCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Signed in on this account. To sign out, open the menu and press “Sign out”.'
                : 'إنت داخل بحسابك. عشان تخرج افتح القائمة واضغط «خروج من الحساب».'));
        } else {
            accCard.appendChild(h('p', 'muted', lang() === 'en'
                ? 'You are not signed in on this phone. Sign in with your email and the 6-digit code we send you.'
                : 'إنت مش داخل بحساب على التليفون ده. الدخول بإيميلك وكود 6 أرقام بنبعتهولك.'));
            var gateBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Sign in with my email' : 'ادخل بإيميلي');
            gateBtn.type = 'button';
            gateBtn.addEventListener('click', function () { try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} render(); });
            accCard.appendChild(gateBtn);
        }
        /* بيانات الحساب: الميزانية وتاريخ الجواز والعدّاد — بتتعدل من هنا وبتغذي أرقام القايمة */
        var acctCard = h('div', 'card stack');
        acctCard.appendChild(h('h2', '', lang() === 'en' ? 'Budget and wedding date' : 'الميزانية وتاريخ الجواز'));
        var budField = textInput(lang() === 'en' ? 'My budget' : 'ميزانيتي', 'number', lang() === 'en' ? 'Write any amount' : 'اكتب أي مبلغ');
        budField.input.value = S.budget ? String(S.budget) : '';
        acctCard.appendChild(budField.wrap);
        var wedField = dateField(lang() === 'en' ? 'Wedding date' : 'تاريخ الجواز');
        wedField.input.value = (S.profile && S.profile.weddingDate ? String(S.profile.weddingDate).slice(0, 10) : '');
        acctCard.appendChild(wedField.wrap);
        var cdInfo = h('p', 'tiny', '');
        function paintCountdown() {
            var w = wedField.input.value;
            if (!w) { cdInfo.textContent = lang() === 'en' ? 'No wedding date yet.' : 'مفيش تاريخ جواز لسه.'; return; }
            var d = new Date(String(w) + 'T00:00:00');
            if (isNaN(d.getTime())) { cdInfo.textContent = ''; return; }
            var t0 = new Date(); t0.setHours(0, 0, 0, 0);
            var days = Math.round((d.getTime() - t0.getTime()) / 86400000);
            cdInfo.textContent = days > 0
                ? (lang() === 'en' ? days + ' days to go' : days + ' يوم فاضل على الفرح')
                : (days === 0 ? (lang() === 'en' ? 'The day is here' : 'النهاردة الفرح ❤️')
                    : (lang() === 'en' ? Math.abs(days) + ' days since the wedding' : Math.abs(days) + ' يوم عدّوا على الفرح'));
        }
        paintCountdown();
        wedField.input.addEventListener('change', paintCountdown);
        acctCard.appendChild(cdInfo);
        var acctErr = h('p', 'error', '');
        acctCard.appendChild(acctErr);
        var acctSave = h('button', 'btn btn-soft btn-sm', t('save'));
        acctSave.type = 'button';
        acctSave.addEventListener('click', function () {
            acctErr.textContent = '';
            var b = Number(budField.input.value) || 0;
            var w = wedField.input.value;
            if (w) {
                var d = new Date(String(w) + 'T00:00:00');
                if (isNaN(d.getTime())) { acctErr.textContent = lang() === 'en' ? 'That date is not right.' : 'التاريخ مش مظبوط.'; return; }
            }
            S.budget = b;
            S.profile = S.profile || {};
            S.profile.weddingDate = w || '';
            save();
            syncProfile();
            toast(t('saved'));
            render();
        });
        acctCard.appendChild(acctSave);
        root.appendChild(acctCard);

        /* أدوات القايمة: سجل العربون، تحميل PDF، وابعت القايمة — مكانها الإعدادات */
        var listActs = h('div', 'card stack');
        listActs.appendChild(h('h2', '', lang() === 'en' ? 'List actions' : 'أدوات القايمة'));
        listActs.appendChild(h('p', 'muted', lang() === 'en'
            ? 'The deposit record, the PDF of the list, and the read-only link.'
            : 'سجل العربون، وتحويل القايمة PDF، ولينك القراءة بس.'));
        var actRow = h('div', 'row row-wrap');
        var setDep = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Deposit record' : 'سجل العربون');
        setDep.type = 'button';
        setDep.addEventListener('click', function () { go('#/deposit'); });
        actRow.appendChild(setDep);
        var setPdf = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Download PDF' : 'حمّل PDF');
        setPdf.type = 'button';
        setPdf.addEventListener('click', function () { downloadListPdf(setPdf); });
        actRow.appendChild(setPdf);
        var setShare = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Send the list (view only)' : 'ابعت القايمة (قراءة بس)');
        setShare.type = 'button';
        setShare.addEventListener('click', function () { go('#/share'); });
        actRow.appendChild(setShare);
        listActs.appendChild(actRow);
        root.appendChild(listActs);

        var chBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Change password' : 'تغيير الباسورد');
        chBtn.type = 'button';
        chBtn.addEventListener('click', function () { openChangePassword(); });
        if (session && session.email) accCard.appendChild(chBtn);
        root.appendChild(accCard);

        /* نوع الحساب: عريس / عروسة / تاجر — من غير ما يحتاج يعيد التسجيل */
        var roleCard = h('div', 'card stack');
        roleCard.appendChild(h('h2', '', t('accountTypeTitle')));
        roleCard.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Switch any time.'
            : 'تقدر تغيّره وقت ما تحب.'));
        var roleRow = h('div', 'row row-wrap');
        [['groom', lang() === 'en' ? 'Groom' : 'عريس'], ['bride', lang() === 'en' ? 'Bride' : 'عروسة']].forEach(function (pair) {
            var isOn = roleOf() === pair[0];
            var rb = h('button', 'btn btn-sm' + (isOn ? '' : ' btn-soft'), pair[1]);
            rb.type = 'button';
            rb.addEventListener('click', function () {
                if (roleOf() === pair[0]) return;
                setRole(pair[0]);
                save();
                toast(lang() === 'en' ? 'Account type changed' : 'نوع الحساب اتغيّر');
                location.hash = '#/';
                render();
            });
            roleRow.appendChild(rb);
        });
        roleCard.appendChild(roleRow);
        root.appendChild(roleCard);

        var who = h('div', 'card stack');
        var top = h('div', 'row');
        top.appendChild(h('div', 'avatar', (p.name || 'ل').charAt(0)));
        var info = h('div');
        info.appendChild(h('div', 'hero-name', p.name));
        info.appendChild(h('div', 'hero-meta', p.phone || ''));
        top.appendChild(info);
        who.appendChild(top);
        var editBtn = h('button', 'btn btn-soft btn-sm', t('edit'));
        editBtn.type = 'button';
        editBtn.addEventListener('click', function () { openProfile(); });
        who.appendChild(editBtn);
        root.appendChild(who);


        var themeCard = h('div', 'card stack');
        themeCard.appendChild(h('h2', '', lang() === 'en' ? 'Look and language' : 'الشكل واللغة'));
        var sw = h('div', 'swatches');
        var themeOpts = [
            { id: 'dark', label: t('themeDark'), colors: ['#04060f', '#38e1ff'] },
            { id: 'bride', label: t('themeBride'), colors: ['#ff8fb8', '#ff5c8a'] },
            { id: 'groom', label: t('themeGroom'), colors: ['#0a0a0a', '#ffd60a'] },
            { id: 'light', label: t('themeLight'), colors: ['#f4f6fb', '#1f7bff'] }
        ];
        themeOpts.forEach(function (th) {
            var cell = h('div', 'swatch-cell');
            var b = h('button', 'swatch' + (S.settings.theme === th.id ? ' is-on' : ''));
            b.type = 'button';
            b.title = th.label;
            b.setAttribute('aria-label', th.label);
            b.style.background = 'linear-gradient(135deg, ' + th.colors[0] + ' 50%, ' + th.colors[1] + ' 50%)';
            b.addEventListener('click', function () {
                S.settings.theme = th.id;
                save();
                render();
                toast(th.label);
            });
            cell.appendChild(b);
            cell.appendChild(h('span', 'tiny', th.label));
            sw.appendChild(cell);
        });
        themeCard.appendChild(h('div', 'label', lang() === 'en' ? 'Bride or groom look' : 'لوك العروسة أو العريس'));
        themeCard.appendChild(sw);
        /* شكل الألوان: صفوف واضحة، والاختيار الحالي عليه علامة — وبيتزامن مع زرار الثيم في كل الشاشات */
        themeCard.appendChild(h('div', 'label', lang() === 'en' ? 'Colour look' : 'شكل الألوان'));
        PALETTES.forEach(function (pl) {
            var row = h('button', 'palette-row' + (paletteId() === pl.id ? ' is-on' : ''));
            row.type = 'button';
            var chip = h('span', 'palette-chip');
            chip.style.background = 'linear-gradient(135deg, ' + pl.colors[0] + ' 50%, ' + pl.colors[1] + ' 50%)';
            row.appendChild(chip);
            row.appendChild(h('span', 'palette-name', lang() === 'en' ? pl.en : pl.ar));
            if (paletteId() === pl.id) row.appendChild(h('span', 'palette-tick', '✓'));
            row.addEventListener('click', function () { setPalette(pl.id); });
            themeCard.appendChild(row);
        });
        /* اللغة: صفوف كمان، والاختيار الحالي عليه علامة */
        themeCard.appendChild(h('div', 'label', t('language')));
        [['ar', 'العربية'], ['en', 'English']].forEach(function (pair) {
            var cur = lang() === pair[0];
            var row = h('button', 'palette-row' + (cur ? ' is-on' : ''));
            row.type = 'button';
            row.appendChild(h('span', 'palette-name', pair[1]));
            if (cur) row.appendChild(h('span', 'palette-tick', '✓'));
            row.addEventListener('click', function () {
                if (lang() === pair[0]) return;
                setLang(pair[0]);
                render();
            });
            themeCard.appendChild(row);
        });
        root.appendChild(themeCard);




        // الشريك موجود في الشريط الجانبي، مش محتاج كارت تاني هنا


        if (getSession() && isAdminEmail()) {
            var adm = h('div', 'card stack');
            (function () {
                adm.appendChild(h('h2', '', t('admin')));
                adm.appendChild(h('p', 'muted', lang() === 'en' ? 'Owner panel address: /#/admin' : 'لينك لوحة صاحب التطبيق: /#/admin'));
                var admBtn = h('button', 'btn btn-soft', t('admin'));
                admBtn.type = 'button';
                admBtn.addEventListener('click', function () { go('#/admin'); });
                adm.appendChild(admBtn);
                root.appendChild(adm);
            })();
        }

        if (false) {
        }


        var installCard = h('div', 'card stack');
        installCard.style.display = isStandalone() ? 'none' : '';
        installCard.appendChild(h('h2', '', lang() === 'en' ? 'Install the app' : 'ثبّت التطبيق'));
        installCard.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Install Lina on your home screen so it opens like a normal app.'
            : 'ثبّت Lina على شاشتك عشان تفتح زي أي تطبيق تاني.'));
        var installBtn = h('button', 'btn btn-soft', lang() === 'en' ? 'Install Lina' : 'ثبّت Lina');
        installBtn.type = 'button';
        installBtn.addEventListener('click', function () { doInstall(); });
        installCard.appendChild(installBtn);
        root.appendChild(installCard);

        /* بعد الاسترجاع: بنود النسخة بتتسجّل في الطابور كإنشاء، عشان تبقى موجودة على السيرفر
           مش على التليفون ده بس. لو الصف موجود بالفعل، الإنشاء بيتجاهل نفسه ومش بيكتب فوقه. */
        function queueRestoreSync() {
            if (!getSession()) return;
            var tries = 0;
            var step = function () {
                if (!LINK.id) {
                    tries++;
                    if (tries > 20) return;
                    setTimeout(step, 500);
                    return;
                }
                queueUnsyncedInserts();
            };
            step();
        }

        var backupCard = h('div', 'card stack');
        backupCard.appendChild(h('h2', '', t('backup')));
        var exp = h('button', 'btn btn-soft btn-sm', t('exportData'));
        exp.type = 'button';
        exp.addEventListener('click', function () {
            var en2 = lang() === 'en';
            exp.disabled = true;
            var oldLabel = exp.textContent;
            exp.textContent = en2 ? 'Packing the photos…' : 'بنجهّز الصور…';
            var out = JSON.parse(JSON.stringify(S));
            var jobs = [];
            (S.items || []).forEach(function (it) {
                var inv = it && it.invoice;
                if (!inv || !inv.id) return;
                jobs.push(invGet(inv.id).then(function (rec) {
                    if (!rec || !rec.data) return null;
                    return shrinkSrc(rec.data, 1200, 0.6).then(function (small) {
                        if (!small) return null;
                        out.__invoices = out.__invoices || {};
                        out.__invoices[inv.id] = { name: inv.name || '', type: 'image/jpeg', data: small.data };
                        return true;
                    });
                }).catch(function () { return null; }));
            });
            Promise.all(jobs).then(function () {
                var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
                var a = h('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'lina-backup-' + new Date().toISOString().slice(0, 10) + '.json';
                a.click();
                setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
                exp.disabled = false;
                exp.textContent = oldLabel;
                toast(en2 ? 'Backup downloaded with the invoice photos.' : 'النسخة اتنزلت ومعاها صور الفواتير.');
            });
        });
        backupCard.appendChild(exp);
        var pick = h('input');
        pick.type = 'file';
        pick.accept = '.json,application/json';
        pick.style.display = 'none';
        var impBtn = h('button', 'btn btn-ghost btn-sm', t('importData'));
        impBtn.type = 'button';
        impBtn.addEventListener('click', function () { pick.click(); });
        pick.addEventListener('change', function () {
            var f = pick.files && pick.files[0];
            if (!f) return;
            var reader = new FileReader();
            reader.onload = function () {
                var data = null;
                try { data = JSON.parse(String(reader.result)); } catch (e) { data = null; }
                if (!data || !Array.isArray(data.items)) { toast('الملف ده مش نسخة احتياطية من لينا.'); pick.value = ''; return; }
                var n = data.items.length;
                if (!confirm('النسخة دي هتستبدل اللي عندك دلوقتي (' + n + ' بند). نكمّل؟')) { pick.value = ''; return; }
                var invPack = data.__invoices || null;
                if (invPack) delete data.__invoices;
                S = data;
                if (!S.settings || typeof S.settings !== 'object') S.settings = {};
                if (!Array.isArray(S.items)) S.items = [];
                /* حالة المزامنة بتاعة الجهاز القديم مش بيانات: بعد الاسترجاع مفيش بند متأكد إنه على السيرفر */
                S.items.forEach(function (it) {
                    if (!it) return;
                    delete it._sync;
                    delete it._syncedAt;
                });
                if (invPack) {
                    Object.keys(invPack).forEach(function (id) {
                        var rec = invPack[id];
                        if (!rec || !rec.data) return;
                        invPut(id, { name: rec.name || '', type: rec.type || 'image/jpeg', data: rec.data }).catch(function () {});
                    });
                }
                save();
                applyTheme();
                queueRestoreSync();
                toast('اتسترجعت النسخة: ' + n + ' بند');
                go('#/');
                render();
            };
            reader.onerror = function () { toast('مش قادر أقرا الملف ده.'); };
            reader.readAsText(f);
        });
        backupCard.appendChild(impBtn);
        backupCard.appendChild(pick);
        backupCard.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Restoring replaces the list you have now with the copy inside the file. Take a backup first if you are not sure.'
            : 'الاسترجاع بيستبدل القايمة اللي عندك بالنسخة اللي في الملف. خد نسخة قبل ما تسترجع لو مش متأكد.'));
        root.appendChild(backupCard);

        /* الخصوصية والشروط وحذف الحساب */
        var legalCard = h('div', 'card stack');
        legalCard.appendChild(h('h2', '', lang() === 'en' ? 'Privacy and terms' : 'الخصوصية والشروط'));
        [['#/privacy', lang() === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'],
         ['#/terms', lang() === 'en' ? 'Terms of Use' : 'شروط الاستخدام'],
         ['#/delete', lang() === 'en' ? 'Delete my account' : 'حذف حسابي']].forEach(function (pair) {
            var a = h('a', 'legal-row-link', pair[1]);
            a.href = pair[0];
            a.addEventListener('click', function () { render(); });
            legalCard.appendChild(a);
        });
        var consentInfo = S.settings && S.settings.consent;
        if (consentInfo && consentInfo.at) {
            var when = '';
            try { when = new Date(consentInfo.at).toLocaleDateString(lang() === 'en' ? 'en-GB' : 'ar-EG'); } catch (e) { when = ''; }
            legalCard.appendChild(h('p', 'tiny', lang() === 'en'
                ? 'You agreed to the privacy policy and the terms' + (when ? ' on ' + when : '') + ' (version ' + (consentInfo.v || '1.0') + ').'
                : 'إنت موافق على سياسة الخصوصية والشروط' + (when ? ' بتاريخ ' + when : '') + ' (إصدار ' + (consentInfo.v || '1.0') + ').'));
            legalCard.appendChild(h('p', 'tiny', S.settings.consentSource === 'server'
                ? (lang() === 'en' ? 'Saved on your account, so it stays after a reinstall.' : 'محفوظة على حسابك، فبتفضل موجودة بعد إعادة التثبيت.')
                : (lang() === 'en' ? 'Saved on this phone for now; it uploads to your account when the connection is back.' : 'محفوظة على التليفون دلوقتي، وهتترفع لحسابك أول ما النت يرجع.')));
        } else if (getSession()) {
            legalCard.appendChild(h('p', 'tiny', lang() === 'en'
                ? 'No consent record on your account yet.'
                : 'لسه مفيش موافقة مسجلة على حسابك.'));
        }
        if (getSession()) {
            setTimeout(function () { hydrateConsent(true); }, 0);
        }
        root.appendChild(legalCard);

    };

    function whatsappLink(p) {
        var digits = String(p.partnerPhone || '').replace(/[^0-9]/g, '');
        if (digits.indexOf('00') === 0) digits = digits.slice(2);
        if (digits.indexOf('0') === 0) digits = '2' + digits;
        var text = lang() === 'en'
            ? 'Hi ' + p.partnerName + ', your Lina invite code is ' + p.inviteCode + '. Open the app and enter it.'
            : 'أهلاً ' + p.partnerName + '، ده كود الدعوة بتاعك على Lina: ' + p.inviteCode + ' — افتح التطبيق وادخل الكود.';
        return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(text);
    }

    function openPartnerSheet() {
        openSheet(t('addPartner'), function (sheet, close) {
            sheet.appendChild(h('p', 'muted', lang() === 'en' ? 'Write your partner name and number, we will make an invite code.' : 'اكتب اسم شريكك ورقمه، وهنعملك كود دعوة.'));
            var nameInput = textInput(t('partnerName'), 'text', '');
            var phoneInput = textInput(t('phone'), 'tel', '01xxxxxxxxx');
            nameInput.input.value = (S.profile && S.profile.partnerName) || '';
            phoneInput.input.value = (S.profile && S.profile.partnerPhone) || '';
            sheet.appendChild(nameInput.wrap);
            sheet.appendChild(phoneInput.wrap);
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var btn = h('button', 'btn btn-wide', t('addPartner'));
            btn.type = 'button';
            btn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                var phone = phoneInput.input.value.trim().replace(/[\s\-()]/g, '');
                if (name.length < 2) { err.textContent = t('required'); return; }
                if (!/^[0-9]{8,15}$/.test(phone.replace(/^\+/, ''))) { err.textContent = t('phoneBad'); return; }
                S.profile.partnerName = name;
                S.profile.partnerPhone = phone;
                S.profile.inviteCode = makeCode();
                save();
                createInvite(S.profile.inviteCode, name, phone).catch(function () {});
                linkInvite(S.profile.inviteCode, (S.profile && S.profile.name) || '').then(function (row) {
                    if (row) syncStart();
                });
                close();
                toast(t('partnerPending'));
                render();
            });
            sheet.appendChild(btn);
            if (S.profile && (S.profile.partnerName || S.profile.partnerFrom || S.profile.partnerLinkedWith)) {
                var unlinkInSheet = h('button', 'btn btn-ghost btn-wide', lang() === 'en' ? 'Unlink' : 'فك الربط');
                unlinkInSheet.type = 'button';
                unlinkInSheet.style.color = '#c0305f';
                unlinkInSheet.style.marginTop = '8px';
                unlinkInSheet.addEventListener('click', function () {
                    if (!confirm(t('unlinkAsk'))) return;
                    linkUnlink().then(function (res) {
                        if (!res || !res.ok) {
                            toast(lang() === 'en' ? 'Could not unlink now. Try again.' : 'مش قادرين نفك الربط دلوقتي. جرّب تاني.');
                            return;
                        }
                        S.profile.partnerName = '';
                        S.profile.partnerPhone = '';
                        S.profile.inviteCode = '';
                        S.profile.partnerFrom = null;
                        S.profile.partnerLinkedWith = '';
                        save();
                        close();
                        toast(lang() === 'en' ? 'Unlinked' : 'اتفك الربط');
                        render();
                    });
                });
                sheet.appendChild(unlinkInSheet);
            }
        });
    }


    function openAcceptInvite() {
        openSheet(lang() === 'en' ? 'I have an invite code' : 'عندي كود دعوة', function (sheet, close) {
            sheet.appendChild(h('p', 'muted', lang() === 'en'
                ? 'Write the code your partner sent you.'
                : 'اكتب الكود اللي وصلك من شريكك.'));
            var input = textInput(t('inviteCode'), 'text', 'ABCD1234');
            input.input.style.direction = 'ltr';
            sheet.appendChild(input.wrap);
            var out = h('p', 'muted', '');
            sheet.appendChild(out);
            var btn = h('button', 'btn btn-wide', lang() === 'en' ? 'Check the code' : 'راجع الكود');
            btn.type = 'button';
            btn.addEventListener('click', function () {
                var code = input.input.value.trim().toUpperCase();
                if (code.length < 6) { out.textContent = lang() === 'en' ? 'Code is too short.' : 'الكود قصير.'; return; }
                if (S.profile && S.profile.inviteCode && code === String(S.profile.inviteCode).toUpperCase()) {
                    out.textContent = lang() === 'en' ? 'This is your own code. Send it to your partner.' : 'ده كودك أنت. ابعته لشريكك هو اللي يدخله.';
                    return;
                }
                out.textContent = lang() === 'en' ? 'Checking…' : 'بنجهّز…';
                linkJoin(code, (S.profile && S.profile.name) || '').then(function (res) {
                    if (!res || !res.ok) {
                        var why = (res && res.error) || 'network';
                        out.textContent = why === 'own-code'
                            ? (lang() === 'en' ? 'This is your own code. Send it to your partner.' : 'ده كودك أنت. ابعته لشريكك هو اللي يدخله.')
                            : why === 'taken'
                                ? (lang() === 'en' ? 'This code was used already.' : 'الكود ده اتستخدم قبل كده.')
                                : why === 'not-found'
                                    ? (lang() === 'en' ? 'Code not found.' : 'الكود مش موجود.')
                                    : (lang() === 'en' ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر.');
                        return;
                    }
                    S.profile.partnerFrom = { code: code, ownerName: res.owner_name || '' };
                    save();
                    out.textContent = (lang() === 'en' ? 'Linked with ' : 'اتربطت مع ') + (res.owner_name || '') + '.';
                    LINK.id = res.link_id || LINK.id;
                    setTimeout(function () { close(); syncStart(); syncPull(); render(); }, 900);
                });
            });
            sheet.appendChild(btn);
        });
    }

    function makeCode() {
        var alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        var out = '';
        for (var i = 0; i < 8; i++) out += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        return out;
    }

    /* ---------------- supabase ---------------- */

    function getSession() {
        try {
            var raw = localStorage.getItem(TOKEN_KEY);
            if (!raw) return null;
            var v = JSON.parse(raw);
            var token = v.access_token || (v.currentSession && v.currentSession.access_token);
            var user = v.user || (v.currentSession && v.currentSession.user);
            if (!token || !user) return null;
            return { token: token, userId: user.id, email: user.email, expiresAt: v.expires_at };
        } catch (e) { return null; }
    }

    function refreshSession() {
        var raw = null;
        try { raw = localStorage.getItem(TOKEN_KEY); } catch (e) { return; }
        if (!raw) return;
        var v = null;
        try { v = JSON.parse(raw); } catch (e) { return; }
        var refresh = v.refresh_token || (v.currentSession && v.currentSession.refresh_token);
        var expiresAt = Number(v.expires_at || 0) * 1000;
        if (!refresh) return;
        if (expiresAt && expiresAt - Date.now() > 5 * 60 * 1000) return;
        fetch(SUPABASE_URL + '/auth/v1/token?grant_type=refresh_token', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: refresh })
        }).then(function (r) { return r.json(); }).then(function (data) {
            if (data && data.access_token) {
                storeSession(data);
                hydrateAccountProfile();
            } else if (data && (data.error || data.error_code || data.msg)) {
                // التوكن انتهى وملوش تجديد: بنسجّل خروج بدل ما التطبيق يفضل معلّق
                try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
                reloadState();
            }
        }).catch(function () {});
    }

    function storeSession(data) {
        try {
            localStorage.setItem(TOKEN_KEY, JSON.stringify({
                access_token: data.access_token,
                refresh_token: data.refresh_token,
                expires_at: data.expires_at,
                user: data.user
            }));
        } catch (e) { /* ignore */ }
    }

    function accountFn(body) {
        var sess = getSession();
        if (!sess || !sess.token) return Promise.reject(new Error('no-session'));
        return fetch(SUPABASE_URL + '/functions/v1/lina-account', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + sess.token, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, body: j }; }); });
    }

    function authHeaders() {
        var s = getSession();
        if (!s || !s.token) return null;
        return { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + s.token, 'Content-Type': 'application/json' };
    }

    /* الاسم والرقم والمحافظة والتاريخ بيتحفظوا في الحساب نفسه، مش على الجهاز بس */
    function profileMeta() {
        var p = S.profile || {};
        return {
            name: p.name || '', phone: p.phone || '', city: p.city || '',
            accountType: p.accountType || '', weddingDate: p.weddingDate || '',
            partnerName: p.partnerName || '', idNumber: p.idNumber || ''
        };
    }

    function consentMeta() {
        var c = (S.settings && S.settings.consent) || null;
        if (!c || !c.at) return null;
        var sess = getSession() || {};
        return { v: c.v || '1.0', at: c.at, email: c.email || sess.email || '' };
    }

    var syncTimer = null;
    function syncProfile() {
        var headers = authHeaders();
        if (!headers || !S.profile || !S.profile.name) return;
        if (syncTimer) clearTimeout(syncTimer);
        syncTimer = setTimeout(function () { pushProfile(headers); }, 1200);
    }
    /* البروفايل بيتكتب على الحساب كمان، مش على الموبايل بس. لو النت قطع وقت
       الحفظ، الطلب بيتحفظ ويتعاد لوحده أول ما النت يرجع — بدل ما يضيع في صمت. */
    var profilePending = null;
    function pushProfile(headers) {
        var body = JSON.stringify({ data: { lina_profile: profileMeta(), lina_consent: consentMeta() } });
        profilePending = body;
        fetch(SUPABASE_URL + '/auth/v1/user', { method: 'PUT', headers: headers, body: body })
            .then(function (r) { if (r && r.ok && profilePending === body) profilePending = null; })
            .catch(function () {});
    }
    window.addEventListener('online', function () {
        var headers = authHeaders();
        if (!headers || !profilePending) return;
        pushProfile(headers);
    });

    /* موافقة الخصوصية محفوظة على الحساب نفسه، مش على الجهاز بس */
    var consentFetched = false;
    function hydrateConsent(force) {
        if (consentFetched && !force) return;
        var headers = authHeaders();
        if (!headers) return;
        consentFetched = true;
        fetch(SUPABASE_URL + '/auth/v1/user', { headers: headers })
            .then(function (r) { return r.json(); })
            .then(function (u) {
                var cm = u && u.user_metadata && u.user_metadata.lina_consent;
                var changed = false;
                if (cm && cm.at) {
                    var cur = (S.settings && S.settings.consent) || null;
                    if (!cur || !cur.at || String(cm.at) !== String(cur.at)) {
                        S.settings.consent = { v: cm.v || '1.0', at: cm.at, email: cm.email || '' };
                        changed = true;
                    }
                    if (S.settings.consentSource !== 'server') { S.settings.consentSource = 'server'; changed = true; }
                } else if (S.settings && S.settings.consent && S.settings.consent.at) {
                    /* عندنا موافقة على الجهاز ومش مرفوعة: بنرفعها */
                    if (S.settings.consentSource !== 'device') { S.settings.consentSource = 'device'; changed = true; }
                    pushProfile(headers);
                }
                if (changed) {
                    try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
                    render();
                }
            })
            .catch(function () { consentFetched = false; });
    }

    /* لو الجهاز جديد أو الكاش اتمسح: بنجيب بيانات الحساب بدل ما نسأل تاني */
    function hydrateAccountProfile() {
        var headers = authHeaders();
        if (!headers) return;
        if (S.profile && S.profile.name) { syncProfile(); return; }
        fetch(SUPABASE_URL + '/auth/v1/user', { headers: headers })
            .then(function (r) { return r.json(); })
            .then(function (u) {
                var m = u && u.user_metadata && u.user_metadata.lina_profile;
                if (!m || !m.name) return;
                if (S.profile && S.profile.name) return;
                S.profile = {
                    name: m.name,
                    phone: m.phone || '',
                    city: m.city || '',
                    accountType: m.accountType || 'groom',
                    partnerName: m.partnerName || '',
                    weddingDate: m.weddingDate || '',
                    idNumber: m.idNumber || ''
                };
                S.settings.roleChosen = true;
                /* الثيم بيتبع الدور المحفوظ على الحساب: عريس أسود وأصفر، عروسة وردي */
                if (!S.settings.theme) S.settings.theme = S.profile.accountType;
                if (!S.settings.pendingRole) S.settings.pendingRole = S.profile.accountType;
                save();
                applyTheme();
                render();
            }).catch(function () {});
    }

    function signOut() {
        try {
            if (S && S.settings) {
                /* بعد الخروج بنرجع لشاشة الاسم والباسورد بالدور اللي في الجلسة، من غير ما نحفظ حاجة */
                if (!sessionRole) sessionRole = (S.profile && S.profile.accountType) || '';
                save();
            }
        } catch (e) { /* ignore */ }
        var s0 = getSession();
        if (s0 && s0.userId) clearCodeOk(s0.userId);
        try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
        toast(t('saved'));
        reloadState();
    }

    function arabicAuthError(data) {
        var raw = (data && (data.error_description || data.msg || data.message)) || '';
        var low = String(raw).toLowerCase();
        if (low.indexOf('rate limit') >= 0 || low.indexOf('too many') >= 0) return 'حاولنا كتير في وقت قصير. استنى دقيقة وجرب تاني.';
        if (low.indexOf('invalid login') >= 0 || low.indexOf('invalid_credentials') >= 0) {
            return 'الكود مش مظبوط. راجع الأرقام اللي في الرسالة، أو ابعت كود جديد.';
        }
        if (low.indexOf('already registered') >= 0 || low.indexOf('already exists') >= 0) {
            return 'الإيميل ده عليه حساب بالفعل، وده عادي: اكتبه واضغط «ابعتلي الكود» وهتفتح قايمتك.';
        }
        if (low.indexOf('email not confirmed') >= 0) return 'الحساب متسجل بس لسه محتاج تأكيد: افتح رسالة التأكيد اللي على إيميلك ودوس على اللينك، وبعدين ادخل تاني. لو مفيش رسالة، بص في الـSpam.';
        if (low.indexOf('token has expired') >= 0 || low.indexOf('otp_expired') >= 0 || low.indexOf('expired') >= 0) return 'الكود انتهى. ابعت كود جديد.';
        if (low.indexOf('invalid') >= 0 && low.indexOf('token') >= 0) return 'الكود غلط. راجع الأرقام اللي في الرسالة.';
        if (low.indexOf('email') >= 0) return 'راجع الإيميل اللي كتبته.';
        return 'مش عارفين نكمل دلوقتي. جرّب تاني بعد شوية.';
    }

    function authRequest(path, body) {
        return fetch(SUPABASE_URL + '/auth/v1/' + path, {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json(); });
    }

    function isAdminEmail() {
        var s = getSession();
        return !!(s && s.email && s.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
    }

    function checkAdmin() {
        var session = getSession();
        if (!session) return Promise.resolve(false);
        if (isAdminEmail()) return Promise.resolve(true);
        return sbFetch('rpc/lina_is_admin', { method: 'POST', body: {} })
            .then(function (res) { return res.ok && res.data === true; })
            .catch(function () { return false; });
    }

    function createInvite(code, name, phone) {
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_create_invite', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                p_code: code,
                p_partner_name: name,
                p_partner_phone: phone,
                p_owner_name: (S.profile && S.profile.name) || ''
            })
        });
    }

    /* ---------------- لينك المشاركة (قراءة فقط) ---------------- */

    function shareToken() {
        try { return (S.settings && S.settings.shareToken) || ''; } catch (e) { return ''; }
    }

    function shareLink(tok) {
        return location.origin + location.pathname + '?s=' + encodeURIComponent(tok);
    }

    /* اللي بيترفع على السيرفر: القايمة بس. مفيش فواتير ولا أرقام ولا صور بطايق. */
    function sharePayload() {
        var tot = totals();
        var p = S.profile || {};
        return {
            v: 1,
            lang: lang(),
            name: p.name || '',
            role: roleOf(),
            budget: Number(S.budget) || 0,
            total: tot.total,
            paid: tot.paid,
            committed: tot.committed,
            left: tot.left,
            available: tot.available,
            updated: new Date().toISOString(),
            cats: CATS.map(function (c) { return { id: c.id, ar: c.ar, en: c.en }; }),
            items: (S.items || []).map(function (it) {
                return {
                    n: it.name || '',
                    c: it.cat || 'other',
                    q: Number(it.qty) || 1,
                    p: Number(it.price) || 0,
                    b: it.brand || '',
                    d: !!it.paid
                };
            })
        };
    }

    /* ---------------- القايمة المشتركة بين الحسابين ----------------
       البنود بتتخزن في جدول واحد للطرفين، وأي تغيير سعر بيتسجل باسم اللي غيّره.
       مفيش أي حاجة بتحصل غير لما الحسابين يبقوا مربوطين فعلاً (link). */
    var LINK = { id: null, busy: false, ws: null, timer: null, hb: null, checked: false };

    /* بنفضّي بيانات الشريك المحفوظة محليًا لما السيرفر يقول مفيش ربط خلاص */
    function clearPartnerLocal() {
        if (!S || !S.profile) return false;
        var wasLinked = !!(S.profile.partnerLinkedWith || S.profile.partnerFrom);
        if (!wasLinked) return false;
        S.profile.partnerLinkedWith = '';
        S.profile.partnerName = '';
        S.profile.partnerPhone = '';
        S.profile.inviteCode = '';
        S.profile.partnerFrom = null;
        try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) {}
        render();
        return true;
    }

    function linkHeaders() {
        var sess = getSession();
        if (!sess || !sess.token) return null;
        return {
            'apikey': SUPABASE_KEY,
            'Authorization': 'Bearer ' + sess.token,
            'Content-Type': 'application/json'
        };
    }

    function syncLinkId() {
        if (LINK.id) return Promise.resolve(LINK.id);
        var headers = linkHeaders();
        if (!headers) return Promise.resolve(null);
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_my_link', {
            method: 'POST', headers: headers, body: '{}'
        }).then(function (r) {
            if (!r.ok) return null;
            /* السيرفر رد: يعني إحنا عارفين دلوقتي إذا كان فيه ربط أو لأ */
            LINK.checked = true;
            return r.text().then(function (t) {
                var v = null;
                try { v = t ? JSON.parse(t) : null; } catch (e) { v = null; }
                var id = typeof v === 'string' ? v : (Array.isArray(v) ? v[0] : v);
                LINK.id = (typeof id === 'string' && id) ? id : null;
                if (LINK.id) return LINK.id;
                return ensureSoloLink();
            });
        }).catch(function () { return null; });
    }

    /* سحب نسخة السيرفر: ما بيمسحش تعديل محلي لسه متزامنش، وبيبلّغ عن التعارض بدل ما يكتب فوقه */
    function syncPull() {
        var headers = linkHeaders();
        if (!headers || !LINK.id || LINK.busy) return Promise.resolve(false);
        LINK.busy = true;
        return fetch(SUPABASE_URL + '/rest/v1/lina_items?link_id=eq.' + LINK.id + '&select=id,payload,deleted,updated_at', {
            headers: headers
        }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
            if (!Array.isArray(rows)) { LINK.busy = false; return false; }
            var changed = false;
            var busy = {};
            obLoad().forEach(function (o) { if (o.entityId) busy[o.entityId] = o; });
            rows.forEach(function (row) {
                var remote = row.payload || {};
                var idx = -1;
                for (var i = 0; i < S.items.length; i++) if (S.items[i].id === row.id) { idx = i; break; }
                if (row.deleted) {
                    if (idx >= 0) {
                        if (busy[row.id]) {
                            if (!conflictOf(row.id)) recordConflict(row.id, { server: null, serverDeleted: true });
                            return;
                        }
                        S.items.splice(idx, 1);
                        baseSet(row.id, null);
                        changed = true;
                    }
                    return;
                }
                if (idx < 0) {
                    if (busy[row.id]) return;
                    S.items.push(remote);
                    baseSet(row.id, remote);
                    changed = true;
                    return;
                }
                var local = S.items[idx];
                if (busy[row.id]) {
                    var baseV = Number(busy[row.id].baseV) || 0;
                    var serverV = Number(remote.v) || 0;
                    if (serverV > baseV && !conflictOf(row.id)) {
                        recordConflict(row.id, { server: remote, serverDeleted: false });
                    }
                    return;
                }
                var localV = Number(local.v) || 0;
                var remoteV = Number(remote.v) || 0;
                var takeRemote = false;
                if (remoteV > localV) takeRemote = true;
                else if (remoteV === 0 && localV === 0) {
                    var remoteAt = Date.parse(row.updated_at) || 0;
                    if (remoteAt > (Number(local._syncedAt) || 0) && JSON.stringify(local) !== JSON.stringify(remote)) takeRemote = true;
                }
                if (takeRemote) {
                    remote._sync = 'synced';
                    remote._syncedAt = Date.now();
                    S.items[idx] = remote;
                    baseSet(row.id, cleanPayload(remote));
                    changed = true;
                } else if (remoteV === localV) {
                    baseSet(row.id, cleanPayload(remote));
                    if (local._sync !== 'synced') { local._sync = 'synced'; changed = true; }
                }
            });
            LINK.busy = false;
            if (changed) { save(); render(); }
            return changed;
        }).catch(function () { LINK.busy = false; return false; });
    }

    /* توافق مع النداءات القديمة: بقت كلها بتدخل الطابور بدل ما تبعت على طول */
    function syncPushItem(item) {
        if (!item || !item.id) return Promise.resolve(false);
        touchItem(item, false);
        return Promise.resolve(true);
    }
    function syncDeleteItem(item) {
        if (!item) return Promise.resolve(false);
        enqueueDelete(item);
        return Promise.resolve(true);
    }
    function syncLogPrice(item, from, to) {
        enqueuePriceLog(item, from, to);
        return Promise.resolve(true);
    }

    /* ---------------- طابور المزامنة (outbox) + نسخ متحكَّم فيه ---------------- */
    var OUTBOX_KEY = 'lina.outbox.v2';
    var BASE_KEY = 'lina.syncbase.v1';
    var SYNC = { busy: false, timer: null, retryTimer: null };

    function outboxKey() {
        var s = getSession();
        return OUTBOX_KEY + ':' + ((s && s.userId) || 'guest');
    }
    function baseKey() {
        var s = getSession();
        return BASE_KEY + ':' + ((s && s.userId) || 'guest');
    }
    function obLoad() {
        try {
            var raw = localStorage.getItem(outboxKey());
            var v = raw ? JSON.parse(raw) : [];
            return Array.isArray(v) ? v : [];
        } catch (e) { return []; }
    }
    function obSave(list) {
        try { localStorage.setItem(outboxKey(), JSON.stringify(list)); } catch (e) { /* ignore */ }
    }
    function baseAll() {
        try { var raw = localStorage.getItem(baseKey()); return raw ? JSON.parse(raw) : {}; } catch (e) { return {}; }
    }
    function baseSave(map) {
        try { localStorage.setItem(baseKey(), JSON.stringify(map)); } catch (e) { /* ignore */ }
    }
    function baseGet(id) { var m = baseAll(); return m[id] || null; }
    function baseSet(id, payload) {
        var m = baseAll();
        if (payload) m[id] = payload; else delete m[id];
        baseSave(m);
    }

    function newOpId() {
        return 'op-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
    }
    function cleanPayload(it) {
        var p = JSON.parse(JSON.stringify(it));
        delete p._sync; delete p._err; delete p._syncedAt; delete p._pendingSince;
        return p;
    }

    /* حالة البند اللي بتتعرض للمستخدم: على الجهاز / بيزامن / متزامن / فشل / تعارض */
    function syncStateOf(itemId) {
        var list = obLoad();
        for (var i = 0; i < list.length; i++) {
            if (list[i].entityId !== itemId) continue;
            if (list[i].status === 'conflict') return 'conflict';
            if (list[i].status === 'sending') return 'sending';
            if (list[i].status === 'failed') return 'failed';
            return 'pending';
        }
        if (!LINK.id) return '';
        return 'synced';
    }
    function syncCounts() {
        var list = obLoad(), out = { pending: 0, failed: 0, conflict: 0 };
        for (var i = 0; i < list.length; i++) {
            if (list[i].status === 'conflict') out.conflict++;
            else if (list[i].status === 'failed') out.failed++;
            else out.pending++;
        }
        return out;
    }

    /* تسجيل عملية في الطابور. تعديلات متتالية على نفس البند قبل الإرسال بتتجمّع في عملية واحدة */
    function enqueue(op) {
        var list = obLoad();
        var i;
        for (i = 0; i < list.length; i++) {
            if (list[i].entityId === op.entityId && list[i].status === 'conflict') return null;
        }
        if (op.type === 'upsert') {
            for (i = 0; i < list.length; i++) {
                if (list[i].entityId === op.entityId && list[i].type === 'upsert' && list[i].status === 'pending') {
                    list[i].payload = op.payload;
                    list[i].ts = op.ts;
                    obSave(list);
                    renderSyncSoon();
                    kickSync(80);
                    return list[i];
                }
            }
        }
        list.push(op);
        obSave(list);
        renderSyncSoon();
        kickSync(80);
        return op;
    }

    /* أي تعديل في بند: نحفظ محليًا، ونسجّل العملية بالنسخة اللي التعديل اتبنى عليها */
    function touchItem(it, isNew) {
        if (!it || !it.id) return;
        save();
        if (!LINK.id || !getSession()) { render(); return; }
        var hadBase = !!baseGet(it.id);
        var base = baseGet(it.id);
        if (isNew || !base) {
            if (!isNew) {
                /* بند قديم مالوش نسخة مرجعية: نعتبر اللي عندنا هو الأساس */
                base = cleanPayload(it);
                base.v = Number(it.v) || 0;
                baseSet(it.id, base);
            }
        }
        var baseV = isNew ? 0 : (Number(base && base.v) || 0);
        it.v = baseV + 1;
        enqueue({
            id: newOpId(), entity: 'item', entityId: it.id, type: 'upsert',
            ts: Date.now(), baseV: baseV, base: isNew ? null : (base || null),
            /* بند مسترجع مالوش نسخة على السيرفر: أول تعديل عليه يبقى إنشاء لو مش موجود، مش تعارض */
            createIfMissing: isNew || !hadBase || it._sync !== 'synced',
            payload: cleanPayload(it), attempts: 0, status: 'pending'
        });
        render();
    }

    /* بنود موجودة على التليفون ومش متأكدين إن ليها نسخة على السيرفر: بنسجّلها كإنشاء.
       الإنشاء بيتجاهل نفسه لو الصف موجود، فمفيش كتابة فوق نسخة أحدث. */
    function queueUnsyncedInserts() {
        if (!LINK.id || !getSession()) return 0;
        var n = 0;
        (S.items || []).forEach(function (it) {
            if (!it || !it.id || it._deleted) return;
            if (baseGet(it.id)) return;
            if (it._sync === 'synced') return;
            var pl = cleanPayload(it);
            /* أي صف بنعمله لازم يكون نسخته ١ على الأقل، عشان التعديل اللي بعده يبقى تعديل مش إنشاء */
            if (!Number(pl.v)) pl.v = 1;
            enqueue({
                id: newOpId(), entity: 'item', entityId: it.id, type: 'upsert',
                ts: Date.now(), baseV: 0, base: null, createIfMissing: true,
                payload: pl, attempts: 0, status: 'pending'
            });
            n++;
        });
        if (n) kickSync(200);
        return n;
    }

    function enqueueDelete(it) {
        save();
        if (!LINK.id || !getSession()) return;
        var base = baseGet(it.id);
        enqueue({
            id: newOpId(), entity: 'item', entityId: it.id, type: 'delete',
            ts: Date.now(), baseV: Number(base && base.v) || 0, base: base || null,
            payload: null, attempts: 0, status: 'pending'
        });
    }

    function enqueuePriceLog(item, from, to) {
        if (!LINK.id || !getSession()) return;
        enqueue({
            id: newOpId(), entity: 'price', entityId: item.id + ':' + Date.now(),
            type: 'price_log', ts: Date.now(), baseV: 0, base: null,
            payload: { item_id: item.id, item_name: item.name || '', from_price: Number(from) || 0, to_price: Number(to) || 0 },
            attempts: 0, status: 'pending'
        });
    }

    function kickSync(delay) {
        if (SYNC.timer) return;
        SYNC.timer = setTimeout(function () { SYNC.timer = null; obFlush(); }, delay || 100);
    }

    function failInfo(r) {
        return r.text().then(function (t) {
            var code = '';
            try { code = (JSON.parse(t) || {}).code || ''; } catch (e) { code = ''; }
            var transient = r.status >= 500 || r.status === 429 || r.status === 408;
            return { retry: transient, error: 'http ' + r.status + (code ? ' ' + code : '') };
        }).catch(function () { return { retry: r.status >= 500, error: 'http ' + r.status }; });
    }

    function itemQuery(id) {
        return '/rest/v1/lina_items?id=eq.' + encodeURIComponent(id) + '&link_id=eq.' + encodeURIComponent(LINK.id) + '&select=id,payload,deleted,updated_at';
    }

    function readRow(id) {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve(null);
        return fetch(SUPABASE_URL + itemQuery(id), { headers: headers })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (rows) { return Array.isArray(rows) && rows.length ? rows[0] : null; })
            .catch(function () { return null; });
    }

    /* إنشاء بند جديد: إدخال، وتكرار نفس الطلب ما بيكتبش فوق نسخة أحدث */
    function sendCreate(op) {
        var headers = linkHeaders();
        var body = [{
            id: op.entityId, link_id: LINK.id, payload: op.payload, deleted: false,
            updated_at: new Date().toISOString(),
            updated_by: (getSession() || {}).userId || null
        }];
        return fetch(SUPABASE_URL + '/rest/v1/lina_items', {
            method: 'POST',
            headers: Object.assign({ Prefer: 'resolution=ignore-duplicates,return=representation' }, headers),
            body: JSON.stringify(body)
        }).then(function (r) {
            if (r.status === 409) return { ok: true };
            if (!r.ok) return failInfo(r);
            return r.json().then(function (rows) {
                if (Array.isArray(rows) && rows.length) return { ok: true };
                /* مفيش صف رجع: يا إما اتحفظ قبل كده (نفس المحاولة) يا إما حاجة غلط */
                return readRow(op.entityId).then(function (row) {
                    if (!row) return { retry: true, error: 'missing-after-create' };
                    return { ok: true };
                });
            }).catch(function () { return { ok: true }; });
        }).catch(function () { return { retry: true, error: 'network' }; });
    }

    /* تعديل: بنقرا النسخة اللي على السيرفر، ولو اتغيّرت عن اللي التعديل اتبنى عليها
       بنوقف الكتابة ونطلب من المستخدم يقرر (مفيش كتابة فوق حد تاني) */
    function sendUpdate(op) {
        return readRow(op.entityId).then(function (row) {
            var localIt = null;
            for (var li = 0; li < (S.items || []).length; li++) if (S.items[li].id === op.entityId) { localIt = S.items[li]; break; }
            /* بند عمره ما اتزامن: صف ناقص على السيرفر معناه "مش موجود"، مش "حد حذفه" */
            var neverSynced = !localIt || localIt._sync !== 'synced';
            if ((!row || row.deleted) && (op.createIfMissing || neverSynced)) {
                /* العميل عمره ما شاف نسخة على السيرفر (بند مسترجع): نعمله إنشاء بدل ما نعلن تعارض */
                return sendCreate(op);
            }
            if (!row || row.deleted) {
                return { conflict: true, server: null, serverDeleted: true };
            }
            var serverPayload = row.payload || {};
            var serverV = Number(serverPayload.v) || 0;
            var baseV = Number(op.baseV) || 0;
            var legacyOk = baseV === 1 && serverV === 0;
            if (serverV !== baseV && !legacyOk) {
                return { conflict: true, server: serverPayload, serverDeleted: false };
            }
            var filter = '?id=eq.' + encodeURIComponent(op.entityId) + '&link_id=eq.' + encodeURIComponent(LINK.id);
            if (serverV > 0) filter += '&payload->>v=eq.' + encodeURIComponent(String(serverV));
            return fetch(SUPABASE_URL + '/rest/v1/lina_items' + filter, {
                method: 'PATCH',
                headers: Object.assign({ Prefer: 'return=representation' }, linkHeaders()),
                body: JSON.stringify({
                    payload: op.payload, deleted: false, updated_at: new Date().toISOString(),
                    updated_by: (getSession() || {}).userId || null
                })
            }).then(function (r) {
                if (!r.ok) return failInfo(r);
                return r.json().then(function (rows) {
                    if (Array.isArray(rows) && rows.length) return { ok: true };
                    return readRow(op.entityId).then(function (again) {
                        if (!again || again.deleted) return { conflict: true, server: null, serverDeleted: true };
                        return { conflict: true, server: again.payload || {}, serverDeleted: false };
                    });
                }).catch(function () { return { retry: true, error: 'bad-response' }; });
            });
        }).catch(function () { return { retry: true, error: 'network' }; });
    }

    function sendDelete(op) {
        return readRow(op.entityId).then(function (row) {
            if (!row) return { ok: true }; /* اتحذف خلاص */
            var serverV = Number((row.payload || {}).v) || 0;
            var baseV = Number(op.baseV) || 0;
            if (!row.deleted && serverV !== baseV && !(baseV === 1 && serverV === 0)) {
                return { conflict: true, server: row.payload || {}, serverDeleted: false };
            }
            var filter = '?id=eq.' + encodeURIComponent(op.entityId) + '&link_id=eq.' + encodeURIComponent(LINK.id);
            if (serverV > 0) filter += '&payload->>v=eq.' + encodeURIComponent(String(serverV));
            return fetch(SUPABASE_URL + '/rest/v1/lina_items' + filter, {
                method: 'PATCH',
                headers: Object.assign({ Prefer: 'return=representation' }, linkHeaders()),
                body: JSON.stringify({ deleted: true, updated_at: new Date().toISOString(), updated_by: (getSession() || {}).userId || null })
            }).then(function (r) {
                if (!r.ok) return failInfo(r);
                return r.json().then(function (rows) { return { ok: true }; }).catch(function () { return { ok: true }; });
            });
        }).catch(function () { return { retry: true, error: 'network' }; });
    }

    /* سجل الأسعار على السيرفر: بنتأكد الأول إن نفس التغيير مش متسجل، عشان إعادة المحاولة ما تكررش */
    function sendPriceLog(op) {
        var headers = linkHeaders();
        var p = op.payload || {};
        var since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
        var q = '/rest/v1/lina_price_changes?link_id=eq.' + encodeURIComponent(LINK.id)
            + '&item_id=eq.' + encodeURIComponent(p.item_id)
            + '&from_price=eq.' + encodeURIComponent(String(p.from_price))
            + '&to_price=eq.' + encodeURIComponent(String(p.to_price))
            + '&changed_at=gte.' + encodeURIComponent(since)
            + '&select=id&limit=1';
        return fetch(SUPABASE_URL + q, { headers: headers })
            .then(function (r) { return r.ok ? r.json() : []; })
            .then(function (rows) {
                if (Array.isArray(rows) && rows.length) return { ok: true };
                return fetch(SUPABASE_URL + '/rest/v1/lina_price_changes', {
                    method: 'POST',
                    headers: Object.assign({ Prefer: 'return=minimal' }, headers),
                    body: JSON.stringify([{
                        link_id: LINK.id, item_id: p.item_id, item_name: p.item_name,
                        from_price: p.from_price, to_price: p.to_price,
                        changed_by: (getSession() || {}).userId || null,
                        changed_by_name: (S.profile && S.profile.name) || ''
                    }])
                }).then(function (r2) {
                    if (r2.ok) return { ok: true };
                    return failInfo(r2);
                });
            })
            .catch(function () { return { retry: true, error: 'network' }; });
    }

    function sendOp(op) {
        if (op.type === 'delete') return sendDelete(op);
        if (op.type === 'price_log') return sendPriceLog(op);
        if (!op.baseV) return sendCreate(op);
        return sendUpdate(op);
    }

    function obFlush() {
        if (SYNC.busy) return;
        var sess = getSession();
        if (!sess || !LINK.id) return;
        if (navigator.onLine === false) return;
        var list = obLoad();
        var op = null;
        for (var i = 0; i < list.length; i++) {
            if (list[i].status === 'pending' || list[i].status === 'failed') { op = list[i]; break; }
        }
        if (!op) { renderSyncSoon(); return; }
        if (op.status === 'failed' && op.nextAt && Date.now() < op.nextAt) {
            kickSync(Math.min(30000, op.nextAt - Date.now()));
            return;
        }
        SYNC.busy = true;
        op.status = 'sending';
        obSave(list);
        renderSyncSoon();
        sendOp(op).then(function (res) {
            var cur = obLoad();
            var idx = -1;
            for (var k = 0; k < cur.length; k++) if (cur[k].id === op.id) { idx = k; break; }
            SYNC.busy = false;
            if (idx < 0) { kickSync(200); return; }
            if (res && res.ok) {
                cur.splice(idx, 1);
                obSave(cur);
                if (op.type === 'upsert') {
                    baseSet(op.entityId, op.payload);
                    markItemState(op.entityId, 'synced');
                } else if (op.type === 'delete') {
                    baseSet(op.entityId, null);
                }
            } else if (res && res.conflict) {
                cur[idx].status = 'conflict';
                cur[idx].server = res.server || null;
                cur[idx].serverDeleted = !!res.serverDeleted;
                obSave(cur);
                recordConflict(op.entityId, res);
            } else {
                cur[idx].status = 'failed';
                cur[idx].attempts = (cur[idx].attempts || 0) + 1;
                cur[idx].error = (res && res.error) || 'error';
                cur[idx].nextAt = Date.now() + Math.min(30000, 1500 * Math.pow(2, Math.min(4, cur[idx].attempts)));
                obSave(cur);
            }
            renderSyncSoon();
            var more = false;
            var now = obLoad();
            for (var m = 0; m < now.length; m++) {
                if (now[m].status === 'pending' || now[m].status === 'failed' || now[m].status === 'sending') { more = true; break; }
            }
            if (more) kickSync(250);
        });
    }

    function markItemState(itemId, state) {
        for (var i = 0; i < S.items.length; i++) {
            if (S.items[i].id === itemId) { S.items[i]._sync = state; S.items[i]._syncedAt = Date.now(); }
        }
        try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) {}
    }

    /* ---------------- التعارضات ---------------- */

    function conflictsMap() {
        if (!S.conflicts || typeof S.conflicts !== 'object') S.conflicts = {};
        return S.conflicts;
    }
    function recordConflict(itemId, res) {
        var m = conflictsMap();
        var op = null, list = obLoad();
        for (var i = 0; i < list.length; i++) if (list[i].entityId === itemId && list[i].status === 'conflict') op = list[i];
        m[itemId] = {
            at: Date.now(),
            server: res.server || null,
            serverDeleted: !!res.serverDeleted,
            mine: op ? op.payload : null,
            base: op ? (op.base || null) : null
        };
        save();
        render();
        toast(lang() === 'en' ? 'This item changed on the other phone. Open it to review.' : 'البند ده اتغيّر من الجهاز التاني. افتحه للمراجعة.');
    }
    function conflictOf(itemId) { return conflictsMap()[itemId] || null; }
    function clearConflict(itemId) {
        var m = conflictsMap();
        delete m[itemId];
        var list = obLoad(), out = [];
        for (var i = 0; i < list.length; i++) if (list[i].entityId !== itemId) out.push(list[i]);
        obSave(out);
        save();
    }

    var CONFLICT_FIELDS = ['name', 'cat', 'qty', 'price', 'paid', 'deed', 'brand', 'note', 'warranty', 'gold'];
    var CONFLICT_LABELS = {
        name: 'الاسم', cat: 'القسم', qty: 'العدد', price: 'السعر', paid: 'جيبناه خلاص', deed: 'في القايمة', brand: 'الماركة',
        note: 'ملاحظات', warranty: 'الضمان', gold: 'الدهب'
    };
    function normVal(key, v) {
        if (v === undefined || v === null) return null;
        if (key === 'warranty') {
            return { until: v.until || '', years: v.years || '', place: v.place || '' };
        }
        if (key === 'gold') {
            if (!v || (!v.grams && !v.karat)) return null;
            return { grams: Number(v.grams) || 0, karat: v.karat || '' };
        }
        return v;
    }
    function sameVal(a, b) { return JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b); }
    function sameField(key, a, b) { return sameVal(normVal(key, a), normVal(key, b)); }

    function fieldDiff(base, mine, server) {
        var out = [];
        CONFLICT_FIELDS.forEach(function (k) {
            var b = base ? base[k] : undefined;
            var m = mine ? mine[k] : undefined;
            var s = server ? server[k] : undefined;
            var mineChanged = !sameField(k, m, b);
            var serverChanged = !sameField(k, s, b);
            if (!mineChanged && !serverChanged) return;
            out.push({ key: k, base: b, mine: m, server: s, both: mineChanged && serverChanged, mineChanged: mineChanged, serverChanged: serverChanged });
        });
        return out;
    }

    function mergePayload(conf, choices) {
        var base = conf.base || {};
        var mine = conf.mine || {};
        var server = conf.server || {};
        var out = JSON.parse(JSON.stringify(server));
        CONFLICT_FIELDS.forEach(function (k) {
            var mineChanged = !sameField(k, mine[k], base[k]);
            var serverChanged = !sameField(k, server[k], base[k]);
            if (!mineChanged) return;
            if (!serverChanged) { out[k] = mine[k]; return; }
            if (choices && choices[k] === 'mine') out[k] = mine[k];
            else if (choices && choices[k] === 'server') out[k] = server[k];
        });
        /* الحقول اللي مش في القايمة: بتفضل زي ما هي على السيرفر */
        ['history', 'invoice', 'std', 'pricedAt'].forEach(function (k) {
            if (mine[k] !== undefined && sameVal(server[k], base[k])) out[k] = mine[k];
        });
        out.v = (Number(server.v) || 0) + 1;
        return out;
    }

    function resolveConflictKeepServer(itemId) {
        var conf = conflictOf(itemId);
        if (!conf) return;
        clearConflict(itemId);
        var idx = -1;
        for (var i = 0; i < S.items.length; i++) if (S.items[i].id === itemId) idx = i;
        if (conf.serverDeleted || !conf.server) {
            if (idx >= 0) S.items.splice(idx, 1);
            baseSet(itemId, null);
        } else if (idx >= 0) {
            S.items[idx] = conf.server;
            baseSet(itemId, conf.server);
        } else {
            S.items.push(conf.server);
            baseSet(itemId, conf.server);
        }
        save();
        render();
        toast(lang() === 'en' ? 'Kept the other phone\'s version' : 'خلّينا نسخة الجهاز التاني');
    }

    function resolveConflictAdopt(itemId, choices) {
        var conf = conflictOf(itemId);
        if (!conf) return;
        var merged = mergePayload(conf, choices);
        var idx = -1;
        for (var i = 0; i < S.items.length; i++) if (S.items[i].id === itemId) idx = i;
        if (idx >= 0) S.items[idx] = merged;
        else S.items.push(merged);
        clearConflict(itemId);
        baseSet(itemId, conf.server || {});
        save();
        enqueue({
            id: newOpId(), entity: 'item', entityId: itemId, type: 'upsert', ts: Date.now(),
            baseV: Number((conf.server || {}).v) || 0, base: conf.server || null,
            payload: cleanPayload(merged), attempts: 0, status: 'pending'
        });
        render();
        toast(lang() === 'en' ? 'Saved your version on top of theirs' : 'اتحفظت نسختك فوق نسختهم');
    }

    function openConflictSheet(itemId) {
        var conf = conflictOf(itemId);
        if (!conf) return;
        var en = lang() === 'en';
        openSheet(en ? 'Two edits on the same item' : 'تعديلين على نفس البند', function (sheet, close) {
            sheet.appendChild(h('p', 'muted', en
                ? 'This item changed on the other phone after you opened it. Nothing was overwritten. Pick what stays.'
                : 'البند ده اتغيّر من الجهاز التاني بعد ما فتحته. مفيش حاجة اتكتبت فوق حاجة. اختار اللي يفضل.'));
            if (conf.serverDeleted) {
                sheet.appendChild(h('p', '', en ? 'The other phone deleted this item.' : 'الجهاز التاني حذف البند ده.'));
            }
            var rows = fieldDiff(conf.base, conf.mine, conf.server);
            var choices = {};
            rows.forEach(function (r) {
                var box = h('div', 'card stack');
                box.appendChild(h('b', '', (CONFLICT_LABELS[r.key] || r.key)));
                var line = h('div', 'kv');
                line.textContent = (en ? 'Theirs: ' : 'نسختهم: ') + valText(r.server) + '  ·  ' + (en ? 'Yours: ' : 'نسختك: ') + valText(r.mine);
                box.appendChild(line);
                if (r.both) {
                    var row = h('div', 'row row-wrap');
                    [['server', en ? 'Keep theirs' : 'خلّي نسختهم'], ['mine', en ? 'Keep mine' : 'خلّي نسختي']].forEach(function (pair) {
                        var b = h('button', 'btn btn-sm' + (pair[0] === 'server' ? '' : ' btn-soft'), pair[1]);
                        b.type = 'button';
                        choices[r.key] = 'server';
                        b.addEventListener('click', function () {
                            choices[r.key] = pair[0];
                            var sib = row.querySelectorAll('button');
                            for (var i = 0; i < sib.length; i++) sib[i].className = 'btn btn-sm' + (sib[i] === b ? '' : ' btn-soft');
                        });
                        row.appendChild(b);
                    });
                    box.appendChild(row);
                } else {
                    box.appendChild(h('div', 'tiny', r.mineChanged
                        ? (en ? 'Only you changed this one.' : 'إنت اللي غيّرت ده بس.')
                        : (en ? 'Only they changed this one.' : 'هم اللي غيّروا ده بس.')));
                }
                sheet.appendChild(box);
            });
            if (!rows.length) {
                sheet.appendChild(h('p', 'muted', en ? 'No field differences to show.' : 'مفيش فروق ظاهرة بين النسختين.'));
            }
            var acts = h('div', 'stack');
            var keepTheirs = h('button', 'btn btn-soft btn-wide', en ? 'Keep the other phone\'s version' : 'خلّي نسخة الجهاز التاني');
            keepTheirs.type = 'button';
            keepTheirs.addEventListener('click', function () { resolveConflictKeepServer(itemId); close(); });
            acts.appendChild(keepTheirs);
            var adopt = h('button', 'btn btn-wide', en ? 'Save my version on top' : 'احفظ نسختي فوق نسختهم');
            adopt.type = 'button';
            adopt.addEventListener('click', function () { resolveConflictAdopt(itemId, choices); close(); });
            acts.appendChild(adopt);
            sheet.appendChild(acts);
            sheet.appendChild(h('div', 'tiny', en
                ? 'Money and quantity are never merged automatically: they stay as the other phone has them unless you pick yours above.'
                : 'السعر والعدد ما بيتدمجوش لوحدهم أبدًا: بيفضلوا زي ما هما على الجهاز التاني إلا لو اخترت نسختك فوق.'));
        });
    }
    function valText(v) {
        if (v === undefined || v === null || v === '') return '—';
        if (typeof v === 'object') {
            if (v.until || v.years || v.place) return [v.years ? v.years + ' سنة' : '', v.until || '', v.place || ''].filter(Boolean).join(' · ');
            if (v.grams) return v.grams + ' جم' + (v.karat ? ' · عيار ' + v.karat : '');
            return JSON.stringify(v);
        }
        if (typeof v === 'boolean') return v ? 'أيوه' : 'لأ';
        return String(v);
    }

    /* الاتصال المباشر: أي تعديل عند الطرف التاني يظهر على طول.
       ولو الاتصال قطع، السحب الدوري والرجوع للصفحة بيمسكوا الفرق. */
    function syncSubscribe() {
        if (!LINK.id || LINK.ws) return;
        try {
            var host = SUPABASE_URL.replace(/^https?:\/\//, '');
            var url = 'wss://' + host + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SUPABASE_KEY) + '&vsn=1.0.0';
            var ws = new WebSocket(url);
            LINK.ws = ws;
            var sess = getSession() || {};
            ws.onopen = function () {
                try {
                    ws.send(JSON.stringify({
                        topic: 'realtime:lina-items-' + LINK.id,
                        event: 'phx_join',
                        payload: {
                            access_token: sess.token || '',
                            config: {
                                postgres_changes: [
                                    { event: '*', schema: 'public', table: 'lina_items', filter: 'link_id=eq.' + LINK.id }
                                ]
                            }
                        },
                        ref: '1'
                    }));
                    LINK.hb = setInterval(function () {
                        try { ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: 'hb' })); } catch (e) {}
                    }, 25000);
                } catch (e) {}
            };
            ws.onmessage = function (ev) {
                var msg = null;
                try { msg = JSON.parse(ev.data); } catch (e) { return; }
                var p = msg && msg.payload;
                if (p && (p.record || p.eventType || msg.event === 'postgres_changes')) syncPull();
            };
            ws.onclose = function () { cleanup(); };
            ws.onerror = function () { cleanup(); };
            function cleanup() {
                if (LINK.hb) { clearInterval(LINK.hb); LINK.hb = null; }
                LINK.ws = null;
            }
        } catch (e) { LINK.ws = null; }
    }

    /* إنشاء صف الربط: صاحب الكود بيكتبه، والشريك بيدخله بعد كده */
    function linkCreate(code, name) {
        var headers = linkHeaders();
        var sess = getSession();
        if (!headers || !sess) return Promise.resolve(null);
        return fetch(SUPABASE_URL + '/rest/v1/lina_links', {
            method: 'POST',
            headers: Object.assign({ 'Prefer': 'return=representation' }, headers),
            body: JSON.stringify([{ owner_id: sess.userId, code: String(code).toUpperCase(), owner_name: name || '' }])
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
            var row = Array.isArray(rows) ? rows[0] : rows;
            if (row && row.id) { LINK.id = row.id; return row; }
            return null;
        }).catch(function () { return null; });
    }

    /* قفل واحد لإنشاء صف الربط: مين ما يبدأ الأول، التاني يستنى ويقرا بدل ما يعمل صف تاني */
    var linkGatePromise = null;
    function linkGate(task) {
        if (linkGatePromise) return linkGatePromise.then(function () { return task(); });
        var p = task();
        linkGatePromise = p;
        var clear = function () { if (linkGatePromise === p) linkGatePromise = null; };
        p.then(clear, clear);
        return p;
    }

    /* بنقرا صف الربط بتاع المستخدم من السيرفر */
    function readMyLink() {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve(null);
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_my_link', { method: 'POST', headers: headers, body: '{}' })
            .then(function (r) { return r.ok ? r.text() : null; })
            .then(function (t) {
                if (!t) return null;
                var v = null;
                try { v = t ? JSON.parse(t) : null; } catch (e) { v = null; }
                var id = typeof v === 'string' ? v : (Array.isArray(v) ? v[0] : v);
                return (typeof id === 'string' && id) ? id : null;
            }).catch(function () { return null; });
    }

    /* حساب لوحده: بنعمل له صف ربط خاص بيه، عشان قايمته تتزامن على السيرفر زي أي حساب مربوط.
       بنعيد القراءة الأول، عشان لو الدعوة عملت صف في نفس اللحظة ما نعملش صف تاني. */
    function ensureSoloLink() {
        if (!getSession() || LINK.creating) return Promise.resolve(null);
        LINK.creating = true;
        return linkGate(function () {
            return readMyLink().then(function (id) {
                if (id) { LINK.id = id; return id; }
                return linkCreate(makeCode(), (S.profile && S.profile.name) || '').then(function (row) {
                    return row && row.id ? row.id : null;
                });
            });
        }).then(function (id) { LINK.creating = false; return id; })
          .catch(function () { LINK.creating = false; return null; });
    }

    /* كود الدعوة: لو المستخدم عنده صف ربط بالفعل بنحدّثه بدل ما نعمل صف تاني */
    function linkInvite(code, name) {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve(null);
        return linkGate(function () {
            return readMyLink().then(function (cur) {
                if (cur) LINK.id = cur;
                return linkInviteStep(code, name, headers);
            });
        });
    }

    function linkInviteStep(code, name, headers) {
        if (!LINK.id) return linkCreate(code, name);
        return fetch(SUPABASE_URL + '/rest/v1/lina_links?id=eq.' + LINK.id, {
            method: 'PATCH',
            headers: Object.assign({ Prefer: 'return=representation' }, headers),
            body: JSON.stringify({ code: String(code).toUpperCase(), owner_name: name || '' })
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
            var row = Array.isArray(rows) ? rows[0] : rows;
            if (row && row.id) return row;
            /* لو التحديث فشل، بنقرا الصف الموجود بدل ما نعمل صف تاني */
            return fetch(SUPABASE_URL + '/rest/v1/lina_links?select=id,owner_id,partner_id&id=eq.' + LINK.id, { headers: headers })
                .then(function (r2) { return r2.ok ? r2.json() : null; })
                .then(function (rows2) {
                    var found = Array.isArray(rows2) ? rows2[0] : rows2;
                    return found && found.id ? found : linkCreate(code, name);
                });
        }).catch(function () { return null; });
    }

    /* الشريك بيدخل الكود، والدالة على السيرفر بتربط الحسابين */
    function linkJoin(code, name) {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve({ ok: false, error: 'no-session' });
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_join_with_code', {
            method: 'POST', headers: headers,
            body: JSON.stringify({ p_code: String(code).toUpperCase(), p_name: name || '' })
        }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: 'network' }; });
    }

    /* تحديث حالة الربط في بيانات الحساب: مين بقى مربوط ومين لسه */
    /* فك الربط: بيتمسح من السيرفر، والطرف التاني بيحس بيه في المزامنة اللي بعدها */
    function linkUnlink() {
        var headers = linkHeaders();
        if (!headers) return Promise.resolve({ ok: false });
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_unlink', {
            method: 'POST', headers: headers, body: '{}'
        }).then(function (r) { return r.ok ? r.json() : { ok: false }; }).catch(function () { return { ok: false }; });
    }

    function syncLinkInfo() {
        var headers = linkHeaders();
        if (!headers || !LINK.id) return Promise.resolve(false);
        return fetch(SUPABASE_URL + '/rest/v1/lina_links?id=eq.' + LINK.id + '&select=owner_id,owner_name,partner_id,partner_name,linked_at', {
            headers: headers
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (rows) {
            var row = rows && rows[0];
            if (!row) {
                /* الربط اتشال من الطرف التاني: بنفضّي بيانات الشريك هنا كمان */
                LINK.id = '';
                clearPartnerLocal();
                return false;
            }
            var sess = getSession() || {};
            var iAmOwner = row.owner_id === sess.userId;
            var otherName = iAmOwner ? row.partner_name : row.owner_name;
            var linked = !!(row.partner_id && row.linked_at);
            var changed = false;
            if (linked && otherName && S.profile.partnerLinkedWith !== otherName) {
                S.profile.partnerLinkedWith = otherName;
                changed = true;
            }
            if (!linked) {
                if (S.profile.partnerLinkedWith) { S.profile.partnerLinkedWith = ''; changed = true; }
                if (S.profile.partnerFrom && !S.profile.partnerName) { S.profile.partnerFrom = null; changed = true; }
            }
            if (changed) {
                try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) {}
                render();
            }
            return linked;
        }).catch(function () { return false; });
    }

    function syncStart() {
        if (!getSession()) return;
        syncLinkId().then(function (id) {
            if (!id) { if (LINK.checked) { try { clearPartnerLocal(); } catch (e) {} } return; }
            syncLinkInfo();
            syncPull().then(function () { queueUnsyncedInserts(); });
            kickSync(0);
            syncSubscribe();
            if (!LINK.timer) {
                LINK.timer = setInterval(function () {
                    if (document.visibilityState === 'visible') syncPull();
                }, 60000);
            }
        });
    }

    document.addEventListener('visibilitychange', function () {
        if (document.visibilityState === 'visible') syncStart();
    });
    window.addEventListener('online', function () { syncStart(); kickSync(0); });

    var shareTimer = null, shareBusy = false;

    function pushShare() {
        var headers = authHeaders();
        if (!headers) return Promise.reject(new Error('no-account'));
        var payload = sharePayload();
        var who = (S.profile && S.profile.name) || '';
        var title = who
            ? who + ' — ' + (lang() === 'en' ? 'wedding list' : 'قايمة الجهاز')
            : (lang() === 'en' ? 'Wedding list' : 'قايمة الجهاز');
        return fetch(SUPABASE_URL + '/rest/v1/rpc/lina_share_push', {
            method: 'POST',
            headers: headers,
            body: JSON.stringify({ p_title: title, p_payload: payload })
        }).then(function (r) {
            return r.text().then(function (txt) {
                if (!r.ok) throw new Error(txt || ('http ' + r.status));
                var tok = null;
                try { tok = JSON.parse(txt); } catch (e) { tok = txt; }
                if (typeof tok !== 'string' || !tok) throw new Error('bad-token');
                tok = tok.replace(/"/g, '').trim();
                S.settings.shareToken = tok;
                try { localStorage.setItem(bucketKey(), JSON.stringify(S)); } catch (e) { /* ignore */ }
                return tok;
            });
        });
    }

    /* أي تعديل في القايمة بيحدّث اللينك لوحده، بعد شوية ومن غير زحمة */
    function scheduleShareSync() {
        if (shareBusy || shareTimer) return;
        if (!shareToken() || !getSession()) return;
        shareTimer = setTimeout(function () {
            shareTimer = null;
            if (!shareToken() || !getSession()) return;
            shareBusy = true;
            pushShare().catch(function () {}).then(function () { shareBusy = false; });
        }, 5000);
    }

    /* الصفحة اللي بتفتح للي معاه اللينك: قراءة بس، من غير أي تعديل */
    function renderSharedPage(token) {
        document.documentElement.setAttribute('data-theme', 'light');
        document.body.classList.add('share-page');
        var app = document.getElementById('app');
        if (!app) return;
        app.innerHTML = '';
        var wrap = h('div', 'share-wrap');
        var head = h('div', 'share-head');
        var logo = h('img', 'share-logo');
        logo.src = './icons/icon-192.png';
        logo.alt = 'Lina';
        head.appendChild(logo);
        var hb = h('div');
        hb.appendChild(h('div', 'share-brand', 'Lina'));
        hb.appendChild(h('div', 'share-brand-sub', 'قايمة تجهيز الجواز'));
        head.appendChild(hb);
        head.appendChild(h('div', 'spacer'));
        var badge = h('span', 'share-ro', 'قراءة فقط');
        head.appendChild(badge);
        wrap.appendChild(head);
        var body = h('div', 'share-body');
        body.appendChild(h('div', 'share-loading', 'بنجهّب القايمة…'));
        wrap.appendChild(body);
        app.appendChild(wrap);

        fetch(SUPABASE_URL + '/rest/v1/rpc/lina_share_read', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify({ p_token: token })
        }).then(function (r) { return r.json(); }).then(function (rows) {
            var row = rows && rows[0] ? rows[0] : null;
            if (!row || !row.payload) { fail(); return; }
            paint(row.payload, row.updated_at);
        }).catch(fail);

        function fail() {
            body.innerHTML = '';
            body.appendChild(h('div', 'share-err', 'اللينك ده مش شغال، أو صاحبه قفله.'));
        }

        function paint(data, updatedAt) {
            var L = data.lang === 'en' ? 'en' : 'ar';
            var T = function (ar, en2) { return L === 'en' ? en2 : ar; };
            document.documentElement.setAttribute('lang', L);
            document.documentElement.setAttribute('dir', L === 'ar' ? 'rtl' : 'ltr');
            badge.textContent = T('قراءة فقط', 'View only');
            var sub = head.querySelector('.share-brand-sub');
            if (sub) sub.textContent = T('قايمة تجهيز الجواز', 'Wedding prep list');
            body.innerHTML = '';

            var items = data.items || [];
            var done = items.filter(function (i) { return i.d; }).length;
            var mny = function (n) { return (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 }); };
            var cur = L === 'en' ? 'EGP' : 'ج.م';

            body.appendChild(h('div', 'share-title', data.name
                ? (T('قايمة جهاز ', 'Wedding list: ') + data.name)
                : T('قايمة الجهاز', 'Wedding list')));

            var when = new Date(updatedAt || data.updated || Date.now());
            var loc = L === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn';
            body.appendChild(h('div', 'share-meta', T('آخر تحديث: ', 'Updated: ')
                + when.toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' })
                + ' · ' + when.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' })));

            var stats = h('div', 'share-stats');
            [[mny(data.total) + ' ' + cur, T('إجمالي القايمة', 'List total')],
             [mny(data.paid) + ' ' + cur, T('اتدفع', 'Paid')],
             [mny(data.available != null ? data.available : data.left) + ' ' + cur, T('المتاح للشراء', 'Available to buy')]].forEach(function (s2) {
                var box = h('div', 'share-stat');
                box.appendChild(h('b', '', s2[0]));
                box.appendChild(h('span', '', s2[1]));
                stats.appendChild(box);
            });
            body.appendChild(stats);

            var prog = h('div', 'share-prog');
            var pr = h('div', 'row');
            pr.appendChild(h('b', '', T('اتجاب ' + done + ' من ' + items.length, done + ' of ' + items.length + ' bought')));
            pr.appendChild(h('div', 'spacer'));
            pr.appendChild(h('span', 'tiny', T('ناقص ' + (items.length - done), (items.length - done) + ' left')));
            prog.appendChild(pr);
            var bar = h('div', 'progress');
            var fill = h('i');
            fill.style.width = (items.length ? Math.round(done / items.length * 100) : 0) + '%';
            bar.appendChild(fill);
            prog.appendChild(bar);
            body.appendChild(prog);

            (data.cats || []).forEach(function (c) {
                var g = items.filter(function (i) { return i.c === c.id; });
                if (!g.length) return;
                body.appendChild(h('div', 'share-sec', L === 'en' ? c.en : c.ar));
                g.forEach(function (it) {
                    var row = h('div', 'share-row' + (it.d ? ' is-done' : ''));
                    var nm = h('span', 'nm', it.n + (it.b ? ' · ' + it.b : ''));
                    nm.setAttribute('dir', 'auto');
                    row.appendChild(nm);
                    var q = Number(it.q) || 1;
                    var line = (Number(it.p) || 0) * q;
                    row.appendChild(h('span', 'pr', (q > 1 ? '×' + q : '') + (line ? (q > 1 ? ' · ' : '') + mny(line) + ' ' + cur : '')));
                    if (it.d) row.appendChild(h('span', 'ok', T('جيبناه خلاص', 'Bought')));
                    body.appendChild(row);
                });
            });

            body.appendChild(h('div', 'share-foot', T(
                'اللينك ده للقراءة بس. اللي بيفتحه بيشوف القايمة وما يقدرش يعدّل فيها.',
                'This link is view-only. Whoever opens it can read the list and cannot change it.')));
            body.appendChild(h('div', 'share-foot', T(
                'تصميم وتطوير: BSVI Technology', 'Design and development: BSVI Technology')));
            window.scrollTo(0, 0);
        }
    }

    /* ---------------- doc (منقولات) ---------------- */

    /* الصور بتتحفظ وبتعيد الرسم؛ بناخد اللي المستخدم كاتبه في خانات القايمة
       الأول عشان مايتلاشاش لما يرفع صورة بعد ما يكتب. */
    var docCollectHook = null;

    function idPhotoField(labelText, key, p, onPhoto) {
        var wrap = h('div', 'field');
        wrap.style.flex = '1 1 150px';
        wrap.style.minWidth = '0';
        wrap.appendChild(h('div', 'label', labelText));
        var holder = h('div', 'row row-wrap id-photo-row');
        if (p[key]) {
            var img = h('img', 'idthumb');
            img.src = p[key];
            img.alt = labelText;
            holder.appendChild(img);
        }
        var cam = h('button', 'btn btn-soft btn-sm', t('docCamera'));
        cam.type = 'button';
        var pick = h('button', 'btn btn-ghost btn-sm', t('docUpload'));
        pick.type = 'button';
        var input = h('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.style.display = 'none';
        input.addEventListener('change', function () {
            var f = input.files && input.files[0];
            if (!f) return;
            shrinkImage(f, function (dataUrl) {
                if (typeof docCollectHook === 'function') { try { docCollectHook(); } catch (e) { /* ignore */ } }
                p[key] = dataUrl;
                save();
                render();
                if (typeof onPhoto === 'function') { try { onPhoto(key, dataUrl); } catch (e) { /* ignore */ } }
            });
        });
        cam.addEventListener('click', function () { input.setAttribute('capture', 'environment'); input.click(); });
        pick.addEventListener('click', function () { input.removeAttribute('capture'); input.click(); });
        holder.appendChild(cam);
        holder.appendChild(pick);
        holder.appendChild(input);
        wrap.appendChild(holder);
        return wrap;
    }

    function shrinkImage(file, done) {
        var reader = new FileReader();
        reader.onload = function () {
            var img = new Image();
            img.onload = function () {
                var max = 900;
                var scale = Math.min(1, max / Math.max(img.width, img.height));
                var c = document.createElement('canvas');
                c.width = Math.round(img.width * scale);
                c.height = Math.round(img.height * scale);
                c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
                done(c.toDataURL('image/jpeg', 0.8));
            };
            img.onerror = function () { done(String(reader.result)); };
            img.src = String(reader.result);
        };
        reader.readAsDataURL(file);
    }

    /* ---------------- deed (منقولات) — من النموذج المعتمد ---------------- */

    var DEED_GROUPS = [
        { id: 'issue', ar: 'بيانات تحرير القائمة', en: 'Execution details' },
        { id: 'husband', ar: 'بيانات الزوج', en: 'Husband' },
        { id: 'wife', ar: 'بيانات الزوجة', en: 'Wife' },
        { id: 'marriage', ar: 'بيانات الزواج', en: 'Marriage' },
        { id: 'home', ar: 'محل الإقامة والتسليم', en: 'Address & delivery' },
        { id: 'witness', ar: 'الشهود', en: 'Witnesses' }
    ];

    function deedData() { return window.LINA_DEED || null; }

    function deedValues() {
        if (!S.profile.deed) S.profile.deed = {};
        return S.profile.deed;
    }

    function fillClause(text, values) {
        return String(text || '').replace(/\{\{(\w+)\}\}/g, function (m, key) {
            var v = values[key];
            if (v == null || v === '') return '................';
            return v;
        });
    }

    function todayISO() {
        var d = new Date();
        var p = function (n) { return (n < 10 ? '0' : '') + n; };
        return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
    }

    routes['share'] = function (root) {
        var en = lang() === 'en';
        root.appendChild(h('h1', '', en ? 'Share the list' : 'شارك القايمة'));

        var intro = h('div', 'card stack');
        intro.appendChild(h('p', 'muted', en
            ? 'One link shows your list to whoever you send it to. They read it only: no editing, and no invoices, phone numbers or ID photos.'
            : 'لينك واحد بيوري قايمتك للي انت بعتهوله. بيقراها بس: مفيش تعديل، ومفيش فواتير ولا أرقام ولا صور بطايق.'));
        root.appendChild(intro);

        if (!getSession()) {
            var need = h('div', 'card stack');
            need.appendChild(h('b', '', en ? 'This needs an account' : 'ده محتاج حساب'));
            need.appendChild(h('p', 'muted', en
                ? 'The link lives on your account, so it keeps working when you close the app or change your phone.'
                : 'اللينك مربوط بحسابك، عشان يفضل شغال لو قفلت التطبيق أو غيّرت الموبايل.'));
            var goAcc = h('button', 'btn btn-sm', en ? 'Go to my account' : 'روح لحسابي');
            goAcc.type = 'button';
            goAcc.addEventListener('click', function () { go('#/settings'); });
            need.appendChild(goAcc);
            root.appendChild(need);
            return;
        }

        var card = h('div', 'card stack');
        var state = h('div', 'tiny', en ? 'No link yet.' : 'لسه مفيش لينك.');
        card.appendChild(state);

        var linkBox = h('div', 'stack');
        linkBox.style.display = 'none';
        card.appendChild(linkBox);

        var input = h('input', 'input');
        input.type = 'text';
        input.readOnly = true;
        input.dir = 'ltr';
        input.style.fontSize = '12.5px';
        linkBox.appendChild(input);

        var rowA = h('div', 'row row-wrap');
        var copyBtn = h('button', 'btn btn-sm', en ? 'Copy link' : 'انسخ اللينك');
        copyBtn.type = 'button';
        var waBtn = h('button', 'btn btn-soft btn-sm', en ? 'Send on WhatsApp' : 'ابعت على واتساب');
        waBtn.type = 'button';
        rowA.appendChild(copyBtn);
        rowA.appendChild(waBtn);
        linkBox.appendChild(rowA);

        var rowB = h('div', 'row row-wrap');
        var refreshBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Update the data' : 'حدّث البيانات');
        refreshBtn.type = 'button';
        var revokeBtn = h('button', 'btn btn-ghost btn-sm', en ? 'Turn the link off' : 'الغي اللينك');
        revokeBtn.type = 'button';
        rowB.appendChild(refreshBtn);
        rowB.appendChild(revokeBtn);
        linkBox.appendChild(rowB);

        linkBox.appendChild(h('div', 'tiny', en
            ? 'Anyone with this link can open the list, so only send it to people you trust.'
            : 'أي حد معاه اللينك بيفتح القايمة، فابعته لناس بتثق فيهم بس.'));

        var meta = h('div', 'tiny', '');
        linkBox.appendChild(meta);

        var makeBtn = h('button', 'btn btn-wide', en ? 'Make a share link' : 'اعمل لينك مشاركة');
        makeBtn.type = 'button';
        card.appendChild(makeBtn);
        root.appendChild(card);

        function showLink(tok) {
            input.value = shareLink(tok);
            linkBox.style.display = '';
            makeBtn.style.display = 'none';
            state.style.display = 'none';
        }

        copyBtn.addEventListener('click', function () {
            var done = function () { toast(en ? 'Link copied' : 'اللينك اتنسخ'); };
            var manual = function () { toast(en ? 'Copy it by hand' : 'انسخه بإيدك'); };
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(input.value).then(done).catch(function () {
                    input.select();
                    try { document.execCommand('copy'); done(); } catch (e) { manual(); }
                });
            } else {
                input.select();
                try { document.execCommand('copy'); done(); } catch (e) { manual(); }
            }
        });

        waBtn.addEventListener('click', function () {
            var msg = en ? 'Our wedding list: ' : 'دي قايمة الجهاز: ';
            window.open('https://wa.me/?text=' + encodeURIComponent(msg + input.value), '_blank');
        });

        refreshBtn.addEventListener('click', function () {
            refreshBtn.disabled = true;
            pushShare().then(function (tok) {
                showLink(tok);
                meta.textContent = en ? 'Updated just now' : 'اتحدّث دلوقتي';
                toast(en ? 'Link updated' : 'اللينك اتحدّث');
            }).catch(function () {
                toast(en ? 'Could not update. Check your connection.' : 'معرفناش نحدّث. بص على النت.');
            }).then(function () { refreshBtn.disabled = false; });
        });

        revokeBtn.addEventListener('click', function () {
            if (!confirm(en
                ? 'Turn the link off? Anyone you sent it to will not be able to open it.'
                : 'تقفل اللينك؟ اللي بعتّهوله مش هيقدر يفتحه.')) return;
            var headers = authHeaders();
            if (!headers) return;
            fetch(SUPABASE_URL + '/rest/v1/rpc/lina_share_revoke', {
                method: 'POST',
                headers: headers,
                body: JSON.stringify({ p_token: shareToken() })
            }).then(function (r) {
                if (!r.ok) throw new Error('bad');
                S.settings.shareToken = '';
                save();
                input.value = '';
                linkBox.style.display = 'none';
                makeBtn.style.display = '';
                state.style.display = '';
                state.textContent = en ? 'The link is off.' : 'اللينك اتقفل.';
                toast(en ? 'The link is off' : 'اللينك اتقفل');
            }).catch(function () {
                toast(en ? 'Could not turn it off' : 'معرفناش نقفله');
            });
        });

        makeBtn.addEventListener('click', function () {
            makeBtn.disabled = true;
            state.textContent = en ? 'Working…' : 'بنجهّز…';
            pushShare().then(function (tok) {
                showLink(tok);
                toast(en ? 'Link ready' : 'اللينك جاهز');
            }).catch(function () {
                state.textContent = en ? 'Something went wrong. Try again.' : 'حصلت مشكلة. جرّب تاني.';
                toast(en ? 'Could not make the link' : 'معرفناش نعمل اللينك');
            }).then(function () { makeBtn.disabled = false; });
        });

        var existing = shareToken();
        if (existing) {
            showLink(existing);
            pushShare().then(function (tok) {
                showLink(tok);
                meta.textContent = en ? 'Updated just now' : 'اتحدّث دلوقتي';
            }).catch(function () {});
        }
    };

    routes['doc'] = function (root) {
        var en = lang() === 'en';
        var data = deedData();
        if (!data) {
            root.appendChild(h('div', 'card', 'النموذج لسه مش محمّل.'));
            return;
        }
        var values = deedValues();
        if (!values.issue_date) values.issue_date = todayISO();
        if (!values.husband_full_name && S.profile.name) values.husband_full_name = S.profile.fullName || S.profile.name;
        if (!values.husband_phone && S.profile.phone) values.husband_phone = S.profile.phone;
        if (!values.husband_national_id && S.profile.idNumber) values.husband_national_id = S.profile.idNumber;

        root.appendChild(h('h1', '', t('docTitle')));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Fill the deed details once; the list items and the totals come from your list automatically.'
            : 'املأ بيانات القائمة مرة واحدة، والبنود والإجمالي بييجوا من القايمة أوتوماتيك.'));

        /* صور البطاقات مالهاش حقول نص هنا: مكانها الوحيد كارت «صور البطاقات» تحت، واللي بيغذي الوثيقة والـPDF */
        var requiredFields = data.app_fields.filter(function (f) { return f.required && f.type !== 'image'; });
        var missing = requiredFields.filter(function (f) { return !String(values[f.key] || '').trim(); });
        var readyCard = h('div', 'card stack');
        readyCard.appendChild(h('h2', '', lang() === 'en' ? 'Readiness check' : 'فحص الجاهزية'));

        function jumpTo(key) {
            var target = document.querySelector('input[data-key="' + key + '"]');
            if (!target) return;
            var box = target.closest('.card') || target;
            box.scrollIntoView({ block: 'center' });
            target.focus();
        }

        var phoneVal = String(values.husband_phone || '').replace(/[\s\-()]/g, '');
        var phoneOk = /^01[0-9]{9}$/.test(phoneVal);
        var itemCount = (S.items || []).filter(inDeed).length;
        var gid = !!(S.profile && S.profile.groomId);
        var bid = !!(S.profile && S.profile.brideId);
        var w1 = String(values.witness_1_name || '').trim();
        var w2 = String(values.witness_2_name || '').trim();
        var checks = [
            {
                ok: !missing.length,
                label: en ? 'Required fields' : 'البيانات المطلوبة',
                detail: missing.length
                    ? (en ? missing.length + ' of ' + requiredFields.length + ' still missing' : 'ناقص ' + missing.length + ' من ' + requiredFields.length)
                    : (en ? 'all filled' : 'كلها مكتملة'),
                fix: missing.length ? function () { jumpTo(missing[0].key); } : null,
                fixLabel: en ? 'Fill' : 'كمّل'
            },
            {
                ok: itemCount > 0,
                label: en ? 'The list has items' : 'القايمة فيها بنود',
                detail: itemCount ? itemsCount(itemCount) : (en ? 'empty' : 'فاضية'),
                fix: itemCount ? null : function () { go('#/list'); },
                fixLabel: en ? 'Open the list' : 'افتح القايمة'
            },
            {
                ok: gid && bid,
                label: en ? 'Both ID photos' : 'صورتي البطاقة',
                detail: (gid && bid) ? (en ? 'both added' : 'الاتنين مرفوعين')
                    : (en ? (gid ? 'the wife photo is missing' : bid ? 'the husband photo is missing' : 'both missing')
                        : (gid ? 'ناقصة بطاقة الزوجة' : bid ? 'ناقصة بطاقة الزوج' : 'الاتنين ناقصين')),
                fix: (gid && bid) ? null : function () { go('#/settings'); },
                fixLabel: en ? 'Add them' : 'ارفعهم'
            },
            {
                ok: !!(w1 && w2),
                label: en ? 'Two witnesses' : 'الشاهدين',
                detail: (w1 && w2) ? (en ? 'both written' : 'مكتوبين') : (en ? 'names still missing' : 'الأسماء لسه ناقصة'),
                fix: (w1 && w2) ? null : function () { jumpTo(w1 ? 'witness_2_name' : 'witness_1_name'); },
                fixLabel: en ? 'Write' : 'اكتب'
            },
            {
                ok: phoneOk,
                label: en ? 'Mobile number' : 'رقم الموبايل',
                detail: phoneOk ? (en ? 'looks right' : 'شكله مظبوط')
                    : (phoneVal ? (en ? phoneVal.length + ' digits, an Egyptian mobile is 11 starting 01' : phoneVal.length + ' رقم، والمصري 11 رقم ويبدأ بـ 01')
                        : (en ? 'not written yet' : 'لسه مكتوب')),
                fix: phoneOk ? null : function () { jumpTo('husband_phone'); },
                fixLabel: en ? 'Fix' : 'صحّح'
            },
            {
                ok: !!S.deedReviewedSig,
                label: en ? 'Reviewed and saved' : 'راجعت وحفظت',
                detail: S.deedReviewedSig ? (en ? 'saved' : 'محفوظ') : (en ? 'review, save, then download' : 'راجع واحفظ، وبعدين نزّل'),
                fix: S.deedReviewedSig ? null : function () { saveDeed(); },
                fixLabel: en ? 'Save now' : 'احفظ دلوقتي'
            }
        ];
        var notReady = checks.filter(function (c) { return !c.ok; }).length;
        checks.forEach(function (c) {
            var rowC = h('div', 'kv');
            rowC.style.alignItems = 'center';
            rowC.style.padding = '9px 0';
            var left = h('div');
            left.style.display = 'flex';
            left.style.flexDirection = 'column';
            left.style.gap = '1px';
            var mark = h('b', '', c.ok ? '\u2713' : '\u2717');
            mark.style.color = c.ok ? '#2e8b57' : '#c0305f';
            mark.style.marginInlineEnd = '6px';
            var lab = h('span', '', '');
            lab.style.lineHeight = '1.35';
            lab.appendChild(mark);
            lab.appendChild(document.createTextNode(c.label));
            left.appendChild(lab);
            var det = h('div', 'tiny', c.detail);
            det.style.lineHeight = '1.45';
            left.appendChild(det);
            rowC.appendChild(left);
            if (c.fix) {
                var fixBtn = h('button', 'btn btn-ghost btn-sm', c.fixLabel);
                fixBtn.type = 'button';
                fixBtn.addEventListener('click', c.fix);
                rowC.appendChild(fixBtn);
            }
            readyCard.appendChild(rowC);
        });
        if (notReady) {
            readyCard.appendChild(h('p', 'muted', en
                ? notReady + ' thing' + (notReady === 1 ? '' : 's') + ' left before printing.'
                : 'فاضل ' + notReady + ' حاجة قبل ما تطبع.'));
        } else {
            readyCard.appendChild(h('p', 'muted', en
                ? 'Everything is in place. Print two originals with the same serial, and sign every page.'
                : 'كل حاجة تمام. اطبع نسختين أصليتين بنفس رقم القائمة، ووقّع على كل صفحة.'));
        }
        root.appendChild(readyCard);

        var form = h('div', 'stack');
        form.style.margin = '12px 0';

        DEED_GROUPS.forEach(function (group) {
            var fields = data.app_fields.filter(function (f) {
                return f.key.split('_')[0] === group.id && f.required && f.type !== 'image';
            });
            if (!fields.length) return;
            var card = h('div', 'card stack');
            var head = h('div', 'row');
            head.appendChild(h('h2', '', lang() === 'en' ? group.en : group.ar));
            head.appendChild(h('div', 'spacer'));
            var groupMissing = fields.some(function (f) { return !String(values[f.key] || '').trim(); });
            var toggle = h('button', 'btn btn-ghost btn-sm', 'افتح ▾');
            toggle.type = 'button';
            head.appendChild(toggle);
            card.appendChild(head);
            var body = h('div', 'stack');
            var open = group.id === 'issue' || group.id === 'husband' || groupMissing;
            body.style.display = open ? '' : 'none';
            toggle.textContent = open ? 'اقفل ▴' : 'افتح ▾';
            toggle.addEventListener('click', function () {
                body.style.display = body.style.display === 'none' ? '' : 'none';
                toggle.textContent = body.style.display === 'none' ? 'افتح ▾' : 'اقفل ▴';
            });
            fields.forEach(function (f) {
                var input = textInput(lang() === 'en' ? f.label_en : f.label_ar, f.type === 'date' ? 'date' : (f.type === 'number' ? 'number' : 'text'), '');
                input.input.value = values[f.key] || '';
                input.input.dataset.key = f.key;
                if (f.validation) input.input.dataset.rx = f.validation;
                if (f.type === 'date') {
                    var hint = h('div', 'tiny', '');
                    var paint = function () {
                        hint.textContent = input.input.value
                            ? formatDeedDate(input.input.value, false)
                            : (lang() === 'en' ? 'day / month / year' : 'يوم / شهر / سنة');
                    };
                    paint();
                    input.input.addEventListener('change', paint);
                    input.input.addEventListener('input', paint);
                    input.wrap.appendChild(hint);
                }
                body.appendChild(input.wrap);
            });
            card.appendChild(body);
            form.appendChild(card);
        });

        var ids = h('div', 'card stack');
        ids.appendChild(h('h2', '', lang() === 'en' ? 'ID photos' : 'صور البطاقات'));
        var idRow = h('div', 'row row-wrap');
        /* بعد رفع صورة البطاقة: قراءة على الجهاز وتعبئة الاسم والرقم والعنوان، والمستخدم يراجع ويصحح */
        function fillFromIdCard(which, dataUrl) {
            var prefix = which === 'groomId' ? 'husband' : 'wife';
            toast(lang() === 'en' ? 'Reading the ID card…' : 'بقرا صورة البطاقة…');
            ocrIdCard(dataUrl).then(function (res) {
                /* تعبئة أولية بس: مابنكتبش فوق أي حاجة المستخدم كتبها بإيده،
                   ومابنحفظش القايمة ولا بنصدّر حاجة لوحدنا */
                var got = [];
                var kept = [];
                function put(key, val, label) {
                    if (!val) return;
                    if (String(values[key] || '').trim()) { kept.push(label); return; }
                    values[key] = val;
                    got.push(label);
                }
                put(prefix + '_full_name', res.name, lang() === 'en' ? 'name' : 'الاسم');
                put(prefix + '_national_id', res.idNumber, lang() === 'en' ? 'ID number' : 'الرقم القومي');
                put(prefix + '_address', res.address, lang() === 'en' ? 'address' : 'العنوان');
                if (kept.length) {
                    toast((lang() === 'en' ? 'Left what you typed in: ' : 'سبت اللي كتبته في: ') + kept.join('، '));
                }
                if (got.length) {
                    save();
                    render();
                    toast((lang() === 'en' ? 'Filled from the card: ' : 'اتعبت من البطاقة: ') + got.join('، ') +
                        (lang() === 'en' ? '. Check it and correct anything wrong.' : '. راجعها وصحح اللي ناقص.'));
                } else {
                    toast(lang() === 'en'
                        ? 'Could not read the card. Type the data yourself or take a clearer photo.'
                        : 'مقدرناش نقرا البطاقة. اكتب البيانات بنفسك أو صوّرها تاني في نور أحسن.');
                }
            }, function () {
                toast(lang() === 'en' ? 'Could not read the card. Type the data yourself.' : 'مقدرناش نقرا البطاقة. اكتب البيانات بنفسك.');
            });
        }
        idRow.appendChild(idPhotoField(lang() === 'en' ? 'Husband ID' : 'بطاقة الزوج', 'groomId', S.profile, fillFromIdCard));
        idRow.appendChild(idPhotoField(lang() === 'en' ? 'Wife ID' : 'بطاقة الزوجة', 'brideId', S.profile, fillFromIdCard));
        ids.appendChild(idRow);
        ids.appendChild(h('p', 'tiny', lang() === 'en'
            ? 'The PDF of the deed carries both ID card images in its annex, so anyone you send the file to sees them. The photo itself is read on your phone and is not sent anywhere.'
            : 'الـPDF بتاع القايمة فيه صورتي البطاقة في الملحق، فأي حد تبعتله الملف هيشوفهم. الصورة نفسها بتتقرا على تليفونك ومابتتبعتش لأي مكان.'));
        form.appendChild(ids);
        root.appendChild(form);

        var err = h('p', 'error', '');
        root.appendChild(err);

        /* الشكل المطلوب: مراجعة ← حفظ ← تحميل.
           التحميل ممنوع قبل ما القايمة تتراجع وتتحفظ، عشان زرار التحميل ما يبقاش هو خطوة المراجعة. */
        function deedSig() {
            var photos = (S.profile.groomId ? 'g1' : 'g0') + (S.profile.brideId ? 'b1' : 'b0');
            var items = (S.items || []).map(function (it) {
                return it.id + '|' + it.name + '|' + it.price + '|' + it.qty + '|' + (it.paid ? 1 : 0);
            }).join(',');
            return JSON.stringify(values) + '|' + photos + '|' + items + '|' + totals().total;
        }

        function collect() {
            err.textContent = '';
            var bad = null;
            var inputs = document.querySelectorAll('input[data-key]');
            Array.prototype.forEach.call(inputs, function (input) {
                var key = input.dataset.key;
                var rx = input.dataset.rx;
                var val = input.value.trim();
                if (rx && val && !new RegExp(rx).test(val)) {
                    input.classList.add('bad');
                    bad = bad || (lang() === 'en' ? 'Check this field: ' : 'راجع الخانة دي: ') + key;
                    return;
                }
                input.classList.remove('bad');
                values[key] = val;
            });
            if (bad) return bad;
            if (!values.husband_national_id) {
                return lang() === 'en' ? 'National ID is required (14 digits).' : 'اكتب رقم البطاقة (14 رقم).';
            }
            S.profile.idNumber = values.husband_national_id;
            S.profile.fullName = values.husband_full_name || S.profile.fullName;
            return '';
        }

        docCollectHook = collect;

        function saveDeed() {
            var problem = collect();
            if (problem) { err.textContent = problem; toast(problem); return problem; }
            S.deedReviewedSig = deedSig();
            save();
            render();
            toast(t('saved'));
            return '';
        }

        function exportPdfLang(targetLang, btn) {
            var cur = lang();
            if (targetLang === cur) { runExport(btn); return; }
            var problem = collect();
            if (problem) { toast(problem); return; }
            if (S.deedReviewedSig !== deedSig()) {
                toast(cur === 'en' ? 'Save the list first.' : 'احفظ القايمة الأول.');
                return;
            }
            S.settings.lang = targetLang;
            save();
            render();
            setTimeout(function () {
                buildDocPdf().then(function (info) {
                    toast((STR[targetLang] || STR.ar).pdfDone.replace('{n}', info.pages));
                }, function () {
                    toast('مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
                }).then(function () {
                    S.settings.lang = cur;
                    save();
                    render();
                });
            }, 600);
        }

        function runExport(btn) {
            var label = btn.textContent;
            btn.disabled = true;
            btn.textContent = t('preparing');
            buildDocPdf().then(function (info) {
                btn.disabled = false;
                btn.textContent = label;
                toast(t('pdfDone').replace('{n}', info.pages));
            }, function (error) {
                btn.disabled = false;
                btn.textContent = label;
                toast('مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
            });
        }

        function exportNow(btn) {
            var problem = collect();
            if (problem || S.deedReviewedSig !== deedSig()) {
                toast(lang() === 'en'
                    ? 'Review the list and save it first, then download.'
                    : 'راجع القايمة واحفظها الأول، وبعدين نزّل الـPDF.');
                openReview();
                return;
            }
            runExport(btn);
        }

        function openReview() {
            var problem = collect();
            openSheet(lang() === 'en' ? 'Review the list' : 'مراجعة القايمة', function (sheet, close) {
                var body = h('div', 'stack');
                sheet.appendChild(body);

                function paint() {
                    body.innerHTML = '';
                    var tot = totals();
                    var missNow = requiredFields.filter(function (f) { return !String(values[f.key] || '').trim(); });
                    var saved = !problem && S.deedReviewedSig === deedSig();

                    body.appendChild(h('p', 'muted', lang() === 'en'
                        ? 'Check every line, the totals and the two ID photos, then save, then download.'
                        : 'راجع كل سطر والإجمالي وصورتي البطاقة، وبعدين احفظ، وبعد كده نزّل الـPDF.'));

                    var sum = h('div', 'card stack');
                    sum.appendChild(h('h3', '', lang() === 'en' ? 'The numbers' : 'الأرقام'));
                    [
                        [lang() === 'en' ? 'Items' : 'البنود', S.items.length + ' ' + t('items')],
                        [lang() === 'en' ? 'List total' : 'إجمالي القايمة', money(tot.total) + ' ' + cur()],
                        [lang() === 'en' ? 'Paid' : 'اتدفع', money(tot.paid) + ' ' + cur()],
                        [lang() === 'en' ? 'Still to pay' : 'فاضل علينا', money(tot.spentLeft) + ' ' + cur()]
                    ].forEach(function (r) {
                        var kv = h('div', 'kv');
                        kv.appendChild(h('span', '', r[0]));
                        var b = h('b', '', r[1]);
                        b.setAttribute('dir', 'auto');
                        kv.appendChild(b);
                        sum.appendChild(kv);
                    });
                    body.appendChild(sum);

                    var ph = h('div', 'card stack');
                    ph.appendChild(h('h3', '', lang() === 'en' ? 'ID photos' : 'صور البطاقتين'));
                    var prow = h('div', 'row row-wrap');
                    [['groomId', lang() === 'en' ? 'Husband ID' : 'بطاقة الزوج'], ['brideId', lang() === 'en' ? 'Wife ID' : 'بطاقة الزوجة']].forEach(function (pair) {
                        var cell = h('div', 'field');
                        cell.style.flex = '1 1 140px';
                        cell.style.minWidth = '0';
                        cell.appendChild(h('div', 'label', pair[1]));
                        if (S.profile[pair[0]]) {
                            var im = h('img', 'idthumb');
                            im.src = S.profile[pair[0]];
                            im.alt = pair[1];
                            cell.appendChild(im);
                        } else {
                            var none = h('div', 'tiny', lang() === 'en' ? 'Not added yet' : 'لسه ما اترفعتش');
                            none.style.color = '#c0305f';
                            cell.appendChild(none);
                        }
                        prow.appendChild(cell);
                    });
                    ph.appendChild(prow);
                    body.appendChild(ph);

                    var fieldsCard = h('div', 'card stack');
                    fieldsCard.appendChild(h('h3', '', lang() === 'en' ? 'Every line' : 'كل سطر'));
                    if (missNow.length) {
                        var mline = h('p', 'tiny', (lang() === 'en' ? 'Missing ' : 'ناقص ') + missNow.length + (lang() === 'en' ? ' of ' : ' من ') + requiredFields.length);
                        mline.style.color = '#c0305f';
                        fieldsCard.appendChild(mline);
                    } else {
                        fieldsCard.appendChild(h('p', 'tiny', lang() === 'en' ? 'Every required field is filled.' : 'كل الخانات المطلوبة مكتملة.'));
                    }
                    DEED_GROUPS.forEach(function (group) {
                        var gfields = requiredFields.filter(function (f) { return f.key.split('_')[0] === group.id; });
                        if (!gfields.length) return;
                        fieldsCard.appendChild(h('div', 'label', lang() === 'en' ? group.en : group.ar));
                        gfields.forEach(function (f) {
                            var kv = h('div', 'kv');
                            kv.appendChild(h('span', '', lang() === 'en' ? f.label_en : f.label_ar));
                            var v = String(values[f.key] || '').trim();
                            if (v && f.type === 'date') v = formatDeedDate(v, false);
                            var b = h('b', '', v || (lang() === 'en' ? 'missing' : 'ناقص'));
                            b.setAttribute('dir', 'auto');
                            if (!v) b.style.color = '#c0305f';
                            kv.appendChild(b);
                            fieldsCard.appendChild(kv);
                        });
                    });
                    body.appendChild(fieldsCard);

                    if (problem) body.appendChild(h('p', 'error', problem));
                    if (saved) {
                        body.appendChild(h('p', 'tiny', lang() === 'en'
                            ? 'Saved. You can download the PDF now.'
                            : 'اتحفظت. تقدر تنزّل الـPDF دلوقتي.'));
                    }

                    var saveB = h('button', 'btn btn-wide', lang() === 'en' ? 'Save' : 'حفظ');
                    saveB.type = 'button';
                    saveB.addEventListener('click', function () {
                        problem = saveDeed();
                        paint();
                    });
                    body.appendChild(saveB);

                    var dl = h('button', 'btn btn-soft btn-wide', t('downloadPdf'));
                    dl.type = 'button';
                    if (!saved) {
                        dl.disabled = true;
                        dl.style.opacity = '.55';
                    }
                    dl.addEventListener('click', function () {
                        if (S.deedReviewedSig !== deedSig()) {
                            toast(lang() === 'en' ? 'Save the list first.' : 'احفظ القايمة الأول.');
                            return;
                        }
                        runExport(dl);
                    });
                    body.appendChild(dl);

                    var back2 = h('button', 'btn btn-ghost btn-wide', lang() === 'en' ? 'Back to editing' : 'رجوع للتعديل');
                    back2.type = 'button';
                    back2.addEventListener('click', close);
                    body.appendChild(back2);
                }
                paint();
            });
        }

        var saveBtn = h('button', 'btn btn-soft btn-sm', t('save'));
        saveBtn.type = 'button';
        saveBtn.addEventListener('click', function () { saveDeed(); });
        root.appendChild(saveBtn);

        root.appendChild(deedPreview(data, values));

        var bar = h('div', 'doc-bar');
        var barReview = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Review' : 'نراجع');
        barReview.type = 'button';
        barReview.addEventListener('click', function () { openReview(); });
        bar.appendChild(barReview);
        var barSave = h('button', 'btn btn-ghost btn-sm', t('save'));
        barSave.type = 'button';
        barSave.addEventListener('click', function () { saveDeed(); });
        bar.appendChild(barSave);
        var pdfLang = lang();
        var pdfLangSel = h('select', 'select');
        pdfLangSel.style.maxWidth = '104px';
        pdfLangSel.style.flex = '0 0 auto';
        [['ar', lang() === 'en' ? 'Arabic' : 'عربي'], ['en', 'English']].forEach(function (o) {
            var op = h('option', '', o[1]);
            op.value = o[0];
            if (o[0] === pdfLang) op.selected = true;
            pdfLangSel.appendChild(op);
        });
        pdfLangSel.addEventListener('change', function () { pdfLang = pdfLangSel.value; });
        bar.appendChild(pdfLangSel);
        var barPdf = h('button', 'btn btn-sm', lang() === 'en' ? 'PDF' : t('downloadPdf'));
        barPdf.type = 'button';
        barPdf.addEventListener('click', function () { exportPdfLang(pdfLang, barPdf); });
        bar.appendChild(barPdf);
        root.appendChild(bar);
        document.body.classList.add('has-docbar');


        /* هامش آخر الصفحة = ارتفاع الشريط الفعلي + مسافة، بيتحدّث لو الشريط اتغيّر حجمه */
        function syncDocbar() {
            var h = Math.ceil(bar.getBoundingClientRect().height);
            if (h) document.body.style.setProperty('--docbar-h', h + 'px');
        }
        syncDocbar();
        window.__docbarSync = syncDocbar;
        if (!window.__docbarListener) {
            window.__docbarListener = true;
            window.addEventListener('resize', function () { if (window.__docbarSync) window.__docbarSync(); });
        }
    };

    function formatDeedDate(iso, wantDay) {
        if (!iso) return '';
        var d = new Date(iso + 'T00:00:00');
        if (isNaN(d.getTime())) return iso;
        var locale = lang() === 'en' ? 'en-GB' : 'ar-EG-u-nu-latn';
        if (wantDay) return d.toLocaleDateString(locale, { weekday: 'long' });
        return d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    }

    function deedPreview(data, values) {
        var vars = {};
        for (var vk in values) if (Object.prototype.hasOwnProperty.call(values, vk)) vars[vk] = values[vk];
        if (vars.issue_date) {
            vars.issue_date_day = formatDeedDate(vars.issue_date, true);
            vars.issue_date = formatDeedDate(vars.issue_date, false);
        }
        values = vars;
        var doc = h('div', 'doc');
        doc.setAttribute('dir', lang() === 'en' ? 'ltr' : 'rtl');
        doc.appendChild(h('div', 'doc-role', roleOf() === 'bride'
            ? (lang() === 'en' ? "Bride's List" : 'قايمة العروسة')
            : (lang() === 'en' ? "Groom's List" : 'قايمة العريس')));
        doc.appendChild(h('h2', '', lang() === 'en' ? (data.document.title_en || 'List of movables') : (data.document.title_ar || 'قائمة المنقولات')));
        if (!S.deedSerial) {
            S.deedSerial = 'LN-' + todayISO().replace(/-/g, '') + '-' + String(Math.floor(Math.random() * 9000) + 1000);
            save();
        }
        doc.appendChild(h('div', 'doc-sub', (lang() === 'en' ? 'List no. ' : 'رقم القائمة: ') + S.deedSerial + ' · ' + (lang() === 'en' ? 'two originals with the same number, one with each spouse' : 'نسختان أصليتان بنفس الرقم، أصل بيد كل طرف')));
        if (data.document.subtitle_ar || data.document.subtitle_en) {
            doc.appendChild(h('div', 'doc-sub', lang() === 'en' ? (data.document.subtitle_en || '') : (data.document.subtitle_ar || '')));
        }

        data.clauses.filter(function (c) { return c.required; }).forEach(function (clause) {
            var text = lang() === 'en' ? clause.text_en : clause.text_ar;
            var p = h('p');
            p.style.margin = '0 0 8px';
            p.textContent = (lang() === 'en' ? clause.title_en : clause.title_ar) + ': ' + fillClause(text, values);
            doc.appendChild(p);
        });

        /* ملاحظة اختيارية (زي التوثيق): تظهر كملاحظة، مش كبند في الإقرار */
        (data.optional_blocks || []).forEach(function (b) {
            var note = h('p', 'doc-note');
            note.style.margin = '0 0 10px';
            note.style.fontSize = '11px';
            note.style.lineHeight = '1.7';
            note.style.color = '#5c4a52';
            note.style.background = '#fbf3df';
            note.style.border = '1px solid #efe0b8';
            note.style.borderRadius = '8px';
            note.style.padding = '8px 10px';
            note.textContent = (lang() === 'en'
                ? 'Optional note — notarisation is optional: '
                : 'ملاحظة اختيارية — التوثيق اختياري: ')
                + (lang() === 'en' ? b.title_en : b.title_ar) + ' — '
                + fillClause(lang() === 'en' ? b.text_en : b.text_ar, values);
            doc.appendChild(note);
        });

        var cols = data.items_table.printed_columns || [];
        var table = h('table');
        var thead = h('tr');
        cols.forEach(function (c) { thead.appendChild(h('th', '', lang() === 'en' ? c.label_en : c.label_ar)); });
        table.appendChild(thead);
        var otherItems = S.items.filter(function (it) { return it.cat !== 'gold' && inDeed(it); });
        var goldItems = S.items.filter(function (it) { return it.cat === 'gold' && inDeed(it); });
        otherItems.forEach(function (it, index) {
            var tr = h('tr');
            cols.forEach(function (c) {
                var cell = '';
                if (c.key === 'seq') cell = String(index + 1);
                else if (c.key === 'item_line') {
                    var lineTxt = it.name + (it.note ? ' — ' + it.note : '');
                    var wG = it.warranty || {};
                    var wBits = [];
                    var wUntil = wG.until ? String(wG.until).slice(0, 10) : '';
                    var wYears = Number(wG.years) || 0;
                    if (wUntil) wBits.push((lang() === 'en' ? 'warranty to ' : 'ضمان لحد ') + formatDeedDate(wUntil, false));
                    else if (wYears) wBits.push('ضمان ' + wYears + (wYears === 1 ? ' سنة' : ' سنين'));
                    if (wG.place) wBits.push(wG.place);
                    if (wBits.length) lineTxt += ' (' + wBits.join(' · ') + ')';
                    cell = lineTxt;
                }
                else if (c.key === 'qty') cell = String(it.qty || 1);
                else if (c.key === 'unit_price') cell = money(it.price);
                else if (c.key === 'total_price') cell = money((Number(it.price) || 0) * (Number(it.qty) || 1));
                var td = h('td', '', cell);
                td.setAttribute('dir', 'auto');
                tr.appendChild(td);
            });
            table.appendChild(tr);
        });
        doc.appendChild(table);

        if (goldItems.length) {
            doc.appendChild(h('h2', '', lang() === 'en' ? 'Gold' : 'المصوغات'));
            var gTable = h('table');
            var gHead = h('tr');
            [(lang() === 'en' ? 'No.' : 'م'), (lang() === 'en' ? 'Description' : 'البيان'), (lang() === 'en' ? 'Pieces' : 'العدد'), (lang() === 'en' ? 'Karat' : 'العيار'), (lang() === 'en' ? 'Weight (g)' : 'الوزن (جرام)'), (lang() === 'en' ? 'Price' : 'الثمن')].forEach(function (lbl) {
                gHead.appendChild(h('th', '', lbl));
            });
            gTable.appendChild(gHead);
            var goldGrams = 0, goldValue = 0;
            goldItems.forEach(function (it, index) {
                var grams = Number(it.gold && it.gold.grams) || 0;
                var val = (Number(it.price) || 0) * (Number(it.qty) || 1);
                goldGrams += grams;
                goldValue += val;
                var tr = h('tr');
                [String(index + 1), it.name + (it.note ? ' — ' + it.note : ''), String(it.qty || 1), String((it.gold && it.gold.karat) || '—'), grams ? String(grams) : '—', val ? money(val) : '—'].forEach(function (cell) {
                    var td = h('td', '', cell);
                    td.setAttribute('dir', 'auto');
                    tr.appendChild(td);
                });
                gTable.appendChild(tr);
            });
            doc.appendChild(gTable);
            /* الإجمالي: الجرام بيتكتب بس لو فيه وزن متسجّل، عشان القايمة من غير أوزان متطلّعش «0 جرام» */
            var gParts = [];
            if (goldGrams > 0) gParts.push(goldGrams + (lang() === 'en' ? ' g' : ' جرام'));
            if (goldValue) gParts.push(money(goldValue) + ' ' + cur());
            if (gParts.length) {
                var gRow = h('div', 'doc-row');
                gRow.appendChild(h('b', '', (lang() === 'en' ? 'Gold total: ' : 'إجمالي المصوغات: ') + gParts.join(' · ')));
                doc.appendChild(gRow);
            }
        }

        var tot = totals();
        var rowTotal = h('div', 'doc-row');
        rowTotal.appendChild(h('b', '', t('total') + ': ' + money(tot.total) + ' ' + cur()));
        doc.appendChild(rowTotal);
        var rowWords = h('div', 'doc-row');
        rowWords.appendChild(h('span', '', t('totalWords') + ': ' + numberToWords(tot.total)));
        doc.appendChild(rowWords);

        /* ملحق مصغّر لصور البطاقات: إثبات إن البطاقة مرفقة مع القايمة.
           بيظهر بس لو فيه صورة مرفوعة، عشان مايبقاش فيه إطار فاضي. */
        var idCards = [];
        if (S.profile.groomId) idCards.push(['groomId', lang() === 'en' ? 'Husband ID' : 'بطاقة الزوج']);
        if (S.profile.brideId) idCards.push(['brideId', lang() === 'en' ? 'Wife ID' : 'بطاقة الزوجة']);
        if (idCards.length) {
            var annex = h('div', 'doc-ids');
            annex.appendChild(h('div', 'doc-ids-head', lang() === 'en'
                ? 'Annex — attached ID cards'
                : 'ملحق — صور البطاقات المرفقة'));
            var idRowBox = h('div', 'doc-ids-row');
            idCards.forEach(function (pair) {
                var cell = h('div', 'doc-ids-cell');
                var im = h('img', 'doc-ids-img');
                im.src = S.profile[pair[0]];
                im.alt = pair[1];
                cell.appendChild(im);
                cell.appendChild(h('div', 'doc-ids-cap', pair[1]));
                idRowBox.appendChild(cell);
            });
            annex.appendChild(idRowBox);
            doc.appendChild(annex);
        }

        /* سطر توقيع: القيمة في عنصر مستقل باتجاه محايد، عشان الاسم العربي
           مايتلخبطش مع الكلمة اللي قبله في نسخة الإنجليزي */
        function signLine(label, value) {
            var line = h('span');
            line.appendChild(h('span', '', label + ': '));
            var val = h('span', '', value);
            val.setAttribute('dir', 'auto');
            val.style.unicodeBidi = 'isolate';
            line.appendChild(val);
            return line;
        }

        var sign = h('div', 'doc-sign');
        sign.appendChild(signLine(lang() === 'en' ? 'Husband signature' : 'توقيع الزوج', '____________'));
        sign.appendChild(signLine(lang() === 'en' ? 'Wife signature' : 'توقيع الزوجة', '____________'));
        doc.appendChild(sign);
        /* سطر الشاهد: الاسم في عنصر مستقل باتجاه محايد، ورقم البطاقة في عنصر تاني،
           عشان في نسخة الإنجليزي الاسم العربي مايتلخبطش مع «Witness» ولا مع «ID» */
        function witnessLine(label, name, idNo) {
            var line = h('span');
            line.appendChild(h('span', '', label + ': '));
            if (!name) {
                line.appendChild(h('span', '', '____________'));
                return line;
            }
            var nm = h('span', '', name);
            nm.setAttribute('dir', 'auto');
            nm.style.unicodeBidi = 'isolate';
            line.appendChild(nm);
            if (idNo) {
                /* رقم البطاقة في سطر مستقل تحت الاسم، عشان مايتقطعش ولا تلزق النقطة في آخر السطر */
                var idSpan = h('span', '', (lang() === 'en' ? 'ID ' : 'بطاقة ') + idNo);
                idSpan.setAttribute('dir', lang() === 'en' ? 'ltr' : 'rtl');
                idSpan.style.unicodeBidi = 'isolate';
                idSpan.style.display = 'block';
                idSpan.style.marginTop = '2px';
                idSpan.style.fontSize = '0.92em';
                idSpan.style.color = '#5c4a52';
                line.appendChild(idSpan);
            }
            return line;
        }

        var wit = h('div', 'doc-sign');
        wit.appendChild(witnessLine(lang() === 'en' ? 'Witness 1' : 'الشاهد الأول', values.witness_1_name, values.witness_1_national_id));
        wit.appendChild(witnessLine(lang() === 'en' ? 'Witness 2' : 'الشاهد الثاني', values.witness_2_name, values.witness_2_national_id));
        doc.appendChild(wit);
        var deliv = h('div', 'doc-sign');
        deliv.appendChild(signLine(lang() === 'en' ? 'Delivery place' : 'مكان التسليم', values.home_city || '____________'));
        deliv.appendChild(signLine(lang() === 'en' ? 'Delivery date' : 'تاريخ التسليم', values.issue_date ? formatDeedDate(values.issue_date, false) : '____________'));
        doc.appendChild(deliv);
        return doc;
    }

    /* ---------------- numbers to words ---------------- */

    function numberToWords(n) {
        n = Math.round(Number(n) || 0);
        if (lang() === 'en') return wordsEn(n) + ' EGP';
        return wordsArFormal(n);
    }

    /* تفقيط رسمي للمبلغ في ورقة المنقولات (فصحى قانونية) */
    function wordsArFormal(n) {
        n = Math.round(Number(n) || 0);
        if (n === 0) return 'صفر جنيه مصري';
        var ones = ['', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة'];
        var teens = ['عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر'];
        var tens = ['', '', 'عشرون', 'ثلاثون', 'أربعون', 'خمسون', 'ستون', 'سبعون', 'ثمانون', 'تسعون'];
        var hundreds = ['', 'مائة', 'مائتان', 'ثلاثمائة', 'أربعمائة', 'خمسمائة', 'ستمائة', 'سبعمائة', 'ثمانمائة', 'تسعمائة'];

        function under1000(x, construct) {
            var out = [];
            var hd = Math.floor(x / 100), rest = x % 100;
            if (hd) out.push(construct && hd === 2 ? 'مائتا' : hundreds[hd]);
            if (rest >= 10 && rest < 20) out.push(teens[rest - 10]);
            else {
                var tn = Math.floor(rest / 10), on = rest % 10;
                if (on && tn) out.push(ones[on] + ' و' + tens[tn]);
                else if (on) out.push(ones[on]);
                else if (tn) out.push(tens[tn]);
            }
            return out.join(' و');
        }

        function scale(g, one, two, few, many, more) {
            var last = g % 100;
            if (g === 1) return one;
            if (g === 2) return two;
            if (last >= 3 && last <= 10) return under1000(g) + ' ' + few;
            if (last === 1) return under1000(g - 1) + ' و' + one;
            if (last === 2) return under1000(g - 2) + ' و' + two;
            return under1000(g) + ' ' + (more ? many : (few === 'آلاف' ? 'ألف' : few === 'ملايين' ? 'مليون' : few));
        }

        var millions = Math.floor(n / 1000000);
        var thousands = Math.floor((n % 1000000) / 1000);
        var rest = n % 1000;
        var parts = [];
        if (millions) parts.push(scale(millions, 'مليون', 'مليونان', 'ملايين', 'مليوناً', thousands || rest));
        if (thousands) parts.push(scale(thousands, 'ألف', 'ألفان', 'آلاف', 'ألفاً', rest));
        var head = parts.join(' و');

        function tailOf(r) {
            if (r === 1) return 'جنيه مصري واحد';
            if (r === 2) return 'جنيهان';
            if (r >= 3 && r <= 10) return under1000(r, false) + ' جنيهات';
            return under1000(r, true) + ' جنيه مصري';
        }

        if (!head) return tailOf(rest);
        if (!rest) return head + ' جنيه مصري';
        return head + ' و' + tailOf(rest);
    }

    function wordsEn(n) {
        if (n === 0) return 'zero';
        var ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
        var tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
        function under1000(x) {
            var out = [];
            var hd = Math.floor(x / 100), rest = x % 100;
            if (hd) out.push(ones[hd] + ' hundred');
            if (rest < 20) { if (rest) out.push(ones[rest]); }
            else {
                var tn = Math.floor(rest / 10), on = rest % 10;
                out.push(tens[tn] + (on ? '-' + ones[on] : ''));
            }
            return out.join(' ');
        }
        var parts = [];
        var millions = Math.floor(n / 1000000);
        var thousands = Math.floor((n % 1000000) / 1000);
        var rest = n % 1000;
        if (millions) parts.push(under1000(millions) + ' million');
        if (thousands) parts.push(under1000(thousands) + ' thousand');
        if (rest) parts.push(under1000(rest));
        return parts.join(' ');
    }


    /* صور الفواتير في التصدير: بنصغّرها قبل ما نحطها، عشان الملف ما يبقاش ضخم */
    function shrinkSrc(src, maxSide, quality) {
        return new Promise(function (resolve) {
            var img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = function () {
                try {
                    var w = img.naturalWidth || img.width;
                    var h = img.naturalHeight || img.height;
                    if (!w || !h) { resolve(null); return; }
                    var sc = Math.min(1, (maxSide || 900) / Math.max(w, h));
                    var cw = Math.max(1, Math.round(w * sc));
                    var ch = Math.max(1, Math.round(h * sc));
                    var c = document.createElement('canvas');
                    c.width = cw; c.height = ch;
                    var ctx = c.getContext('2d');
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(0, 0, cw, ch);
                    ctx.drawImage(img, 0, 0, cw, ch);
                    resolve({ data: c.toDataURL('image/jpeg', quality || 0.62), w: cw, h: ch });
                } catch (e) { resolve(null); }
            };
            img.onerror = function () { resolve(null); };
            img.src = src;
        });
    }

    /* بنجمع صور الفواتير من الجهاز أو من السيرفر، مصغّرة، لملف الـPDF */
    function invoiceImagesFor(items) {
        var jobs = [];
        (items || []).forEach(function (it) {
            var inv = it && it.invoice;
            if (!inv || (!inv.id && !inv.remote)) return;
            var job = invGet(inv.id).then(function (rec) {
                if (rec && rec.data) return rec.data;
                if (inv.remote) {
                    return invSignedUrl(inv.remote).then(function (u) { return u || null; });
                }
                return null;
            }).then(function (src) {
                if (!src) return null;
                return shrinkSrc(src, 900, 0.6).then(function (small) {
                    if (!small) return null;
                    small.name = it.name || '';
                    small.price = (Number(it.price) || 0) * (Number(it.qty) || 1);
                    return small;
                });
            }).catch(function () { return null; });
            jobs.push(job);
        });
        return Promise.all(jobs).then(function (list) { return list.filter(Boolean); });
    }

    /* ---------------- pdf ---------------- */

    function loadScriptOnce(src) {
        return new Promise(function (resolve, reject) {
            var existing = document.querySelector('script[data-src="' + src + '"]');
            if (existing) { resolve(); return; }
            var sc = document.createElement('script');
            sc.src = src;
            sc.dataset.src = src;
            sc.onload = function () { resolve(); };
            sc.onerror = function () { reject(new Error('load-failed')); };
            document.head.appendChild(sc);
        });
    }

    /* PDF القايمة من شاشة القايمة نفسها، من غير ما ننقل المستخدم لصفحة تانية */
    function downloadListPdf(btn) {
        var en = lang() === 'en';
        var items = (S.items || []).filter(inDeed);
        if (!items.length) { toast(en ? 'Add a few items first.' : 'ضيف بنود الأول.'); return; }
        var label = btn.textContent;
        btn.disabled = true;
        btn.textContent = t('preparing');
        var holder = h('div', 'doc');
        holder.setAttribute('dir', isRTL() ? 'rtl' : 'ltr');
        holder.style.position = 'fixed';
        holder.style.left = '-10000px';
        holder.style.top = '0';
        holder.style.width = '800px';
        holder.style.background = '#ffffff';
        holder.style.padding = '28px';
        /* html2canvas بيرسم النص بالخط اللي في CSS؛ خط Cairo في الكانفس بيطلع حروف عربية مقطّعة،
           فبنرسم الـPDF بخط النظام اللي بيشكّل العربي صح */
        holder.style.fontFamily = 'Arial, "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif';
        var pdfTitle = h('h1', '', en ? 'Wedding preparation list' : 'قايمة تجهيز الجواز');
        /* letter-spacing السالب بيكسر تشكيل العربي في html2canvas، فبنصفّره هنا */
        pdfTitle.style.letterSpacing = '0';
        pdfTitle.style.fontFamily = 'Arial, "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif';
        holder.appendChild(pdfTitle);
        var who = (S.profile && S.profile.name) || '';
        var metaTxt = who + (who ? ' · ' : '') + new Date().toLocaleDateString('en-GB');
        var meta = h('div', '', metaTxt);
        meta.style.cssText = 'color:#666;font-size:12px;margin:0 0 14px';
        holder.appendChild(meta);
        var table = h('table');
        table.style.cssText = 'width:100%;border-collapse:collapse;font-size:13px';
        var thead = h('thead');
        var trh = h('tr');
        (en ? ['Item', 'Qty', 'Price', 'Total'] : ['البند', 'العدد', 'السعر', 'الإجمالي']).forEach(function (x) {
            var th = h('th', '', x);
            th.style.cssText = 'text-align:' + (isRTL() ? 'right' : 'left') + ';padding:8px 6px;border-bottom:2px solid #e889a8;font-size:12px';
            trh.appendChild(th);
        });
        thead.appendChild(trh);
        table.appendChild(thead);
        var tb = h('tbody');
        var total = 0;
        items.forEach(function (it) {
            var qty = Number(it.qty) || 1;
            var price = Number(it.price) || 0;
            var line = qty * price;
            total += line;
            var tr = h('tr');
            var nameCell = String(it.name || '')
                + (it.brand ? ' · ' + it.brand : '')
                + (it.paid ? ' · ' + (en ? 'Bought' : 'جيبناه خلاص') : '');
            [nameCell, String(qty), money(price), money(line)].forEach(function (v) {
                var td = h('td', '', v);
                td.style.cssText = 'padding:7px 6px;border-bottom:1px solid #eee';
                tr.appendChild(td);
            });
            tb.appendChild(tr);
        });
        table.appendChild(tb);
        holder.appendChild(table);
        var totRow = h('div', '', (en ? 'List total: ' : 'إجمالي القايمة: ') + money(total) + ' ' + cur());
        totRow.style.cssText = 'margin-top:14px;font-weight:800;font-size:15px';
        holder.appendChild(totRow);
        var tAll = totals();
        var boughtRow = h('div', '', (en ? 'Bought so far: ' : 'اللي جبناه: ') + money(tAll.paid) + ' ' + cur());
        boughtRow.style.cssText = 'margin-top:6px;font-size:13px;color:#666';
        holder.appendChild(boughtRow);
        if (Number(S.budget)) {
            var leftRow = h('div', '', (en ? 'Available to buy: ' : 'المتاح للشراء: ') + money(tAll.available) + ' ' + cur());
            leftRow.style.cssText = 'margin-top:6px;font-size:13px;color:#666';
            holder.appendChild(leftRow);
        }
        document.body.appendChild(holder);
        var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
        fontsReady.then(function () { return invoiceImagesFor(items); }).then(function (imgs) {
            return buildDocPdf(holder, { appendix: imgs });
        }).then(function (info) {
            if (holder.parentNode) holder.remove();
            btn.disabled = false;
            btn.textContent = label;
            toast(t('pdfDone').replace('{n}', info.pages) + (info.invoices ? (en ? ' · ' + info.invoices + ' invoice photo(s)' : ' · ' + info.invoices + ' صورة فاتورة') : ''));
        }, function () {
            if (holder.parentNode) holder.remove();
            btn.disabled = false;
            btn.textContent = label;
            toast(en ? 'Could not build the PDF now. Try again in a moment.' : 'مش عارفين نطلع الـPDF دلوقتي. جرّب تاني بعد لحظة.');
        });
    }

    function buildDocPdf(target, opts) {
        var doc = target || $('.doc');
        if (!doc) return Promise.reject(new Error('no-doc'));
        /* خط الـPDF: Cairo في الكانفس بيكسر تشكيل العربي في بعض السطور (خصوصًا العريض)،
           فبنرسم بخط النظام اللي بيشكّل صح، ومن غير letter-spacing */
        var SAFE_FONT = 'Arial, "Segoe UI", Tahoma, "Noto Naskh Arabic", sans-serif';
        try {
            doc.style.fontFamily = SAFE_FONT;
            doc.style.letterSpacing = 'normal';
            var allNodes = doc.querySelectorAll('*');
            for (var ni = 0; ni < allNodes.length; ni++) {
                allNodes[ni].style.fontFamily = SAFE_FONT;
                allNodes[ni].style.letterSpacing = 'normal';
            }
        } catch (e) { /* ignore */ }
        return loadScriptOnce('./vendor/html2canvas.min.js')
            .then(function () { return loadScriptOnce('./vendor/jspdf.umd.min.js'); })
            .then(function () {
                return window.html2canvas(doc, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
            })
            .then(function (canvas) {
                var jsPDF = window.jspdf.jsPDF;
                var pdf = new jsPDF({ unit: 'pt', format: 'a4', orientation: 'portrait', compress: true });
                var pw = pdf.internal.pageSize.getWidth();
                var ph = pdf.internal.pageSize.getHeight();
                var margin = 20;
                var footerH = 24;
                var imgW = pw - margin * 2;
                var perPage = Math.floor(canvas.width * (ph - margin * 2 - footerH) / imgW);
                var docRect = doc.getBoundingClientRect();
                var ratio = canvas.height / docRect.height;
                var cuts = [];
                var rows = doc.querySelectorAll('tr');
                for (var i = 0; i < rows.length; i++) {
                    var r = rows[i].getBoundingClientRect();
                    var b = Math.round((r.bottom - docRect.top) * ratio);
                    if (b > 20 && b < canvas.height - 20) cuts.push(b);
                }
                cuts.sort(function (a, b) { return a - b; });
                var blocks = [];
                var tables = doc.querySelectorAll('table');
                for (var ti = 0; ti < tables.length; ti++) {
                    var tr2 = tables[ti].getBoundingClientRect();
                    blocks.push({ top: Math.round((tr2.top - docRect.top) * ratio), bottom: Math.round((tr2.bottom - docRect.top) * ratio) });
                }
                var y = 0, page = 0, guard = 0;
                while (y < canvas.height && guard < 40) {
                    guard++;
                    var limit = y + perPage;
                    var cut = canvas.height;
                    if (limit < canvas.height) {
                        cut = limit;
                        var best = -1;
                        for (var j = 0; j < cuts.length; j++) {
                            if (cuts[j] > y + 8 && cuts[j] <= limit && cuts[j] > best) best = cuts[j];
                        }
                        if (best > 0) cut = best;
                        for (var bi = 0; bi < blocks.length; bi++) {
                            var blk = blocks[bi];
                            if (blk.top < cut && cut < blk.bottom) {
                                if (blk.top > y + 40) cut = blk.top;
                                else if (blk.bottom - blk.top < perPage) cut = blk.bottom;
                            }
                        }
                        if (cut <= y + 8) cut = Math.min(y + perPage, canvas.height);
                    }
                    var part = document.createElement('canvas');
                    part.width = canvas.width;
                    part.height = cut - y;
                    var ctx = part.getContext('2d');
                    ctx.fillStyle = '#fff';
                    ctx.fillRect(0, 0, part.width, part.height);
                    ctx.drawImage(canvas, 0, y, canvas.width, part.height, 0, 0, canvas.width, part.height);
                    if (page > 0) pdf.addPage();
                    pdf.addImage(part.toDataURL('image/jpeg', 0.92), 'JPEG', margin, margin, imgW, part.height * imgW / canvas.width);
                    y = cut;
                    page++;
                }
                /* ملحق الفواتير: صورتين في السطر، ٣ صفوف في الصفحة، بحجم معقول */
                var appendix = (opts && opts.appendix) || [];
                if (appendix.length) {
                    var cellW = (pw - margin * 2 - 10) / 2;
                    var cellH = (ph - margin * 2 - 30) / 3;
                    var ai = 0;
                    while (ai < appendix.length) {
                        pdf.addPage();
                        page++;
                        for (var row = 0; row < 3 && ai < appendix.length; row++) {
                            for (var col = 0; col < 2 && ai < appendix.length; col++) {
                                var im = appendix[ai++];
                                var x0 = margin + col * (cellW + 10);
                                var y0 = margin + row * cellH;
                                var maxW = cellW, maxH = cellH - 16;
                                var k = Math.min(maxW / im.w, maxH / im.h);
                                pdf.addImage(im.data, 'JPEG', x0 + (maxW - im.w * k) / 2, y0 + (maxH - im.h * k) / 2, im.w * k, im.h * k);
                                pdf.setFontSize(7.5);
                                pdf.setTextColor(90);
                                var cap = String(im.name || '') + (im.price ? ' — ' + money(im.price) + ' ' + cur() : '');
                                pdf.text(cap.length > 46 ? cap.slice(0, 45) + '…' : cap, x0, y0 + maxH + 9);
                            }
                        }
                    }
                }
                var totalPages = page;
                var serial = S.deedSerial || '';
                for (var pi = 1; pi <= totalPages; pi++) {
                    pdf.setPage(pi);
                    pdf.setFontSize(8);
                    pdf.setTextColor(110);
                    pdf.text(String(pi) + ' / ' + String(totalPages), pw / 2, ph - 12, { align: 'center' });
                    if (serial) pdf.text(serial, margin, ph - 12);
                }
                var blob = pdf.output('blob');
                var url = URL.createObjectURL(blob);
                var a = h('a');
                a.href = url;
                a.download = (lang() === 'en' ? 'lina-deed-' : 'قائمة-المنقولات-') + new Date().toISOString().slice(0, 10) + '.pdf';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(function () { URL.revokeObjectURL(url); }, 15000);
                window.__linaPdfInfo = { size: blob.size, pages: page, type: blob.type, invoices: (opts && opts.appendix ? opts.appendix.length : 0) };
                return { pages: page, size: blob.size, invoices: (opts && opts.appendix ? opts.appendix.length : 0) };
            });
    }

    /* ---------------- journey ---------------- */

    routes['journey'] = function (root) {
        if (root && root.id === 'app' && !window.__linaInBudget) { go('#/budget'); return; }
        var data = window.LINA_JOURNEY;
        root.appendChild(h('h1', '', lang() === 'en' ? 'Honeymoon' : 'شهر العسل'));
        root.appendChild(h('p', 'muted', t('journeySub')));
        if (!data || !data.sections) return;
        if (phaseOf() === 'before') {
            var afterBtn = h('button', 'btn btn-wide', lang() === 'en' ? 'After our wedding' : 'بعد جوازنا');
            afterBtn.type = 'button';
            afterBtn.addEventListener('click', function () { setPhase('after'); });
            root.appendChild(afterBtn);
            var prep = h('div', 'card stack');
            prep.appendChild(h('h2', '', lang() === 'en' ? 'You are still preparing' : 'لسه بنجهز'));
            prep.appendChild(h('p', 'muted', lang() === 'en'
                ? 'This screen has the after-marriage part too: honeymoon, outings, pregnancy follow-up, delivery hospitals, baby supplies and nurseries. Nothing of that shows until you press the button above.'
                : 'الشاشة دي فيها كمان الجزء اللي بعد الجواز: شهر العسل، خروجات، متابعة حمل، مستشفيات ولادة، مستلزمات بيبي، وحضانات. مفيش حاجة منه بتظهر غير لما تدوس على الزرار اللي فوق.'));
            var prepBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Open my list' : 'افتح قايمتي');
            prepBtn.type = 'button';
            prepBtn.addEventListener('click', function () { go('#/'); });
            prep.appendChild(prepBtn);
            root.appendChild(prep);
            return;
        }
        var backBtn = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Back to preparation' : 'رجّعني للتجهيزات');
        backBtn.type = 'button';
        backBtn.addEventListener('click', function () { setPhase('before'); });
        root.appendChild(backBtn);
        var chips = h('div', 'chips');
        var list = h('div', 'stack');
        chips.style.margin = '12px 0';
        function show(section) {
            Array.prototype.forEach.call(chips.children, function (c) {
                c.className = c.dataset.sec === section.id ? 'chip is-on' : 'chip';
            });
            list.innerHTML = '';
            var myGov = String((S.profile && S.profile.city) || '').trim();
            var nearGovs = myGov ? nearestGovs(myGov, 3) : [];
            var nearGovNames = nearGovs.map(function (n) { return n.name; });
            var items = section.items.slice();
            if (myGov) {
                function rank(it) {
                    var g = cityOf(it);
                    if (g === myGov) return 0;
                    var idx = nearGovNames.indexOf(g);
                    if (idx > -1) return idx + 1;
                    return 9;
                }
                items.sort(function (a, b) { return rank(a) - rank(b); });
                var nearLine = h('p', 'muted', 'الأقرب لمحافظتك (' + myGov + ') فوق' + (nearGovs.length ? '، وبعدها ' + nearGovNames.join(' / ') : ''));
                nearLine.style.fontSize = '12px';
                list.appendChild(nearLine);
            }
            items.forEach(function (item) {
                var card = h('div', 'card stack');
                var head = h('div', 'row row-wrap');
                head.appendChild(h('b', '', item.name));
                if (item.area) head.appendChild(h('span', 'badge', item.area));
                card.appendChild(head);
                renderDesc(card, item);
                var actions = h('div', 'row row-wrap');
                if (item.link) {
                    var a = h('a', 'btn btn-soft btn-sm', t('officialLink'));
                    a.href = item.link;
                    a.target = '_blank';
                    a.rel = 'noopener';
                    actions.appendChild(a);
                }
                var hidePhone = section.id === 'nurseries';
                if (!hidePhone && item.phone) {
                    var call = h('a', 'btn btn-sm', t('call'));
                    call.href = 'tel:' + String(item.phone).replace(/\s/g, '');
                    actions.appendChild(call);
                } else if (!hidePhone) {
                    actions.appendChild(h('span', 'tiny', t('phoneUnknown')));
                }
                card.appendChild(actions);
                list.appendChild(card);
            });
        }
        data.sections.forEach(function (section) {
            var chip = h('button', 'chip', section.title);
            chip.type = 'button';
            chip.dataset.sec = section.id;
            chip.addEventListener('click', function () { show(section); });
            chips.appendChild(chip);
        });
        var first90 = h('div', 'card stack');
        first90.appendChild(h('h2', '', lang() === 'en' ? 'The first 90 days after the wedding' : 'أول 90 يوم بعد الجواز'));
        first90.appendChild(h('p', 'muted', lang() === 'en' ? 'Small steps that are easy to forget once the day is over.' : 'خطوات صغيرة بتتنسي بعد ما اليوم يعدّي.'));
        if (!S.journey) S.journey = {};
        [
            ['home', 'استلام مسكن الزوجية وتجهيزه', 'Pick up the marital home and set it up'],
            ['address', 'تحديث العنوان لو محل الإقامة اتغيّر', 'Update the address if you moved'],
            ['money', 'تحديد طريقة المصاريف الشهرية بينكم', 'Agree how monthly expenses are split'],
            ['budget', 'عمل ميزانية شهرية وبند ادخار', 'Set a monthly budget and a saving line'],
            ['insurance', 'تأمين المسكن ضد الحريق والأخطار المنزلية', 'Home insurance against fire and household risks'],
            ['health', 'ملف طبي للطرفين وتحاليل قبل الحمل', 'A health file for both and pre-pregnancy tests'],
            ['warranty', 'تسجيل ضمانات الأجهزة في التطبيق', 'Record appliance warranties in the app'],
            ['deed', 'توقيع الشهود على نسختي القايمة', 'Get the witnesses to sign both copies of the list'],
            ['review', 'موعد شهري لمراجعة المصاريف', 'A monthly date to review spending']
        ].forEach(function (pair) {
            var rowEl = h('label', 'row');
            var box = h('input');
            box.type = 'checkbox';
            box.checked = !!S.journey[pair[0]];
            box.addEventListener('change', function () {
                S.journey[pair[0]] = box.checked;
                save();
            });
            rowEl.appendChild(box);
            rowEl.appendChild(h('span', '', lang() === 'en' ? pair[2] : pair[1]));
            first90.appendChild(rowEl);
        });
        root.appendChild(first90);

        root.appendChild(chips);
        root.appendChild(list);
        show(data.sections[0]);
    };

    /* ---------------- market ---------------- */


    /* ---------------- merchants (Supabase) ---------------- */

    function sbFetch(path, options) {
        var opts = options || {};
        var session = getSession();
        var headers = {
            'apikey': SUPABASE_KEY,
            'Content-Type': 'application/json'
        };
        if (session && session.token) headers.Authorization = 'Bearer ' + session.token;
        if (opts.headers) for (var k in opts.headers) headers[k] = opts.headers[k];
        return fetch(SUPABASE_URL + '/rest/v1/' + path, {
            method: opts.method || 'GET',
            headers: headers,
            body: opts.body ? JSON.stringify(opts.body) : undefined
        }).then(function (r) {
            var text = r.text();
            return text.then(function (body) {
                var data = null;
                try { data = body ? JSON.parse(body) : null; } catch (e) { data = body; }
                return { ok: r.ok, status: r.status, data: data };
            });
        });
    }

    function myShop() {
        var session = getSession();
        if (!session) return Promise.resolve(null);
        return sbFetch('merchant_shops?owner=eq.' + session.userId + '&select=*,merchant_products(*)')
            .then(function (res) { return res.ok && Array.isArray(res.data) ? res.data[0] || null : null; })
            .catch(function () { return null; });
    }

    function saveShop(fields) {
        var session = getSession();
        if (!session) return Promise.reject(new Error('signin-required'));
        return sbFetch('merchant_shops?on_conflict=owner', {
            method: 'POST',
            headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
            body: Object.assign({ owner: session.userId }, fields)
        });
    }

    function addShopProduct(shopId, product) {
        return sbFetch('merchant_products', {
            method: 'POST',
            headers: { Prefer: 'return=representation' },
            body: Object.assign({ shop_id: shopId }, product)
        });
    }

    function updateShopProduct(id, product) {
        return sbFetch('merchant_products?id=eq.' + encodeURIComponent(id), {
            method: 'PATCH',
            headers: { Prefer: 'return=representation' },
            body: product
        });
    }

    function deleteShopProduct(id) {
        return sbFetch('merchant_products?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
    }

    function publicShops() {
        return sbFetch('merchant_shops?published=eq.true&select=*,merchant_products(*)')
            .then(function (res) { return res.ok && Array.isArray(res.data) ? res.data : []; })
            .catch(function () { return []; });
    }

    var SHOP_CATS = [
        { id: 'furniture', ar: 'أثاث وعفش', en: 'Furniture' },
        { id: 'appliances', ar: 'أجهزة منزلية', en: 'Home appliances' },
        { id: 'makeup', ar: 'ميكب ارتيست', en: 'Makeup' },
        { id: 'halls', ar: 'قاعات أفراح', en: 'Wedding halls' },
        { id: 'movers', ar: 'نقل عفش', en: 'Movers' }
    ];

    function shopCatName(id) {
        for (var i = 0; i < SHOP_CATS.length; i++) if (SHOP_CATS[i].id === id) return SHOP_CATS[i][lang()];
        return id;
    }

    function openShopSheet(existing) {
        openSheet(lang() === 'en' ? 'My shop' : 'متجري', function (sheet, close) {
            if (!getSession()) {
                sheet.appendChild(h('p', 'muted', lang() === 'en'
                    ? 'Your shop is tied to your account. Sign in here and the form opens right after.'
                    : 'متجرك مربوط بحسابك. سجّل دخول من هنا والفورم هيفتح على طول.'));
                var sGate = h('button', 'btn btn-wide', lang() === 'en' ? 'Sign in with my email' : 'ادخل بإيميلي');
                sGate.type = 'button';
                sGate.addEventListener('click', function () { close(); try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} render(); });
                sheet.appendChild(sGate);
                return;
            }
            var nameInput = textInput(lang() === 'en' ? 'Shop name' : 'اسم النشاط', 'text', '');
            nameInput.input.value = existing && existing.business_name || (S.profile && S.profile.name) || '';
            var areaInput = textInput(lang() === 'en' ? 'Area' : 'المنطقة', 'text', '');
            areaInput.input.value = existing && existing.area || '';
            var cityInput = govSelect((existing && existing.city) || (S.profile && S.profile.city) || '');
            cityInput.className = 'select';
            var phoneInput = textInput(t('phone'), 'tel', '01xxxxxxxxx');
            phoneInput.input.value = existing && existing.phone || (S.profile && S.profile.phone) || '';
            var catSel = h('select', 'select');
            SHOP_CATS.forEach(function (c) {
                var o = h('option', '', c[lang()]);
                o.value = c.id;
                if (existing && existing.category === c.id) o.selected = true;
                catSel.appendChild(o);
            });
            var pubWrap = h('label', 'row');
            var pubBox = h('input');
            pubBox.type = 'checkbox';
            pubBox.checked = existing ? !!existing.published : true;
            pubWrap.appendChild(pubBox);
            pubWrap.appendChild(h('span', '', lang() === 'en' ? 'Publish my shop' : 'انشر متجري'));
            sheet.appendChild(nameInput.wrap);
            sheet.appendChild(catSel ? field(t('category'), catSel) : null);
            sheet.appendChild(areaInput.wrap);
            sheet.appendChild(field(lang() === 'en' ? 'Governorate' : 'المحافظة', cityInput));
            sheet.appendChild(phoneInput.wrap);
            sheet.appendChild(pubWrap);
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var btn = h('button', 'btn btn-wide', t('save'));
            btn.type = 'button';
            btn.addEventListener('click', function () {
                if (!getSession()) { err.textContent = lang() === 'en' ? 'Sign in first from Settings.' : 'سجّل دخولك الأول من الإعدادات.'; return; }
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                var productCount = (existing && (existing.merchant_products || []).length) || 0;
                if (pubBox.checked && productCount < 1) {
                    err.textContent = lang() === 'en'
                        ? 'Add at least one product first, then publish. An empty shop confuses customers.'
                        : 'ضيف منتج واحد على الأقل الأول وبعدها انشر. متجر فاضي بيلخبط العميل.';
                    return;
                }
                btn.disabled = true;
                saveShop({
                    business_name: name,
                    category: catSel.value,
                    area: areaInput.input.value.trim(),
                    city: cityInput.value,
                    phone: phoneInput.input.value.trim(),
                    published: pubBox.checked
                }).then(function (res) {
                    btn.disabled = false;
                    if (!res.ok) { err.textContent = 'مش قادر أحفظ بيانات المتجر دلوقتي. جرّب تاني بعد شوية.'; return; }
                    close();
                    toast(t('saved'));
                    render();
                }, function () {
                    btn.disabled = false;
                    err.textContent = lang() === 'en' ? 'Sign in first from Settings.' : 'سجّل دخولك الأول من الإعدادات.';
                });
            });
            sheet.appendChild(btn);
            if (existing && existing.id) {
                var delBtn = h('button', 'btn btn-ghost btn-wide', lang() === 'en' ? 'Delete my shop' : 'امسح متجري');
                delBtn.type = 'button';
                delBtn.style.color = '#c0305f';
                delBtn.style.marginTop = '8px';
                delBtn.addEventListener('click', function () {
                    var ask = lang() === 'en'
                        ? 'Delete the shop and every product in it? This cannot be undone.'
                        : 'تمسح المتجر وكل المنتجات اللي فيه؟ مش هينفع ترجع بعدها.';
                    if (!confirm(ask)) return;
                    delBtn.disabled = true;
                    sbFetch('merchant_shops?id=eq.' + encodeURIComponent(existing.id), { method: 'DELETE' }).then(function (res) {
                        delBtn.disabled = false;
                        if (!res.ok) {
                            err.textContent = lang() === 'en' ? 'Could not delete it now. Try again in a moment.' : 'مش قادر أمسح دلوقتي. جرّب تاني بعد لحظة.';
                            return;
                        }
                        close();
                        toast(lang() === 'en' ? 'Your shop was deleted.' : 'متجرك اتمسح.');
                        render();
                    }, function () {
                        delBtn.disabled = false;
                        err.textContent = lang() === 'en' ? 'Sign in first from Settings.' : 'سجّل دخولك الأول من الإعدادات.';
                    });
                });
                sheet.appendChild(delBtn);
            }
        });
    }

    function openProductForm(shopId, existing) {
        openSheet(existing ? (lang() === 'en' ? 'Edit product' : 'تعديل المنتج') : t('addProduct'), function (sheet, close) {
            var nameInput = textInput(t('productName'), 'text', '');
            var priceInput = textInput(t('price'), 'number', '0');
            var deliveryInput = textInput(t('delivery'), 'number', '0');
            var discountInput = textInput(t('discount') + ' %', 'number', '0');
            if (existing) {
                nameInput.input.value = existing.name || '';
                priceInput.input.value = existing.price || 0;
                deliveryInput.input.value = existing.delivery || 0;
                discountInput.input.value = existing.discount || 0;
            }
            sheet.appendChild(nameInput.wrap);
            var row = h('div', 'row');
            row.appendChild(priceInput.wrap);
            row.appendChild(deliveryInput.wrap);
            sheet.appendChild(row);
            sheet.appendChild(discountInput.wrap);
            var imageUrl = (existing && existing.image_url) || '';
            var pickBtn = h('button', 'btn btn-soft btn-sm', t('images'));
            pickBtn.type = 'button';
            var fileInput = h('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var f = fileInput.files && fileInput.files[0];
                if (!f) return;
                shrinkImage(f, function (dataUrl) {
                    imageUrl = dataUrl;
                    var pv = sheet.querySelector('.lp-prod-preview');
                    if (pv) {
                        pv.innerHTML = '';
                        var t2 = h('img', 'thumb');
                        t2.src = dataUrl;
                        pv.appendChild(t2);
                        pv.appendChild(h('span', 'tiny', f.name));
                    }
                    toast(t('saved'));
                });
            });
            pickBtn.addEventListener('click', function () { fileInput.click(); });
            sheet.appendChild(pickBtn);
            sheet.appendChild(fileInput);
            sheet.appendChild(h('div', 'row lp-prod-preview'));
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var saveBtn = h('button', 'btn btn-wide', t('saveProduct'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                saveBtn.disabled = true;
                var payload = {
                    name: name,
                    price: Number(priceInput.input.value) || 0,
                    delivery: Number(deliveryInput.input.value) || 0,
                    discount: Number(discountInput.input.value) || 0,
                    image_url: imageUrl || null
                };
                var job = existing ? updateShopProduct(existing.id, payload) : addShopProduct(shopId, payload);
                job.then(function (res) {
                    saveBtn.disabled = false;
                    if (!res.ok) { err.textContent = 'مش قادر أحفظ بيانات المتجر دلوقتي. جرّب تاني بعد شوية.'; return; }
                    close();
                    toast(t('saved'));
                    render();
                });
            });
            sheet.appendChild(saveBtn);
        });
    }

    function comingSoon(root) {
        var en = lang() === 'en';
        var card = h('div', 'card stack');
        card.appendChild(h('h2', '', en ? 'Merchants are coming soon' : 'قسم التجار جاي قريبًا'));
        card.appendChild(h('p', 'muted', en
            ? 'Shops and products are not open in the app yet. Your list and the rest of the app work as usual.'
            : 'المتاجر والمنتجات لسه مش مفتوحة في التطبيق. قايمتك وباقي التطبيق شغالين عادي.'));
        var back = h('button', 'btn btn-soft', en ? 'Back to my list' : 'ارجع لقايمتي');
        back.type = 'button';
        back.addEventListener('click', function () { go('#/list'); });
        card.appendChild(back);
        root.appendChild(card);
    }

    routes['market'] = function (root, sub) {
        comingSoon(root);
        return;
        /* eslint-disable no-unreachable */
        var subTab = (sub && sub[0]) || '';
        /* حساب مش تاجر بيدخل «متجري»: نوديه على خطوة التحويل مش على السوق */
        if (subTab === 'shop' && roleOf() !== 'merchant') {
            var conv = h('div', 'card stack');
            conv.appendChild(h('h1', '', lang() === 'en' ? 'Sell on Lina' : 'بيع على لينا'));
            conv.appendChild(h('p', 'muted', lang() === 'en'
                ? 'A merchant account gets its own shop: name, section, discount, and your products with photos and prices. Switch your account type and the shop opens right after.'
                : 'حساب التاجر ليه متجره: اسم المحل، القسم، الخصم، ومنتجاتك بالصور والأسعار. غيّر نوع حسابك والمتجر هيفتح على طول.'));
            var convBtn = h('button', 'btn btn-wide', lang() === 'en' ? 'Make my account a merchant account' : 'خلّي حسابي حساب تاجر');
            convBtn.type = 'button';
            convBtn.addEventListener('click', function () {
                setRole('merchant');
                save();
                location.hash = '#/market/shop';
                render();
            });
            conv.appendChild(convBtn);
            root.appendChild(conv);
            return;
        }
        root.appendChild(h('h1', '', lang() === 'en' ? 'Vendors we buy from' : 'تجار نشتري منهم'));
        var phaseCard2 = h('div', 'card stack');
        phaseCard2.appendChild(h('h2', '', lang() === 'en' ? 'My stage' : 'مرحلتي'));
        var hiddenNames = ((window.LINA_VENDORS && window.LINA_VENDORS.sections) || [])
            .filter(function (sec) { return sec.id === 'makeup_artists' || sec.id === 'wedding_halls'; })
            .map(function (sec) { return lang() === 'en' ? sec.title_en : sec.title_ar; })
            .join('، ');
        phaseCard2.appendChild(h('p', 'muted', phaseOf() === 'after'
            ? (lang() === 'en'
                ? 'You are on "Married", so this page shows after-marriage picks and hides ' + hiddenNames + '. Press the button to bring them back.'
                : 'انت على «اتجوزت»، فالصفحة دي بتعرض حاجات ما بعد الجواز، ومخفية دلوقتي: ' + hiddenNames + '. دوس على الزرار لو عايزهم يرجعوا.')
            : (lang() === 'en'
                ? 'You are on "Still preparing", so this page shows wedding prep sections. The after-marriage part is hidden.'
                : 'انت على «لسه بجهز»، فالصفحة دي بتعرض أقسام التجهيز. الجزء اللي بعد الجواز مخفي.')));
        var phaseBtn2 = h('button', 'btn btn-soft btn-sm', phaseOf() === 'after'
            ? (lang() === 'en' ? 'Back to wedding prep' : 'رجّعني للتجهيز')
            : (lang() === 'en' ? 'After our wedding' : 'بعد جوازنا'));
        phaseBtn2.type = 'button';
        phaseBtn2.addEventListener('click', function () { setPhase(phaseOf() === 'after' ? 'before' : 'after'); });
        phaseCard2.appendChild(phaseBtn2);
        root.appendChild(phaseCard2);
        var vendors = window.LINA_VENDORS;
        var chips = h('div', 'chips');
        var list = h('div', 'stack');
        list.style.marginTop = '10px';
        chips.style.margin = '10px 0';
        var isMerchant = S.profile && S.profile.accountType === 'merchant';
        var ph = phaseOf();
        var visibleSections = ((window.LINA_VENDORS && window.LINA_VENDORS.sections) || []).filter(function (sec) {
            if (ph === 'after' && (sec.id === 'makeup_artists' || sec.id === 'wedding_halls')) return false;
            return true;
        });
        var myCity = String((S.profile && S.profile.city) || '').trim();
        var cityOn = !!myCity;
        var nearList = cityOn ? nearestGovs(myCity, 2) : [];
        var nearNames = nearList.map(function (n) { return n.name; });
        var activeRender = null;

        function nearLabel() {
            return nearList.map(function (n) { return n.name; }).join(' / ');
        }

        function pick(list) {
            if (!cityOn || !myCity) return { same: list.slice(), near: [] };
            return splitByCity(list, myCity, nearNames);
        }

        function paintChips(activeId) {
            Array.prototype.forEach.call(chips.children, function (c) {
                c.className = c.dataset.sec === activeId ? 'chip is-on' : 'chip';
            });
        }

        function vendorCard(item, section) {
            var card = h('div', 'card stack');
            var head = h('div', 'row row-wrap');
            head.appendChild(h('b', '', item.name));
            var areaText = [item.area, item.city].filter(Boolean).join(' · ');
            if (areaText) head.appendChild(h('span', 'badge', areaText));
            if (item.rating) head.appendChild(h('span', 'badge ok', '★ ' + item.rating + (item.reviews ? ' (' + item.reviews + ')' : '')));
            if (item.phone) {
                var verified = item.phone_source === 'official_website';
                head.appendChild(h('span', 'badge' + (verified ? ' ok' : ''), verified
                    ? (lang() === 'en' ? 'Verified' : 'متحقق')
                    : (lang() === 'en' ? 'Listed' : 'مسجل')));
            }
            card.appendChild(head);
            renderDesc(card, item);
            var actions = h('div', 'row row-wrap');
            if (item.link) {
                var a = h('a', 'btn btn-soft btn-sm', lang() === 'en' ? 'Link' : 'اللينك');
                a.href = item.link;
                a.target = '_blank';
                a.rel = 'noopener';
                actions.appendChild(a);
            }
            if (item.phone) {
                var call = h('a', 'btn btn-sm', t('call'));
                call.href = 'tel:' + String(item.phone).replace(/\s/g, '');
                actions.appendChild(call);
            }
            card.appendChild(actions);
            return card;
        }

        var SECTION_TO_SHOP = {
            makeup_artists: 'makeup',
            wedding_halls: 'halls',
            furniture_movers: 'movers',
            furniture_stores: 'furniture',
            home_appliances: 'appliances'
        };

        function showVendors(section) {
            list.innerHTML = '';
            var shopCat = SECTION_TO_SHOP[section.id];
            if (shopCat) {
                publicShops().then(function (shops) {
                    var pool = shops.filter(function (sh) { return sh.category === shopCat && (sh.merchant_products || []).length; });
                    var picked = pick(pool);
                    var mine = picked.same.concat(picked.near);
                    if (!mine.length) return;
                    var head = h('div', 'cat-title', lang() === 'en' ? 'From Lina merchants' : 'من تجار Lina');
                    list.insertBefore(head, list.firstChild);
                    var nearHead = null;
                    if (picked.near.length && cityOn) {
                        nearHead = h('div', 'cat-title', (lang() === 'en' ? 'Closest to you: ' : 'أقرب لك: ') + nearLabel());
                        nearHead.style.fontSize = '13px';
                        nearHead.style.opacity = '0.85';
                    }
                    picked.same.forEach(function (sh) {
                        var card = h('div', 'card stack');
                        var top = h('div', 'row row-wrap');
                        top.appendChild(h('b', '', sh.business_name));
                        var areaText = [sh.area, sh.city].filter(Boolean).join(' · ');
                        if (areaText) top.appendChild(h('span', 'badge', areaText));
                        top.appendChild(h('span', 'badge ok', lang() === 'en' ? 'Merchant' : 'تاجر'));
                        card.appendChild(top);
                        (sh.merchant_products || []).forEach(function (pr) {
                            var line = h('div', 'row');
                            if (pr.image_url) {
                                var im = h('img', 'thumb');
                                im.src = pr.image_url;
                                line.appendChild(im);
                            }
                            var main = h('div', 'item-main');
                            main.appendChild(h('div', 'item-name', pr.name));
                            var sub = h('div', 'item-sub');
                            var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                            sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                            if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                            if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                            main.appendChild(sub);
                            line.appendChild(main);
                            card.appendChild(line);
                        });
                        var actions = h('div', 'row row-wrap');
                        if (sh.phone) {
                            var call = h('a', 'btn btn-sm', t('call'));
                            call.href = 'tel:' + String(sh.phone).replace(/\s/g, '');
                            actions.appendChild(call);
                        }
                        card.appendChild(actions);
                        list.insertBefore(card, head.nextSibling);
                    });
                    if (nearHead && picked.near.length) {
                        list.appendChild(nearHead);
                        picked.near.forEach(function (sh) {
                            var card = h('div', 'card stack');
                            var top = h('div', 'row row-wrap');
                            top.appendChild(h('b', '', sh.business_name));
                            var areaText = [sh.area, sh.city].filter(Boolean).join(' · ');
                            if (areaText) top.appendChild(h('span', 'badge', areaText));
                            top.appendChild(h('span', 'badge ok', lang() === 'en' ? 'Merchant' : 'تاجر'));
                            card.appendChild(top);
                            (sh.merchant_products || []).forEach(function (pr) {
                                var line = h('div', 'row');
                                if (pr.image_url) {
                                    var im = h('img', 'thumb');
                                    im.src = pr.image_url;
                                    line.appendChild(im);
                                }
                                var main = h('div', 'item-main');
                                main.appendChild(h('div', 'item-name', pr.name));
                                var sub = h('div', 'item-sub');
                                var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                                sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                                main.appendChild(sub);
                                line.appendChild(main);
                                card.appendChild(line);
                            });
                            var acts = h('div', 'row row-wrap');
                            if (sh.phone) {
                                var call = h('a', 'btn btn-sm', t('call'));
                                call.href = 'tel:' + String(sh.phone).replace(/\s/g, '');
                                acts.appendChild(call);
                            }
                            card.appendChild(acts);
                            list.appendChild(card);
                        });
                    }
                });
            }
            var pickedItems = pick(section.items);
            pickedItems.same.forEach(function (item) { list.appendChild(vendorCard(item, section)); });
            if (pickedItems.near.length) {
                var nh = h('div', 'cat-title', (lang() === 'en' ? 'Closest to you: ' : 'أقرب لك: ') + nearLabel());
                nh.style.fontSize = '13px';
                nh.style.opacity = '0.85';
                list.appendChild(nh);
                pickedItems.near.forEach(function (item) { list.appendChild(vendorCard(item, section)); });
            }
            if (!pickedItems.same.length && !pickedItems.near.length && cityOn && myCity) {
                var emptyTxt = lang() === 'en'
                    ? ('Nothing in ' + myCity + ' yet.')
                    : ('لسه مفيش في ' + myCity + ' لسه.');
                if (nearNames.length) {
                    emptyTxt = lang() === 'en'
                        ? ('Nothing in ' + myCity + ' yet, closest to you is ' + nearLabel() + '.')
                        : ('لسه مفيش في ' + myCity + '، أقرب ليك في ' + nearLabel() + '.');
                }
                var empty = h('p', 'muted', emptyTxt);
                list.appendChild(empty);
            }
        }

        function showShop() {
            list.innerHTML = '';
            var loading = h('p', 'muted', lang() === 'en' ? 'Loading your shop…' : 'بنجيب متجرك…');
            list.appendChild(loading);
            myShop().then(function (shop) {
                list.innerHTML = '';
                if (!getSession()) {
                    var gateCard = h('div', 'card stack');
                    gateCard.appendChild(h('h2', '', lang() === 'en' ? 'Sign in first' : 'سجّل دخول الأول'));
                    gateCard.appendChild(h('p', 'muted', lang() === 'en'
                        ? 'Your shop is tied to your account. Sign in and the form opens right after.'
                        : 'متجرك مربوط بحسابك. سجّل دخول وبعدها الفورم هيفتح على طول.'));
                    var goSign = h('button', 'btn btn-wide', lang() === 'en' ? 'Sign in' : 'سجّل دخول');
                    goSign.type = 'button';
                    goSign.addEventListener('click', function () { go('#/settings'); });
                    gateCard.appendChild(goSign);
                    list.appendChild(gateCard);
                    return;
                }
                var card = h('div', 'card stack');
                if (shop) {
                    var head = h('div', 'row row-wrap');
                    head.appendChild(h('b', '', shop.business_name));
                    head.appendChild(h('span', 'badge' + (shop.published ? ' ok' : ''), shop.published
                        ? (lang() === 'en' ? 'Published' : 'منشور')
                        : (lang() === 'en' ? 'Hidden' : 'مخفي')));
                    card.appendChild(head);
                    card.appendChild(h('p', 'muted', [shopCatName(shop.category), shop.area, shop.city, shop.phone].filter(Boolean).join(' · ')));
                    var editBtn = h('button', 'btn btn-soft btn-sm', t('edit'));
                    editBtn.type = 'button';
                    editBtn.addEventListener('click', function () { openShopSheet(shop); });
                    card.appendChild(editBtn);
                    var addBtn = h('button', 'btn btn-sm', t('addProduct'));
                    addBtn.type = 'button';
                    addBtn.addEventListener('click', function () { openProductForm(shop.id); });
                    card.appendChild(addBtn);
                    list.appendChild(card);
                    (shop.merchant_products || []).forEach(function (pr) {
                        var pc = h('div', 'card row');
                        if (pr.image_url) {
                            var im = h('img', 'thumb');
                            im.src = pr.image_url;
                            pc.appendChild(im);
                        }
                        var main = h('div', 'item-main');
                        main.appendChild(h('div', 'item-name', pr.name));
                        var sub = h('div', 'item-sub');
                        var mineFinal = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                        sub.appendChild(h('span', '', money(mineFinal) + ' ' + cur()));
                        if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                        if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                        main.appendChild(sub);
                        pc.appendChild(main);
                        var pacts = h('div', 'row row-wrap');
                        var editP = h('button', 'btn btn-ghost btn-sm', t('edit'));
                        editP.type = 'button';
                        editP.addEventListener('click', function () { openProductForm(shop.id, pr); });
                        pacts.appendChild(editP);
                        var delP = h('button', 'btn btn-ghost btn-sm', t('remove'));
                        delP.type = 'button';
                        delP.addEventListener('click', function () {
                            if (!confirm(lang() === 'en' ? 'Delete this product?' : 'تحذف المنتج ده؟')) return;
                            delP.disabled = true;
                            deleteShopProduct(pr.id).then(function (res) {
                                delP.disabled = false;
                                if (!res.ok) { toast('مش قادر أحذف المنتج دلوقتي. جرّب تاني.'); return; }
                                toast(t('deleted'));
                                render();
                            });
                        });
                        pacts.appendChild(delP);
                        pc.appendChild(pacts);
                        list.appendChild(pc);
                    });
                } else {
                    card.appendChild(h('p', 'muted', lang() === 'en' ? 'Create your shop so customers can see your products.' : 'اعمل متجرك عشان العملاء يشوفوا منتجاتك.'));
                    var createBtn = h('button', 'btn', lang() === 'en' ? 'Create my shop' : 'اعمل متجري');
                    createBtn.type = 'button';
                    createBtn.addEventListener('click', function () { openShopSheet(null); });
                    card.appendChild(createBtn);
                    list.appendChild(card);
                }
            });
        }

        function showPublicShops() {
            list.innerHTML = '';
            var loading = h('p', 'muted', lang() === 'en' ? 'Loading shops…' : 'بنجيب المتاجر…');
            list.appendChild(loading);
            publicShops().then(function (shops) {
                list.innerHTML = '';
                if (!shops.length) {
                    list.appendChild(h('div', 'empty', lang() === 'en' ? 'No published shops yet.' : 'مفيش متاجر منشورة لسه.'));
                    return;
                }
                shops.forEach(function (shop) {
                    var card = h('div', 'card stack');
                    var head = h('div', 'row row-wrap');
                    head.appendChild(h('b', '', shop.business_name));
                    head.appendChild(h('span', 'badge', shopCatName(shop.category)));
                    var areaText = [shop.area, shop.city].filter(Boolean).join(' · ');
                    if (areaText) head.appendChild(h('span', 'badge', areaText));
                    card.appendChild(head);
                    var actions = h('div', 'row row-wrap');
                    if (shop.phone) {
                        var call = h('a', 'btn btn-sm', t('call'));
                        call.href = 'tel:' + String(shop.phone).replace(/\s/g, '');
                        actions.appendChild(call);
                    }
                    card.appendChild(actions);
                    (shop.merchant_products || []).forEach(function (pr) {
                        var line = h('div', 'row');
                        if (pr.image_url) {
                            var im = h('img', 'thumb');
                            im.src = pr.image_url;
                            line.appendChild(im);
                        }
                        var main = h('div', 'item-main');
                        main.appendChild(h('div', 'item-name', pr.name));
                        var sub = h('div', 'item-sub');
                        var finalPrice = pr.discount ? Math.round(pr.price * (1 - pr.discount / 100)) : pr.price;
                        sub.appendChild(h('span', '', money(finalPrice) + ' ' + cur()));
                        if (pr.discount) sub.appendChild(h('span', 'badge warn', '-' + pr.discount + '%'));
                        if (pr.delivery) sub.appendChild(h('span', '', t('delivery') + ': ' + money(pr.delivery)));
                        main.appendChild(sub);
                        line.appendChild(main);
                        card.appendChild(line);
                    });
                    list.appendChild(card);
                });
            });
        }

        if (isMerchant) {
            var shopChip = h('button', 'chip', lang() === 'en' ? 'My shop' : 'متجري');
            shopChip.type = 'button';
            shopChip.dataset.sec = 'shop';
            activeRender = showShop;
            shopChip.addEventListener('click', function () { activeRender = showShop; paintChips('shop'); showShop(); });
            chips.appendChild(shopChip);
        }
        var shopsChip = h('button', 'chip', lang() === 'en' ? 'Merchant products' : 'منتجات التجار');
        shopsChip.type = 'button';
        shopsChip.dataset.sec = 'shops';
        shopsChip.addEventListener('click', function () { activeRender = showPublicShops; paintChips('shops'); showPublicShops(); });
        chips.appendChild(shopsChip);

        if (visibleSections.length) {
            visibleSections.forEach(function (section) {
                var chip = h('button', 'chip', lang() === 'en' ? section.title_en : section.title_ar);
                chip.type = 'button';
                chip.dataset.sec = section.id;
                chip.addEventListener('click', function () {
                    activeRender = function () { showVendors(section); };
                    paintChips(section.id);
                    showVendors(section);
                });
                chips.appendChild(chip);
            });
        }
        if (myCity) {
            var cityBar = h('div', 'chips');
            cityBar.style.margin = '8px 0 0';
            var mineChip = h('button', 'chip' + (cityOn ? ' is-on' : ''), (lang() === 'en' ? 'My city: ' : 'مدينتي: ') + myCity);
            mineChip.type = 'button';
            var allChip = h('button', 'chip' + (cityOn ? '' : ' is-on'), lang() === 'en' ? 'All governorates' : 'كل المحافظات');
            allChip.type = 'button';
            mineChip.addEventListener('click', function () {
                cityOn = true;
                mineChip.className = 'chip is-on';
                allChip.className = 'chip';
                if (activeRender) activeRender();
            });
            allChip.addEventListener('click', function () {
                cityOn = false;
                mineChip.className = 'chip';
                allChip.className = 'chip is-on';
                if (activeRender) activeRender();
            });
            cityBar.appendChild(mineChip);
            cityBar.appendChild(allChip);
            var citySet = {};
            ((window.LINA_VENDORS && window.LINA_VENDORS.sections) || []).forEach(function (sec) {
                (sec.items || []).forEach(function (it) {
                    var g = cityOf(it);
                    if (g) citySet[g] = true;
                });
            });
            var avail = Object.keys(citySet);
            avail.forEach(function (g) {
                if (g === myCity) return;
                var c = h('button', 'chip', g);
                c.type = 'button';
                c.addEventListener('click', function () {
                    S.profile.city = g;
                    save();
                    toast(lang() === 'en' ? 'Showing ' + g : 'بنعرض لك ' + g);
                    render();
                });
                cityBar.appendChild(c);
            });
            root.appendChild(cityBar);
            if (!citySet[myCity]) {
                var soon = h('p', 'muted', lang() === 'en'
                    ? ('Nothing in ' + myCity + ' yet. Coming soon there.')
                    : ('لسه مفيش تجار في ' + myCity + '. قريبًا إن شاء الله.'));
                soon.style.fontSize = '12px';
                root.appendChild(soon);
            }
        }
        root.appendChild(chips);
        root.appendChild(list);

        if (isMerchant && subTab === 'all') {
            paintChips('shops');
            activeRender = showPublicShops;
            showPublicShops();
        } else if (isMerchant) {
            paintChips('shop');
            activeRender = showShop;
            showShop();
        } else if (visibleSections.length) {
            paintChips(visibleSections[0].id);
            activeRender = function () { showVendors(visibleSections[0]); };
            showVendors(visibleSections[0]);
        } else {
            paintChips('shops');
            activeRender = showPublicShops;
            showPublicShops();
        }
    };

    function openProductSheet() {
        openSheet(t('addProduct'), function (sheet, close) {
            var nameInput = textInput(t('productName'), 'text', '');
            var priceInput = textInput(t('price'), 'number', '0');
            var deliveryInput = textInput(t('delivery'), 'number', '0');
            var discountInput = textInput(t('discount') + ' %', 'number', '0');
            sheet.appendChild(nameInput.wrap);
            var row = h('div', 'row');
            row.appendChild(priceInput.wrap);
            row.appendChild(deliveryInput.wrap);
            sheet.appendChild(row);
            sheet.appendChild(discountInput.wrap);

            var imageData = null;
            var pickBtn = h('button', 'btn btn-soft btn-sm', t('images'));
            pickBtn.type = 'button';
            var fileInput = h('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var f = fileInput.files && fileInput.files[0];
                if (!f) return;
                shrinkImage(f, function (dataUrl) { imageData = dataUrl; toast(t('saved')); });
            });
            pickBtn.addEventListener('click', function () { fileInput.click(); });
            sheet.appendChild(pickBtn);
            sheet.appendChild(fileInput);

            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var saveBtn = h('button', 'btn btn-wide', t('saveProduct'));
            saveBtn.type = 'button';
            saveBtn.addEventListener('click', function () {
                var name = nameInput.input.value.trim();
                if (name.length < 2) { err.textContent = t('required'); return; }
                S.products.push({
                    id: uid(),
                    name: name,
                    price: Number(priceInput.input.value) || 0,
                    delivery: Number(deliveryInput.input.value) || 0,
                    discount: Number(discountInput.input.value) || 0,
                    image: imageData,
                    owner: S.profile.name,
                    at: new Date().toISOString()
                });
                save();
                close();
                toast(t('saved'));
                render();
            });
            sheet.appendChild(saveBtn);
        });
    }

    /* ---------------- feedback (complaints and suggestions) ---------------- */

    function mailFeedback(row) {
        // محاولة إضافية بس: FormSubmit من غير حساب ولا مفتاح. لو فشلت الشكوى بتفضل في الداتابيز واللوحة.
        try {
            var body = new URLSearchParams();
            body.set('_subject', 'Lina: ' + (row.kind === 'suggestion' ? 'اقتراح' : 'شكوى'));
            body.set('_template', 'table');
            body.set('_captcha', 'false');
            body.set('النوع', row.kind === 'suggestion' ? 'اقتراح' : 'شكوى');
            body.set('الرسالة', row.message);
            body.set('الاسم', row.user_name || '');
            body.set('التليفون', row.contact || '');
            body.set('الصفحة', row.page || '');
            body.set('الوقت', row.created_at);
            fetch('https://formsubmit.co/technologybsvi@gmail.com', { method: 'POST', mode: 'no-cors', body: body })
                .catch(function () {});
        } catch (e) { /* ignore */ }
        return Promise.resolve(false);
    }

    function saveFeedback(row) {
        var local = [];
        try { local = JSON.parse(localStorage.getItem('lina.feedbackQueue') || '[]'); } catch (e) { local = []; }
        local.push(row);
        try { localStorage.setItem('lina.feedbackQueue', JSON.stringify(local)); } catch (e) {}
        var payload = {
            kind: row.kind,
            message: row.message,
            contact: row.contact || null,
            user_name: row.user_name || null,
            page: row.page || null,
            user_id: row.user_id || null,
            created_at: row.created_at
        };
        return sbFetch('lina_feedback', { method: 'POST', headers: { 'Prefer': 'return=minimal' }, body: payload })
            .then(function (res) { return !!res.ok; })
            .catch(function () { return false; })
            .then(function (dbOk) {
                return mailFeedback(row).then(function (mailOk) { return dbOk || mailOk; });
            }).then(function (ok) {
            if (ok) {
                try {
                    var rest = JSON.parse(localStorage.getItem('lina.feedbackQueue') || '[]');
                    rest = rest.filter(function (x) { return x.local_id !== row.local_id; });
                    localStorage.setItem('lina.feedbackQueue', JSON.stringify(rest));
                } catch (e) {}
            }
            return ok;
        });
    }

    /* ---------------- الصفحات القانونية: الخصوصية، الشروط، حذف الحساب ---------------- */

    function legalPack() { return window.LINA_LEGAL || {}; }

    function legalDoc(key) {
        var pack = legalPack();
        var docs = pack[lang()] || pack.ar || {};
        return docs[key] || { title: '', blocks: [] };
    }

    /* لينك يفتح في تاب جديد: عشان اللي بيسجل ما يضيعش الإيميل اللي كتبه */
    function legalOpenLink(hash, label) {
        var a = h('a', 'legal-inline', label);
        a.href = hash;
        a.target = '_blank';
        a.rel = 'noopener';
        return a;
    }

    function legalHeader(root) {
        var row = h('div', 'legal-head');
        var lg = h('img', 'legal-logo');
        lg.src = './icons/icon-192.png';
        lg.alt = 'Lina';
        row.appendChild(lg);
        row.appendChild(h('div', 'legal-brand', 'Lina'));
        var back = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Back' : 'رجوع');
        back.type = 'button';
        back.addEventListener('click', function () {
            if (window.history.length > 1) window.history.back();
            else go('#/');
        });
        row.appendChild(back);
        root.appendChild(row);
    }

    function legalPage(root, key) {
        var en = lang() === 'en';
        var pack = legalPack();
        var doc = legalDoc(key);
        /* لو فيه حساب مفتوح، الشريط العلوي والقائمة موجودين، مش محتاجين هيدر تاني */
        if (!getSession()) legalHeader(root);
        root.appendChild(h('h1', '', doc.title));
        root.appendChild(h('p', 'tiny', en ? (pack.updated_en || '') : (pack.updated_ar || '')));
        var card = h('div', 'card stack legal');
        (doc.blocks || []).forEach(function (b) {
            var kind = b[0];
            if (kind === 'h') card.appendChild(h('h3', 'legal-h', b[1]));
            else if (kind === 'ul') {
                var ul = h('ul', 'legal-ul');
                (b[1] || []).forEach(function (line) { ul.appendChild(h('li', '', line)); });
                card.appendChild(ul);
            } else if (kind === 'summary') card.appendChild(h('p', 'legal-summary', b[1]));
            else if (kind === 'mail') {
                var mail = h('a', 'legal-mail', pack.contact || '');
                mail.href = 'mailto:' + (pack.contact || '');
                card.appendChild(mail);
            } else card.appendChild(h('p', 'muted', b[1]));
        });
        root.appendChild(card);
    }

    routes['privacy'] = function (root) { legalPage(root, 'privacy'); };
    routes['terms'] = function (root) { legalPage(root, 'terms'); };

    /* حذف الحساب: مسح نسخة التليفون فورًا، وطلب حذف الحساب من السيرفر بالإيميل */
    function wipeDeviceCopy() {
        var s = getSession();
        var key = bucketKey();
        try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
        try { localStorage.removeItem(KEY + ':guest'); } catch (e) { /* ignore */ }
        try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
        try { if (window.indexedDB) indexedDB.deleteDatabase(INV_DB); } catch (e) { /* ignore */ }
        try { if (s && s.userId) clearCodeOk(s.userId); } catch (e) { /* ignore */ }
        S = defaults();
        save();
        return true;
    }

    routes['delete'] = function (root) {
        var en = lang() === 'en';
        var pack = legalPack();
        legalPage(root, 'delete');

        var sess = getSession();
        var accountEmail = (sess && sess.email) || '';
        var card = h('div', 'card stack');
        card.appendChild(h('h2', '', en ? 'Do it now' : 'اعملها دلوقتي'));

        var wiped = h('p', 'tiny', '');

        var wipeBtn = h('button', 'btn btn-soft btn-wide', en ? 'Clear the data on this phone' : 'امسح بيانات التليفون');
        wipeBtn.type = 'button';
        wipeBtn.addEventListener('click', function () {
            if (!confirm(en
                ? 'This clears the list and the invoice photos saved on this phone and signs you out. The copy on the server stays until you ask for the account to be deleted. Continue?'
                : 'ده بيمسح القايمة وصور الفواتير المحفوظة على التليفون ده وبيسجّل خروجك. النسخة اللي على السيرفر بتفضل لحد ما تطلب حذف الحساب. نكمّل؟')) return;
            wipeDeviceCopy();
            wiped.textContent = en
                ? 'The data on this phone is cleared and you are signed out.'
                : 'اتمسحت بيانات التليفون وخرجت من الحساب.';
            try { toast(en ? 'Cleared' : 'اتمسح'); } catch (e) { /* ignore */ }
        });
        card.appendChild(wipeBtn);

        var subject = en ? 'Delete my Lina account' : 'حذف حساب لينا';
        var body = (en
            ? 'Hello BSVI Technology,\n\nPlease delete my Lina account and all its data.\n\nAccount email: '
            : 'أهلاً BSVI Technology،\n\nبرجاء حذف حسابي على لينا وكل بياناته.\n\nإيميل الحساب: ')
            + (accountEmail || (en ? '(write the email you sign in with)' : '(اكتب الإيميل اللي بتدخل بيه)'))
            + (en ? '\n\nThank you.' : '\n\nشكرًا.');
        var mailBtn = h('a', 'btn btn-wide', en ? 'Send the deletion request by email' : 'ابعت طلب الحذف بالإيميل');
        mailBtn.href = 'mailto:' + (pack.contact || '') + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        card.appendChild(mailBtn);

        card.appendChild(h('p', 'muted', en
            ? 'If the mail app does not open, write to the address on this page from the email you sign in with. We confirm within 7 working days and delete within 30 days.'
            : 'لو تطبيق الإيميل ما فتحش، ابعت من الإيميل اللي بتدخل بيه على العنوان اللي فوق. بنأكد الطلب خلال 7 أيام عمل وبننفّذه خلال 30 يوم.'));
        card.appendChild(wiped);
        root.appendChild(card);

        /* حذف ذاتي: طلب من جوه التطبيق، مهلة ٧ أيام، ورابط إلغاء */
        if (sess) {
            var selfCard = h('div', 'card stack');
            selfCard.appendChild(h('h2', '', en ? 'Delete from inside the app' : 'احذف من جوه التطبيق'));
            var cancelTok = '';
            try {
                var mm = String(location.hash || '').match(/[?&]cancel=([A-Za-z0-9]+)/);
                if (mm) cancelTok = mm[1];
            } catch (e) { cancelTok = ''; }

            if (cancelTok) {
                var cMsg = h('p', 'muted', en ? 'Cancelling…' : 'بنلغي الطلب…');
                selfCard.appendChild(cMsg);
                accountFn({ action: 'cancel', token: cancelTok }).then(function (res) {
                    if (res.ok) {
                        cMsg.textContent = en ? 'Cancelled. Your account stays as it is.' : 'اتلغى الطلب. حسابك فضل زي ما هو.';
                        if (S.settings) { S.settings.deletionToken = ''; save(); }
                    } else {
                        cMsg.textContent = en ? 'This cancel link is not valid any more.' : 'رابط الإلغاء ده مش صالح خلاص.';
                    }
                }).catch(function () { cMsg.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر'; });
            } else {
                var stTok = (S.settings && S.settings.deletionToken) || '';
                var stateBox = h('div', 'stack');
                selfCard.appendChild(stateBox);
                var paintState = function (row) {
                    stateBox.innerHTML = '';
                    if (!row) return;
                    if (row.cancelled_at) {
                        stateBox.appendChild(h('p', 'muted', en ? 'Your earlier request was cancelled.' : 'طلبك القديم اتلغى.'));
                        return;
                    }
                    var when = '';
                    try { when = new Date(row.scheduled_for).toLocaleDateString(en ? 'en-GB' : 'ar-EG'); } catch (e) { when = ''; }
                    stateBox.appendChild(h('p', '', en
                        ? 'Your account is scheduled for deletion on ' + when + '. You can cancel until then.'
                        : 'حسابك متحدد للحذف يوم ' + when + '. تقدر تلغي لحد اليوم ده.'));
                    var cancelBtn = h('button', 'btn btn-soft btn-sm', en ? 'Cancel the deletion' : 'الغِ الحذف');
                    cancelBtn.type = 'button';
                    cancelBtn.addEventListener('click', function () {
                        accountFn({ action: 'cancel', token: stTok }).then(function (res) {
                            if (res.ok) { S.settings.deletionToken = ''; save(); toast(en ? 'Cancelled' : 'اتلغى'); render(); }
                            else toast(en ? 'Could not cancel' : 'معرفناش نلغي');
                        });
                    });
                    stateBox.appendChild(cancelBtn);
                };
                if (stTok) {
                    accountFn({ action: 'status', token: stTok }).then(function (res) {
                        if (res.ok && res.body && res.body.row) paintState(res.body.row);
                    }).catch(function () {});
                }
                selfCard.appendChild(h('p', 'muted', en
                    ? 'This deletes your account and your data after 7 days. Until then you can cancel with the link we show you. If you have a partner, the shared list stays with them.'
                    : 'ده بيحذف حسابك وبياناتك بعد ٧ أيام. لحد ما الوقت ده يجي تقدر تلغي بالرابط اللي هنوريك. لو عندك شريك مربوط، القايمة المشتركة بتفضل معاه.'));
                var confInput = textInput(en ? 'Type: delete my account' : 'اكتب: احذف حسابي', 'text', '');
                selfCard.appendChild(confInput.wrap);
                var askBtn = h('button', 'btn btn-danger btn-wide', en ? 'Delete my account' : 'احذف حسابي');
                askBtn.type = 'button';
                var askMsg = h('p', 'tiny', '');
                askBtn.addEventListener('click', function () {
                    var want = en ? 'delete my account' : 'احذف حسابي';
                    if (String(confInput.input.value || '').trim() !== want) {
                        askMsg.textContent = en ? 'Write the sentence exactly as shown.' : 'اكتب الجملة زي ما هي بالظبط.';
                        return;
                    }
                    askBtn.disabled = true;
                    accountFn({ action: 'request' }).then(function (res) {
                        askBtn.disabled = false;
                        if (!res.ok || !res.body || !res.body.token) {
                            askMsg.textContent = en ? 'Could not send the request. Try again.' : 'معرفناش نسجل الطلب. جرّب تاني.';
                            return;
                        }
                        S.settings.deletionToken = res.body.token;
                        save();
                        var link = location.origin + location.pathname + '#/delete?cancel=' + res.body.token;
                        var when = '';
                        try { when = new Date(res.body.scheduled_for).toLocaleDateString(en ? 'en-GB' : 'ar-EG'); } catch (e) { when = ''; }
                        askMsg.textContent = (en ? 'Requested. Deletion date: ' : 'اتسجل. يوم الحذف: ') + when + (en ? ' — keep this cancel link: ' : ' — احفظ رابط الإلغاء: ') + link;
                        askBtn.disabled = true;
                        confInput.input.disabled = true;
                    }).catch(function () {
                        askBtn.disabled = false;
                        askMsg.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
                    });
                });
                selfCard.appendChild(askBtn);
                selfCard.appendChild(askMsg);
            }
            root.appendChild(selfCard);
        }
    };

    routes['about'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'About Lina' : 'عن التطبيق'));
        var c1 = h('div', 'card stack');
        c1.appendChild(h('h2', '', 'Lina · لينا'));
        c1.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Lina keeps the wedding preparation list for both of you in one place: items, prices, invoices, warranties, and the movables list ready to print.'
            : 'لينا بتحفظ قايمة تجهيز الجواز لك ولشريكك في مكان واحد: البنود والأسعار والفواتير والضمانات، وقائمة المنقولات جاهزة للطباعة.'));
        root.appendChild(c1);
        var c2 = h('div', 'card stack');
        c2.appendChild(h('h2', '', lang() === 'en' ? 'Talk to us' : 'كلّمنا'));
        c2.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Any complaint or idea goes straight to us from the feedback page.'
            : 'أي شكوى أو اقتراح بيوصلنا على طول من صفحة الشكاوي والاقتراحات.'));
        var fbBtn2 = h('button', 'btn btn-soft btn-sm', lang() === 'en' ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات');
        fbBtn2.type = 'button';
        fbBtn2.addEventListener('click', function () { go('#/feedback'); });
        c2.appendChild(fbBtn2);
        root.appendChild(c2);
    };

    routes['feedback'] = function (root) {
        root.appendChild(h('h1', '', lang() === 'en' ? 'Complaints and suggestions' : 'الشكاوي والاقتراحات'));
        root.appendChild(h('p', 'muted', lang() === 'en'
            ? 'Tell us anything that bothers you, or any idea that makes Lina better. We read every message.'
            : 'قولنا أي حاجة مضايقاك، أو أي اقتراح يخلي لينا أحسن. بنقرا كل رسالة.'));

        var kind = 'complaint';
        var seg = h('div', 'seg');
        var pairs = [['complaint', lang() === 'en' ? 'Complaint' : 'شكوى'], ['suggestion', lang() === 'en' ? 'Suggestion' : 'اقتراح']];
        pairs.forEach(function (pair) {
            var b = h('button', kind === pair[0] ? 'is-on' : '', pair[1]);
            b.type = 'button';
            b.addEventListener('click', function () {
                kind = pair[0];
                Array.prototype.forEach.call(seg.children, function (c, i) { c.className = pairs[i][0] === kind ? 'is-on' : ''; });
            });
            seg.appendChild(b);
        });
        var card = h('div', 'card stack');
        card.appendChild(h('h2', '', lang() === 'en' ? 'Your message' : 'رسالتك'));
        card.appendChild(seg);
        var area = h('textarea', 'input');
        area.rows = 6;
        area.placeholder = lang() === 'en' ? 'Write it here…' : 'اكتبها هنا…';
        card.appendChild(area);
        var contactIn = textInput(lang() === 'en' ? 'Your phone (optional)' : 'تليفونك (لو تحب)', 'tel', '01xxxxxxxxx');
        contactIn.input.value = (S.profile && S.profile.phone) || '';
        card.appendChild(contactIn.wrap);
        var msg = h('p', 'error', '');
        card.appendChild(msg);
        var send = h('button', 'btn btn-wide', lang() === 'en' ? 'Send' : 'إرسال');
        send.type = 'button';
        send.addEventListener('click', function () {
            msg.textContent = '';
            var text = area.value.trim();
            if (text.length < 4) { msg.textContent = lang() === 'en' ? 'Write a bit more first.' : 'اكتب شوية كلام الأول.'; return; }
            send.disabled = true;
            var session = getSession();
            var row = {
                local_id: 'fb-' + Date.now(),
                kind: kind,
                message: text.slice(0, 4000),
                contact: contactIn.input.value.trim(),
                user_name: (S.profile && S.profile.name) || '',
                page: (location.hash || '#/'),
                created_at: new Date().toISOString(),
                user_id: session ? session.userId : null
            };
            saveFeedback(row).then(function (ok) {
                send.disabled = false;
                if (ok) {
                    area.value = '';
                    toast(lang() === 'en' ? 'We got it. Thank you.' : 'وصلتنا. شكراً ليك.');
                } else {
                    msg.textContent = lang() === 'en'
                        ? 'The message did not go through, but it is saved on your phone. Press send again when the internet is back.'
                        : 'الرسالة ما وصلتش، بس محفوظة على تليفونك. دوس إرسال تاني لما النت يرجع.';
                }
            });
        });
        card.appendChild(send);
        root.appendChild(card);
    };

    /* ---------------- admin ---------------- */

    routes['admin'] = function (root) {
        root.appendChild(h('h1', '', t('admin')));
        var gate = h('div', 'card', lang() === 'en' ? 'Checking permissions...' : 'بنتأكد من الصلاحيات...');
        root.appendChild(gate);
        checkAdmin().then(function (ok) {
            if (!ok) {
                gate.textContent = t('adminOnly');
                return;
            }
            gate.remove();
            renderAdminPanel(root);
        });
    };

    function renderAdminPanel(root) {
        var card = h('div', 'card stack');
        var statsRow = h('div', 'row row-wrap');
        var accKv = h('div', 'kv', lang() === 'en' ? 'Accounts: …' : 'الحسابات: …');
        var shopKv = h('div', 'kv', lang() === 'en' ? 'Shops: …' : 'المتاجر: …');
        var pubKv = h('div', 'kv', lang() === 'en' ? 'Published: …' : 'منشور: …');
        statsRow.appendChild(accKv);
        statsRow.appendChild(shopKv);
        statsRow.appendChild(pubKv);
        card.appendChild(statsRow);
        card.appendChild(h('div', 'kv', t('email') + ': ' + getSession().email));
        card.appendChild(h('div', 'kv', (lang() === 'en' ? 'Panel address: ' : 'لينك اللوحة: ') + '/#/admin'));
        root.appendChild(card);

        var searchWrap = h('div', 'card stack');
        var searchInput = textInput(lang() === 'en' ? 'Search by email' : 'دوّر بالإيميل', 'search', 'name@example.com');
        searchWrap.appendChild(searchInput.wrap);
        root.appendChild(searchWrap);

        var fbOut = h('div', 'stack');
        fbOut.style.marginTop = '12px';
        fbOut.appendChild(h('h2', '', 'الشكاوي والاقتراحات'));
        var fbList = h('div', 'stack');
        fbList.appendChild(h('p', 'muted', 'بنجيب الرسائل…'));
        fbOut.appendChild(fbList);
        root.appendChild(fbOut);
        sbFetch('rpc/lina_feedback_list', { method: 'POST', body: {} }).then(function (res) {
            fbList.innerHTML = '';
            var rows = res.ok && Array.isArray(res.data) ? res.data : [];
            if (!rows.length) { fbList.appendChild(h('p', 'muted', 'مفيش رسائل لسه.')); return; }
            rows.forEach(function (f) {
                var c = h('div', 'card stack');
                var head = h('div', 'row row-wrap');
                head.appendChild(h('b', '', f.kind === 'suggestion' ? 'اقتراح' : 'شكوى'));
                head.appendChild(h('span', 'badge', (f.created_at || '').slice(0, 16).replace('T', ' ')));
                c.appendChild(head);
                c.appendChild(h('p', '', f.message));
                c.appendChild(h('div', 'item-sub', [f.user_name, f.contact, f.page].filter(Boolean).join(' · ')));
                fbList.appendChild(c);
            });
        });

        var out = h('div', 'stack');
        out.style.marginTop = '12px';
        root.appendChild(out);
        out.appendChild(h('p', 'muted', 'بتحميل الحسابات…'));
        fetch(SUPABASE_URL + '/rest/v1/rpc/lina_admin_overview', {
            method: 'POST',
            headers: {
                'apikey': SUPABASE_KEY,
                'Authorization': 'Bearer ' + getSession().token,
                'Content-Type': 'application/json'
            },
            body: '{}'
        }).then(function (r) { return r.json(); }).then(function (data) {
            out.innerHTML = '';
            if (!Array.isArray(data)) {
                accKv.textContent = lang() === 'en' ? 'Accounts: —' : 'الحسابات: —';
                out.appendChild(h('p', 'muted', 'مفيش بيانات متاحة: ' + JSON.stringify(data).slice(0, 140)));
                return;
            }
            accKv.textContent = (lang() === 'en' ? 'Accounts: ' : 'الحسابات: ') + data.length;
            if (!data.length) out.appendChild(h('p', 'muted', 'مفيش حسابات لسه.'));
            function paintUsers(filter) {
                Array.prototype.slice.call(out.querySelectorAll('.admin-user')).forEach(function (n) { n.remove(); });
                var q = String(filter || '').trim().toLowerCase();
                var shown = data.filter(function (u) {
                    if (!q) return true;
                    return (String(u.email || '') + ' ' + String(u.display_name || '')).toLowerCase().indexOf(q) > -1;
                });
                if (!shown.length) {
                    out.appendChild(h('p', 'muted admin-user', 'مفيش حساب بالبحث ده.'));
                    return;
                }
                shown.forEach(function (u) { renderAdminUser(u); });
            }
            searchInput.input.addEventListener('input', function () { paintUsers(searchInput.input.value); });
            function renderAdminUser(u) {
                var row = h('div', 'card row admin-user');
                var main = h('div', 'item-main');
                main.appendChild(h('div', 'item-name', u.display_name || u.email || u.id));
                main.appendChild(h('div', 'item-sub', (u.email || '') + ' · ' + (u.role || 'user') + (u.suspended ? ' · موقوف' : '')));
                var detail = h('div', 'item-sub');
                detail.textContent = 'ID: ' + u.id + (u.created_at ? ' · ' + String(u.created_at).slice(0, 10) : '');
                detail.style.display = 'none';
                main.appendChild(detail);
                var more = h('button', 'btn btn-ghost btn-sm', 'تفاصيل');
                more.type = 'button';
                more.addEventListener('click', function () {
                    detail.style.display = detail.style.display === 'none' ? '' : 'none';
                });
                main.appendChild(more);
                row.appendChild(main);
                var toggle = h('button', 'btn btn-ghost btn-sm', u.suspended ? 'إرجاع' : 'إيقاف');
                toggle.type = 'button';
                toggle.addEventListener('click', function () {
                    var ask = u.suspended
                        ? 'ترجّع حساب ' + (u.email || u.id) + '؟'
                        : 'توقف حساب ' + (u.email || u.id) + '؟ المستخدم مش هيقدر يدخل.';
                    if (!confirm(ask)) return;
                    toggle.disabled = true;
                    sbFetch('rpc/lina_admin_set_suspended', {
                        method: 'POST',
                        body: { p_user: u.id, p_suspended: !u.suspended }
                    }).then(function (res) {
                        toggle.disabled = false;
                        if (res.ok) { toast(t('saved')); render(); }
                        else toast('خطأ: ' + JSON.stringify(res.data).slice(0, 90));
                    });
                });
                row.appendChild(toggle);
                out.appendChild(row);
            }
            paintUsers('');


            var shopsOut = h('div', 'stack');
            shopsOut.style.marginTop = '18px';
            out.appendChild(h('h2', '', 'المتاجر'));
            out.appendChild(shopsOut);
            sbFetch('merchant_shops?select=*,merchant_products(*)&order=created_at.desc')
                .then(function (res) {
                    var shops = res.ok && Array.isArray(res.data) ? res.data : [];
                    var totalProducts = 0;
                    shops.forEach(function (sh) { totalProducts += (sh.merchant_products || []).length; });
                    var publishedCount = shops.filter(function (sh) { return sh.published; }).length;
                    shopKv.textContent = (lang() === 'en' ? 'Shops: ' : 'المتاجر: ') + shops.length + (lang() === 'en' ? ' · products: ' : ' · منتجات: ') + totalProducts;
                    pubKv.textContent = (lang() === 'en' ? 'Published: ' : 'منشور: ') + publishedCount;
                    if (!shops.length) { shopsOut.appendChild(h('p', 'muted', 'مفيش متاجر.')); return; }
                    shops.forEach(function (shop) {
                        var card = h('div', 'card row');
                        var main = h('div', 'item-main');
                        main.appendChild(h('div', 'item-name', shop.business_name));
                        var pCount = (shop.merchant_products || []).length;
                        main.appendChild(h('div', 'item-sub', [shopCatName(shop.category), shop.city, pCount + ' منتج', shop.published ? 'منشور' : 'مخفي'].filter(Boolean).join(' · ')));
                        if (shop.published && pCount === 0) {
                            main.appendChild(h('div', 'item-sub', 'منشور من غير منتجات: يفضل يتخفي لحد ما يضيف منتج.'));
                        }
                        (shop.merchant_products || []).forEach(function (pr) {
                            main.appendChild(h('div', 'item-sub', '• ' + pr.name + ' — ' + money(pr.price)));
                        });
                        card.appendChild(main);
                        var pub = h('button', 'btn btn-ghost btn-sm', shop.published ? 'اخفي' : 'انشر');
                        pub.type = 'button';
                        pub.addEventListener('click', function () {
                            if (!shop.published && pCount === 0) {
                                toast('مينفعش ينشر وهو فاضي: لازم منتج واحد على الأقل.');
                                return;
                            }
                            if (!confirm(shop.published ? 'تخفي متجر ' + shop.business_name + '؟' : 'تنشر متجر ' + shop.business_name + '؟')) return;
                            pub.disabled = true;
                            sbFetch('rpc/lina_admin_set_shop_published', {
                                method: 'POST',
                                body: { p_shop: shop.id, p_published: !shop.published }
                            }).then(function (r2) {
                                pub.disabled = false;
                                if (r2.ok) { toast(t('saved')); render(); }
                                else toast('خطأ: ' + JSON.stringify(r2.data).slice(0, 90));
                            });
                        });
                        card.appendChild(pub);
                        shopsOut.appendChild(card);
                    });
                });
        }).catch(function () {
            out.innerHTML = '';
            out.appendChild(h('p', 'muted', 'مش قادر أوصل للسيرفر.'));
        });
    }

    /* ---------------- install ---------------- */

    var deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        deferredPrompt = e;
    });

    function installHintOff() {
        try { return localStorage.getItem('lina.installHint') === 'off'; } catch (e) { return false; }
    }

    function syncInstallFab(app) {
        var old = document.getElementById('installFab');
        if (old) old.parentNode.removeChild(old);
        var path = (location.hash || '#/').replace(/^#/, '');
        if (isStandalone() || installHintOff() || document.body.classList.contains('has-docbar')) return;
        if (path !== '/' && path !== '') return;
        var bar = h('div', 'install-hint');
        bar.id = 'installFab';
        var b = h('button', 'install-hint-btn', lang() === 'en' ? 'Install Lina' : 'ثبّت Lina');
        b.type = 'button';
        b.addEventListener('click', doInstall);
        bar.appendChild(b);
        var close = h('button', 'install-hint-x', '×');
        close.type = 'button';
        close.setAttribute('aria-label', lang() === 'en' ? 'Hide' : 'خبي');
        close.addEventListener('click', function () {
            try { localStorage.setItem('lina.installHint', 'off'); } catch (e) {}
            if (bar.parentNode) bar.parentNode.removeChild(bar);
        });
        bar.appendChild(close);
        var ctl = document.getElementById('topbarCtl');
        if (ctl) ctl.insertBefore(bar, ctl.children[1] || null);
        else {
            var anchor = app.children[1] || null;
            app.insertBefore(bar, anchor);
        }
    }

    window.addEventListener('appinstalled', function () {
        var o = document.getElementById('installFab');
        if (o) o.parentNode.removeChild(o);
    });

    function isStandalone() {
        return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    }

    function doInstall() {
        if (isStandalone()) { toast(lang() === 'en' ? 'Already installed' : 'التطبيق متثبت بالفعل'); return; }
        if (deferredPrompt) {
            var p = deferredPrompt;
            deferredPrompt = null;
            p.prompt();
            return;
        }
        var steps = h('div', 'stack');
        var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        var list = isIOS ? [
            lang() === 'en' ? 'Open this link in Safari, not inside another app.' : 'افتح اللينك في سفاري، مش من جوه تطبيق تاني.',
            lang() === 'en' ? 'Tap the Share button at the bottom.' : 'دوس على زرار المشاركة اللي تحت.',
            lang() === 'en' ? 'Choose Add to Home Screen.' : 'اختار «إضافة إلى الشاشة الرئيسية».',
            lang() === 'en' ? 'Tap Add.' : 'دوس «إضافة».'
        ] : [
            lang() === 'en' ? 'Tap the three dots at the top right in Chrome.' : 'دوس على النقط التلاتة فوق على اليمين في كروم.',
            lang() === 'en' ? 'Choose Install app or Add to Home screen.' : 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
            lang() === 'en' ? 'Tap Install.' : 'دوس «تثبيت».'
        ];
        list.forEach(function (text, i) {
            var row = h('div', 'row');
            row.appendChild(h('span', 'badge', money(i + 1)));
            row.appendChild(h('span', '', text));
            steps.appendChild(row);
        });
        openSheet(lang() === 'en' ? 'Install Lina' : 'ثبّت Lina', function (sheet, close) {
            sheet.appendChild(steps);
            var ok = h('button', 'btn btn-wide', t('close'));
            ok.type = 'button';
            ok.addEventListener('click', close);
            sheet.appendChild(ok);
        });
    }

    /* ---------------- الدور: عريس / عروسة ---------------- */

    function phaseOf() {
        return (S.settings && S.settings.phase === 'after') ? 'after' : 'before';
    }

    function setPhase(p) {
        S.settings.phase = p;
        S.settings.phaseManual = true;
        save();
        toast(p === 'after'
            ? (lang() === 'en' ? 'After our wedding is coming soon' : 'بعد جوازنا لسه قريبًا')
            : (lang() === 'en' ? 'Now showing wedding prep' : 'بقينا بنعرض تجهيزات الجواز'));
        render();
    }

    function phaseSwitch() {
        var wrap = h('div', 'seg');
        [['before', lang() === 'en' ? 'Still preparing' : 'لسه بجهز'], ['after', lang() === 'en' ? 'Married' : 'اتجوزت']].forEach(function (pair) {
            var b = h('button', phaseOf() === pair[0] ? 'is-on' : '', pair[1]);
            b.type = 'button';
            b.addEventListener('click', function () { setPhase(pair[0]); });
            wrap.appendChild(b);
        });
        return wrap;
    }

    function roleOf() {
        var t = S.profile && S.profile.accountType;
        if (t === 'bride' || t === 'merchant' || t === 'groom') return t;
        if (sessionRole === 'bride' || sessionRole === 'merchant' || sessionRole === 'groom') return sessionRole;
        return '';
    }

    function setRole(role) {
        S.settings.roleChosen = true;
        S.settings.pendingRole = role;
        S.settings.theme = role;
        if (S.profile) S.profile.accountType = role;
        save();
        applyTheme();
    }

    function showRoleGate(onDone) {
        var wrap = h('div', 'rolegate');
        var inner = h('div', 'rg-inner');
        var brand = h('div', 'rg-brand');
        var lg = h('img');
        lg.src = './icons/icon-512.png';
        lg.alt = 'Lina';
        brand.appendChild(lg);
        brand.appendChild(h('span', '', 'Lina'));
        inner.appendChild(brand);
        inner.appendChild(h('h1', 'rg-title', lang() === 'en' ? 'Who are you?' : 'إنت مين؟'));
        inner.appendChild(h('p', 'rg-sub', lang() === 'en'
            ? 'Pick your side so the app opens in your colours from the first second.'
            : 'اختار جانبك عشان التطبيق يفتح بألوانك من أول لحظة.'));

        [['groom', 'rg-groom', lang() === 'en' ? 'Groom' : 'عريس', lang() === 'en' ? 'Black & gold' : 'أسود وذهبي'],
         ['bride', 'rg-bride', lang() === 'en' ? 'Bride' : 'عروسة', lang() === 'en' ? 'Soft rose' : 'وردي هادي']].forEach(function (row) {
            var b = h('button', 'rg-card ' + row[1]);
            b.type = 'button';
            var sw = h('span', 'rg-swatch');
            b.appendChild(sw);
            var txt = h('span');
            txt.appendChild(h('b', '', row[2]));
            txt.appendChild(h('span', 'rg-sub2', row[3]));
            b.appendChild(txt);
            b.addEventListener('click', function () {
                setRole(row[0]);
                wrap.style.opacity = '0';
                wrap.style.transition = 'opacity .28s ease';
                setTimeout(function () { wrap.remove(); if (onDone) onDone(); }, 280);
            });
            inner.appendChild(b);
        });
        inner.appendChild(h('p', 'rg-note', lang() === 'en'
            ? 'You can change this any time from Settings.'
            : 'تقدر تغيّرها في أي وقت من الإعدادات.'));
        wrap.appendChild(inner);
        document.getElementById('overlay-root').appendChild(wrap);
        return wrap;
    }

    /* ---------------- بوابة الدخول: إيميل وباسورد، وبعدها كود على الإيميل ---------------- */

    var CODE_OK_KEY = 'lina.codeok.';

    function codeOkFor(id) {
        try { return localStorage.getItem(CODE_OK_KEY + id) === '1'; } catch (e) { return false; }
    }
    function markCodeOk(id) {
        try { localStorage.setItem(CODE_OK_KEY + id, '1'); } catch (e) { /* ignore */ }
    }
    function clearCodeOk(id) {
        try { localStorage.removeItem(CODE_OK_KEY + id); } catch (e) { /* ignore */ }
    }

    function gateShell(app, sub) {
        app.innerHTML = '';
        var wrap = h('div', 'gate');
        /* مفتاح اللغة موجود في كل شاشات الدخول: بيغيّر الاتجاه والكلام فورًا ويفضل محفوظ */
        var topBar = h('div', 'gate-top');
        topBar.style.cssText = 'display:flex;justify-content:flex-end;width:100%;margin-bottom:6px;';
        var langBtn = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'العربية' : 'English');
        langBtn.type = 'button';
        langBtn.addEventListener('click', function () {
            setLang(lang() === 'en' ? 'ar' : 'en');
            render();
        });
        topBar.appendChild(langBtn);
        wrap.appendChild(topBar);
        var brand = h('div', 'gate-brand');
        var lg = h('img', 'gate-logo');
        lg.src = './icons/icon-192.png';
        lg.alt = 'Lina';
        brand.appendChild(lg);
        brand.appendChild(h('div', 'gate-name', 'Lina'));
        wrap.appendChild(brand);
        if (sub) wrap.appendChild(h('p', 'gate-sub', sub));
        var card = h('div', 'card stack');
        wrap.appendChild(card);
        app.appendChild(wrap);
        return card;
    }

    function issueCode() {
        return sbFetch('rpc/lina_code_issue', { method: 'POST', body: {} })
            .then(function (res) {
                if (!res.ok) return 'error';
                return String(res.data == null ? '' : res.data).replace(/"/g, '');
            })
            .catch(function () { return 'error'; });
    }

    function askCode() {
        return issueCode().then(function () { render(); });
    }

    /* الدخول بكود 6 أرقام من عندنا: الإرسال والتحقق عبر دالة lina-login على السيرفر
       (الكود بيتولّد في قاعدة البيانات، الإيميل بيخرج من بريفو، والجلسة بتتصدر بمفتاح الخدمة) */
    function loginFn(body) {
        return fetch(SUPABASE_URL + '/functions/v1/lina-login', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); });
    }

    function otpRequest(email) {
        return loginFn({ action: 'send', email: email }).then(function (res) {
            if (res.status === 200 && res.body && res.body.ok) return res.body;
            return { error: 'send-failed' };
        });
    }

    function codeMessage(err) {
        var en = lang() === 'en';
        if (err === 'wrong') return en ? 'That code is not right. Check the numbers in the email.' : 'الكود مش مظبوط. راجع الأرقام اللي في الرسالة.';
        if (err === 'expired') return en ? 'The code expired. Send a new one.' : 'الكود انتهى. ابعت كود جديد.';
        if (err === 'used') return en ? 'This code was used already. Send a new one.' : 'الكود ده اتستخدم قبل كده. ابعت واحد جديد.';
        if (err === 'no-code') return en ? 'Send a code first.' : 'ابعت كود الأول.';
        if (err === 'format') return en ? 'The code is 6 digits.' : 'الكود 6 أرقام.';
        return en ? 'Could not open it. Try again in a moment.' : 'معرفناش نفتح. جرّب تاني بعد لحظة.';
    }

    /* ---------------- بوابة الدخول: اسم وباسورد، تسجيل جديد بكود إيميل، واستعادة الباسورد ---------------- */

    function authFn(body) {
        return fetch(SUPABASE_URL + '/functions/v1/lina-auth', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); });
    }

    function takenMessage(field) {
        var en = lang() === 'en';
        if (field === 'name') return en ? 'That name is already taken. Pick another name.' : 'الاسم ده متسجّل قبل كده. جرّب اسم تاني.';
        if (field === 'phone') return en ? 'That phone number is already registered. Use another number.' : 'رقم الموبايل ده متسجّل قبل كده. استخدم رقم تاني.';
        if (field === 'email') return en ? 'That email is already registered. Use another email.' : 'الإيميل ده متسجّل قبل كده. استخدم إيميل تاني.';
        return en ? 'Something is already taken. Try different details.' : 'في حاجة من البيانات متسجّلة قبل كده. جرّب بيانات تانية.';
    }

    function authErrorText(res) {
        var en = lang() === 'en';
        var b = (res && res.body) || {};
        if (b.error === 'taken') return takenMessage(b.field);
        if (b.error === 'invalid') return en ? 'The name or the password is wrong. Try again.' : 'الاسم أو الباسورد غلط. جرّب تاني.';
        if (b.error === 'set-password') return en ? 'This account has no password yet. Use "Forgot password" to set one.' : 'الحساب ده لسه من غير باسورد. استخدم «نسيت الباسورد» وتحط واحد.';
        if (b.error === 'no-account') return en ? 'No account with that email.' : 'مفيش حساب بالإيميل ده.';
        if (b.error === 'code') return en ? 'That code is not right. Check the email again.' : 'الكود مش مظبوط. راجع الرسالة تاني.';
        if (b.error === 'expired') return en ? 'The code expired. Send a new one.' : 'الكود انتهى. ابعت واحد جديد.';
        if (b.error === 'name') return en ? 'Write your name (at least 2 letters).' : 'اكتب اسمك (حرفين على الأقل).';
        if (b.error === 'phone') return en ? 'Write a correct phone number.' : 'اكتب رقم موبايل صح.';
        if (b.error === 'email') return en ? 'Write a correct email.' : 'اكتب إيميل صح.';
        if (b.error === 'password' || b.error === 'fields') return en ? 'The password must be 8 characters or more.' : 'الباسورد لازم 8 حروف أو أكتر.';
        if (res && res.status === 401) return en ? 'The name or the password is wrong. Try again.' : 'الاسم أو الباسورد غلط. جرّب تاني.';
        return en ? 'Something went wrong. Try again in a moment.' : 'في حاجة حصلت. جرّب تاني بعد لحظة.';
    }

    function gateLink(text, onClick) {
        var a = h('button', 'btn btn-ghost btn-wide', text);
        a.type = 'button';
        a.addEventListener('click', onClick);
        return a;
    }

    function busy(btn, on, labelIdle, labelBusy) {
        btn.disabled = !!on;
        btn.style.opacity = on ? '.6' : '1';
        btn.textContent = on ? labelBusy : labelIdle;
    }

    /* شاشة الدخول: اسم وباسورد */
    /* شاشة الدور قبل الدخول: عريس أو عروسة، والثيم بيتغيّر فورًا من غير ما يتحفظ قبل الاختيار */
    /* رسم العروسة والعريس: SVG بإضاءة وتظليل، مش أشكال مسطّحة */

    /* شاشة الدور معتمدة من صاحب المنتج (v136) — ممنوع تغيير الشكل أو الكلام من غير كلامه الصريح.
       الصورة من ملفه (icons/splash-hero.png)، السطر، اسم التطبيق، الكارتين، ولينك التاجر الصغير. */
    function renderRoleGate(app) {
        var en = lang() === 'en';
        app.innerHTML = '';
        var wrap = h('div', 'rolegate');
        wrap.style.position = 'relative';
        var topBar = h('div');
        topBar.style.cssText = 'position:absolute;top:14px;inset-inline-end:14px;display:flex;justify-content:flex-end;z-index:3;';
        var langBtn = h('button', 'btn btn-ghost btn-sm', en ? 'العربية' : 'English');
        langBtn.type = 'button';
        langBtn.addEventListener('click', function () { setLang(en ? 'ar' : 'en'); render(); });
        topBar.appendChild(langBtn);
        wrap.appendChild(topBar);

        var inner = h('div', 'rg-inner');
        inner.style.cssText = 'width:100%;max-width:560px;margin:0 auto;display:flex;flex-direction:column;align-items:center;text-align:center;';

        /* صورة العروسة والعريس من ملفه هو، بجودة عالية */
        var art = h('img', 'rg-hero');
        art.src = './icons/splash-hero.png';
        art.alt = '';
        art.style.cssText = 'display:block;width:100%;max-width:290px;height:auto;margin:6px auto 2px;border-radius:26px;';
        inner.appendChild(art);

        inner.appendChild(h('p', 'rg-line', en
            ? 'We are a long road together, not just a wedding.'
            : 'احنا رحلة طويلة مش مجرد جوازة ❤️')).style.cssText = 'margin:12px 0 2px;font-size:16px;line-height:1.6;';
        inner.appendChild(h('div', 'rg-appname', 'Lina')).style.cssText = 'font-size:17px;letter-spacing:.06em;opacity:.8;margin-bottom:16px;font-weight:700;';

        var cards = h('div', 'rg-cards');
        cards.style.cssText = 'display:flex;gap:12px;width:100%;max-width:520px;margin:0 auto;align-items:stretch;justify-content:center;';
        [['groom', en ? 'Groom' : 'عريس', en ? 'My guy, my mate' : 'يا صاحبي، يا زميلي', 'right'],
         ['bride', en ? 'Bride' : 'عروسة', en ? 'Hey beautiful, my love' : 'يا قمراية، يا عمري، يا سكرة', 'left']].forEach(function (row) {
            var b = h('button', 'rg-card rg-' + row[0]);
            b.type = 'button';
            b.style.cssText = 'flex:1 1 0;max-width:250px;display:flex;flex-direction:column;align-items:stretch;gap:0;padding:0;border-radius:24px;overflow:hidden;';
            var win = h('span', 'rg-win');
            win.style.cssText = 'display:block;width:100%;aspect-ratio:1/1;background-image:url(\'./icons/splash-hero.png\');background-size:250% auto;background-position:' + (row[3] === 'left' ? '8% 12%' : '84% 12%') + ';background-repeat:no-repeat;';
            b.appendChild(win);
            var txt = h('span', 'rg-txt');
            txt.style.cssText = 'display:flex;flex-direction:column;gap:2px;padding:10px 8px 14px;';
            txt.appendChild(h('b', '', row[1])).style.cssText = 'font-size:17px;';
            txt.appendChild(h('span', 'rg-sub2', row[2])).style.cssText = 'font-size:12.5px;opacity:.8;line-height:1.5;';
            b.appendChild(txt);
            b.addEventListener('click', function () {
                /* الاختيار بيلوّن الجلسة دي بس؛ الحفظ بيحصل لما التسجيل يخلص */
                S.settings = S.settings || {};
                sessionRole = row[0];
                S.settings.theme = row[0];
                roleGateDone = true;
                applyTheme();
                render();
            });
            cards.appendChild(b);
        });
        inner.appendChild(cards);

        wrap.appendChild(inner);
        app.appendChild(wrap);
    }

    /* شاشة الدخول: اسم وباسورد */
    /* شاشة الدور قبل الدخول: عريس أو عروسة، والثيم بيتغيّر فورًا من غير ما يتحفظ قبل الاختيار */
    /* رسم العروسة والعريس: SVG بإضاءة وتظليل، مش أشكال مسطّحة */


    function renderSignIn(app, note) {
        var en = lang() === 'en';
        var card = gateShell(app, en ? 'Sign in with your name and your password.' : 'ادخل باسمك والباسورد بتاعك.');
        if (note) card.appendChild(h('p', 'tiny', note));

        var nm = textInput(en ? 'Your name' : 'اسمك', 'text', en ? 'Your name on Lina' : 'اسمك على لينا');
        nm.input.setAttribute('autocomplete', 'username');
        card.appendChild(nm.wrap);
        var pw = textInput(en ? 'Password' : 'الباسورد', 'password', '');
        pw.input.setAttribute('autocomplete', 'current-password');
        card.appendChild(pw.wrap);

        var err = h('p', 'error', '');
        card.appendChild(err);

        var go = h('button', 'btn btn-wide', en ? 'Open my list' : 'افتح قايمتي');
        go.type = 'button';
        card.appendChild(go);

        function submit() {
            err.textContent = '';
            var name = nm.input.value.trim();
            var password = pw.input.value;
            if (name.length < 2 || !password) {
                err.textContent = en ? 'Write your name and your password.' : 'اكتب اسمك والباسورد.';
                return;
            }
            busy(go, true, en ? 'Open my list' : 'افتح قايمتي', en ? 'Opening…' : 'بنفتح…');
            authFn({ action: 'login', name: name, password: password }).then(function (res) {
                busy(go, false, en ? 'Open my list' : 'افتح قايمتي', en ? 'Opening…' : 'بنفتح…');
                var sess = res.body && res.body.session;
                if (res.status === 200 && sess && sess.access_token) {
                    storeSession(sess);
                    reloadState();
                    return;
                }
                err.textContent = authErrorText(res);
            }).catch(function () {
                busy(go, false, en ? 'Open my list' : 'افتح قايمتي', en ? 'Opening…' : 'بنفتح…');
                err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
            });
        }
        go.addEventListener('click', submit);
        pw.input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });

        card.appendChild(h('div', 'gate-div'));
        card.appendChild(gateLink(en ? 'New here? Create an account' : 'أول مرة؟ اعمل حساب', function () { renderAuthGate(app, 'register'); }));
        card.appendChild(gateLink(en ? 'Forgot password?' : 'نسيت الباسورد؟', function () { renderAuthGate(app, 'forgot'); }));
    }

    /* تسجيل جديد: اسم، موبايل، إيميل، باسورد */
    function renderRegister(app) {
        var en = lang() === 'en';
        var card = gateShell(app, en ? 'Make your account: your name, your phone, your email, and a password.' : 'اعمل حسابك: اسمك وموبايلك وإيميلك وباسورد.');

        var nm = textInput(en ? 'Your name' : 'اسمك', 'text', en ? 'Your name on Lina' : 'اسمك على لينا');
        nm.input.setAttribute('autocomplete', 'name');
        card.appendChild(nm.wrap);
        var ph = textInput(en ? 'Mobile number' : 'رقم الموبايل', 'tel', '01xxxxxxxxx');
        ph.input.setAttribute('autocomplete', 'tel');
        ph.input.setAttribute('inputmode', 'tel');
        card.appendChild(ph.wrap);
        var em = textInput(en ? 'Email' : 'الإيميل', 'email', 'you@example.com');
        em.input.setAttribute('autocomplete', 'email');
        em.input.setAttribute('inputmode', 'email');
        card.appendChild(em.wrap);
        var pw = textInput(en ? 'Password (8 characters or more)' : 'الباسورد (8 حروف أو أكتر)', 'password', '');
        pw.input.setAttribute('autocomplete', 'new-password');
        card.appendChild(pw.wrap);

        var err = h('p', 'error', '');
        card.appendChild(err);

        var consentRow = h('label', 'consent-row');
        var consentBox = h('input');
        consentBox.type = 'checkbox';
        consentBox.className = 'consent-box';
        var consentText = h('span', 'consent-text');
        consentText.appendChild(document.createTextNode(en ? 'I agree to the ' : 'أوافق على '));
        consentText.appendChild(legalOpenLink('#/privacy', en ? 'Privacy Policy' : 'سياسة الخصوصية'));
        consentText.appendChild(document.createTextNode(en ? ' and the ' : ' وشروط '));
        consentText.appendChild(legalOpenLink('#/terms', en ? 'Terms of Use' : 'الاستخدام'));
        consentRow.appendChild(consentBox);
        consentRow.appendChild(consentText);
        card.appendChild(consentRow);

        var go = h('button', 'btn btn-wide', en ? 'Create my account' : 'اعمل حسابي');
        go.type = 'button';
        card.appendChild(go);

        function paint() {
            go.disabled = !consentBox.checked;
            go.style.opacity = consentBox.checked ? '1' : '.55';
        }
        paint();
        consentBox.addEventListener('change', function () { err.textContent = ''; paint(); });

        go.addEventListener('click', function () {
            err.textContent = '';
            var name = nm.input.value.trim();
            var phone = ph.input.value.trim();
            var email = em.input.value.trim();
            var password = pw.input.value;
            if (name.length < 2) { err.textContent = en ? 'Write your name.' : 'اكتب اسمك.'; return; }
            if (phone.replace(/\D/g, '').length < 8) { err.textContent = en ? 'Write a correct phone number.' : 'اكتب رقم موبايل صح.'; return; }
            if (email.indexOf('@') < 1 || email.indexOf('.') < 0) { err.textContent = en ? 'Write a correct email.' : 'اكتب إيميل صح.'; return; }
            if (password.length < 8) { err.textContent = en ? 'The password must be 8 characters or more.' : 'الباسورد لازم 8 حروف أو أكتر.'; return; }
            if (!consentBox.checked) {
                err.textContent = en ? 'Tick the box to agree to the privacy policy and the terms first.' : 'علّم على المربع الأول إنك موافق على سياسة الخصوصية والشروط.';
                return;
            }
            busy(go, true, en ? 'Create my account' : 'اعمل حسابي', en ? 'Creating…' : 'بنعمل الحساب…');
            authFn({ action: 'register', name: name, phone: phone, email: email, password: password, role: roleOf() || 'groom' }).then(function (res) {
                busy(go, false, en ? 'Create my account' : 'اعمل حسابي', en ? 'Creating…' : 'بنعمل الحساب…');
                if (res.status === 200 && res.body && res.body.ok) {
                    try {
                        var pack = legalPack();
                        S.settings = S.settings || {};
                        S.settings.consent = { v: pack.version || '1.0', at: new Date().toISOString(), email: email };
                        save();
                    } catch (e) { /* ignore */ }
                    renderAuthGate(app, 'verify', { name: name, phone: phone, email: email, password: password });
                    return;
                }
                err.textContent = authErrorText(res);
            }).catch(function () {
                busy(go, false, en ? 'Create my account' : 'اعمل حسابي', en ? 'Creating…' : 'بنعمل الحساب…');
                err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
            });
        });

        card.appendChild(h('div', 'gate-div'));
        card.appendChild(gateLink(en ? 'I already have an account' : 'عندي حساب بالفعل', function () { renderAuthGate(app, 'signin'); }));
    }

    /* كود التحقق بعد التسجيل */
    function renderVerify(app, ctx) {
        var en = lang() === 'en';
        var email = (ctx && ctx.email) || '';
        var card = gateShell(app, (en ? 'We sent a 6-digit code to ' : 'بعتنا كود 6 أرقام على ') + email
            + (en ? '. Type it to confirm your email.' : '. اكتبه عشان نتأكد من إيميلك.'));

        var ci = textInput(en ? 'The 6-digit code' : 'الكود (6 أرقام)', 'text', '123456');
        ci.input.setAttribute('inputmode', 'numeric');
        ci.input.setAttribute('autocomplete', 'one-time-code');
        ci.input.maxLength = 6;
        card.appendChild(ci.wrap);
        var err = h('p', 'error', '');
        card.appendChild(err);
        var ok = h('button', 'btn btn-wide', en ? 'Confirm the code' : 'أكّد الكود');
        ok.type = 'button';
        card.appendChild(ok);
        var resend = h('button', 'btn btn-soft btn-wide', en ? 'Send a new code' : 'ابعت كود جديد');
        resend.type = 'button';
        card.appendChild(resend);
        var status = h('p', 'tiny', '');
        card.appendChild(status);

        ok.addEventListener('click', function () {
            err.textContent = '';
            var code = String(ci.input.value || '').replace(/\D/g, '');
            if (code.length !== 6) { err.textContent = en ? 'The code is 6 digits.' : 'الكود 6 أرقام.'; return; }
            busy(ok, true, en ? 'Confirm the code' : 'أكّد الكود', en ? 'Checking…' : 'بنراجع…');
            loginFn({ action: 'verify', email: email, code: code }).then(function (res) {
                busy(ok, false, en ? 'Confirm the code' : 'أكّد الكود', en ? 'Checking…' : 'بنراجع…');
                var session = res.body && res.body.session;
                if (res.status === 200 && session && session.access_token) {
                    authFn({ action: 'activate', email: email }).catch(function () {});
                    storeSession(session);
                    /* الدور والاسم بيتحفظوا على الحساب نفسه عشان يفضلوا على أي جهاز */
                    try {
                        var chosen = roleOf() || 'groom';
                        S.profile = S.profile || { name: (ctx && ctx.name) || '', phone: (ctx && ctx.phone) || '', city: '', accountType: chosen };
                        if (!S.profile.phone && ctx && ctx.phone) S.profile.phone = ctx.phone;
                        if (!S.profile.name && ctx && ctx.name) S.profile.name = ctx.name;
                        S.profile.accountType = chosen;
                        /* هنا بس بنحفظ الدور: التسجيل خلص */
                        S.settings = S.settings || {};
                        S.settings.pendingRole = chosen;
                        S.settings.theme = chosen;
                        S.settings.roleChosen = true;
                        save();
                        pushProfile(authHeaders());
                    } catch (e) { /* ignore */ }
                    reloadState();
                    return;
                }
                err.textContent = codeMessage(res.body && res.body.error);
            }).catch(function () {
                busy(ok, false, en ? 'Confirm the code' : 'أكّد الكود', en ? 'Checking…' : 'بنراجع…');
                err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
            });
        });

        resend.addEventListener('click', function () {
            resend.disabled = true;
            status.textContent = en ? 'Sending…' : 'بنبعت…';
            otpRequest(email).then(function (data) {
                status.textContent = (data && data.ok)
                    ? (en ? 'A new code is on its way.' : 'بعتنا كود جديد.')
                    : (en ? 'Could not send the code.' : 'معرفناش نبعت الكود.');
            }).catch(function () { status.textContent = en ? 'Could not send the code.' : 'معرفناش نبعت الكود.'; })
              .then(function () { resend.disabled = false; });
        });

        card.appendChild(h('div', 'gate-div'));
        card.appendChild(gateLink(en ? 'Back to sign in' : 'رجوع للدخول', function () { renderAuthGate(app, 'signin'); }));
    }

    /* نسيت الباسورد: إيميل، وبعدها كود وباسورد جديد */
    function renderForgot(app) {
        var en = lang() === 'en';
        var card = gateShell(app, en ? 'Write your email and we send you a code to set a new password.' : 'اكتب إيميلك وهنبعتلك كود تحط بيه باسورد جديد.');
        var em = textInput(en ? 'Email' : 'الإيميل', 'email', 'you@example.com');
        em.input.setAttribute('autocomplete', 'email');
        em.input.setAttribute('inputmode', 'email');
        card.appendChild(em.wrap);
        var err = h('p', 'error', '');
        card.appendChild(err);
        var go = h('button', 'btn btn-wide', en ? 'Send me a code' : 'ابعتلي كود');
        go.type = 'button';
        card.appendChild(go);

        go.addEventListener('click', function () {
            err.textContent = '';
            var email = em.input.value.trim();
            if (email.indexOf('@') < 1 || email.indexOf('.') < 0) { err.textContent = en ? 'Write your email properly first.' : 'اكتب إيميلك صح الأول.'; return; }
            busy(go, true, en ? 'Send me a code' : 'ابعتلي كود', en ? 'Sending…' : 'بنبعت…');
            authFn({ action: 'reset-send', email: email }).then(function (res) {
                busy(go, false, en ? 'Send me a code' : 'ابعتلي كود', en ? 'Sending…' : 'بنبعت…');
                if (res.status === 200 && res.body && res.body.ok) { renderAuthGate(app, 'newpw', { email: email }); return; }
                err.textContent = authErrorText(res);
            }).catch(function () {
                busy(go, false, en ? 'Send me a code' : 'ابعتلي كود', en ? 'Sending…' : 'بنبعت…');
                err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
            });
        });

        card.appendChild(h('div', 'gate-div'));
        card.appendChild(gateLink(en ? 'Back to sign in' : 'رجوع للدخول', function () { renderAuthGate(app, 'signin'); }));
    }

    /* باسورد جديد بكود الإيميل */
    function renderNewPassword(app, ctx) {
        var en = lang() === 'en';
        var email = (ctx && ctx.email) || '';
        var card = gateShell(app, (en ? 'We sent a code to ' : 'بعتنا كود على ') + email
            + (en ? '. Type it and pick a new password.' : '. اكتبه واختار باسورد جديد.'));
        var ci = textInput(en ? 'The 6-digit code' : 'الكود (6 أرقام)', 'text', '123456');
        ci.input.setAttribute('inputmode', 'numeric');
        ci.input.setAttribute('autocomplete', 'one-time-code');
        ci.input.maxLength = 6;
        card.appendChild(ci.wrap);
        var pw = textInput(en ? 'New password (8 characters or more)' : 'الباسورد الجديد (8 حروف أو أكتر)', 'password', '');
        pw.input.setAttribute('autocomplete', 'new-password');
        card.appendChild(pw.wrap);
        var err = h('p', 'error', '');
        card.appendChild(err);
        var go = h('button', 'btn btn-wide', en ? 'Save the password' : 'احفظ الباسورد');
        go.type = 'button';
        card.appendChild(go);
        var resend = h('button', 'btn btn-ghost btn-wide', en ? 'Send a new code' : 'ابعت كود جديد');
        resend.type = 'button';
        card.appendChild(resend);

        go.addEventListener('click', function () {
            err.textContent = '';
            var code = String(ci.input.value || '').replace(/\D/g, '');
            var password = pw.input.value;
            if (code.length !== 6) { err.textContent = en ? 'The code is 6 digits.' : 'الكود 6 أرقام.'; return; }
            if (password.length < 8) { err.textContent = en ? 'The password must be 8 characters or more.' : 'الباسورد لازم 8 حروف أو أكتر.'; return; }
            busy(go, true, en ? 'Save the password' : 'احفظ الباسورد', en ? 'Saving…' : 'بنحفظ…');
            authFn({ action: 'set-password', email: email, code: code, password: password }).then(function (res) {
                busy(go, false, en ? 'Save the password' : 'احفظ الباسورد', en ? 'Saving…' : 'بنحفظ…');
                if (res.status === 200 && res.body && res.body.ok) {
                    var sess = res.body.session;
                    if (sess && sess.access_token) { storeSession(sess); reloadState(); return; }
                    renderAuthGate(app, 'signin', en ? 'The password is saved. Sign in with it now.' : 'الباسورد اتحفظ. ادخل بيه دلوقتي.');
                    return;
                }
                err.textContent = authErrorText(res);
            }).catch(function () {
                busy(go, false, en ? 'Save the password' : 'احفظ الباسورد', en ? 'Saving…' : 'بنحفظ…');
                err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
            });
        });

        resend.addEventListener('click', function () {
            resend.disabled = true;
            authFn({ action: 'reset-send', email: email }).then(function () {
                err.textContent = '';
            }).catch(function () {}).then(function () { resend.disabled = false; });
        });

        card.appendChild(h('div', 'gate-div'));
        card.appendChild(gateLink(en ? 'Back to sign in' : 'رجوع للدخول', function () { renderAuthGate(app, 'signin'); }));
    }

    /* تغيير الباسورد من جوه التطبيق: كود على الإيميل وبعدها باسورد جديد */
    function openChangePassword() {
        var en = lang() === 'en';
        var sess = getSession();
        openSheet(en ? 'Change password' : 'تغيير الباسورد', function (sheet, close) {
            var em = textInput(en ? 'Your email' : 'إيميلك', 'email', 'you@example.com');
            em.input.value = (sess && sess.email) || '';
            em.input.setAttribute('inputmode', 'email');
            sheet.appendChild(em.wrap);
            var hint = h('p', 'tiny', en
                ? 'We send a 6-digit code to this email, then you pick a new password.'
                : 'هنبعت كود 6 أرقام على الإيميل ده، وبعدها تختار باسورد جديد.');
            sheet.appendChild(hint);
            var err = h('p', 'error', '');
            sheet.appendChild(err);
            var sendBtn = h('button', 'btn btn-wide', en ? 'Send me a code' : 'ابعتلي كود');
            sendBtn.type = 'button';
            sheet.appendChild(sendBtn);

            var codeBox = null, pwBox = null, saveBtn = null;
            var extra = h('div', 'stack');
            sheet.appendChild(extra);

            sendBtn.addEventListener('click', function () {
                err.textContent = '';
                var email = em.input.value.trim();
                if (email.indexOf('@') < 1 || email.indexOf('.') < 0) { err.textContent = en ? 'Write your email properly first.' : 'اكتب إيميلك صح الأول.'; return; }
                busy(sendBtn, true, en ? 'Send me a code' : 'ابعتلي كود', en ? 'Sending…' : 'بنبعت…');
                authFn({ action: 'reset-send', email: email }).then(function (res) {
                    busy(sendBtn, false, en ? 'Send me a code' : 'ابعتلي كود', en ? 'Sending…' : 'بنبعت…');
                    if (!(res.status === 200 && res.body && res.body.ok)) { err.textContent = authErrorText(res); return; }
                    hint.textContent = en ? 'We sent a code to ' + email + '. Type it below.' : 'بعتنا كود على ' + email + '. اكتبه تحت.';
                    if (codeBox) return;
                    codeBox = textInput(en ? 'The 6-digit code' : 'الكود (6 أرقام)', 'text', '123456');
                    codeBox.input.setAttribute('inputmode', 'numeric');
                    codeBox.input.maxLength = 6;
                    extra.appendChild(codeBox.wrap);
                    pwBox = textInput(en ? 'New password (8 characters or more)' : 'الباسورد الجديد (8 حروف أو أكتر)', 'password', '');
                    pwBox.input.setAttribute('autocomplete', 'new-password');
                    extra.appendChild(pwBox.wrap);
                    saveBtn = h('button', 'btn btn-wide', en ? 'Save the password' : 'احفظ الباسورد');
                    saveBtn.type = 'button';
                    extra.appendChild(saveBtn);
                    saveBtn.addEventListener('click', function () {
                        err.textContent = '';
                        var code = String(codeBox.input.value || '').replace(/\D/g, '');
                        var password = pwBox.input.value;
                        if (code.length !== 6) { err.textContent = en ? 'The code is 6 digits.' : 'الكود 6 أرقام.'; return; }
                        if (password.length < 8) { err.textContent = en ? 'The password must be 8 characters or more.' : 'الباسورد لازم 8 حروف أو أكتر.'; return; }
                        busy(saveBtn, true, en ? 'Save the password' : 'احفظ الباسورد', en ? 'Saving…' : 'بنحفظ…');
                        authFn({ action: 'set-password', email: email, code: code, password: password }).then(function (r2) {
                            busy(saveBtn, false, en ? 'Save the password' : 'احفظ الباسورد', en ? 'Saving…' : 'بنحفظ…');
                            if (r2.status === 200 && r2.body && r2.body.ok) {
                                if (r2.body.session && r2.body.session.access_token) storeSession(r2.body.session);
                                toast(en ? 'Password changed' : 'الباسورد اتغيّر');
                                close();
                                render();
                                return;
                            }
                            err.textContent = authErrorText(r2);
                        }).catch(function () {
                            busy(saveBtn, false, en ? 'Save the password' : 'احفظ الباسورد', en ? 'Saving…' : 'بنحفظ…');
                            err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
                        });
                    });
                }).catch(function () {
                    busy(sendBtn, false, en ? 'Send me a code' : 'ابعتلي كود', en ? 'Sending…' : 'بنبعت…');
                    err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
                });
            });
        });
    }

    var gateMode = 'signin', gateCtx = null;
    /* لكل فتحة صفحة: الدور لازم يتاخد من جديد قبل شاشة الدخول */
    var roleGateDone = false;
    /* الدور المختار في الجلسة دي بس: مش بيتحفظ غير لما التسجيل يخلص */
    var sessionRole = '';

    function renderAuthGate(app, mode, ctx) {
        if (!mode) { mode = gateMode; ctx = ctx || gateCtx; }
        gateMode = mode;
        gateCtx = ctx || null;
        if (mode === 'register') return renderRegister(app);
        if (mode === 'verify') return renderVerify(app, ctx);
        if (mode === 'forgot') return renderForgot(app);
        if (mode === 'newpw') return renderNewPassword(app, ctx);
        return renderSignIn(app, ctx && ctx.note);
    }

    /* ---------------- لوحة المالك: هوية مستقلة على مسار #/admin ---------------- */

    var ADMIN_TOK = 'lina.admin.tok';

    function adminFn(body) {
        return fetch(SUPABASE_URL + '/functions/v1/lina-admin', {
            method: 'POST',
            headers: { 'apikey': SUPABASE_KEY, 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        }).then(function (r) { return r.json().then(function (j) { return { status: r.status, body: j }; }); });
    }

    function adminToken() {
        try { return localStorage.getItem(ADMIN_TOK) || ''; } catch (e) { return ''; }
    }

    function adminOut() {
        try { localStorage.removeItem(ADMIN_TOK); } catch (e) { /* ignore */ }
        render();
    }

    function num(n) {
        try { return Number(n || 0).toLocaleString(lang() === 'en' ? 'en-US' : 'ar-EG'); } catch (e) { return String(n || 0); }
    }

    function renderAdmin(app) {
        var en = lang() === 'en';
        app.innerHTML = '';
        var wrap = h('div', 'gate');
        var topBar = h('div', 'gate-top');
        topBar.style.cssText = 'display:flex;justify-content:flex-end;width:100%;margin-bottom:6px;';
        var langBtn = h('button', 'btn btn-ghost btn-sm', lang() === 'en' ? 'العربية' : 'English');
        langBtn.type = 'button';
        langBtn.addEventListener('click', function () { setLang(lang() === 'en' ? 'ar' : 'en'); render(); });
        topBar.appendChild(langBtn);
        wrap.appendChild(topBar);
        var head = h('div', 'gate-brand');
        var lg = h('img', 'gate-logo');
        lg.src = './icons/icon-192.png';
        lg.alt = 'Lina';
        head.appendChild(lg);
        head.appendChild(h('div', 'gate-name', en ? 'Lina admin' : 'لوحة لينا'));
        wrap.appendChild(head);
        app.appendChild(wrap);
        var box = h('div', 'stack');
        wrap.appendChild(box);
        var tok = adminToken();

        if (!tok) {
            var card = h('div', 'card stack');
            card.appendChild(h('p', 'muted', en ? 'Owner sign-in. This page is not for app accounts.' : 'دخول المالك. الصفحة دي مش لحسابات التطبيق.'));
            var em = textInput(en ? 'Email' : 'الإيميل', 'email', 'admin@lina.app');
            em.input.value = 'admin@lina.app';
            em.input.setAttribute('autocomplete', 'username');
            card.appendChild(em.wrap);
            var pw = textInput(en ? 'Password' : 'الباسورد', 'password', '');
            pw.input.setAttribute('autocomplete', 'current-password');
            card.appendChild(pw.wrap);
            var err = h('p', 'error', '');
            card.appendChild(err);
            var go = h('button', 'btn btn-wide', en ? 'Sign in' : 'دخول');
            go.type = 'button';
            card.appendChild(go);
            box.appendChild(card);
            go.addEventListener('click', function () {
                err.textContent = '';
                busy(go, true, en ? 'Sign in' : 'دخول', en ? 'Checking…' : 'بنراجع…');
                adminFn({ action: 'login', email: em.input.value.trim(), password: pw.input.value }).then(function (res) {
                    busy(go, false, en ? 'Sign in' : 'دخول', en ? 'Checking…' : 'بنراجع…');
                    if (res.status === 200 && res.body && res.body.token) {
                        try { localStorage.setItem(ADMIN_TOK, res.body.token); } catch (e) { /* ignore */ }
                        render();
                        return;
                    }
                    err.textContent = en ? 'Wrong email or password.' : 'الإيميل أو الباسورد غلط.';
                }).catch(function () {
                    busy(go, false, en ? 'Sign in' : 'دخول', en ? 'Checking…' : 'بنراجع…');
                    err.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
                });
            });
            return;
        }

        var loading = h('p', 'muted', en ? 'Loading…' : 'بنحمّل…');
        box.appendChild(loading);
        adminFn({ action: 'panel', token: tok }).then(function (res) {
            if (res.status === 401) { adminOut(); return; }
            if (!(res.status === 200 && res.body && res.body.ok)) {
                loading.textContent = en ? 'Could not load the panel.' : 'معرفناش نحمّل اللوحة.';
                return;
            }
            var d = res.body;
            var n = d.numbers || {};
            box.innerHTML = '';
            var numCard = h('div', 'card stack');
            numCard.appendChild(h('h2', '', en ? 'Numbers' : 'الأرقام'));
            var grid = h('div', 'stack');
            var pairs = [
                [en ? 'Accounts' : 'الحسابات', n.accounts],
                [en ? 'Profiles' : 'الملفات', n.profiles],
                [en ? 'Lists' : 'القوايم', n.links],
                [en ? 'Items' : 'البنود', n.items],
                [en ? 'Stores' : 'المتاجر', n.shops],
                [en ? 'Products' : 'المنتجات', n.products],
                [en ? 'Messages and suggestions' : 'الرسائل والاقتراحات', n.feedback],
                [en ? 'Deletion requests' : 'طلبات الحذف', n.deletion_requests],
                [en ? 'Deletions done' : 'حذف اتنفّذ', n.deletions_done],
                [en ? 'Invoice files' : 'ملفات الفواتير', n.storage_files],
                [en ? 'Storage used' : 'مساحة مستخدمة', (Math.round((Number(n.storage_bytes) || 0) / 1024 / 1024 * 10) / 10) + ' MB']
            ];
            pairs.forEach(function (pr) {
                var row = h('div', 'row');
                var l = h('div', 'muted', pr[0]);
                var v = h('b', '', typeof pr[1] === 'number' ? num(pr[1]) : String(pr[1]));
                row.appendChild(l); row.appendChild(v);
                grid.appendChild(row);
            });
            numCard.appendChild(grid);
            box.appendChild(numCard);

            function listCard(title, rows, mapRow) {
                var c = h('div', 'card stack');
                c.appendChild(h('h2', '', title));
                if (!rows || !rows.length) { c.appendChild(h('p', 'muted', en ? 'Nothing yet.' : 'مفيش حاجة لسه.')); return c; }
                rows.forEach(function (r) {
                    var line = h('div', 'tiny', mapRow(r) || '');
                    line.setAttribute('dir', 'auto');
                    c.appendChild(line);
                });
                return c;
            }
            var recent = d.recent || {};
            box.appendChild(listCard(en ? 'Newest accounts' : 'أحدث الحسابات', recent.accounts, function (u) {
                return (u.email || '') + ' — ' + String(u.created_at || '').slice(0, 10);
            }));
            box.appendChild(listCard(en ? 'Messages and suggestions' : 'الرسائل والاقتراحات', recent.feedback, function (f) {
                return (f.kind || '') + ': ' + String(f.body || '').slice(0, 120) + ' — ' + String(f.created_at || '').slice(0, 10);
            }));
            box.appendChild(listCard(en ? 'Deletion requests' : 'طلبات الحذف', recent.deletions, function (x) {
                var state = x.done_at ? (en ? 'done' : 'اتنفّذ') : (x.cancelled_at ? (en ? 'cancelled' : 'اتلغى') : (en ? 'waiting' : 'منتظر'));
                return (x.email || '') + ' — ' + state + ' — ' + String(x.created_at || '').slice(0, 10);
            }));
            box.appendChild(listCard(en ? 'Newest stores' : 'أحدث المتاجر', recent.shops, function (sh) {
                return (sh.name || '') + (sh.published ? '' : (en ? ' (not published)' : ' (مش منشور)')) + ' — ' + String(sh.created_at || '').slice(0, 10);
            }));

            var out = h('button', 'btn btn-ghost btn-wide', en ? 'Sign out of the panel' : 'خروج من اللوحة');
            out.type = 'button';
            out.addEventListener('click', function () { adminFn({ action: 'logout', token: tok }).catch(function () {}); adminOut(); });
            box.appendChild(out);
        }).catch(function () {
            loading.textContent = en ? 'Cannot reach the server.' : 'مش قادر أوصل للسيرفر';
        });
    }


    /* ---------------- مركز التاجر ---------------- */

    /* الجسر اللي merchant.js بيشتغل عليه: نفس أدوات التطبيق (كروت، شيت، تنسيق) */
    window.LinaBridge = {
        h: h, t: t, lang: lang, isRTL: isRTL, go: go, toast: toast, openSheet: openSheet,
        getSession: getSession, sbFetch: sbFetch, shrinkImage: shrinkImage, govSelect: govSelect,
        GOVS: GOVS, SHOP_CATS: SHOP_CATS, shopCatName: shopCatName, money: money, cur: cur, esc: esc,
        svg: svg, ICON: ICON, field: field, textInput: textInput, render: render, save: save,
        roleOf: roleOf, setRole: setRole, state: function () { return S; }
    };

    routes['merchant'] = function (root, sub) {
        if (window.LinaMerchant && window.LinaMerchant.mount) { window.LinaMerchant.mount(root, sub); return; }
        var wait = h('div', 'card stack');
        wait.appendChild(h('p', 'muted', lang() === 'en' ? 'Loading the merchant centre…' : 'بنجهز مركز التاجر…'));
        root.appendChild(wait);
        /* merchant.js بيوصل بعد الملف ده: أول ما يجهز نعيد الرسم مرة واحدة */
        var tries = 0;
        (function retry() {
            if (window.LinaMerchant && window.LinaMerchant.mount) { render(); return; }
            if (++tries < 40) setTimeout(retry, 100);
        })();
    };

    /* ---------------- boot ---------------- */

    /* الفتحة الجديدة بتبدأ من شاشة الدور. الجلسة بتفضل (اللي سجّل بيدخل على قايمته)،
       والدور المحفوظ مش بيتعدّى الاختيار قبل ما التسجيل يخلص */
    try { if (S && S.settings) { S.settings.pendingRole = ''; } } catch (e) { /* ignore */ }

    var SHARE_PARAM = '';
    try { SHARE_PARAM = (new URLSearchParams(location.search).get('s') || '').trim(); } catch (e) { SHARE_PARAM = ''; }
    if (SHARE_PARAM) {
        renderSharedPage(SHARE_PARAM);
    } else {
        applyTheme();
        render();
        /* القايمة المشتركة: سحب عند الفتح، ومحاولة تانية بعد ما الصفحة تستقر */
        try { syncStart(); } catch (e) { /* ignore */ }
        setTimeout(function () { try { syncStart(); } catch (e) { /* ignore */ } }, 2500);
    }

    (function bootSplash() {
        var splash = document.getElementById('splash');
        var art = document.getElementById('splash-art');
        var hidden = false;
        var hide = function () {
            if (hidden) return;
            hidden = true;
            if (splash) {
                splash.classList.add('is-hidden');
                setTimeout(function () { if (splash.parentNode) splash.remove(); }, 550);
            }
            setTimeout(function () {
                
            }, 260);
        };
        // الصورة مش بتوقف التطبيق: لو اتأخرت أو فشلت بنكمل عادي
        if (art) {
            art.addEventListener('error', hide);
            if (art.complete && art.naturalWidth) { /* loaded already */ }
        }
        setTimeout(hide, 700);
    })();

    if ('serviceWorker' in navigator) {
        var swReloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
            /* نسخة جديدة مسكت الصفحة: نعمل تحديث مرة واحدة بس عشان الصفحة تبقى على آخر بناء */
            if (swReloading) return;
            swReloading = true;
            window.location.reload();
        });
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(function (reg) {
                if (!reg) return;
                reg.update().catch(function () {});
                var check = function () { reg.update().catch(function () {}); };
                document.addEventListener('visibilitychange', function () {
                    if (document.visibilityState === 'visible') check();
                });
                window.addEventListener('focus', check);
                window.addEventListener('online', check);
                /* نسخة مفتوحة على الموبايل من غير ما حد يلمسها: بنسأل كل 3 دقايق، ولو فيه بناء جديد بيتنقل لوحده */
                setInterval(check, 3 * 60 * 1000);
            }).catch(function () {});
        });
    }

    /* exported for the later parts of this file */
    window.__lina = {
        S: function () { return S; }, save: save, t: t, lang: lang, catName: catName, CATS: CATS,
        money: money, cur: cur, esc: esc, h: h, svg: svg, ICON: ICON, toast: toast, openSheet: openSheet,
        field: field, textInput: textInput, go: go, render: render, routes: routes, totals: totals,
        uid: uid, isRTL: isRTL, SUPABASE_URL: SUPABASE_URL, SUPABASE_KEY: SUPABASE_KEY,
        getSession: getSession, sbFetch: sbFetch, shrinkImage: shrinkImage, govSelect: govSelect,
        GOVS: GOVS, SHOP_CATS: SHOP_CATS, shopCatName: shopCatName, state: function () { return S; },
        cityOf: cityOf, nearestGovs: nearestGovs,
        ADMIN_EMAIL: ADMIN_EMAIL, TOKEN_KEY: TOKEN_KEY, load: load,
        roleOf: roleOf, setRole: setRole, showRoleGate: showRoleGate,
        invPut: invPut, invGet: invGet, invUpload: invUpload, invSignedUrl: invSignedUrl,
        pushInvoices: pushInvoices, paintInvoice: paintInvoice,
        syncPull: syncPull, syncStart: syncStart, syncLinkId: syncLinkId, syncPushItem: syncPushItem,
        buildDocPdf: buildDocPdf
    };

})();
