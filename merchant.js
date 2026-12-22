/* لينا — مركز التاجر (Merchant Centre)
   واجهة تاجر كاملة على نمط نون وأمازون: طلبات، منتجات، مخزون، عروض، شحن، تقارير، تقييمات.
   البيانات على Supabase، والدفع يدوي (كاش/انستاباي/فودافون كاش) من غير بوابة دفع. */
(function () {
    'use strict';

    var B = window.LinaBridge;
    if (!B) { console.warn('merchant.js: bridge missing'); return; }

    var h = B.h, t = B.t, money = B.money, cur = B.cur, esc = B.esc;

    function lang() { return B.lang(); }
    function en() { return lang() === 'en'; }
    function L(ar, txt) { return en() ? txt : ar; }
    function toast(msg) { B.toast(msg); }
    function go(hash) { B.go(hash); }
    function sess() { return B.getSession(); }

    /* ---------------- ثوابت ---------------- */

    var STATUSES = [
        { id: 'new', ar: 'جديد', en: 'New' },
        { id: 'confirmed', ar: 'اتأكد', en: 'Confirmed' },
        { id: 'preparing', ar: 'بيتجهز', en: 'Preparing' },
        { id: 'ready', ar: 'جاهز للتسليم', en: 'Ready' },
        { id: 'delivered', ar: 'اتسلّم', en: 'Delivered' },
        { id: 'cancelled', ar: 'اتلغى', en: 'Cancelled' },
        { id: 'returned', ar: 'مرتجع', en: 'Returned' }
    ];

    var PAY_METHODS = [
        { id: 'cash', ar: 'كاش عند التسليم', en: 'Cash on delivery' },
        { id: 'instapay', ar: 'انستاباي', en: 'InstaPay' },
        { id: 'vodafone', ar: 'فودافون كاش', en: 'Vodafone Cash' },
        { id: 'bank', ar: 'تحويل بنكي', en: 'Bank transfer' }
    ];

    var MC_CATS = [
        { id: 'furniture', ar: 'أثاث وعفش', en: 'Furniture' },
        { id: 'appliances', ar: 'أجهزة منزلية', en: 'Home appliances' },
        { id: 'kitchen', ar: 'أدوات مطبخ', en: 'Kitchen' },
        { id: 'textiles', ar: 'مفروشات وأقمشة', en: 'Textiles' },
        { id: 'decor', ar: 'ديكور وإضاءة', en: 'Decor & lighting' },
        { id: 'makeup', ar: 'ميكب ارتيست', en: 'Makeup' },
        { id: 'halls', ar: 'قاعات أفراح', en: 'Wedding halls' },
        { id: 'movers', ar: 'نقل عفش', en: 'Movers' },
        { id: 'gold', ar: 'ذهب ومجوهرات', en: 'Gold & jewellery' },
        { id: 'other', ar: 'حاجات تانية', en: 'Other' }
    ];

    function catName(id) {
        for (var i = 0; i < MC_CATS.length; i++) if (MC_CATS[i].id === id) return MC_CATS[i][en() ? 'en' : 'ar'];
        var sc = B.SHOP_CATS || [];
        for (var j = 0; j < sc.length; j++) if (sc[j].id === id) return sc[j][en() ? 'en' : 'ar'];
        return id || L('من غير قسم', 'No category');
    }

    function statusMeta(id) {
        for (var i = 0; i < STATUSES.length; i++) if (STATUSES[i].id === id) return STATUSES[i];
        return STATUSES[0];
    }
    function payName(id) {
        for (var i = 0; i < PAY_METHODS.length; i++) if (PAY_METHODS[i].id === id) return PAY_METHODS[i][en() ? 'en' : 'ar'];
        return id || '';
    }

    /* ---------------- أدوات صغيرة ---------------- */

    function el(tag, cls, text) { return h(tag, cls, text); }
    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    function fmtDate(iso, withTime) {
        var d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        var s = pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
        if (withTime) s += ' · ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
        return s;
    }

    function daysAgo(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }

    function money0(n) { return money(Number(n) || 0); }
    function egp(n) { return money0(n) + ' ' + cur(); }

    function num(v) { var n = Number(v); return isFinite(n) ? n : 0; }

    function stars(rating) {
        var wrap = el('span', 'mc-stars');
        var r = Math.round(num(rating));
        for (var i = 1; i <= 5; i++) wrap.appendChild(el('i', i <= r ? 'on' : '', '★'));
        return wrap;
    }

    function btn(label, cls, onClick) {
        var b = el('button', 'btn ' + (cls || ''), label);
        b.type = 'button';
        if (onClick) b.addEventListener('click', onClick);
        return b;
    }

    function pill(text, cls) { return el('span', 'mc-pill ' + (cls || ''), text); }

    function statusPill(status) {
        var m = statusMeta(status);
        return pill(en() ? m.en : m.ar, 'st-' + m.id);
    }

    function field(label, node, hint) {
        var w = el('div', 'field');
        w.appendChild(el('div', 'label', label));
        w.appendChild(node);
        if (hint) w.appendChild(el('div', 'tiny', hint));
        return w;
    }

    function input(label, type, placeholder, value) {
        var w = el('div', 'field');
        w.appendChild(el('div', 'label', label));
        var i = el('input', 'input');
        i.type = type || 'text';
        i.placeholder = placeholder || '';
        if (value != null) i.value = value;
        w.appendChild(i);
        return { wrap: w, input: i };
    }

    function textarea(label, placeholder, value, rows) {
        var w = el('div', 'field');
        w.appendChild(el('div', 'label', label));
        var i = el('textarea', 'textarea');
        i.placeholder = placeholder || '';
        i.rows = rows || 3;
        if (value != null) i.value = value;
        w.appendChild(i);
        return { wrap: w, input: i };
    }

    function select(label, options, value) {
        var w = el('div', 'field');
        w.appendChild(el('div', 'label', label));
        var s = el('select', 'select');
        options.forEach(function (o) {
            var op = el('option', '', o.label);
            op.value = o.id;
            if (String(value || '') === String(o.id)) op.selected = true;
            s.appendChild(op);
        });
        w.appendChild(s);
        return { wrap: w, input: s };
    }

    function toggleRow(label, checked, hint) {
        var row = el('label', 'mc-toggle');
        var box = el('input');
        box.type = 'checkbox';
        box.checked = !!checked;
        row.appendChild(box);
        var txt = el('div');
        txt.appendChild(el('b', '', label));
        if (hint) txt.appendChild(el('div', 'tiny', hint));
        row.appendChild(txt);
        row.getValue = function () { return box.checked; };
        return row;
    }

    function sectionTitle(text, action) {
        var row = el('div', 'mc-sec-title');
        row.appendChild(el('h3', '', text));
        if (action) row.appendChild(action);
        return row;
    }

    function emptyState(title, sub, actionLabel, onAction) {
        var box = el('div', 'mc-empty');
        box.appendChild(el('div', 'mc-empty-ic', '📦'));
        box.appendChild(el('b', '', title));
        if (sub) box.appendChild(el('p', 'muted', sub));
        if (actionLabel) box.appendChild(btn(actionLabel, 'btn-soft btn-sm', onAction));
        return box;
    }

    /* ---------------- حالة الوحدة ---------------- */

    var MC = {
        demo: false,
        loaded: false,
        loading: false,
        error: '',
        shop: null,
        products: [],
        orders: [],
        offers: [],
        reviews: []
    };

    function data() { return MC.demo ? DEMO : MC; }

    function sessionOrGate(root) {
        if (sess()) return true;
        var card = el('div', 'card stack');
        card.appendChild(el('h2', '', L('سجّل دخول الأول', 'Sign in first')));
        card.appendChild(el('p', 'muted', L('مركز التاجر مربوط بحسابك. سجّل دخول وهتلاقي متجرك هنا.', 'Your merchant centre is tied to your account. Sign in and your shop is here.')));
        card.appendChild(btn(L('سجّل دخول', 'Sign in'), 'btn-wide', function () { go('#/settings'); }));
        root.appendChild(card);
        return false;
    }

    /* ---------------- التحميل من Supabase ---------------- */

    function sb(path, opts) { return B.sbFetch(path, opts); }

    function loadAll() {
        var s = sess();
        if (!s) return Promise.resolve();
        MC.loading = true;
        MC.error = '';
        return sb('merchant_shops?owner=eq.' + s.userId + '&select=*')
            .then(function (res) {
                if (!res.ok) throw new Error('shops');
                MC.shop = (Array.isArray(res.data) && res.data[0]) || null;
                if (!MC.shop) { MC.loaded = true; MC.loading = false; return; }
                var id = MC.shop.id;
                return Promise.all([
                    sb('merchant_products?shop_id=eq.' + id + '&select=*&order=created_at.desc'),
                    sb('merchant_orders?shop_id=eq.' + id + '&select=*&order=created_at.desc&limit=300'),
                    sb('merchant_offers?shop_id=eq.' + id + '&select=*&order=created_at.desc'),
                    sb('merchant_reviews?shop_id=eq.' + id + '&select=*&order=created_at.desc&limit=200')
                ]).then(function (r) {
                    MC.products = (r[0].ok && Array.isArray(r[0].data)) ? r[0].data : [];
                    MC.orders = (r[1].ok && Array.isArray(r[1].data)) ? r[1].data : [];
                    MC.offers = (r[2].ok && Array.isArray(r[2].data)) ? r[2].data : [];
                    MC.reviews = (r[3].ok && Array.isArray(r[3].data)) ? r[3].data : [];
                    MC.loaded = true;
                    MC.loading = false;
                });
            })
            .catch(function () {
                MC.loading = false;
                MC.loaded = true;
                MC.error = L('مش قادر أجيب بيانات المتجر دلوقتي. جرّب تحديث الصفحة.', 'Could not load your shop right now. Try refreshing.');
            });
    }

    function reload() { MC.loaded = false; return loadAll(); }

    /* ---------------- بيانات العرض التجريبي ---------------- */

    var DEMO = (function () {
        var shopId = 'demo-shop';
        var products = [
            { id: 'p1', name: 'غرفة نوم خشب زان ٦ قطع', category: 'furniture', price: 28500, discount: 10, stock: 4, low_stock: 2, status: 'active', sold: 12, views: 340, delivery: 350, sku: 'BED-101', description: 'غرفة نوم زان طبيعي، سرير ١٨٠، دولاب ٦ ضلفة، تسريحة، كومودينو.' },
            { id: 'p2', name: 'أنتريه استرك ٧ مقاعد', category: 'furniture', price: 19400, discount: 0, stock: 2, low_stock: 2, status: 'active', sold: 8, views: 220, delivery: 300, sku: 'ANT-220', description: 'أنتريه استرك إسفنج عالي الكثافة، قماش قابل للغسيل.' },
            { id: 'p3', name: 'ثلاجة توشيبا ١٦ قدم', category: 'appliances', price: 21500, discount: 5, stock: 7, low_stock: 3, status: 'active', sold: 15, views: 410, delivery: 200, sku: 'REF-016' },
            { id: 'p4', name: 'غسالة أوتوماتيك ١٠ كيلو', category: 'appliances', price: 15900, discount: 0, stock: 3, low_stock: 3, status: 'active', sold: 9, views: 180, delivery: 200, sku: 'WSH-010' },
            { id: 'p5', name: 'طقم حلل ستانلس ١٢ قطعة', category: 'kitchen', price: 4200, discount: 15, stock: 12, low_stock: 4, status: 'active', sold: 31, views: 520, delivery: 80, sku: 'POT-012' },
            { id: 'p6', name: 'طقم كاسات كريستال ٢٤ قطعة', category: 'kitchen', price: 1350, discount: 0, stock: 0, low_stock: 5, status: 'active', sold: 44, views: 690, delivery: 50, sku: 'GLS-024' },
            { id: 'p7', name: 'ملاية قطن ساتان مطرزة', category: 'textiles', price: 1850, discount: 20, stock: 18, low_stock: 5, status: 'active', sold: 26, views: 300, delivery: 60, sku: 'SHT-180' },
            { id: 'p8', name: 'نجفة كريستال مودرن', category: 'decor', price: 3400, discount: 0, stock: 5, low_stock: 2, status: 'active', sold: 6, views: 140, delivery: 90, sku: 'LMP-330' },
            { id: 'p9', name: 'مراية تسريحة بإضاءة LED', category: 'decor', price: 2750, discount: 0, stock: 6, low_stock: 2, status: 'draft', sold: 0, views: 0, delivery: 70, sku: 'MIR-150' },
            { id: 'p10', name: 'سجاد صوف ٣×٤ متر', category: 'textiles', price: 6900, discount: 8, stock: 2, low_stock: 3, status: 'active', sold: 5, views: 90, delivery: 120, sku: 'RUG-304' }
        ];
        var names = ['منى عبد الرحمن', 'أحمد شعبان', 'سارة فتحي', 'محمود السيد', 'نورهان علي', 'كريم مصطفى', 'هبة الله صابر', 'عمرو حسن', 'دعاء إبراهيم', 'طارق منير'];
        var govs = ['الإسكندرية', 'القاهرة', 'الجيزة', 'الدقهلية', 'الغربية', 'أسيوط'];
        var orders = [];
        var pattern = [
            { d: 0, st: 'new', pay: 'unpaid' }, { d: 0, st: 'new', pay: 'unpaid' }, { d: 0, st: 'confirmed', pay: 'unpaid' },
            { d: 1, st: 'preparing', pay: 'unpaid' }, { d: 1, st: 'delivered', pay: 'paid' }, { d: 2, st: 'ready', pay: 'unpaid' },
            { d: 2, st: 'delivered', pay: 'paid' }, { d: 3, st: 'delivered', pay: 'paid' }, { d: 4, st: 'cancelled', pay: 'unpaid' },
            { d: 4, st: 'delivered', pay: 'paid' }, { d: 5, st: 'delivered', pay: 'paid' }, { d: 6, st: 'delivered', pay: 'paid' },
            { d: 8, st: 'delivered', pay: 'paid' }, { d: 11, st: 'delivered', pay: 'paid' }, { d: 14, st: 'delivered', pay: 'paid' }
        ];
        pattern.forEach(function (p, idx) {
            var prod = products[idx % 5];
            var qty = 1 + (idx % 2);
            var sub = prod.price * qty;
            var disc = prod.discount ? Math.round(sub * prod.discount / 100) : 0;
            var fee = idx % 3 === 0 ? 0 : prod.delivery;
            var when = daysAgo(p.d);
            when.setHours(9 + (idx % 9), (idx * 7) % 60, 0, 0);
            orders.push({
                id: 'o' + idx, code: 'LN-' + (1041 + idx), shop_id: shopId,
                customer_name: names[idx % names.length], customer_phone: '010' + String(20000000 + idx * 1371).slice(0, 8),
                governorate: govs[idx % govs.length], address: 'شارع ٩، عمارة ٤، الدور ٣',
                items: [{ product_id: prod.id, name: prod.name, qty: qty, price: prod.price }],
                subtotal: sub, delivery_fee: fee, discount: disc, total: sub + fee - disc,
                status: p.st, payment_method: idx % 4 === 0 ? 'instapay' : 'cash', payment_status: p.pay,
                paid_amount: p.pay === 'paid' ? sub + fee - disc : 0,
                created_at: when.toISOString(), history: [],
                note: idx % 4 === 0 ? 'يا ريت التسليم بعد العصر.' : ''
            });
        });
        return {
            shop: {
                id: shopId, business_name: 'بيت النور للأثاث والأجهزة', category: 'furniture',
                city: 'الإسكندرية', area: 'سموحة', phone: '01001234567', published: true,
                tagline: 'كل حاجة البيت محتاجها في مكان واحد',
                about: 'من ٢٠١٤ بنجهز بيوت العرايس في الإسكندرية: أثاث، أجهزة، مفروشات، وتوصيل وتركيب.',
                delivery_fee: 150, free_delivery_over: 5000, prep_days: 2, min_order: 0,
                rating_avg: 4.6, rating_count: 5, working_hours: 'من ١٠ ص لـ ١٠ م، الجمعة إجازة',
                delivery_policy: 'التوصيل داخل الإسكندرية ١٥٠ ج.م، ومجاني فوق ٥٠٠٠ ج.م.',
                return_policy: 'الاستبدال خلال ١٤ يوم لو المنتج بحالته.',
                whatsapp: '01001234567', pickup: true, zones: {}, active: true
            },
            products: products,
            orders: orders,
            offers: [
                { id: 'of1', code: 'FARAH10', kind: 'percent', value: 10, min_total: 3000, active: true, uses: 7, max_uses: 50, ends_at: daysAgo(-20).toISOString() },
                { id: 'of2', code: 'DELIVERY0', kind: 'free_delivery', value: 0, min_total: 2000, active: true, uses: 12, max_uses: null, ends_at: daysAgo(-40).toISOString() }
            ],
            reviews: [
                { id: 'r1', rating: 5, buyer_name: 'منى ع.', body: 'الغرفة وصلت أحلى من الصور، والتركيب كان في نفس اليوم.', created_at: daysAgo(2).toISOString(), reply: 'ربنا يكرمك يا فندم، نورتينا.' },
                { id: 'r2', rating: 5, buyer_name: 'أحمد ش.', body: 'أسعار كويسة والتعامل محترم.', created_at: daysAgo(5).toISOString() },
                { id: 'r3', rating: 4, buyer_name: 'سارة ف.', body: 'الثلاجة ممتازة بس التوصيل اتأخر يوم.', created_at: daysAgo(9).toISOString() },
                { id: 'r4', rating: 3, buyer_name: 'محمود س.', body: 'الطقم حلو بس لون الكاسات مختلف شوية.', created_at: daysAgo(14).toISOString() },
                { id: 'r5', rating: 5, buyer_name: 'نورهان ع.', body: 'خدمة ممتازة، هتعامل تاني أكيد.', created_at: daysAgo(20).toISOString() }
            ]
        };
    })();

    /* ---------------- حساب الأرقام ---------------- */

    function startOfToday() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }

    function liveOrders(orders) {
        return (orders || []).filter(function (o) { return o.status !== 'cancelled' && o.status !== 'returned'; });
    }

    function statsFor(orders, days) {
        var from = days ? daysAgo(days - 1) : startOfToday();
        if (days) from.setHours(0, 0, 0, 0);
        var all = (orders || []).filter(function (o) { return new Date(o.created_at) >= from; });
        var live = all.filter(function (o) { return o.status !== 'cancelled' && o.status !== 'returned'; });
        var revenue = 0, booked = 0;
        live.forEach(function (o) {
            booked += num(o.total);
            if (o.status === 'delivered') revenue += num(o.total);
        });
        return {
            count: live.length,
            revenue: revenue,
            booked: booked,
            avg: live.length ? Math.round(booked / live.length) : 0,
            cancelRate: all.length ? Math.round((all.length - live.length) / all.length * 100) : 0
        };
    }

    function countByStatus(orders, status) {
        return (orders || []).filter(function (o) { return o.status === status; }).length;
    }

    function lowStock(products) {
        return (products || []).filter(function (p) {
            return p.status !== 'archived' && p.track_stock !== false && num(p.stock) <= num(p.low_stock || 0);
        });
    }

    function productById(products, id) {
        for (var i = 0; i < (products || []).length; i++) if (products[i].id === id) return products[i];
        return null;
    }

    function dayKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

    function seriesByDay(orders, days) {
        var out = [], map = {};
        for (var i = days - 1; i >= 0; i--) {
            var d = daysAgo(i);
            d.setHours(0, 0, 0, 0);
            var k = dayKey(d);
            map[k] = { date: d, total: 0, count: 0 };
            out.push(map[k]);
        }
        (orders || []).forEach(function (o) {
            var k = dayKey(new Date(o.created_at));
            if (!map[k]) return;
            if (o.status === 'cancelled' || o.status === 'returned') return;
            map[k].total += num(o.total);
            map[k].count += 1;
        });
        return out;
    }

    /* ---------------- الهيكل العام ---------------- */

    var TABS = [
        { id: 'home', ar: 'الرئيسية', en: 'Home', href: '' },
        { id: 'orders', ar: 'الطلبات', en: 'Orders', href: '/orders' },
        { id: 'products', ar: 'المنتجات', en: 'Products', href: '/products' },
        { id: 'offers', ar: 'العروض', en: 'Offers', href: '/offers' },
        { id: 'shipping', ar: 'الشحن', en: 'Shipping', href: '/shipping' },
        { id: 'reports', ar: 'التقارير', en: 'Reports', href: '/reports' },
        { id: 'reviews', ar: 'التقييمات', en: 'Reviews', href: '/reviews' },
        { id: 'shop', ar: 'بيانات المتجر', en: 'Shop', href: '/shop' }
    ];

    function basePath() { return MC.demo ? '#/merchant/demo' : '#/merchant'; }

    function shellHeader(page, d) {
        var shop = d.shop || {};
        var wrap = el('div', 'mc-shell-head');

        if (MC.demo) {
            var banner = el('div', 'mc-demo-banner');
            var btxt = el('div', 'mc-demo-txt');
            btxt.appendChild(el('b', '', L('دي نسخة عرض ببيانات وهمية', 'Demo preview with sample data')));
            btxt.appendChild(el('span', '', L('عشان تشوف كل شاشة شغالة. متجرك الحقيقي بيتفتح من هنا.', 'So you can see every screen working. Your real shop opens here.')));
            banner.appendChild(btxt);
            banner.appendChild(btn(L('افتح متجري', 'Open my shop'), 'btn-sm btn-soft', function () { go('#/merchant'); }));
            wrap.appendChild(banner);
        }

        var head = el('div', 'mc-store-head');
        var logo = el('div', 'mc-logo');
        if (shop.logo_url) { logo.style.backgroundImage = 'url(' + shop.logo_url + ')'; logo.classList.add('has-img'); }
        else logo.textContent = String(shop.business_name || 'L').slice(0, 1);
        head.appendChild(logo);

        var info = el('div', 'mc-store-info');
        var nameRow = el('div', 'mc-store-name');
        nameRow.appendChild(el('b', '', shop.business_name || ''));
        nameRow.appendChild(pill(shop.published ? L('منشور', 'Live') : L('مخفي', 'Hidden'), shop.published ? 'st-delivered' : 'st-cancelled'));
        info.appendChild(nameRow);
        var meta = [catName(shop.category), shop.area, shop.city].filter(Boolean).join(' · ');
        if (meta) info.appendChild(el('div', 'tiny', meta));
        if (num(shop.rating_count)) {
            var rateRow = el('div', 'mc-rate-row');
            rateRow.appendChild(stars(shop.rating_avg));
            rateRow.appendChild(el('span', 'tiny', num(shop.rating_avg).toFixed(1) + ' (' + num(shop.rating_count) + ')'));
            info.appendChild(rateRow);
        }
        head.appendChild(info);

        var acts = el('div', 'mc-store-acts');
        acts.appendChild(btn(L('معاينة', 'Preview'), 'btn-soft btn-sm', function () { go(basePath() + '/preview'); }));
        head.appendChild(acts);
        wrap.appendChild(head);

        var tabs = el('div', 'mc-tabs');
        TABS.forEach(function (tab) {
            var a = el('a', 'mc-tab' + (tab.id === page ? ' is-on' : ''), en() ? tab.en : tab.ar);
            a.href = basePath() + tab.href;
            tabs.appendChild(a);
        });
        wrap.appendChild(tabs);
        return wrap;
    }

    function kpi(label, value, sub, cls) {
        var c = el('div', 'mc-kpi ' + (cls || ''));
        c.appendChild(el('div', 'mc-kpi-label', label));
        c.appendChild(el('div', 'mc-kpi-value', value));
        if (sub) c.appendChild(el('div', 'mc-kpi-sub', sub));
        return c;
    }

    /* ---------------- الرئيسية ---------------- */

    function pageHome(root, d) {
        var orders = d.orders || [], products = d.products || [], shop = d.shop || {};

        var pending = countByStatus(orders, 'new');
        var low = lowStock(products);

        if (pending || low.length) {
            var alerts = el('div', 'mc-alerts');
            if (pending) {
                var a1 = el('button', 'mc-alert');
                a1.type = 'button';
                a1.appendChild(el('b', '', pending === 1 ? L('طلب جديد مستني تأكيد', '1 new order waiting') : (pending + L(' طلبات مستنية تأكيد', ' new orders waiting'))));
                a1.appendChild(el('span', '', L('دوس تشوفهم وتأكدهم', 'Tap to review and confirm')));
                a1.addEventListener('click', function () { go(basePath() + '/orders?st=new'); });
                alerts.appendChild(a1);
            }
            if (low.length) {
                var a2 = el('button', 'mc-alert is-warn');
                a2.type = 'button';
                a2.appendChild(el('b', '', low.length === 1 ? L('منتج قرب يخلص', '1 product running low') : (low.length + L(' منتجات قربت تخلص', ' products running low'))));
                a2.appendChild(el('span', '', L('راجع المخزون قبل ما الطلبات تزيد', 'Check stock before orders come in')));
                a2.addEventListener('click', function () { go(basePath() + '/products'); });
                alerts.appendChild(a2);
            }
            root.appendChild(alerts);
        }

        var today = statsFor(orders, 0);
        var month = statsFor(orders, 30);

        var grid = el('div', 'mc-kpi-grid');
        grid.appendChild(kpi(L('طلبات النهارده', 'Today orders'), String(today.count), L('مستنية شغل', 'to handle'), 'is-accent'));
        grid.appendChild(kpi(L('مبيعات ٣٠ يوم', '30-day sales'), egp(month.revenue), L('اتسلّمت واتحصّلت', 'delivered & collected')));
        grid.appendChild(kpi(L('متوسط الطلب', 'Average order'), egp(month.avg), L('آخر ٣٠ يوم', 'last 30 days')));
        grid.appendChild(kpi(L('طلبات مستنية', 'Pending'), String(pending + countByStatus(orders, 'confirmed') + countByStatus(orders, 'preparing')), L('شغال عليها دلوقتي', 'in progress'), pending ? 'is-warn' : ''));
        root.appendChild(grid);

        /* رسم آخر ٧ أيام */
        var chartCard = el('div', 'card mc-card');
        chartCard.appendChild(sectionTitle(L('مبيعات آخر ٧ أيام', 'Sales, last 7 days'), el('span', 'tiny', egp(statsFor(orders, 7).booked))));
        chartCard.appendChild(barChart(seriesByDay(orders, 7)));
        root.appendChild(chartCard);

        /* أحدث الطلبات */
        var recent = (orders || []).slice(0, 4);
        var ordersCard = el('div', 'card mc-card');
        ordersCard.appendChild(sectionTitle(L('أحدث الطلبات', 'Latest orders'), (function () {
            var a = el('a', 'mc-link', L('كل الطلبات', 'All orders'));
            a.href = basePath() + '/orders';
            return a;
        })()));
        if (!recent.length) ordersCard.appendChild(emptyState(L('مفيش طلبات لسه', 'No orders yet'), L('أول ما حد يطلب من متجرك، الطلب هيظهر هنا.', 'Your first order will show up here.')));
        recent.forEach(function (o) { ordersCard.appendChild(orderRow(o, d)); });
        root.appendChild(ordersCard);

        /* الأكثر مبيعًا */
        var top = (products || []).slice().sort(function (a, b) { return num(b.sold) - num(a.sold); }).slice(0, 3);
        if (top.length) {
            var topCard = el('div', 'card mc-card');
            topCard.appendChild(sectionTitle(L('الأكثر مبيعًا', 'Best sellers'), null));
            top.forEach(function (p, i) {
                var row = el('div', 'mc-top-row');
                row.appendChild(el('span', 'mc-rank', String(i + 1)));
                var main = el('div', 'mc-top-main');
                main.appendChild(el('b', '', p.name));
                main.appendChild(el('div', 'tiny', catName(p.category) + ' · ' + L(num(p.sold) + ' اتباع', num(p.sold) + ' sold')));
                row.appendChild(main);
                row.appendChild(el('b', 'mc-top-price', egp(finalPrice(p))));
                topCard.appendChild(row);
            });
            root.appendChild(topCard);
        }

        /* اختصارات */
        var quick = el('div', 'mc-quick');
        [
            { ar: 'ضيف منتج', en: 'Add product', icon: '＋', fn: function () { openProductForm(d, null); } },
            { ar: 'اعمل عرض', en: 'New offer', icon: '٪', fn: function () { openOfferForm(d, null); } },
            { ar: 'الطلبات', en: 'Orders', icon: '🧾', fn: function () { go(basePath() + '/orders'); } },
            { ar: 'التقارير', en: 'Reports', icon: '📈', fn: function () { go(basePath() + '/reports'); } }
        ].forEach(function (q) {
            var b = el('button', 'mc-quick-btn');
            b.type = 'button';
            b.appendChild(el('span', 'mc-quick-ic', q.icon));
            b.appendChild(el('span', '', en() ? q.en : q.ar));
            b.addEventListener('click', q.fn);
            quick.appendChild(b);
        });
        root.appendChild(quick);
    }

    function finalPrice(p) {
        var price = num(p.price);
        var disc = num(p.discount);
        return disc ? Math.round(price * (1 - disc / 100)) : price;
    }

    function barChart(series) {
        var max = 0;
        series.forEach(function (s) { if (s.total > max) max = s.total; });
        var wrap = el('div', 'mc-chart');
        series.forEach(function (s) {
            var col = el('div', 'mc-chart-col');
            var bar = el('div', 'mc-chart-bar');
            var hPct = max ? Math.max(4, Math.round(s.total / max * 100)) : 4;
            bar.style.height = hPct + '%';
            if (!s.total) bar.classList.add('is-zero');
            bar.title = egp(s.total);
            col.appendChild(el('span', 'mc-chart-val', s.total ? money(s.total) : ''));
            col.appendChild(bar);
            col.appendChild(el('span', 'mc-chart-x', String(s.date.getDate()) + '/' + pad2(s.date.getMonth() + 1)));
            wrap.appendChild(col);
        });
        return wrap;
    }

    /* ---------------- الطلبات ---------------- */

    function orderRow(o, d) {
        var row = el('button', 'mc-order-row');
        row.type = 'button';
        var left = el('div', 'mc-order-main');
        var top = el('div', 'mc-order-top');
        top.appendChild(el('b', '', '#' + (o.code || '')));
        top.appendChild(statusPill(o.status));
        if (o.is_test) top.appendChild(pill(L('تجريبي', 'Test'), 'is-test'));
        left.appendChild(top);
        left.appendChild(el('div', 'tiny', (o.customer_name || '') + ' · ' + (o.governorate || '')));
        var itemsTxt = (o.items || []).map(function (it) { return it.name + ' ×' + it.qty; }).join('، ');
        if (itemsTxt) left.appendChild(el('div', 'mc-order-items', itemsTxt));
        row.appendChild(left);
        var right = el('div', 'mc-order-side');
        right.appendChild(el('b', '', egp(o.total)));
        right.appendChild(el('span', 'tiny', fmtDate(o.created_at, true)));
        row.appendChild(right);
        row.addEventListener('click', function () { openOrder(o, d); });
        return row;
    }

    var ORDER_FILTERS = [
        { id: 'all', ar: 'الكل', en: 'All' },
        { id: 'new', ar: 'جديدة', en: 'New' },
        { id: 'confirmed', ar: 'اتأكدت', en: 'Confirmed' },
        { id: 'preparing', ar: 'بتتجهز', en: 'Preparing' },
        { id: 'ready', ar: 'جاهزة', en: 'Ready' },
        { id: 'delivered', ar: 'اتسلّمت', en: 'Delivered' },
        { id: 'cancelled', ar: 'ملغية', en: 'Cancelled' }
    ];

    function pageOrders(root, d, arg) {
        var orders = (d.orders || []).slice();
        var q = (arg && arg.q) ? String(arg.q).toLowerCase() : '';
        var filter = (arg && arg.st) || 'all';

        var chips = el('div', 'mc-filters');
        ORDER_FILTERS.forEach(function (f) {
            var n = f.id === 'all' ? orders.length : countByStatus(orders, f.id);
            var c = el('button', 'mc-filter' + (filter === f.id ? ' is-on' : ''));
            c.type = 'button';
            c.appendChild(el('span', '', en() ? f.en : f.ar));
            c.appendChild(el('span', 'mc-filter-n', String(n)));
            c.addEventListener('click', function () { go(basePath() + '/orders?st=' + f.id + (q ? '&q=' + encodeURIComponent(q) : '')); });
            chips.appendChild(c);
        });
        root.appendChild(chips);

        var searchWrap = el('div', 'mc-search');
        var search = el('input', 'input');
        search.type = 'search';
        search.placeholder = L('دوّر بكود الطلب أو اسم العميل أو الموبايل', 'Search by order code, customer or phone');
        search.value = q;
        var searchBtn = btn(L('دوّر', 'Search'), 'btn-sm btn-soft', function () {
            go(basePath() + '/orders?st=' + filter + (search.value.trim() ? '&q=' + encodeURIComponent(search.value.trim()) : ''));
        });
        search.addEventListener('keydown', function (e) { if (e.key === 'Enter') searchBtn.click(); });
        searchWrap.appendChild(search);
        searchWrap.appendChild(searchBtn);
        root.appendChild(searchWrap);

        var list = orders.filter(function (o) {
            if (filter !== 'all' && o.status !== filter) return false;
            if (!q) return true;
            var hay = [o.code, o.customer_name, o.customer_phone, o.governorate].join(' ').toLowerCase();
            return hay.indexOf(q) > -1;
        });

        if (!list.length) {
            root.appendChild(emptyState(L('مفيش طلبات في الحالة دي', 'No orders in this state'), L('لما يجيلك طلب هيظهر هنا على طول.', 'New orders land here.')));
            return;
        }

        var card = el('div', 'card mc-card');
        list.forEach(function (o) { card.appendChild(orderRow(o, d)); });
        root.appendChild(card);
    }

    function openOrder(o, d) {
        B.openSheet('#' + (o.code || '') + ' — ' + (en() ? statusMeta(o.status).en : statusMeta(o.status).ar), function (sheet, close) {
            var head = el('div', 'mc-order-head');
            head.appendChild(statusPill(o.status));
            head.appendChild(el('span', 'tiny', fmtDate(o.created_at, true)));
            if (o.is_test) head.appendChild(pill(L('طلب تجريبي', 'Test order'), 'is-test'));
            sheet.appendChild(head);

            var itemsBox = el('div', 'mc-items');
            (o.items || []).forEach(function (it) {
                var row = el('div', 'mc-item-row');
                row.appendChild(el('span', 'mc-item-qty', '×' + it.qty));
                row.appendChild(el('span', 'mc-item-name', it.name));
                row.appendChild(el('span', 'mc-item-price', egp(num(it.price) * num(it.qty))));
                itemsBox.appendChild(row);
            });
            sheet.appendChild(itemsBox);

            var tot = el('div', 'mc-totals');
            function line(lbl, val, cls) {
                var r = el('div', 'mc-total-line ' + (cls || ''));
                r.appendChild(el('span', '', lbl));
                r.appendChild(el('b', '', val));
                tot.appendChild(r);
            }
            line(L('المنتجات', 'Items'), egp(o.subtotal));
            if (num(o.discount)) line(L('الخصم', 'Discount') + (o.offer_code ? ' (' + o.offer_code + ')' : ''), '− ' + egp(o.discount));
            line(L('التوصيل', 'Delivery'), num(o.delivery_fee) ? egp(o.delivery_fee) : L('مجاني', 'Free'));
            line(L('الإجمالي', 'Total'), egp(o.total), 'is-grand');
            sheet.appendChild(tot);

            var cust = el('div', 'mc-block');
            cust.appendChild(el('div', 'mc-block-title', L('بيانات العميل', 'Customer')));
            cust.appendChild(el('b', '', o.customer_name || ''));
            var phone = String(o.customer_phone || '').replace(/\s/g, '');
            var phoneRow = el('div', 'row row-wrap');
            if (phone) {
                var call = el('a', 'btn btn-sm btn-soft', L('اتصل', 'Call'));
                call.href = 'tel:' + phone;
                phoneRow.appendChild(call);
                var wa = el('a', 'btn btn-sm btn-soft', 'واتساب');
                wa.href = 'https://wa.me/' + phone.replace(/^0/, '20');
                wa.target = '_blank';
                wa.rel = 'noopener';
                phoneRow.appendChild(wa);
            }
            cust.appendChild(phoneRow);
            if (o.governorate) cust.appendChild(el('div', 'tiny', L('المحافظة: ', 'Governorate: ') + o.governorate));
            if (o.address) cust.appendChild(el('div', 'tiny', L('العنوان: ', 'Address: ') + o.address));
            if (o.note) cust.appendChild(el('div', 'mc-note', L('ملاحظة العميل: ', 'Customer note: ') + o.note));
            sheet.appendChild(cust);

            var pay = el('div', 'mc-block');
            pay.appendChild(el('div', 'mc-block-title', L('الدفع', 'Payment')));
            var payRow = el('div', 'row row-wrap');
            payRow.appendChild(pill(payName(o.payment_method), 'is-pay'));
            payRow.appendChild(pill(o.payment_status === 'paid' ? L('اتحصّل', 'Collected') : (o.payment_status === 'refunded' ? L('اترجّع', 'Refunded') : L('لسه', 'Unpaid')),
                o.payment_status === 'paid' ? 'st-delivered' : 'st-cancelled'));
            pay.appendChild(payRow);
            if (num(o.paid_amount)) pay.appendChild(el('div', 'tiny', L('المحصّل: ', 'Collected: ') + egp(o.paid_amount)));
            if (o.payment_status !== 'paid' && o.status !== 'cancelled') {
                pay.appendChild(btn(L('سجّل تحصيل ' + egp(o.total), 'Record collection ' + egp(o.total)), 'btn-sm', function () {
                    close();
                    openCollect(o, d);
                }));
            }
            sheet.appendChild(pay);

            var noteBox = textarea(L('ملاحظتك على الطلب (مش بيشوفها العميل)', 'Your note on this order (private)'), L('مثال: العميل طلب تأجيل التسليم لبعد العيد', 'e.g. customer asked to delay delivery'), o.merchant_note || '', 2);
            sheet.appendChild(noteBox.wrap);
            var saveNote = btn(L('احفظ الملاحظة', 'Save note'), 'btn-ghost btn-sm', function () {
                patchOrder(o, d, { merchant_note: noteBox.input.value.trim() }, L('الملاحظة اتحفظت', 'Note saved'), close);
            });
            sheet.appendChild(saveNote);

            var hist = (o.history || []);
            var time = el('div', 'mc-timeline');
            time.appendChild(el('div', 'mc-block-title', L('مسار الطلب', 'Order timeline')));
            var first = el('div', 'mc-tl-row');
            first.appendChild(el('i', 'mc-tl-dot is-on'));
            first.appendChild(el('div', '', L('اتعمل الطلب', 'Order placed') + ' · ' + fmtDate(o.created_at, true)));
            time.appendChild(first);
            hist.forEach(function (hstep) {
                var r = el('div', 'mc-tl-row');
                r.appendChild(el('i', 'mc-tl-dot is-on'));
                var m = statusMeta(hstep.status);
                r.appendChild(el('div', '', (en() ? m.en : m.ar) + ' · ' + fmtDate(hstep.at, true) + (hstep.note ? ' — ' + hstep.note : '')));
                time.appendChild(r);
            });
            sheet.appendChild(time);

            var actions = el('div', 'mc-order-actions');
            function act(label, cls, fn) { actions.appendChild(btn(label, cls, fn)); }

            if (o.status === 'new') {
                act(L('أكّد الطلب', 'Confirm order'), '', function () { close(); setStatus(o, d, 'confirmed', L('الطلب اتأكد', 'Order confirmed')); });
                act(L('اتلغى', 'Cancel'), 'btn-ghost', function () { close(); cancelOrder(o, d); });
            } else if (o.status === 'confirmed') {
                act(L('ابدأ التجهيز', 'Start preparing'), '', function () { close(); setStatus(o, d, 'preparing', L('الطلب بقى بيتجهز', 'Order is being prepared')); });
                act(L('اتلغى', 'Cancel'), 'btn-ghost', function () { close(); cancelOrder(o, d); });
            } else if (o.status === 'preparing') {
                act(L('جاهز للتسليم', 'Ready for delivery'), '', function () { close(); setStatus(o, d, 'ready', L('الطلب جاهز', 'Order is ready')); });
            } else if (o.status === 'ready') {
                act(L('اتسلّم للعميل', 'Delivered'), '', function () { close(); deliverOrder(o, d); });
            } else if (o.status === 'delivered') {
                if (o.payment_status !== 'paid') act(L('سجّل التحصيل', 'Record payment'), '', function () { close(); openCollect(o, d); });
                act(L('مرتجع', 'Return'), 'btn-ghost', function () { close(); setStatus(o, d, 'returned', L('الطلب اترجع', 'Order marked returned')); });
            } else if (o.status === 'cancelled' || o.status === 'returned') {
                act(L('رجّعه جديد', 'Reopen'), 'btn-ghost', function () { close(); setStatus(o, d, 'new', L('الطلب رجع جديد', 'Order reopened')); });
            }
            if (actions.children.length) sheet.appendChild(actions);
        });
    }

    function patchOrder(o, d, patch, okMsg, close) {
        patch.updated_at = new Date().toISOString();
        if (MC.demo) {
            for (var k in patch) o[k] = patch[k];
            if (close) close();
            toast(okMsg);
            B.render();
            return Promise.resolve();
        }
        return sb('merchant_orders?id=eq.' + o.id, {
            method: 'PATCH',
            headers: { Prefer: 'return=representation' },
            body: patch
        }).then(function (res) {
            if (!res.ok) { toast(L('مش قادر أحفظ التغيير دلوقتي', 'Could not save that now')); return; }
            for (var k2 in patch) o[k2] = patch[k2];
            if (close) close();
            toast(okMsg);
            B.render();
        }, function () { toast(L('النت قطع. جرّب تاني.', 'Connection problem. Try again.')); });
    }

    function setStatus(o, d, status, okMsg) {
        var hist = (o.history || []).slice();
        hist.push({ status: status, at: new Date().toISOString() });
        patchOrder(o, d, { status: status, history: hist }, okMsg || L('اتحدّث', 'Updated'));
    }

    function cancelOrder(o, d) {
        var reason = window.prompt(L('سبب الإلغاء؟ (اختياري، للتوثيق)', 'Reason for cancelling? (optional)'));
        if (reason === null) return;
        var hist = (o.history || []).slice();
        hist.push({ status: 'cancelled', at: new Date().toISOString(), note: reason });
        patchOrder(o, d, { status: 'cancelled', history: hist }, L('الطلب اتلغى', 'Order cancelled'));
    }

    function deliverOrder(o, d) {
        var hist = (o.history || []).slice();
        hist.push({ status: 'delivered', at: new Date().toISOString() });
        patchOrder(o, d, { status: 'delivered', history: hist }, L('الطلب اتسلّم', 'Marked delivered'));
    }

    function openCollect(o, d) {
        B.openSheet(L('تسجيل التحصيل', 'Record collection'), function (sheet, close) {
            sheet.appendChild(el('p', 'muted', L('سجّل المبلغ اللي اتحصّل من العميل وطريقة الدفع. مفيش بوابة دفع في لينا، فالتأكيد يدوي.', 'Record what you collected and how. Lina has no payment gateway, so confirmation is manual.')));
            var amt = input(L('المبلغ المحصّل', 'Amount collected'), 'number', '', String(num(o.total)));
            sheet.appendChild(amt.wrap);
            var method = select(L('طريقة الدفع', 'Payment method'), PAY_METHODS.map(function (m) { return { id: m.id, label: en() ? m.en : m.ar }; }), o.payment_method);
            sheet.appendChild(method.wrap);
            var err = el('p', 'error', '');
            sheet.appendChild(err);
            var save = btn(L('احفظ التحصيل', 'Save'), 'btn-wide', function () {
                var v = num(amt.input.value);
                if (v <= 0) { err.textContent = L('اكتب مبلغ صحيح', 'Enter a valid amount'); return; }
                patchOrder(o, d, {
                    payment_status: v >= num(o.total) ? 'paid' : 'unpaid',
                    paid_amount: v,
                    payment_method: method.input.value
                }, L('التحصيل اتسجّل', 'Collection recorded'), close);
            });
            sheet.appendChild(save);
        });
    }

    /* ---------------- المنتجات ---------------- */

    function productThumb(p, cls) {
        var box = el('div', 'mc-thumb ' + (cls || ''));
        var img = p.image_url || (p.images && p.images[0]);
        if (img) {
            box.style.backgroundImage = 'url(' + img + ')';
            box.classList.add('has-img');
        } else {
            box.textContent = '🛍️';
        }
        return box;
    }

    function stockPill(p) {
        if (p.track_stock === false) return pill(L('مش بيتتبع', 'Untracked'), 'is-muted');
        var s = num(p.stock);
        if (s <= 0) return pill(L('خلص', 'Out of stock'), 'st-cancelled');
        if (s <= num(p.low_stock || 0)) return pill(L('فاضل ' + s, s + ' left'), 'st-preparing');
        return pill(L('متوفر ' + s, s + ' in stock'), 'st-delivered');
    }

    function pageProducts(root, d, arg) {
        var products = (d.products || []).slice();
        var filter = (arg && arg.cat) || 'all';
        var q = (arg && arg.q) ? String(arg.q).toLowerCase() : '';

        var active = products.filter(function (p) { return p.status !== 'archived'; });
        var stockValue = active.reduce(function (a, p) { return a + num(p.stock) * num(p.cost || p.price); }, 0);

        var summary = el('div', 'mc-sum-row');
        [
            [L('منتجات', 'Products'), String(active.length)],
            [L('منشورة', 'Live'), String(active.filter(function (p) { return p.status !== 'draft'; }).length)],
            [L('قربت تخلص', 'Low stock'), String(lowStock(active).length)],
            [L('قيمة المخزون', 'Stock value'), egp(stockValue)]
        ].forEach(function (pair) {
            var c = el('div', 'mc-sum');
            c.appendChild(el('span', 'tiny', pair[0]));
            c.appendChild(el('b', '', pair[1]));
            summary.appendChild(c);
        });
        root.appendChild(summary);

        var bar = el('div', 'mc-toolbar');
        var search = el('input', 'input');
        search.type = 'search';
        search.placeholder = L('دوّر على منتج', 'Search products');
        search.value = q;
        search.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') go(basePath() + '/products?cat=' + filter + (search.value.trim() ? '&q=' + encodeURIComponent(search.value.trim()) : ''));
        });
        bar.appendChild(search);
        bar.appendChild(btn(L('ضيف منتج', 'Add product'), '', function () { openProductForm(d, null); }));
        root.appendChild(bar);

        var cats = el('div', 'mc-filters');
        var catIds = {};
        products.forEach(function (p) { if (p.category) catIds[p.category] = true; });
        var chips = [{ id: 'all', label: L('الكل', 'All') }].concat(Object.keys(catIds).map(function (id) { return { id: id, label: catName(id) }; }));
        chips.forEach(function (c) {
            var b = el('button', 'mc-filter' + (filter === c.id ? ' is-on' : ''), c.label);
            b.type = 'button';
            b.addEventListener('click', function () { go(basePath() + '/products?cat=' + c.id + (q ? '&q=' + encodeURIComponent(q) : '')); });
            cats.appendChild(b);
        });
        root.appendChild(cats);

        var list = products.filter(function (p) {
            if (filter !== 'all' && p.category !== filter) return false;
            if (!q) return true;
            return (p.name + ' ' + (p.sku || '') + ' ' + (p.description || '')).toLowerCase().indexOf(q) > -1;
        });

        if (!list.length) {
            root.appendChild(emptyState(L('مفيش منتجات لسه', 'No products yet'), L('ضيف أول منتج بالصورة والسعر والمخزون، وهو ده اللي العميل هيشوفه.', 'Add your first product with a photo, price and stock.'), L('ضيف منتج', 'Add product'), function () { openProductForm(d, null); }));
            return;
        }

        var card = el('div', 'card mc-card');
        list.forEach(function (p) {
            var row = el('div', 'mc-prod-row' + (p.status === 'archived' ? ' is-archived' : ''));
            row.appendChild(productThumb(p));
            var main = el('div', 'mc-prod-main');
            var titleRow = el('div', 'mc-prod-title');
            titleRow.appendChild(el('b', '', p.name));
            if (p.status === 'draft') titleRow.appendChild(pill(L('مسودة', 'Draft'), 'is-muted'));
            if (p.status === 'archived') titleRow.appendChild(pill(L('مؤرشف', 'Archived'), 'is-muted'));
            main.appendChild(titleRow);
            var priceRow = el('div', 'mc-prod-price');
            priceRow.appendChild(el('b', '', egp(finalPrice(p))));
            if (num(p.discount)) {
                priceRow.appendChild(el('s', 'tiny', money(p.price)));
                priceRow.appendChild(pill('−' + p.discount + '%', 'st-preparing'));
            }
            main.appendChild(priceRow);
            var metaRow = el('div', 'mc-prod-meta');
            metaRow.appendChild(stockPill(p));
            metaRow.appendChild(el('span', 'tiny', catName(p.category)));
            if (num(p.sold)) metaRow.appendChild(el('span', 'tiny', L(num(p.sold) + ' اتباع', num(p.sold) + ' sold')));
            main.appendChild(metaRow);
            row.appendChild(main);

            var acts = el('div', 'mc-prod-acts');
            acts.appendChild(btn(L('تعديل', 'Edit'), 'btn-sm btn-soft', function () { openProductForm(d, p); }));
            if (p.track_stock !== false) {
                var minus = el('button', 'mc-step', '−');
                minus.type = 'button';
                minus.addEventListener('click', function () { quickStock(d, p, -1); });
                var plus = el('button', 'mc-step', '+');
                plus.type = 'button';
                plus.addEventListener('click', function () { quickStock(d, p, 1); });
                acts.appendChild(minus);
                acts.appendChild(plus);
            }
            row.appendChild(acts);
            card.appendChild(row);
        });
        root.appendChild(card);
    }

    function quickStock(d, p, delta) {
        var next = Math.max(0, num(p.stock) + delta);
        if (MC.demo) { p.stock = next; B.render(); return; }
        sb('merchant_products?id=eq.' + p.id, {
            method: 'PATCH',
            headers: { Prefer: 'return=minimal' },
            body: { stock: next, updated_at: new Date().toISOString() }
        }).then(function (res) {
            if (!res.ok) { toast(L('مش قادر أعدّل المخزون دلوقتي', 'Could not update stock')); return; }
            p.stock = next;
            B.render();
        });
    }

    function openProductForm(d, existing) {
        var shop = d.shop;
        B.openSheet(existing ? L('تعديل منتج', 'Edit product') : L('منتج جديد', 'New product'), function (sheet, close) {
            if (!shop) { sheet.appendChild(el('p', 'muted', L('افتح متجرك الأول', 'Create your shop first'))); return; }

            var images = (existing && existing.images) ? existing.images.slice() : [];
            var mainImg = (existing && existing.image_url) || images[0] || '';

            var gallery = el('div', 'mc-img-row');
            function paintGallery() {
                gallery.innerHTML = '';
                if (mainImg) {
                    var box = el('div', 'mc-img-box');
                    box.style.backgroundImage = 'url(' + mainImg + ')';
                    var x = el('button', 'mc-img-x', '×');
                    x.type = 'button';
                    x.addEventListener('click', function () { mainImg = images[0] || ''; paintGallery(); });
                    box.appendChild(x);
                    gallery.appendChild(box);
                }
                var add = el('button', 'mc-img-add', '＋');
                add.type = 'button';
                add.addEventListener('click', function () { fileInput.click(); });
                gallery.appendChild(add);
            }
            var fileInput = el('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.multiple = true;
            fileInput.style.display = 'none';
            fileInput.addEventListener('change', function () {
                var files = Array.prototype.slice.call(fileInput.files || []).slice(0, 4);
                var pending = files.length;
                files.forEach(function (f) {
                    B.shrinkImage(f, function (dataUrl) {
                        images.push(dataUrl);
                        if (!mainImg) mainImg = dataUrl;
                        pending--;
                        if (!pending) paintGallery();
                    });
                });
            });
            sheet.appendChild(field(L('صور المنتج', 'Product photos'), gallery, L('أول صورة هي اللي تظهر للعميل. لحد ٤ صور.', 'The first photo is the cover. Up to 4.')));
            sheet.appendChild(fileInput);
            paintGallery();

            var name = input(L('اسم المنتج', 'Product name'), 'text', L('مثال: غرفة نوم خشب زان', 'e.g. Walnut bedroom set'), existing ? existing.name : '');
            sheet.appendChild(name.wrap);

            var catSel = select(L('القسم', 'Category'), MC_CATS.map(function (c) { return { id: c.id, label: en() ? c.en : c.ar }; }), existing ? existing.category : (shop.category || 'other'));
            sheet.appendChild(catSel.wrap);

            var desc = textarea(L('وصف قصير', 'Short description'), L('المقاسات، الخامة، الضمان…', 'Size, material, warranty…'), existing ? (existing.description || '') : '', 2);
            sheet.appendChild(desc.wrap);

            var price = input(L('السعر', 'Price'), 'number', '0', existing ? existing.price : '');
            var disc = input(L('خصم %', 'Discount %'), 'number', '0', existing ? existing.discount : '0');
            var row1 = el('div', 'mc-2col');
            row1.appendChild(price.wrap);
            row1.appendChild(disc.wrap);
            sheet.appendChild(row1);

            var cost = input(L('سعر التكلفة (اختياري)', 'Cost price (optional)'), 'number', '', existing ? (existing.cost || '') : '');
            var delivery = input(L('التوصيل', 'Delivery fee'), 'number', '0', existing ? existing.delivery : '');
            var row2 = el('div', 'mc-2col');
            row2.appendChild(cost.wrap);
            row2.appendChild(delivery.wrap);
            sheet.appendChild(row2);

            var stock = input(L('المخزون', 'Stock'), 'number', '0', existing ? existing.stock : '0');
            var low = input(L('تنبيه عند', 'Low stock alert'), 'number', '3', existing ? existing.low_stock : '3');
            var row3 = el('div', 'mc-2col');
            row3.appendChild(stock.wrap);
            row3.appendChild(low.wrap);
            sheet.appendChild(row3);

            var track = toggleRow(L('بتتبع المخزون', 'Track stock'), existing ? existing.track_stock !== false : true, L('اقفلها لو المنتج بيتصنع عند الطلب.', 'Turn off if made to order.'));
            sheet.appendChild(track);

            var sku = input(L('كود المنتج (SKU)', 'SKU'), 'text', '', existing ? (existing.sku || '') : '');
            sheet.appendChild(sku.wrap);

            var statusSel = select(L('حالة المنتج', 'Status'), [
                { id: 'active', label: L('منشور', 'Live') },
                { id: 'draft', label: L('مسودة (مش بيظهر)', 'Draft (hidden)') },
                { id: 'archived', label: L('مؤرشف', 'Archived') }
            ], existing ? existing.status : 'active');
            sheet.appendChild(statusSel.wrap);

            var err = el('p', 'error', '');
            sheet.appendChild(err);

            var save = btn(existing ? L('احفظ التعديل', 'Save changes') : L('ضيف المنتج', 'Add product'), 'btn-wide', function () {
                var nm = name.input.value.trim();
                if (nm.length < 2) { err.textContent = L('اكتب اسم المنتج', 'Write the product name'); return; }
                var payload = {
                    shop_id: shop.id,
                    name: nm,
                    category: catSel.input.value,
                    description: desc.input.value.trim() || null,
                    price: num(price.input.value),
                    discount: Math.max(0, Math.min(90, num(disc.input.value))),
                    cost: cost.input.value === '' ? null : num(cost.input.value),
                    delivery: num(delivery.input.value),
                    stock: num(stock.input.value),
                    low_stock: num(low.input.value),
                    track_stock: track.getValue(),
                    sku: sku.input.value.trim() || null,
                    status: statusSel.input.value,
                    image_url: mainImg || null,
                    images: images,
                    updated_at: new Date().toISOString()
                };
                save.disabled = true;
                var job;
                if (MC.demo) {
                    if (existing) { for (var k in payload) existing[k] = payload[k]; }
                    else { payload.id = 'p' + Date.now(); d.products.unshift(payload); }
                    close(); toast(L('المنتج اتحفظ', 'Product saved')); B.render();
                    return;
                }
                if (existing) {
                    delete payload.shop_id;
                    job = sb('merchant_products?id=eq.' + existing.id, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: payload });
                } else {
                    job = sb('merchant_products', { method: 'POST', headers: { Prefer: 'return=representation' }, body: payload });
                }
                job.then(function (res) {
                    save.disabled = false;
                    if (!res.ok) { err.textContent = L('مش قادر أحفظ المنتج دلوقتي. جرّب تاني.', 'Could not save the product. Try again.'); return; }
                    close();
                    toast(L('المنتج اتحفظ', 'Product saved'));
                    reload().then(function () { B.render(); });
                }, function () {
                    save.disabled = false;
                    err.textContent = L('النت قطع. جرّب تاني.', 'Connection problem. Try again.');
                });
            });
            sheet.appendChild(save);

            if (existing) {
                var del = btn(L('امسح المنتج', 'Delete product'), 'btn-ghost btn-sm', function () {
                    if (!window.confirm(L('تمسح المنتج؟ مش هينفع ترجع.', 'Delete this product? This cannot be undone.'))) return;
                    if (MC.demo) { d.products = d.products.filter(function (x) { return x.id !== existing.id; }); close(); B.render(); return; }
                    sb('merchant_products?id=eq.' + existing.id, { method: 'DELETE' }).then(function (res) {
                        if (!res.ok) { toast(L('مش قادر أمسح دلوقتي', 'Could not delete now')); return; }
                        close(); toast(L('المنتج اتمسح', 'Product deleted')); reload().then(function () { B.render(); });
                    });
                });
                del.style.marginTop = '10px';
                del.style.color = 'var(--danger)';
                sheet.appendChild(del);
            }
        });
    }

    /* ---------------- العروض ---------------- */

    function offerKindName(kind) {
        if (kind === 'percent') return L('نسبة خصم', 'Percentage off');
        if (kind === 'amount') return L('مبلغ ثابت', 'Fixed amount off');
        if (kind === 'free_delivery') return L('توصيل مجاني', 'Free delivery');
        return kind;
    }

    function offerValueText(o) {
        if (o.kind === 'percent') return num(o.value) + '%';
        if (o.kind === 'amount') return egp(o.value);
        return L('توصيل مجاني', 'Free delivery');
    }

    function pageOffers(root, d) {
        var offers = (d.offers || []).slice();

        var intro = el('div', 'card mc-card mc-hint');
        intro.appendChild(el('b', '', L('العروض بكود', 'Coupon codes')));
        intro.appendChild(el('p', 'muted', L('بتعمل كود خصم، والعميل بيكتبه وقت الطلب. الكود بيقلل الإجمالي أو بيلغي التوصيل. مفيش بوابة دفع، فالخصم بيتحسب على الفاتورة والتحصيل يدوي.', 'Create a code the customer types at checkout. It cuts the total or waives delivery. No payment gateway: the discount lands on the invoice and collection stays manual.')));
        root.appendChild(intro);

        var bar = el('div', 'mc-toolbar');
        bar.appendChild(el('b', '', L('عروضك الحالية', 'Your offers')));
        bar.appendChild(btn(L('عرض جديد', 'New offer'), '', function () { openOfferForm(d, null); }));
        root.appendChild(bar);

        if (!offers.length) {
            root.appendChild(emptyState(L('مفيش عروض', 'No offers yet'), L('اعمل كود خصم وحدده بمدة أو بعدد استخدامات.', 'Create a discount code with an end date or a use limit.'), L('عرض جديد', 'New offer'), function () { openOfferForm(d, null); }));
            return;
        }

        var card = el('div', 'card mc-card');
        offers.forEach(function (o) {
            var row = el('div', 'mc-offer-row');
            var left = el('div', 'mc-offer-main');
            var codeRow = el('div', 'mc-offer-code-row');
            codeRow.appendChild(el('code', 'mc-code', o.code));
            codeRow.appendChild(pill(offerKindName(o.kind), 'is-pay'));
            if (!o.active) codeRow.appendChild(pill(L('متوقف', 'Paused'), 'is-muted'));
            left.appendChild(codeRow);
            var bits = [offerValueText(o)];
            if (num(o.min_total)) bits.push(L('أقل طلب ' + egp(o.min_total), 'min order ' + egp(o.min_total)));
            bits.push(L('اتستخدم ' + num(o.uses) + (o.max_uses ? ' من ' + o.max_uses : ''), num(o.uses) + ' used' + (o.max_uses ? ' of ' + o.max_uses : '')));
            if (o.ends_at) bits.push(L('لحد ' + fmtDate(o.ends_at), 'until ' + fmtDate(o.ends_at)));
            left.appendChild(el('div', 'tiny', bits.join(' · ')));
            row.appendChild(left);

            var acts = el('div', 'mc-offer-acts');
            var tgl = el('button', 'mc-switch' + (o.active ? ' is-on' : ''));
            tgl.type = 'button';
            tgl.setAttribute('aria-label', o.active ? 'pause' : 'activate');
            tgl.addEventListener('click', function () { saveOffer(d, o, { active: !o.active }); });
            acts.appendChild(tgl);
            var del = el('button', 'mc-icon-x', '×');
            del.type = 'button';
            del.addEventListener('click', function () {
                if (!window.confirm(L('تمسح العرض؟', 'Delete this offer?'))) return;
                if (MC.demo) { d.offers = d.offers.filter(function (x) { return x.id !== o.id; }); B.render(); return; }
                sb('merchant_offers?id=eq.' + o.id, { method: 'DELETE' }).then(function () { reload().then(function () { B.render(); }); });
            });
            acts.appendChild(del);
            row.appendChild(acts);
            card.appendChild(row);
        });
        root.appendChild(card);
    }

    function saveOffer(d, o, patch) {
        if (MC.demo) { for (var k in patch) o[k] = patch[k]; B.render(); return; }
        sb('merchant_offers?id=eq.' + o.id, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: patch }).then(function (res) {
            if (!res.ok) { toast(L('مش قادر أعدّل العرض', 'Could not update the offer')); return; }
            for (var k2 in patch) o[k2] = patch[k2];
            B.render();
        });
    }

    function openOfferForm(d, existing) {
        var shop = d.shop;
        B.openSheet(existing ? L('تعديل عرض', 'Edit offer') : L('عرض جديد', 'New offer'), function (sheet, close) {
            if (!shop) return;
            var code = input(L('كود الخصم', 'Discount code'), 'text', 'FARAH10', existing ? existing.code : '');
            code.input.style.textTransform = 'uppercase';
            sheet.appendChild(code.wrap);

            var kind = select(L('نوع الخصم', 'Discount type'), [
                { id: 'percent', label: L('نسبة %', 'Percentage %') },
                { id: 'amount', label: L('مبلغ ثابت', 'Fixed amount') },
                { id: 'free_delivery', label: L('توصيل مجاني', 'Free delivery') }
            ], existing ? existing.kind : 'percent');
            sheet.appendChild(kind.wrap);

            var value = input(L('القيمة', 'Value'), 'number', '10', existing ? existing.value : '10');
            sheet.appendChild(value.wrap);
            value.wrap.style.display = (existing ? existing.kind : 'percent') === 'free_delivery' ? 'none' : '';
            kind.input.addEventListener('change', function () {
                value.wrap.style.display = kind.input.value === 'free_delivery' ? 'none' : '';
            });

            var minTotal = input(L('أقل قيمة للطلب (اختياري)', 'Minimum order (optional)'), 'number', '0', existing ? existing.min_total : '0');
            sheet.appendChild(minTotal.wrap);

            var maxUses = input(L('أقصى عدد استخدامات (اختياري)', 'Max uses (optional)'), 'number', '', existing && existing.max_uses ? existing.max_uses : '');
            sheet.appendChild(maxUses.wrap);

            var ends = input(L('ينتهي في (اختياري)', 'Ends on (optional)'), 'date', '', existing && existing.ends_at ? String(existing.ends_at).slice(0, 10) : '');
            sheet.appendChild(ends.wrap);

            var err = el('p', 'error', '');
            sheet.appendChild(err);

            var save = btn(existing ? L('احفظ', 'Save') : L('اعمل العرض', 'Create offer'), 'btn-wide', function () {
                var c = code.input.value.trim().toUpperCase().replace(/\s+/g, '');
                if (c.length < 3) { err.textContent = L('الكود لازم ٣ حروف على الأقل', 'The code needs at least 3 characters'); return; }
                var payload = {
                    shop_id: shop.id,
                    code: c,
                    kind: kind.input.value,
                    value: kind.input.value === 'free_delivery' ? 0 : num(value.input.value),
                    min_total: num(minTotal.input.value),
                    max_uses: maxUses.input.value === '' ? null : num(maxUses.input.value),
                    ends_at: ends.input.value ? new Date(ends.input.value + 'T23:59:59').toISOString() : null,
                    active: true
                };
                if (MC.demo) {
                    if (existing) { for (var k in payload) existing[k] = payload[k]; }
                    else { payload.id = 'of' + Date.now(); payload.uses = 0; d.offers.unshift(payload); }
                    close(); toast(L('العرض جاهز', 'Offer created')); B.render();
                    return;
                }
                var job = existing
                    ? sb('merchant_offers?id=eq.' + existing.id, { method: 'PATCH', headers: { Prefer: 'return=representation' }, body: payload })
                    : sb('merchant_offers', { method: 'POST', headers: { Prefer: 'return=representation' }, body: payload });
                job.then(function (res) {
                    if (!res.ok) { err.textContent = L('مش قادر أحفظ العرض. يمكن الكود مستخدم قبل كده.', 'Could not save the offer. The code may already exist.'); return; }
                    close(); toast(L('العرض جاهز', 'Offer created'));
                    reload().then(function () { B.render(); });
                });
            });
            sheet.appendChild(save);
        });
    }

    /* ---------------- الشحن ---------------- */

    function pageShipping(root, d) {
        var shop = d.shop || {};
        var card = el('div', 'card mc-card');
        card.appendChild(sectionTitle(L('إعدادات التوصيل', 'Delivery settings'), null));
        card.appendChild(el('p', 'muted', L('حدد مصاريف التوصيل الافتراضية، وإمتى يبقى مجاني، وقد إيه بياخد تجهيز الطلب. الأرقام دي بتظهر للعميل قبل ما يطلب.', 'Set the default delivery fee, when it is free, and how long preparation takes. The customer sees these before ordering.')));

        var fee = input(L('التوصيل الافتراضي', 'Default delivery fee'), 'number', '0', shop.delivery_fee || 0);
        var free = input(L('توصيل مجاني فوق', 'Free delivery over'), 'number', '', shop.free_delivery_over || '');
        var row = el('div', 'mc-2col');
        row.appendChild(fee.wrap);
        row.appendChild(free.wrap);
        card.appendChild(row);

        var prep = input(L('مدة التجهيز (أيام)', 'Preparation days'), 'number', '1', shop.prep_days || 1);
        var minOrder = input(L('أقل قيمة للطلب (اختياري)', 'Minimum order (optional)'), 'number', '', shop.min_order || '');
        var row2 = el('div', 'mc-2col');
        row2.appendChild(prep.wrap);
        row2.appendChild(minOrder.wrap);
        card.appendChild(row2);

        var pickup = toggleRow(L('الاستلام من المحل متاح', 'Pickup from the shop'), shop.pickup !== false, L('العميل يجي يستلم بنفسه من غير مصاريف توصيل.', 'Customer collects with no delivery fee.'));
        card.appendChild(pickup);

        var delPol = textarea(L('كلامك عن التوصيل (بيظهر للعميل)', 'Your delivery note (shown to customers)'), '', shop.delivery_policy || '', 2);
        card.appendChild(delPol.wrap);
        var retPol = textarea(L('سياسة الاستبدال والاسترجاع', 'Returns policy'), '', shop.return_policy || '', 2);
        card.appendChild(retPol.wrap);

        var err = el('p', 'error', '');
        card.appendChild(err);
        card.appendChild(btn(L('احفظ إعدادات الشحن', 'Save shipping settings'), 'btn-wide', function () {
            var payload = {
                delivery_fee: num(fee.input.value),
                free_delivery_over: free.input.value === '' ? null : num(free.input.value),
                prep_days: num(prep.input.value) || 0,
                min_order: minOrder.input.value === '' ? 0 : num(minOrder.input.value),
                pickup: pickup.getValue(),
                delivery_policy: delPol.input.value.trim() || null,
                return_policy: retPol.input.value.trim() || null,
                updated_at: new Date().toISOString()
            };
            saveShopPatch(d, payload, err, L('إعدادات الشحن اتحفظت', 'Shipping settings saved'));
        }));
        root.appendChild(card);

        /* مصاريف كل محافظة */
        var zonesCard = el('div', 'card mc-card');
        zonesCard.appendChild(sectionTitle(L('مصاريف المحافظات', 'Fees by governorate'), null));
        zonesCard.appendChild(el('p', 'muted', L('لو سبت خانة فاضية، بياخد سعر التوصيل الافتراضي. حدد سعر أعلى للمحافظات البعيدة.', 'Leave a field empty to use the default fee. Set a higher price for far governorates.')));

        var zones = shop.zones || {};
        var grid = el('div', 'mc-zones');
        var inputs = {};
        (B.GOVS || []).forEach(function (g) {
            var name = g[0];
            var cell = el('label', 'mc-zone');
            cell.appendChild(el('span', '', name));
            var i = el('input', 'input');
            i.type = 'number';
            i.placeholder = String(num(shop.delivery_fee));
            if (zones[name] != null) i.value = zones[name];
            cell.appendChild(i);
            inputs[name] = i;
            grid.appendChild(cell);
        });
        zonesCard.appendChild(grid);

        var bulk = el('div', 'mc-toolbar');
        var bulkVal = el('input', 'input');
        bulkVal.type = 'number';
        bulkVal.placeholder = L('سعر موحّد لكل المحافظات', 'Same fee everywhere');
        bulk.appendChild(bulkVal);
        bulk.appendChild(btn(L('طبّق على الكل', 'Apply to all'), 'btn-sm btn-soft', function () {
            var v = bulkVal.value;
            Object.keys(inputs).forEach(function (k) { inputs[k].value = v; });
        }));
        zonesCard.appendChild(bulk);

        var err2 = el('p', 'error', '');
        zonesCard.appendChild(err2);
        zonesCard.appendChild(btn(L('احفظ مصاريف المحافظات', 'Save governorate fees'), 'btn-wide', function () {
            var z = {};
            Object.keys(inputs).forEach(function (k) {
                var v = inputs[k].value;
                if (v !== '' && num(v) >= 0) z[k] = num(v);
            });
            saveShopPatch(d, { zones: z, updated_at: new Date().toISOString() }, err2, L('مصاريف المحافظات اتحفظت', 'Governorate fees saved'));
        }));
        root.appendChild(zonesCard);
    }

    function saveShopPatch(d, payload, errEl, okMsg) {
        if (MC.demo) {
            for (var k in payload) d.shop[k] = payload[k];
            toast(okMsg);
            B.render();
            return;
        }
        sb('merchant_shops?id=eq.' + d.shop.id, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: payload }).then(function (res) {
            if (!res.ok) { if (errEl) errEl.textContent = L('مش قادر أحفظ دلوقتي. جرّب تاني.', 'Could not save now. Try again.'); return; }
            for (var k2 in payload) d.shop[k2] = payload[k2];
            toast(okMsg);
            B.render();
        }, function () { if (errEl) errEl.textContent = L('النت قطع.', 'Connection problem.'); });
    }

    /* ---------------- التقارير ---------------- */

    function pageReports(root, d, arg) {
        var days = Number((arg && arg.days) || 30);
        var orders = d.orders || [];
        var products = d.products || [];

        var chips = el('div', 'mc-filters');
        [7, 30, 90].forEach(function (n) {
            var b = el('button', 'mc-filter' + (days === n ? ' is-on' : ''), L('آخر ' + n + ' يوم', 'Last ' + n + ' days'));
            b.type = 'button';
            b.addEventListener('click', function () { go(basePath() + '/reports?days=' + n); });
            chips.appendChild(b);
        });
        root.appendChild(chips);

        var st = statsFor(orders, days);
        var grid = el('div', 'mc-kpi-grid');
        grid.appendChild(kpi(L('المبيعات المحصّلة', 'Collected sales'), egp(st.revenue), L('طلبات اتسلّمت', 'delivered orders'), 'is-accent'));
        grid.appendChild(kpi(L('إجمالي الطلبات', 'Orders booked'), egp(st.booked), L(st.count + ' طلب', st.count + ' orders')));
        grid.appendChild(kpi(L('متوسط الطلب', 'Average order'), egp(st.avg), '', ''));
        grid.appendChild(kpi(L('نسبة الإلغاء', 'Cancellation rate'), st.cancelRate + '%', '', st.cancelRate > 20 ? 'is-warn' : ''));
        root.appendChild(grid);

        var chartCard = el('div', 'card mc-card');
        chartCard.appendChild(sectionTitle(L('الطلبات يوم بيوم', 'Orders day by day'), null));
        chartCard.appendChild(barChart(seriesByDay(orders, Math.min(days, 30))));
        root.appendChild(chartCard);

        /* أفضل المنتجات */
        var byProduct = {};
        orders.forEach(function (o) {
            if (o.status === 'cancelled' || o.status === 'returned') return;
            if (new Date(o.created_at) < daysAgo(days - 1)) return;
            (o.items || []).forEach(function (it) {
                var key = it.product_id || it.name;
                if (!byProduct[key]) byProduct[key] = { name: it.name, qty: 0, total: 0 };
                byProduct[key].qty += num(it.qty);
                byProduct[key].total += num(it.qty) * num(it.price);
            });
        });
        var topList = Object.keys(byProduct).map(function (k) { return byProduct[k]; }).sort(function (a, b) { return b.total - a.total; }).slice(0, 6);

        var topCard = el('div', 'card mc-card');
        topCard.appendChild(sectionTitle(L('أفضل المنتجات', 'Top products'), null));
        if (!topList.length) topCard.appendChild(el('p', 'muted', L('مفيش مبيعات في الفترة دي.', 'No sales in this period.')));
        topList.forEach(function (p, i) {
            var row = el('div', 'mc-top-row');
            row.appendChild(el('span', 'mc-rank', String(i + 1)));
            var main = el('div', 'mc-top-main');
            main.appendChild(el('b', '', p.name));
            main.appendChild(el('div', 'tiny', L(p.qty + ' قطعة', p.qty + ' units')));
            row.appendChild(main);
            row.appendChild(el('b', 'mc-top-price', egp(p.total)));
            topCard.appendChild(row);
        });
        root.appendChild(topCard);

        /* المحافظات */
        var byGov = {};
        orders.forEach(function (o) {
            if (o.status === 'cancelled' || o.status === 'returned') return;
            if (new Date(o.created_at) < daysAgo(days - 1)) return;
            var g = o.governorate || L('مش محدد', 'Unknown');
            if (!byGov[g]) byGov[g] = { n: 0, total: 0 };
            byGov[g].n++;
            byGov[g].total += num(o.total);
        });
        var govKeys = Object.keys(byGov).sort(function (a, b) { return byGov[b].total - byGov[a].total; });
        var govCard = el('div', 'card mc-card');
        govCard.appendChild(sectionTitle(L('المبيعات حسب المحافظة', 'Sales by governorate'), null));
        if (!govKeys.length) govCard.appendChild(el('p', 'muted', L('مفيش بيانات لسه.', 'No data yet.')));
        govKeys.slice(0, 8).forEach(function (g) {
            var row = el('div', 'mc-bar-row');
            var maxTotal = byGov[govKeys[0]].total || 1;
            row.appendChild(el('span', 'mc-bar-label', g));
            var track = el('div', 'mc-bar-track');
            var fill = el('i', 'mc-bar-fill');
            fill.style.width = Math.max(4, Math.round(byGov[g].total / maxTotal * 100)) + '%';
            track.appendChild(fill);
            row.appendChild(track);
            row.appendChild(el('b', 'mc-bar-val', egp(byGov[g].total)));
            govCard.appendChild(row);
        });
        root.appendChild(govCard);

        root.appendChild(btn(L('نزّل التقرير CSV', 'Export CSV'), 'btn-soft btn-wide', function () {
            exportOrdersCsv(orders, days);
        }));
    }

    function exportOrdersCsv(orders, days) {
        var rows = [['code', 'date', 'customer', 'phone', 'governorate', 'status', 'payment', 'subtotal', 'delivery', 'discount', 'total']];
        orders.forEach(function (o) {
            if (new Date(o.created_at) < daysAgo(days - 1)) return;
            rows.push([o.code, fmtDate(o.created_at, true), o.customer_name, o.customer_phone, o.governorate,
                o.status, o.payment_status, o.subtotal, o.delivery_fee, o.discount, o.total]);
        });
        var csv = rows.map(function (r) {
            return r.map(function (c) { return '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"'; }).join(',');
        }).join('\n');
        try {
            var blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'lina-orders-' + dayKey(new Date()) + '.csv';
            document.body.appendChild(a);
            a.click();
            setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
            toast(L('التقرير اتنزّل', 'Report downloaded'));
        } catch (e) {
            toast(L('مش قادر أنزّل الملف هنا', 'Could not download here'));
        }
    }

    /* ---------------- التقييمات ---------------- */

    function pageReviews(root, d) {
        var reviews = (d.reviews || []).slice();
        var avg = reviews.length ? reviews.reduce(function (a, r) { return a + num(r.rating); }, 0) / reviews.length : 0;

        var head = el('div', 'card mc-card mc-rate-head');
        var big = el('div', 'mc-rate-big');
        big.appendChild(el('b', '', avg ? avg.toFixed(1) : '—'));
        big.appendChild(stars(avg));
        big.appendChild(el('div', 'tiny', L(reviews.length + ' تقييم', reviews.length + ' reviews')));
        head.appendChild(big);

        var dist = el('div', 'mc-rate-dist');
        [5, 4, 3, 2, 1].forEach(function (n) {
            var count = reviews.filter(function (r) { return num(r.rating) === n; }).length;
            var row = el('div', 'mc-bar-row');
            row.appendChild(el('span', 'mc-bar-label', n + ' ★'));
            var track = el('div', 'mc-bar-track');
            var fill = el('i', 'mc-bar-fill');
            fill.style.width = (reviews.length ? Math.round(count / reviews.length * 100) : 0) + '%';
            track.appendChild(fill);
            row.appendChild(track);
            row.appendChild(el('span', 'tiny', String(count)));
            dist.appendChild(row);
        });
        head.appendChild(dist);
        root.appendChild(head);

        if (!reviews.length) {
            root.appendChild(emptyState(L('مفيش تقييمات لسه', 'No reviews yet'), L('بعد أول طلبات، تقييمات العملاء هتظهر هنا وتقدر ترد عليها.', 'After your first orders, customer reviews appear here and you can reply.')));
            return;
        }

        reviews.forEach(function (r) {
            var card = el('div', 'card mc-card mc-review');
            var top = el('div', 'mc-review-top');
            top.appendChild(stars(r.rating));
            top.appendChild(el('span', 'tiny', (r.buyer_name || L('عميل', 'Customer')) + ' · ' + fmtDate(r.created_at)));
            card.appendChild(top);
            if (r.body) card.appendChild(el('p', '', r.body));
            if (r.reply) {
                var rep = el('div', 'mc-reply');
                rep.appendChild(el('b', '', L('ردك:', 'Your reply:')));
                rep.appendChild(el('div', '', r.reply));
                card.appendChild(rep);
            } else {
                var box = textarea(L('ردك على التقييم', 'Your reply'), L('رد مهذب بيطمن العملاء الجايين', 'A calm reply that reassures the next customer'), '', 2);
                card.appendChild(box.wrap);
                card.appendChild(btn(L('احفظ الرد', 'Save reply'), 'btn-sm', function () {
                    var val = box.input.value.trim();
                    if (!val) { toast(L('اكتب الرد الأول', 'Write the reply first')); return; }
                    if (MC.demo) { r.reply = val; B.render(); return; }
                    sb('merchant_reviews?id=eq.' + r.id, {
                        method: 'PATCH',
                        headers: { Prefer: 'return=minimal' },
                        body: { reply: val, replied_at: new Date().toISOString() }
                    }).then(function (res) {
                        if (!res.ok) { toast(L('مش قادر أحفظ الرد', 'Could not save the reply')); return; }
                        r.reply = val;
                        toast(L('الرد اتحفظ', 'Reply saved'));
                        B.render();
                    });
                }));
            }
            root.appendChild(card);
        });
    }

    /* ---------------- بيانات المتجر ---------------- */

    function pageShop(root, d) {
        var shop = d.shop || {};
        var card = el('div', 'card mc-card');

        var media = el('div', 'mc-media');
        var cover = el('div', 'mc-cover');
        if (shop.cover_url) { cover.style.backgroundImage = 'url(' + shop.cover_url + ')'; cover.classList.add('has-img'); }
        var logo = el('div', 'mc-logo is-big');
        if (shop.logo_url) { logo.style.backgroundImage = 'url(' + shop.logo_url + ')'; logo.classList.add('has-img'); }
        else logo.textContent = String(shop.business_name || 'L').slice(0, 1);
        cover.appendChild(logo);
        media.appendChild(cover);

        var mediaBtns = el('div', 'mc-media-btns');
        var coverInput = el('input'); coverInput.type = 'file'; coverInput.accept = 'image/*'; coverInput.style.display = 'none';
        var logoInput = el('input'); logoInput.type = 'file'; logoInput.accept = 'image/*'; logoInput.style.display = 'none';
        coverInput.addEventListener('change', function () {
            var f = coverInput.files && coverInput.files[0];
            if (!f) return;
            B.shrinkImage(f, function (url) {
                saveShopPatch(d, { cover_url: url }, null, L('الغلاف اتغيّر', 'Cover updated'));
            });
        });
        logoInput.addEventListener('change', function () {
            var f = logoInput.files && logoInput.files[0];
            if (!f) return;
            B.shrinkImage(f, function (url) {
                saveShopPatch(d, { logo_url: url }, null, L('اللوجو اتغيّر', 'Logo updated'));
            });
        });
        mediaBtns.appendChild(btn(L('غيّر الغلاف', 'Change cover'), 'btn-sm btn-soft', function () { coverInput.click(); }));
        mediaBtns.appendChild(btn(L('غيّر اللوجو', 'Change logo'), 'btn-sm btn-soft', function () { logoInput.click(); }));
        mediaBtns.appendChild(btn(L('شيل اللوجو', 'Remove logo'), 'btn-sm btn-ghost', function () {
            saveShopPatch(d, { logo_url: null }, null, L('اللوجو اتشال', 'Logo removed'));
        }));
        media.appendChild(mediaBtns);
        media.appendChild(coverInput);
        media.appendChild(logoInput);
        card.appendChild(media);

        var name = input(L('اسم المتجر', 'Shop name'), 'text', '', shop.business_name || '');
        card.appendChild(name.wrap);
        var tagline = input(L('جملة قصيرة تحت الاسم', 'Short line under the name'), 'text', L('مثال: كل حاجة البيت محتاجها', 'e.g. Everything your home needs'), shop.tagline || '');
        card.appendChild(tagline.wrap);

        var catSel = select(L('نوع النشاط', 'Business type'), MC_CATS.map(function (c) { return { id: c.id, label: en() ? c.en : c.ar }; }), shop.category);
        card.appendChild(catSel.wrap);

        var citySel = B.govSelect(shop.city || '');
        citySel.className = 'select';
        card.appendChild(field(L('المحافظة', 'Governorate'), citySel));
        var area = input(L('المنطقة', 'Area'), 'text', L('مثال: سموحة', 'e.g. Smouha'), shop.area || '');
        card.appendChild(area.wrap);

        var phone = input(L('رقم المتجر', 'Shop phone'), 'tel', '01xxxxxxxxx', shop.phone || '');
        var wa = input(L('رقم واتساب', 'WhatsApp'), 'tel', '', shop.whatsapp || '');
        var row = el('div', 'mc-2col');
        row.appendChild(phone.wrap);
        row.appendChild(wa.wrap);
        card.appendChild(row);

        var hours = input(L('مواعيد العمل', 'Working hours'), 'text', L('من ١٠ ص لـ ١٠ م', '10am – 10pm'), shop.working_hours || '');
        card.appendChild(hours.wrap);

        var about = textarea(L('عن المتجر', 'About the shop'), L('حكايتك في سطرين، ودي اللي بتخلي العميل يثق', 'Two lines about you, this is what builds trust'), shop.about || '', 3);
        card.appendChild(about.wrap);

        var pub = toggleRow(L('المتجر منشور', 'Shop is live'), shop.published, L('لو مقفول، العميل مش هيشوف المنتجات.', 'When off, customers cannot see your products.'));
        card.appendChild(pub);

        var err = el('p', 'error', '');
        card.appendChild(err);

        card.appendChild(btn(L('احفظ بيانات المتجر', 'Save shop details'), 'btn-wide', function () {
            if (name.input.value.trim().length < 2) { err.textContent = L('اكتب اسم المتجر', 'Write the shop name'); return; }
            saveShopPatch(d, {
                business_name: name.input.value.trim(),
                tagline: tagline.input.value.trim() || null,
                category: catSel.input.value,
                city: citySel.value,
                area: area.input.value.trim() || null,
                phone: phone.input.value.trim() || null,
                whatsapp: wa.input.value.trim() || null,
                working_hours: hours.input.value.trim() || null,
                about: about.input.value.trim() || null,
                published: pub.getValue(),
                updated_at: new Date().toISOString()
            }, err, L('بيانات المتجر اتحفظت', 'Shop details saved'));
        }));

        root.appendChild(card);

        /* منطقة الخطر */
        var danger = el('div', 'card mc-card');
        danger.appendChild(sectionTitle(L('حاجات تمسح', 'Clean-up'), null));
        var testCount = (d.orders || []).filter(function (o) { return o.is_test; }).length;
        if (testCount) {
            danger.appendChild(el('p', 'muted', L('عندك ' + testCount + ' طلب تجريبي. امسحهم عشان الأرقام تبقى حقيقية.', 'You have ' + testCount + ' test orders. Clear them so your numbers stay real.')));
            danger.appendChild(btn(L('امسح الطلبات التجريبية', 'Clear test orders'), 'btn-sm btn-soft', function () {
                if (!window.confirm(L('تمسح كل الطلبات التجريبية؟', 'Delete all test orders?'))) return;
                if (MC.demo) { toast(L('دي نسخة عرض', 'This is the demo')); return; }
                sb('merchant_orders?shop_id=eq.' + d.shop.id + '&is_test=eq.true', { method: 'DELETE' }).then(function () {
                    toast(L('اتمسحت', 'Cleared'));
                    reload().then(function () { B.render(); });
                });
            }));
        }
        danger.appendChild(el('p', 'muted', L('مسح المتجر بيمسح المنتجات والطلبات والعروض معاه. مش هينفع ترجع.', 'Deleting the shop removes its products, orders and offers. It cannot be undone.')));
        danger.appendChild(btn(L('امسح المتجر', 'Delete my shop'), 'btn-sm btn-ghost', function () {
            if (!window.confirm(L('متأكد؟ المتجر وكل حاجة فيه هتتمسح.', 'Are you sure? The shop and everything in it will be deleted.'))) return;
            if (MC.demo) { toast(L('دي نسخة عرض', 'This is the demo')); return; }
            sb('merchant_shops?id=eq.' + d.shop.id, { method: 'DELETE' }).then(function (res) {
                if (!res.ok) { toast(L('مش قادر أمسح دلوقتي', 'Could not delete now')); return; }
                MC.shop = null; MC.loaded = false;
                toast(L('المتجر اتمسح', 'Shop deleted'));
                B.render();
            });
        }));
        root.appendChild(danger);
    }

    /* ---------------- معاينة المتجر (زي ما العميل هيشوفها) ---------------- */

    function pagePreview(root, d) {
        var shop = d.shop || {};
        var products = (d.products || []).filter(function (p) { return p.status === 'active'; });

        var note = el('div', 'mc-preview-note');
        note.appendChild(el('b', '', L('دي معاينة', 'This is a preview')));
        note.appendChild(el('span', '', L('كده العميل هيشوف متجرك جوه لينا. تقدر ترجع تعدّل أي حاجة.', 'This is how customers see your shop inside Lina.')));
        root.appendChild(note);

        var hero = el('div', 'mc-shop-hero');
        var cover = el('div', 'mc-shop-cover');
        if (shop.cover_url) { cover.style.backgroundImage = 'url(' + shop.cover_url + ')'; cover.classList.add('has-img'); }
        hero.appendChild(cover);
        var body = el('div', 'mc-shop-body');
        var logo = el('div', 'mc-logo is-big');
        if (shop.logo_url) { logo.style.backgroundImage = 'url(' + shop.logo_url + ')'; logo.classList.add('has-img'); }
        else logo.textContent = String(shop.business_name || 'L').slice(0, 1);
        body.appendChild(logo);
        body.appendChild(el('h2', '', shop.business_name || ''));
        if (shop.tagline) body.appendChild(el('p', 'muted', shop.tagline));
        var metaBits = [catName(shop.category), shop.area, shop.city].filter(Boolean).join(' · ');
        body.appendChild(el('div', 'tiny', metaBits));
        if (num(shop.rating_count)) {
            var rr = el('div', 'mc-rate-row');
            rr.appendChild(stars(shop.rating_avg));
            rr.appendChild(el('span', 'tiny', num(shop.rating_avg).toFixed(1) + ' · ' + L(num(shop.rating_count) + ' تقييم', num(shop.rating_count) + ' reviews')));
            body.appendChild(rr);
        }
        var infoBits = [];
        infoBits.push(num(shop.delivery_fee) ? L('التوصيل ' + egp(shop.delivery_fee), 'Delivery ' + egp(shop.delivery_fee)) : L('التوصيل مجاني', 'Free delivery'));
        if (num(shop.free_delivery_over)) infoBits.push(L('ومجاني فوق ' + egp(shop.free_delivery_over), 'free over ' + egp(shop.free_delivery_over)));
        if (num(shop.prep_days)) infoBits.push(L('التجهيز ' + num(shop.prep_days) + ' يوم', 'ready in ' + num(shop.prep_days) + ' days'));
        body.appendChild(el('div', 'mc-shop-info', infoBits.join(' · ')));

        var actions = el('div', 'row row-wrap');
        if (shop.phone) {
            var call = el('a', 'btn btn-sm', L('اتصل بالمتجر', 'Call the shop'));
            call.href = 'tel:' + String(shop.phone).replace(/\s/g, '');
            actions.appendChild(call);
        }
        if (shop.whatsapp) {
            var wa = el('a', 'btn btn-sm btn-soft', 'واتساب');
            wa.href = 'https://wa.me/' + String(shop.whatsapp).replace(/\s/g, '').replace(/^0/, '20');
            wa.target = '_blank';
            wa.rel = 'noopener';
            actions.appendChild(wa);
        }
        body.appendChild(actions);
        hero.appendChild(body);
        root.appendChild(hero);

        if (shop.about) {
            var aboutCard = el('div', 'card mc-card');
            aboutCard.appendChild(sectionTitle(L('عن المتجر', 'About'), null));
            aboutCard.appendChild(el('p', 'muted', shop.about));
            if (shop.working_hours) aboutCard.appendChild(el('div', 'tiny', L('المواعيد: ', 'Hours: ') + shop.working_hours));
            root.appendChild(aboutCard);
        }

        var prodCard = el('div', 'card mc-card');
        prodCard.appendChild(sectionTitle(L('منتجات المتجر', 'Products'), el('span', 'tiny', L(products.length + ' منتج', products.length + ' products'))));
        if (!products.length) prodCard.appendChild(el('p', 'muted', L('مفيش منتجات منشورة لسه.', 'No published products yet.')));
        var grid = el('div', 'mc-shop-grid');
        products.forEach(function (p) {
            var cell = el('div', 'mc-shop-prod');
            var thumb = el('div', 'mc-shop-prod-img');
            var img = p.image_url || (p.images && p.images[0]);
            if (img) { thumb.style.backgroundImage = 'url(' + img + ')'; thumb.classList.add('has-img'); }
            else thumb.textContent = '🛍️';
            cell.appendChild(thumb);
            cell.appendChild(el('b', '', p.name));
            var priceRow = el('div', 'mc-prod-price');
            priceRow.appendChild(el('b', '', egp(finalPrice(p))));
            if (num(p.discount)) priceRow.appendChild(pill('−' + p.discount + '%', 'st-preparing'));
            cell.appendChild(priceRow);
            if (num(p.stock) <= 0 && p.track_stock !== false) cell.appendChild(pill(L('خلص', 'Out of stock'), 'st-cancelled'));
            grid.appendChild(cell);
        });
        prodCard.appendChild(grid);
        root.appendChild(prodCard);

        if (shop.delivery_policy || shop.return_policy) {
            var pol = el('div', 'card mc-card');
            pol.appendChild(sectionTitle(L('الشحن والاستبدال', 'Delivery & returns'), null));
            if (shop.delivery_policy) pol.appendChild(el('p', 'muted', shop.delivery_policy));
            if (shop.return_policy) pol.appendChild(el('p', 'muted', shop.return_policy));
            root.appendChild(pol);
        }
    }

    /* ---------------- أول متجر (onboarding) ---------------- */

    function pageOnboarding(root) {
        var card = el('div', 'card mc-card mc-onboard');
        card.appendChild(el('div', 'mc-onboard-ic', '🏪'));
        card.appendChild(el('h2', '', L('افتح متجرك على لينا', 'Open your shop on Lina')));
        card.appendChild(el('p', 'muted', L('العرايس بيدوروا على أثاث وأجهزة ومفروشات وميكب وقاعات. افتح متجرك، ضيف منتجاتك، واستقبل الطلبات — من غير أي عمولة على الدفع لأن التحصيل بينك وبين العميل.', 'Couples look for furniture, appliances, textiles, makeup and venues. Open your shop, add products and take orders. No payment fees: you collect directly from the customer.')));

        var steps = el('div', 'mc-steps');
        [
            [L('١', '1'), L('بيانات المتجر والمنطقة', 'Shop details and area')],
            [L('٢', '2'), L('أول منتج بالصورة والسعر', 'First product with photo and price')],
            [L('٣', '3'), L('انشر واستقبل الطلبات', 'Publish and take orders')]
        ].forEach(function (s) {
            var row = el('div', 'mc-step-row');
            row.appendChild(el('span', 'mc-step-n', s[0]));
            row.appendChild(el('span', '', s[1]));
            steps.appendChild(row);
        });
        card.appendChild(steps);

        var name = input(L('اسم المتجر', 'Shop name'), 'text', L('مثال: بيت النور للأثاث', 'e.g. Beit El Nour Furniture'));
        card.appendChild(name.wrap);
        var catSel = select(L('نوع النشاط', 'Business type'), MC_CATS.map(function (c) { return { id: c.id, label: en() ? c.en : c.ar }; }), 'furniture');
        card.appendChild(catSel.wrap);
        var citySel = B.govSelect((B.state().profile && B.state().profile.city) || '');
        citySel.className = 'select';
        card.appendChild(field(L('المحافظة', 'Governorate'), citySel));
        var area = input(L('المنطقة', 'Area'), 'text', '', '');
        card.appendChild(area.wrap);
        var phone = input(L('رقم المتجر', 'Shop phone'), 'tel', '01xxxxxxxxx', (B.state().profile && B.state().profile.phone) || '');
        card.appendChild(phone.wrap);

        var err = el('p', 'error', '');
        card.appendChild(err);

        card.appendChild(btn(L('افتح المتجر', 'Create my shop'), 'btn-wide', function () {
            if (name.input.value.trim().length < 2) { err.textContent = L('اكتب اسم المتجر', 'Write the shop name'); return; }
            var payload = {
                business_name: name.input.value.trim(),
                category: catSel.input.value,
                city: citySel.value || null,
                area: area.input.value.trim() || null,
                phone: phone.input.value.trim() || null,
                published: false,
                updated_at: new Date().toISOString()
            };
            sb('merchant_shops?on_conflict=owner', {
                method: 'POST',
                headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
                body: Object.assign({ owner: sess().userId }, payload)
            }).then(function (res) {
                if (!res.ok) { err.textContent = L('مش قادر أفتح المتجر دلوقتي. جرّب تاني.', 'Could not create the shop. Try again.'); return; }
                toast(L('متجرك اتفتح', 'Your shop is open'));
                reload().then(function () { B.render(); });
            }, function () { err.textContent = L('النت قطع.', 'Connection problem.'); });
        }));

        card.appendChild(el('p', 'tiny', L('بعد ما تفتح المتجر، ضيف منتج واحد على الأقل وانشره عشان العميل يشوفه.', 'After creating the shop, add at least one product and publish it so customers can see it.')));
        root.appendChild(card);
    }

    /* ---------------- طلب تجريبي ---------------- */

    function makeTestOrder(d) {
        if (!d.shop) return;
        var products = (d.products || []).filter(function (p) { return p.status === 'active'; });
        if (!products.length) { toast(L('ضيف منتج الأول عشان تعمل طلب تجريبي', 'Add a product first')); return; }
        var p = products[Math.floor(Math.random() * products.length)];
        var fee = num(d.shop.delivery_fee);
        var total = num(p.price) + fee;
        var payload = {
            shop_id: d.shop.id,
            customer_name: L('عميل تجريبي', 'Test customer'),
            customer_phone: '01000000000',
            governorate: d.shop.city || null,
            address: L('عنوان تجريبي', 'Test address'),
            items: [{ product_id: p.id, name: p.name, qty: 1, price: num(p.price) }],
            subtotal: num(p.price),
            delivery_fee: fee,
            discount: 0,
            total: total,
            status: 'new',
            payment_method: 'cash',
            payment_status: 'unpaid',
            is_test: true,
            history: []
        };
        if (MC.demo) { toast(L('دي نسخة عرض', 'This is the demo')); return; }
        sb('merchant_orders', { method: 'POST', headers: { Prefer: 'return=representation' }, body: payload }).then(function (res) {
            if (!res.ok) { toast(L('مش قادر أعمل طلب تجريبي', 'Could not create a test order')); return; }
            toast(L('طلب تجريبي اتضاف', 'Test order added'));
            reload().then(function () { B.render(); });
        });
    }

    /* ---------------- الراوتر ---------------- */

    function parseQuery() {
        var hash = String(location.hash || '');
        var qi = hash.indexOf('?');
        var out = {};
        if (qi < 0) return out;
        hash.slice(qi + 1).split('&').forEach(function (pair) {
            if (!pair) return;
            var kv = pair.split('=');
            out[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
        });
        return out;
    }

    function renderPage(root, page, d, q) {
        root.appendChild(shellHeader(page === 'preview' ? 'shop' : page, d));
        if (page === 'orders') pageOrders(root, d, q);
        else if (page === 'products') pageProducts(root, d, q);
        else if (page === 'offers') pageOffers(root, d);
        else if (page === 'shipping') pageShipping(root, d);
        else if (page === 'reports') pageReports(root, d, q);
        else if (page === 'reviews') pageReviews(root, d);
        else if (page === 'shop') pageShop(root, d);
        else if (page === 'preview') pagePreview(root, d);
        else pageHome(root, d);
    }

    function mount(root, sub) {
        sub = sub || [];
        MC.demo = sub[0] === 'demo';
        var parts = MC.demo ? sub.slice(1) : sub;
        var page = parts[0] || 'home';
        var q = parseQuery();

        if (MC.demo) { renderPage(root, page, DEMO, q); return; }

        if (!sessionOrGate(root)) return;

        if (!MC.loaded && !MC.loading) {
            var wrap = el('div', 'card mc-card');
            wrap.appendChild(el('p', 'muted', L('بنجهز متجرك…', 'Loading your shop…')));
            root.appendChild(wrap);
            loadAll().then(function () { B.render(); });
            return;
        }
        if (MC.loading && !MC.loaded) {
            var w2 = el('div', 'card mc-card');
            w2.appendChild(el('p', 'muted', L('لحظة…', 'One moment…')));
            root.appendChild(w2);
            return;
        }
        if (MC.error) {
            var e = el('div', 'card mc-card');
            e.appendChild(el('p', 'error', MC.error));
            e.appendChild(btn(L('جرّب تاني', 'Try again'), 'btn-soft btn-sm', function () { MC.error = ''; MC.loaded = false; B.render(); }));
            root.appendChild(e);
            return;
        }
        if (!MC.shop) { pageOnboarding(root); return; }
        renderPage(root, page, MC, q);
    }

    window.LinaMerchant = {
        mount: mount,
        openProductForm: openProductForm,
        makeTestOrder: makeTestOrder,
        reload: reload
    };
})();
