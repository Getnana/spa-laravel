// The Infinity Family Massage & Reflexology - Interactive Company Profile Script
(function () {
    'use strict';

    function getMetaCsrfToken() {
        return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
    }

    function getXsrfCookie() {
        const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
        return match ? decodeURIComponent(match[1]) : '';
    }

    async function refreshCsrfToken() {
        try {
            const res = await fetch('/company-profile', {
                credentials: 'same-origin',
                cache: 'no-store'
            });
            if (res.ok) {
                const html = await res.text();
                const match = html.match(/<meta\s+name=["']csrf-token["']\s+content=["']([^"']+)["']/i);
                const metaEl = document.querySelector('meta[name="csrf-token"]');
                if (match?.[1] && metaEl) {
                    metaEl.setAttribute('content', match[1]);
                }
            }
        } catch {}
    }

    async function postJsonWithCsrf(url, payload, hasRetried = false) {
        const headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-Requested-With': 'XMLHttpRequest'
        };
        const xsrf = getXsrfCookie();
        if (xsrf) {
            headers['X-XSRF-TOKEN'] = xsrf;
        } else {
            const metaToken = getMetaCsrfToken();
            if (metaToken) headers['X-CSRF-TOKEN'] = metaToken;
        }

        const res = await fetch(url, {
            method: 'POST',
            headers,
            credentials: 'same-origin',
            body: JSON.stringify(payload)
        });

        if (res.status === 419 && !hasRetried) {
            await refreshCsrfToken();
            return postJsonWithCsrf(url, payload, true);
        }

        let json = {};
        try { json = await res.json(); } catch {}
        return { res, json };
    }

    // -------------------------------------------------------------------------
    // 1. BOOT DATA FROM LARAVEL + CURATED SPA FALLBACKS
    // -------------------------------------------------------------------------
    function readBootPayload() {
        try {
            const el = document.getElementById('company-profile-boot');
            return el ? JSON.parse(el.textContent || '{}') : {};
        } catch {
            return {};
        }
    }

    const BOOT = readBootPayload();

    // Authentic, Modest Spa Photos Mapped to Specific Treatments
    const SPA_IMAGES = {
        hero: '/assets/company-profile/hero-spa.jpg',
        heroRoom: '/assets/company-profile/hero-spa-room.jpg',
        sanctuary: '/assets/company-profile/spa-sanctuary.jpg',
        aroma: '/assets/company-profile/treat-aromatherapy.jpg',
        reflexology: '/assets/company-profile/spa-reflexology.jpg',
        hotStone: '/assets/company-profile/treat-hot-stone.jpg',
        thai: '/assets/company-profile/spa-thai.jpg',
        bamboo: '/assets/company-profile/treat-bamboo.jpg',
        bambooLeg: '/assets/company-profile/treat-bamboo-leg.jpg',
        floralRose: '/assets/company-profile/treat-floral-rose.jpg',
        bodyScrub: '/assets/company-profile/treat-body-scrub.jpg',
        coupleRoom: '/assets/company-profile/treat-couple-room.jpg',
        packageSuite: '/assets/company-profile/treat-package-suite.jpg',
        tropicalGarden: '/assets/company-profile/treat-tropical-garden.jpg',
        tropicalResort: '/assets/company-profile/treat-tropical-resort.jpg',
        fourHandSuite: '/assets/company-profile/treat-4hand-suite.jpg',
        batikHand: '/assets/company-profile/OIP.webp',
        guaSha: '/assets/company-profile/spa-head-massage.jpg',
        botanicalSerum: '/assets/company-profile/prod-serum.jpg'
    };

    const FALLBACK_SERVICES = [
        {
            id: 1,
            name: 'Balinese Body Massage - Essential',
            category_name: 'Body Massage',
            duration_minutes: 60,
            price: 199000,
            image: SPA_IMAGES.hero,
            description: 'Pijat tradisional Bali dengan teknik tekanan terukur dan minyak hangat untuk melemaskan otot kaku serta memulihkan energi tubuh.',
            benefits: 'Melancarkan sirkulasi darah, meredakan pegal leher dan punggung, serta membantu kualitas tidur lebih nyenyak.'
        },
        {
            id: 2,
            name: 'Authentic Foot Reflexology - Essential',
            category_name: 'Foot Massage / Reflexology',
            duration_minutes: 60,
            price: 199000,
            image: SPA_IMAGES.reflexology,
            description: 'Diawali rendaman kaki air hangat herbal, dilanjutkan terapi titik refleksi telapak kaki hingga betis.',
            benefits: 'Mengurangi rasa lelah setelah beraktivitas, menstimulasi saraf kaki, dan memberikan efek ringan pada langkah kaki.'
        },
        {
            id: 3,
            name: 'Bamboo Massage - Essential',
            category_name: 'Body Massage',
            duration_minutes: 60,
            price: 259000,
            image: SPA_IMAGES.bamboo,
            description: 'Terapi pijat menggunakan batang bambu hangat yang digulirkan lembut di sepanjang otot punggung serta bahu.',
            benefits: 'Melepas ketegangan otot dalam, melancarkan aliran limfatik, dan memberikan relaksasi menyeluruh.'
        },
        {
            id: 4,
            name: 'Romantic Floral Massage',
            category_name: 'Package Massage',
            duration_minutes: 150,
            price: 649000,
            image: SPA_IMAGES.floralRose,
            description: 'Ritual spa romantis dengan pijat relaksasi, rendaman kelopak mawar segar, dan keharuman aromaterapi alami.',
            benefits: 'Menenangkan pikiran, melembapkan kulit, dan menghadirkan pengalaman relaksasi istimewa.'
        },
        {
            id: 5,
            name: 'Body Scrub',
            category_name: 'Additional Treatment',
            duration_minutes: 30,
            price: 99000,
            image: SPA_IMAGES.bodyScrub,
            description: 'Perawatan eksfoliasi tubuh dengan racikan lulur rempah alami untuk mengangkat sel kulit mati secara lembut.',
            benefits: 'Kulit terasa lebih halus, cerah alami, lembut, dan wangi segar rempah Nusantara.'
        },
        {
            id: 6,
            name: 'Thai Full Body Massage - Essential',
            category_name: 'Body Massage',
            duration_minutes: 60,
            price: 249000,
            image: SPA_IMAGES.thai,
            description: 'Teknik peregangan tubuh dan penekanan titik energi ala Thailand menggunakan matras nyaman dengan busana spa.',
            benefits: 'Meningkatkan fleksibilitas sendi, meredakan kekakuan otot, dan menyegarkan postur tubuh.'
        }
    ];

    const FALLBACK_THERAPISTS = [
        {
            id: null,
            name: 'Sari Wulandari',
            specialty: 'Traditional Balinese & Deep Tissue',
            status: 'active',
            schedule_days: 'Sen - Sab',
            schedule_time: '09:00 - 18:00',
            avg_rating: 4.9,
            total_reviews: 42
        },
        {
            id: null,
            name: 'Dewi Lestari',
            specialty: 'Foot Reflexology & Acupressure',
            status: 'active',
            schedule_days: 'Sel - Min',
            schedule_time: '10:00 - 19:00',
            avg_rating: 4.9,
            total_reviews: 38
        },
        {
            id: null,
            name: 'Rani Kusuma',
            specialty: 'Bamboo & Aromatherapy',
            status: 'active',
            schedule_days: 'Rab - Min',
            schedule_time: '11:00 - 20:00',
            avg_rating: 5.0,
            total_reviews: 31
        },
        {
            id: null,
            name: 'Putri Handayani',
            specialty: 'Lulur Rempah & Body Scrub',
            status: 'active',
            schedule_days: 'Sen - Jum',
            schedule_time: '09:00 - 17:00',
            avg_rating: 4.8,
            total_reviews: 27
        }
    ];

    function pickSpaImage(serviceName, categoryName, idx) {
        const text = `${serviceName || ''} ${categoryName || ''}`.toLowerCase();
        if (text.includes('add on bamboo')) return SPA_IMAGES.bambooLeg;
        if (text.includes('bamboo')) return SPA_IMAGES.bamboo;
        if (text.includes('rose') || text.includes('floral')) return SPA_IMAGES.floralRose;
        if (text.includes('couple room')) return SPA_IMAGES.coupleRoom;
        if (text.includes('tropical garden')) return SPA_IMAGES.tropicalGarden;
        if (text.includes('tropical')) return SPA_IMAGES.tropicalResort;
        if (text.includes('4 hand body')) return SPA_IMAGES.fourHandSuite;
        if (text.includes('4 hand foot')) return SPA_IMAGES.batikHand;
        if (text.includes('4 in 1')) return SPA_IMAGES.hotStone;
        if (text.includes('thai')) return SPA_IMAGES.thai;
        if (text.includes('gua sha') || text.includes('scrapping')) return SPA_IMAGES.guaSha;
        if (text.includes('scrub') || text.includes('lulur')) return SPA_IMAGES.bodyScrub;
        if (text.includes('cupping') || text.includes('bo guan')) return SPA_IMAGES.botanicalSerum;
        if (text.includes('ear candle')) return SPA_IMAGES.heroRoom;
        if (text.includes('neck back') || text.includes('shoulder')) return SPA_IMAGES.sanctuary;
        if (text.includes('package body')) return SPA_IMAGES.packageSuite;
        if (text.includes('reflex') || text.includes('foot')) return SPA_IMAGES.reflexology;
        if (text.includes('aroma')) return SPA_IMAGES.aroma;
        if (text.includes('balinese')) return SPA_IMAGES.hero;

        const pool = [
            SPA_IMAGES.hero,
            SPA_IMAGES.aroma,
            SPA_IMAGES.reflexology,
            SPA_IMAGES.thai,
            SPA_IMAGES.bamboo,
            SPA_IMAGES.floralRose,
            SPA_IMAGES.bodyScrub,
            SPA_IMAGES.coupleRoom
        ];
        return pool[idx % pool.length];
    }

    function getServiceFamily(name) {
        return String(name || '')
            .toLowerCase()
            .replace(/\s*\((soft|strong)\)/g, '')
            .replace(/\s*-\s*(essential|signature|ultimate|express|classic|weekday|weekend|half bloom|full bloom)\s*$/g, '')
            .trim();
    }

    function selectDiversePreview(items, limit) {
        if (items.length <= limit) return items;

        const byCategory = new Map();
        items.forEach(item => {
            const cat = item.category_name || 'Lainnya';
            if (!byCategory.has(cat)) byCategory.set(cat, []);
            byCategory.get(cat).push(item);
        });

        const picked = [];
        const usedIds = new Set();
        const usedFamilies = new Set();
        const usedImages = new Set();

        // Pass 1: Round-robin across categories for unique family + unique image
        let added = true;
        while (picked.length < limit && added) {
            added = false;
            for (const list of byCategory.values()) {
                if (picked.length >= limit) break;
                const match = list.find(item => {
                    const fam = getServiceFamily(item.name);
                    return !usedIds.has(item.id) && !usedFamilies.has(fam) && !usedImages.has(item.image);
                });
                if (match) {
                    picked.push(match);
                    usedIds.add(match.id);
                    usedFamilies.add(getServiceFamily(match.name));
                    usedImages.add(match.image);
                    added = true;
                }
            }
        }

        // Pass 2: Fill remaining slots with unique families if fewer than limit
        if (picked.length < limit) {
            for (const item of items) {
                if (picked.length >= limit) break;
                const fam = getServiceFamily(item.name);
                if (!usedIds.has(item.id) && !usedFamilies.has(fam)) {
                    picked.push(item);
                    usedIds.add(item.id);
                    usedFamilies.add(fam);
                }
            }
        }

        // Pass 3: Fallback fill if still under limit
        if (picked.length < limit) {
            for (const item of items) {
                if (picked.length >= limit) break;
                if (!usedIds.has(item.id)) {
                    picked.push(item);
                    usedIds.add(item.id);
                }
            }
        }

        return picked;
    }

    const rawDbServices = Array.isArray(BOOT.spaServices) && BOOT.spaServices.length > 0 ? BOOT.spaServices : null;
    const SERVICES = rawDbServices
        ? rawDbServices.map((s, idx) => ({
            id: s.id,
            name: s.name,
            category_name: s.category_name || 'Spa Treatment',
            duration_minutes: Number(s.duration_minutes || 60),
            price: Number(s.price || 0),
            image: pickSpaImage(s.name, s.category_name, idx),
            description: s.description || 'Perawatan relaksasi alami dengan teknik pijat profesional dan minyak aromaterapi pilihan.',
            benefits: 'Membantu meredakan ketegangan otot, melancarkan peredaran darah, dan memulihkan kebugaran tubuh.'
        }))
        : FALLBACK_SERVICES;

    const THERAPISTS = Array.isArray(BOOT.spaTherapists) && BOOT.spaTherapists.length > 0
        ? BOOT.spaTherapists
        : FALLBACK_THERAPISTS;

    const GALLERY_SLIDES = [
        { src: SPA_IMAGES.hero, caption: 'Perlengkapan Terapi Alami, Handuk Hangat & Minyak Pijat' },
        { src: SPA_IMAGES.sanctuary, caption: 'Suite Perawatan Privat yang Tenang & Nyaman' },
        { src: SPA_IMAGES.reflexology, caption: 'Sesi Foot Reflexology Keluarga di The Infinity Spa' },
        { src: SPA_IMAGES.coupleRoom, caption: 'Couple Suite Privat dengan Suasana Hangat' },
        { src: SPA_IMAGES.aroma, caption: 'Minyak Esensial Alami & Rempah Pilihan' }
    ];

    const STORY_TABS = {
        philosophy: [
            'The Infinity Family Massage & Reflexology hadir sebagai ruang pemulihan bagi individu maupun keluarga. Setiap sesi pijat dirancang untuk meredakan ketegangan otot, melancarkan peredaran darah, dan mengembalikan kebugaran tubuh.',
            'Seluruh perawatan menggunakan minyak aromaterapi hangat, rempah lulur alami, handuk higienis bersuhu nyaman, serta dipandu langsung oleh terapis terlatih.'
        ],
        sanctuary: [
            'Kami menyediakan pilihan ruang Single Suite yang tenang, Couple Suite untuk pasangan, serta area Family Reflexology yang nyaman bagi seluruh anggota keluarga.',
            'Pencahayaan lembut, musik relaksasi alam, dan suhu ruangan yang terjaga menciptakan ketenangan sejak langkah pertama Anda masuk.'
        ],
        hygiene: [
            'Setiap terapis menjalankan standar kebersihan ketat: sterilisasi alat, penggantian linen bersih untuk setiap tamu, dan konsultasi tingkat tekanan pijat sebelum sesi dimulai.',
            'Seluruh jadwal terapis dan ruangan diatur terstruktur sehingga tamu dapat menikmati perawatan tepat waktu tanpa antre.'
        ]
    };

    // -------------------------------------------------------------------------
    // 2. STATE & HELPERS
    // -------------------------------------------------------------------------
    const INITIAL_SERVICE_LIMIT = 6;
    const INITIAL_THERAPIST_LIMIT = 4;

    let activeCategory = 'all';
    let searchKeyword = '';
    let showAllServices = false;
    let showAllTherapists = false;
    let galleryIdx = 0;
    let activeServiceInModal = null;

    function fmtIdr(val) {
        return 'Rp ' + Number(val || 0).toLocaleString('id-ID');
    }

    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const el = document.createElement('div');
        el.className = 'pointer-events-auto flex items-center gap-2.5 bg-gray-900 text-white text-xs font-medium px-4 py-3 rounded-2xl shadow-xl transform translate-y-2 opacity-0 transition-all duration-300';
        el.innerHTML = `<span class="w-2 h-2 rounded-full bg-primary-400 flex-shrink-0"></span><span class="flex-1">${escapeHtml(message)}</span>`;
        container.appendChild(el);
        requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
        setTimeout(() => {
            el.classList.add('translate-y-2', 'opacity-0');
            setTimeout(() => el.remove(), 300);
        }, 3400);
    }

    // -------------------------------------------------------------------------
    // 3. MODAL & NAVIGATION CONTROLS
    // -------------------------------------------------------------------------
    function openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('hidden');
        el.classList.add('modal-animate');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('hidden');
        el.classList.remove('modal-animate');
        const anyOpen = ['service-modal', 'booking-modal', 'gallery-modal']
            .some(m => !document.getElementById(m)?.classList.contains('hidden'));
        document.body.style.overflow = anyOpen ? 'hidden' : '';
    }

    document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn?.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu?.classList.add('hidden');
            mobileMenuBtn?.setAttribute('aria-expanded', 'false');
        });
    });

    // -------------------------------------------------------------------------
    // 4. SERVICES CATALOG RENDERING & FILTERING
    // -------------------------------------------------------------------------
    function renderCategoryTabs() {
        const container = document.getElementById('service-category-tabs');
        if (!container) return;

        const categories = Array.from(new Set(SERVICES.map(s => s.category_name))).filter(Boolean);
        const tabs = [{ key: 'all', label: `Semua Layanan (${SERVICES.length})` }];
        categories.forEach(cat => {
            const count = SERVICES.filter(s => s.category_name === cat).length;
            tabs.push({ key: cat, label: `${cat} (${count})` });
        });

        container.innerHTML = tabs.map(t => `
            <button type="button" data-cat-filter="${escapeHtml(t.key)}"
                class="cat-tab px-4 py-2 rounded-xl text-xs font-semibold ${activeCategory === t.key ? 'is-active' : ''}">
                ${escapeHtml(t.label)}
            </button>
        `).join('');

        container.querySelectorAll('[data-cat-filter]').forEach(btn => {
            btn.addEventListener('click', () => {
                activeCategory = btn.getAttribute('data-cat-filter') || 'all';
                showAllServices = false;
                renderCategoryTabs();
                renderServicesGrid();
            });
        });
    }

    function renderServicesGrid() {
        const grid = document.getElementById('services-catalog-grid');
        const empty = document.getElementById('services-empty');
        const toggleWrap = document.getElementById('services-toggle-wrap');
        const toggleLabel = document.getElementById('services-toggle-label');
        const toggleIcon = document.getElementById('services-toggle-icon');
        if (!grid) return;

        const q = searchKeyword.trim().toLowerCase();
        const filtered = SERVICES.filter(s => {
            const matchCat = activeCategory === 'all' || s.category_name === activeCategory;
            const matchQ = !q || s.name.toLowerCase().includes(q) || s.category_name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q);
            return matchCat && matchQ;
        });

        if (filtered.length === 0) {
            grid.innerHTML = '';
            empty?.classList.remove('hidden');
            toggleWrap?.classList.add('hidden');
            return;
        }
        empty?.classList.add('hidden');

        const canCollapse = !q && filtered.length > INITIAL_SERVICE_LIMIT;
        const visibleServices = (!showAllServices && canCollapse)
            ? selectDiversePreview(filtered, INITIAL_SERVICE_LIMIT)
            : filtered;

        if (toggleWrap && toggleLabel && toggleIcon) {
            if (canCollapse) {
                toggleWrap.classList.remove('hidden');
                if (showAllServices) {
                    toggleLabel.textContent = 'Tampilkan Lebih Sedikit';
                    toggleIcon.classList.add('rotate-180');
                } else {
                    const remaining = filtered.length - visibleServices.length;
                    toggleLabel.textContent = `Lihat Semua Menu Treatment (+${remaining} lainnya)`;
                    toggleIcon.classList.remove('rotate-180');
                }
            } else {
                toggleWrap.classList.add('hidden');
            }
        }

        grid.innerHTML = visibleServices.map((svc, idx) => `
            <article class="spa-card overflow-hidden flex flex-col justify-between" data-aos="fade-up" data-aos-delay="${(idx % 3) * 90}">
                <div>
                    <button type="button" data-open-service="${idx}" class="w-full h-52 overflow-hidden relative block group focus:outline-none">
                        <img src="${svc.image}" alt="${escapeHtml(svc.name)}" class="spa-card-img w-full h-full object-cover">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                        <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[11px] font-bold text-primary-800 shadow-sm">
                            ${escapeHtml(svc.category_name)}
                        </span>
                        <span class="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-sm text-[11px] font-semibold text-white">
                            ${svc.duration_minutes} Menit
                        </span>
                    </button>
                    <div class="p-5 pb-3">
                        <div class="flex items-start justify-between gap-2">
                            <h3 class="font-display text-2xl font-bold text-gray-900 leading-snug">${escapeHtml(svc.name)}</h3>
                        </div>
                        <p class="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-2 leading-relaxed">${escapeHtml(svc.description)}</p>
                    </div>
                </div>

                <div class="px-5 pb-5 pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                    <div>
                        <span class="text-[10px] uppercase tracking-wider text-gray-400 block">Tarif Treatment</span>
                        <span class="text-base font-bold text-primary-700">${fmtIdr(svc.price)}</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <button type="button" data-open-service-id="${svc.id}"
                            class="btn-elevated px-3 py-2 rounded-xl border border-gray-200 hover:border-primary-400 text-xs font-semibold text-gray-600 hover:text-primary-700">
                            Detail
                        </button>
                        <button type="button" data-book-service="${escapeHtml(svc.name)}"
                            class="btn-elevated px-4 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-semibold shadow-sm">
                            Booking →
                        </button>
                    </div>
                </div>
            </article>
        `).join('');

        if (window.AOS) window.AOS.refresh();

        grid.querySelectorAll('[data-open-service-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const sid = String(btn.getAttribute('data-open-service-id'));
                const svc = SERVICES.find(s => String(s.id) === sid);
                if (svc) openServiceModal(svc);
            });
        });

        grid.querySelectorAll('[data-open-service]').forEach(btn => {
            btn.addEventListener('click', () => {
                const svc = visibleServices[Number(btn.getAttribute('data-open-service'))];
                if (svc) openServiceModal(svc);
            });
        });

        grid.querySelectorAll('[data-book-service]').forEach(btn => {
            btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-book-service')));
        });
    }

    document.getElementById('services-toggle-btn')?.addEventListener('click', () => {
        showAllServices = !showAllServices;
        renderServicesGrid();
        if (!showAllServices) {
            document.getElementById('layanan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    document.getElementById('service-search')?.addEventListener('input', (e) => {
        searchKeyword = e.target.value || '';
        renderServicesGrid();
    });

    document.getElementById('services-reset-btn')?.addEventListener('click', () => {
        activeCategory = 'all';
        searchKeyword = '';
        showAllServices = false;
        const input = document.getElementById('service-search');
        if (input) input.value = '';
        renderCategoryTabs();
        renderServicesGrid();
    });

    function openServiceModal(svc) {
        activeServiceInModal = svc;
        document.getElementById('sm-image').src = svc.image;
        document.getElementById('sm-image').alt = svc.name;
        document.getElementById('sm-category').textContent = svc.category_name;
        document.getElementById('sm-title').textContent = svc.name;
        document.getElementById('sm-price').textContent = fmtIdr(svc.price);
        document.getElementById('sm-duration').textContent = `${svc.duration_minutes} Menit`;
        document.getElementById('sm-description').textContent = svc.description;
        document.getElementById('sm-benefits').textContent = svc.benefits;
        openModal('service-modal');
    }

    document.getElementById('sm-book-btn')?.addEventListener('click', () => {
        closeModal('service-modal');
        openBookingModal(activeServiceInModal?.name);
    });

    // -------------------------------------------------------------------------
    // 5. THERAPISTS GRID RENDERING (Module 2 Showcase)
    // -------------------------------------------------------------------------
    function renderTherapists() {
        const grid = document.getElementById('therapists-grid');
        const toggleWrap = document.getElementById('therapists-toggle-wrap');
        const toggleLabel = document.getElementById('therapists-toggle-label');
        const toggleIcon = document.getElementById('therapists-toggle-icon');
        if (!grid) return;

        const canCollapse = THERAPISTS.length > INITIAL_THERAPIST_LIMIT;
        const visibleTherapists = (!showAllTherapists && canCollapse)
            ? THERAPISTS.slice(0, INITIAL_THERAPIST_LIMIT)
            : THERAPISTS;

        if (toggleWrap && toggleLabel && toggleIcon) {
            if (canCollapse) {
                toggleWrap.classList.remove('hidden');
                if (showAllTherapists) {
                    toggleLabel.textContent = 'Tampilkan Lebih Sedikit';
                    toggleIcon.classList.add('rotate-180');
                } else {
                    toggleLabel.textContent = `Lihat Semua Terapis (${THERAPISTS.length} Terapis)`;
                    toggleIcon.classList.remove('rotate-180');
                }
            } else {
                toggleWrap.classList.add('hidden');
            }
        }

        grid.innerHTML = visibleTherapists.map((t, idx) => {
            const initials = String(t.name || 'T').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
            const isAvailable = t.status === 'active';
            const badgeClass = isAvailable
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                : 'bg-amber-50 text-amber-700 border border-amber-200/80';
            const dotClass = isAvailable ? 'bg-emerald-500' : 'bg-amber-500';
            const badgeLabel = isAvailable ? 'Tersedia' : 'Sedang Cuti';

            return `
                <article class="therapist-card rounded-3xl p-5 flex flex-col justify-between gap-4" data-aos="fade-up" data-aos-delay="${(idx % 4) * 80}">
                    <div class="space-y-4">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-3 min-w-0">
                                <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white font-display text-xl font-bold flex items-center justify-center shadow-md ring-4 ring-primary-100/80 flex-shrink-0">
                                    ${escapeHtml(initials)}
                                </div>
                                <div class="min-w-0">
                                    <h3 class="text-base font-bold text-gray-900 truncate">${escapeHtml(t.name)}</h3>
                                    <p class="text-[11px] text-primary-700 font-semibold truncate">${escapeHtml(t.specialty)}</p>
                                </div>
                            </div>
                        </div>

                        <div class="flex items-center justify-between gap-2">
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${badgeClass}">
                                <span class="w-1.5 h-1.5 rounded-full ${dotClass}"></span>
                                ${badgeLabel}
                            </span>
                            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50/90 border border-amber-200/70 text-[11px] font-bold text-amber-700">
                                ★ ${Number(t.avg_rating || 4.9).toFixed(1)}
                            </span>
                        </div>

                        <div class="rounded-2xl bg-[#f8f7ee] border border-primary-100/90 p-3 text-xs space-y-1.5 text-gray-600">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-gray-500">Hari Kerja</span>
                                <strong class="text-gray-800 font-semibold">${escapeHtml(t.schedule_days)}</strong>
                            </div>
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-gray-500">Jam Layanan</span>
                                <strong class="text-gray-800 font-semibold">${escapeHtml(t.schedule_time)}</strong>
                            </div>
                        </div>
                    </div>

                    <button type="button" data-choose-therapist="${escapeHtml(t.name)}"
                        ${!isAvailable ? 'disabled' : ''}
                        class="btn-elevated w-full py-2.5 rounded-xl text-xs font-semibold ${
                            isAvailable
                                ? 'bg-primary-50 hover:bg-primary-500 text-primary-800 hover:text-white border border-primary-200'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }">
                        ${isAvailable ? 'Pilih Terapis Ini →' : 'Tidak Tersedia'}
                    </button>
                </article>
            `;
        }).join('');

        if (window.AOS) window.AOS.refresh();

        grid.querySelectorAll('[data-choose-therapist]').forEach(btn => {
            btn.addEventListener('click', () => {
                openBookingModal(null, btn.getAttribute('data-choose-therapist'));
            });
        });
    }

    document.getElementById('therapists-toggle-btn')?.addEventListener('click', () => {
        showAllTherapists = !showAllTherapists;
        renderTherapists();
        if (!showAllTherapists) {
            document.getElementById('terapis')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    // -------------------------------------------------------------------------
    // 6. STORY TABS, GALLERY & FAQ
    // -------------------------------------------------------------------------
    document.querySelectorAll('.story-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-story-tab');
            const paragraphs = STORY_TABS[key] || STORY_TABS.philosophy;

            document.querySelectorAll('.story-tab').forEach(b => {
                const active = b === btn;
                b.classList.toggle('is-active', active);
                b.classList.toggle('bg-primary-500', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('shadow-sm', active);
                b.classList.toggle('text-gray-600', !active);
                b.classList.toggle('hover:text-primary-800', !active);
                b.classList.toggle('hover:bg-primary-50/70', !active);
            });

            const panel = document.getElementById('story-panel-content');
            if (panel) panel.innerHTML = paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
        });
    });

    // Interactive payment method pills
    const paymentNote = document.getElementById('payment-method-note');
    document.querySelectorAll('#payment-methods-grid .payment-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('#payment-methods-grid .payment-pill').forEach(p => {
                p.classList.toggle('is-selected', p === pill);
            });
            const note = pill.getAttribute('data-payment-note');
            if (paymentNote && note) {
                paymentNote.style.opacity = '0.4';
                setTimeout(() => {
                    paymentNote.textContent = note;
                    paymentNote.style.opacity = '1';
                }, 120);
            }
        });
    });

    function renderGallerySlide() {
        const slide = GALLERY_SLIDES[galleryIdx];
        const img = document.getElementById('gal-img');
        const cap = document.getElementById('gal-caption');
        if (img && slide) img.src = slide.src;
        if (cap && slide) cap.textContent = slide.caption;
    }

    function openGalleryAt(idx) {
        galleryIdx = idx;
        renderGallerySlide();
        openModal('gallery-modal');
    }

    document.getElementById('open-gallery-btn')?.addEventListener('click', () => openGalleryAt(1));
    document.getElementById('open-gallery-hero-btn')?.addEventListener('click', () => openGalleryAt(0));
    document.getElementById('gal-prev')?.addEventListener('click', () => {
        galleryIdx = (galleryIdx - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length;
        renderGallerySlide();
    });
    document.getElementById('gal-next')?.addEventListener('click', () => {
        galleryIdx = (galleryIdx + 1) % GALLERY_SLIDES.length;
        renderGallerySlide();
    });

    document.querySelectorAll('.faq-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const item = trigger.closest('.faq-item');
            if (!item) return;
            const willOpen = !item.classList.contains('is-open');
            document.querySelectorAll('.faq-item').forEach(el => {
                el.classList.remove('is-open');
                el.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
                item.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // -------------------------------------------------------------------------
    // 8. SPA RESERVATION MODAL FORM (/company-profile/booking)
    // -------------------------------------------------------------------------
    const bookForm = document.getElementById('web-booking-form');
    const bookServiceSelect = document.getElementById('book-service-select');
    const bookTherapistSelect = document.getElementById('book-therapist-select');
    const bookTimeInput = document.getElementById('book-time');
    const bookDateInput = document.getElementById('book-date');

    function populateBookingSelects() {
        if (bookServiceSelect) {
            bookServiceSelect.innerHTML = SERVICES.map(s =>
                `<option value="${escapeHtml(s.name)}" data-sid="${s.id ?? ''}">${escapeHtml(s.name)} (${s.duration_minutes} mnt • ${fmtIdr(s.price)})</option>`
            ).join('');
        }
        if (bookTherapistSelect) {
            const activeTherapists = THERAPISTS.filter(t => t.status === 'active');
            bookTherapistSelect.innerHTML = `<option value="" data-tid="">Terapis Tersedia (Otomatis)</option>` +
                activeTherapists.map(t =>
                    `<option value="${escapeHtml(t.name)}" data-tid="${t.id ?? ''}">${escapeHtml(t.name)} — ${escapeHtml(t.specialty)}</option>`
                ).join('');
        }
    }

    function getLocalDateString() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    if (bookDateInput) {
        const today = getLocalDateString();
        bookDateInput.min = today;
        if (!bookDateInput.value || bookDateInput.value < today) bookDateInput.value = today;
    }

    function selectSpaTime(timeVal) {
        if (bookTimeInput) bookTimeInput.value = timeVal;
        document.querySelectorAll('.slot-pill').forEach(pill => {
            const active = pill.getAttribute('data-time') === timeVal;
            pill.classList.toggle('border-primary-500', active);
            pill.classList.toggle('bg-primary-500', active);
            pill.classList.toggle('text-white', active);
            pill.classList.toggle('border-gray-200', !active);
            pill.classList.toggle('bg-gray-50', !active);
            pill.classList.toggle('text-gray-600', !active);
        });
    }

    document.querySelectorAll('.slot-pill').forEach(pill => {
        pill.addEventListener('click', () => selectSpaTime(pill.getAttribute('data-time')));
    });

    function openBookingModal(preselectedService, preselectedTherapist) {
        if (preselectedService && bookServiceSelect) {
            bookServiceSelect.value = preselectedService;
        }
        if (preselectedTherapist && bookTherapistSelect) {
            bookTherapistSelect.value = preselectedTherapist;
        }
        document.getElementById('book-error')?.classList.add('hidden');
        document.getElementById('book-success')?.classList.add('hidden');
        bookForm?.classList.remove('hidden');
        openModal('booking-modal');
    }

    ['nav-book-btn', 'hero-book-spa-btn', 'therapists-book-btn'].forEach(id => {
        document.getElementById(id)?.addEventListener('click', () => openBookingModal());
    });
    document.getElementById('mobile-book-btn')?.addEventListener('click', () => {
        mobileMenu?.classList.add('hidden');
        openBookingModal();
    });

    bookForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('book-error');
        const submitBtn = document.getElementById('book-submit-btn');
        errBox?.classList.add('hidden');

        const selectedServiceOpt = bookServiceSelect?.options[bookServiceSelect.selectedIndex];
        const serviceIdAttr = selectedServiceOpt?.getAttribute('data-sid');
        const selectedOpt = bookTherapistSelect?.options[bookTherapistSelect.selectedIndex];
        const therapistIdAttr = selectedOpt?.getAttribute('data-tid');

        const payload = {
            service_id: serviceIdAttr ? Number(serviceIdAttr) : null,
            service: bookServiceSelect?.value || '',
            therapist_id: therapistIdAttr ? Number(therapistIdAttr) : null,
            therapist_name: bookTherapistSelect?.value || '',
            booking_date: bookDateInput?.value || '',
            booking_time: bookTimeInput?.value || '',
            name: document.getElementById('book-name')?.value.trim() || '',
            contact: document.getElementById('book-contact')?.value.trim() || '',
            notes: document.getElementById('book-notes')?.value.trim() || ''
        };

        const origText = submitBtn?.textContent || '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Memeriksa Jadwal...';
        }

        try {
            const { res, json } = await postJsonWithCsrf('/company-profile/booking', payload);
            if (!res.ok || !json.status) {
                const msg = json.message || Object.values(json.errors || {})[0]?.[0] || 'Periksa kembali data reservasi Anda.';
                if (errBox) {
                    errBox.textContent = msg;
                    errBox.classList.remove('hidden');
                }
                return;
            }

            const d = json.data;
            document.getElementById('res-code').textContent = d.booking_code;
            document.getElementById('res-summary-service').textContent = d.service;
            document.getElementById('res-summary-therapist').textContent = d.therapist_name;
            document.getElementById('res-summary-schedule').textContent = `${d.booking_date} • ${d.booking_time} WIB`;
            document.getElementById('res-summary-guest').textContent = `${d.name} (${d.contact})`;

            bookForm.classList.add('hidden');
            document.getElementById('book-success')?.classList.remove('hidden');
            showToast(`Reservasi ${d.booking_code} berhasil dicatat!`);
        } catch {
            if (errBox) {
                errBox.textContent = 'Terjadi gangguan koneksi. Silakan coba lagi.';
                errBox.classList.remove('hidden');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = origText;
            }
        }
    });

    document.getElementById('book-reset-btn')?.addEventListener('click', () => {
        bookForm?.reset();
        if (bookDateInput) {
            const today = getLocalDateString();
            bookDateInput.min = today;
            bookDateInput.value = today;
        }
        selectSpaTime('10:00');
        document.getElementById('book-success')?.classList.add('hidden');
        bookForm?.classList.remove('hidden');
    });

    // -------------------------------------------------------------------------
    // 9. INQUIRY / PARTNERSHIP FORM (/company-profile/partnership)
    // -------------------------------------------------------------------------
    const partnershipForm = document.getElementById('partnership-form');
    partnershipForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = document.getElementById('partner-error');
        const submitBtn = document.getElementById('partner-submit-btn');
        const successBox = document.getElementById('partner-success');
        errBox?.classList.add('hidden');

        const payload = {
            name: document.getElementById('partner-name')?.value.trim() || '',
            business_name: document.getElementById('partner-business')?.value.trim() || '',
            email: document.getElementById('partner-email')?.value.trim() || '',
            phone: document.getElementById('partner-phone')?.value.trim() || '',
            partnership_type: document.getElementById('partner-type')?.value || 'Reservasi Paket Keluarga',
            message: document.getElementById('partner-message')?.value.trim() || ''
        };

        const origText = submitBtn?.textContent || '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Mengirim Pesan...';
        }

        try {
            const { res, json } = await postJsonWithCsrf('/company-profile/partnership', payload);
            if (!res.ok || !json.status) {
                const msg = json.message || Object.values(json.errors || {})[0]?.[0] || 'Periksa kembali data Anda.';
                if (errBox) {
                    errBox.textContent = msg;
                    errBox.classList.remove('hidden');
                }
                return;
            }

            document.getElementById('partner-ref-code').textContent = json.data.reference_code;
            document.getElementById('partner-success-desc').textContent =
                `Terima kasih, ${json.data.name}. Pesan Anda untuk kategori ${json.data.partnership_type} telah diterima.`;
            partnershipForm.classList.add('hidden');
            successBox?.classList.remove('hidden');
            showToast(`Pesan ${json.data.reference_code} berhasil dikirim!`);
        } catch {
            if (errBox) {
                errBox.textContent = 'Gagal mengirim pesan. Periksa koneksi Anda.';
                errBox.classList.remove('hidden');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = origText;
            }
        }
    });

    document.getElementById('partner-reset-btn')?.addEventListener('click', () => {
        partnershipForm?.reset();
        document.getElementById('partner-success')?.classList.add('hidden');
        partnershipForm?.classList.remove('hidden');
    });

    // -------------------------------------------------------------------------
    // 10. PARALLAX SCROLL, AOS INIT, ESCAPE KEY & INIT
    // -------------------------------------------------------------------------
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
    let parallaxTicking = false;

    function updateParallax() {
        parallaxTicking = false;
        if (prefersReducedMotion) return;
        const vh = window.innerHeight || 800;

        parallaxNodes.forEach(node => {
            const parent = node.closest('section');
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            if (rect.bottom < -120 || rect.top > vh + 120) return;

            const speed = parseFloat(node.getAttribute('data-parallax') || '0.12');
            const progress = (vh - rect.top) / (vh + rect.height);
            const translateY = (progress - 0.5) * rect.height * speed;
            const scale = 1.03 + Math.min(0.08, Math.max(0, progress * 0.06));
            node.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        });
    }

    if (parallaxNodes.length > 0 && !prefersReducedMotion) {
        window.addEventListener('scroll', () => {
            if (!parallaxTicking) {
                parallaxTicking = true;
                requestAnimationFrame(updateParallax);
            }
        }, { passive: true });
        updateParallax();
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            ['service-modal', 'booking-modal', 'gallery-modal'].forEach(closeModal);
        }
    });

    const heroHighlightEl = document.getElementById('hero-live-highlight');
    const HERO_HIGHLIGHTS = [
        'Reservasi anti-bentrok & pilihan terapis sesuai preferensi',
        'Tersedia Single Suite, Couple Suite & Family Reflexology',
        'Minyak aromaterapi hangat alami & terapis bersertifikat'
    ];
    if (heroHighlightEl && !prefersReducedMotion) {
        let heroHighlightIdx = 0;
        setInterval(() => {
            heroHighlightEl.style.opacity = '0';
            setTimeout(() => {
                heroHighlightIdx = (heroHighlightIdx + 1) % HERO_HIGHLIGHTS.length;
                heroHighlightEl.textContent = HERO_HIGHLIGHTS[heroHighlightIdx];
                heroHighlightEl.style.opacity = '1';
            }, 250);
        }, 4200);
    }

    renderCategoryTabs();
    renderServicesGrid();
    renderTherapists();
    populateBookingSelects();

    if (window.AOS && !prefersReducedMotion) {
        window.AOS.init({
            duration: 750,
            easing: 'ease-out-cubic',
            once: true,
            offset: 50
        });
    }
})();
