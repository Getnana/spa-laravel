// The Infinity Family Massage & Reflexology - Interactive Company Profile Script
(function () {
    'use strict';

    const CSRF_TOKEN = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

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

    // Authentic Spa Photos (Zero hairspray/shampoo images)
    const SPA_IMAGES = {
        hero: '/assets/company-profile/hero-spa.jpg',
        sanctuary: '/assets/company-profile/spa-sanctuary.jpg',
        aroma: '/assets/company-profile/spa-aroma.jpg',
        reflexology: '/assets/company-profile/spa-reflexology.jpg',
        hotStone: '/assets/company-profile/spa-hot-stone.jpg'
    };

    const FALLBACK_SERVICES = [
        {
            id: 1,
            name: 'Traditional Javanese Massage',
            category_name: 'Body Massage',
            duration_minutes: 60,
            price: 185000,
            image: SPA_IMAGES.hero,
            description: 'Pijat tradisional Nusantara dengan teknik tekanan terukur dan minyak hangat untuk melemaskan otot kaku serta memulihkan energi tubuh.',
            benefits: 'Melancarkan sirkulasi darah, meredakan pegal leher dan punggung, serta membantu kualitas tidur lebih nyenyak.'
        },
        {
            id: 2,
            name: 'Foot Reflexology & Herbal Soak',
            category_name: 'Reflexology',
            duration_minutes: 60,
            price: 145000,
            image: SPA_IMAGES.reflexology,
            description: 'Diawali rendaman kaki air hangat serai dan jeruk purut, dilanjutkan terapi titik refleksi telapak kaki hingga betis.',
            benefits: 'Mengurangi rasa lelah setelah beraktivitas, menstimulasi saraf kaki, dan memberikan efek ringan pada langkah kaki.'
        },
        {
            id: 3,
            name: 'Warm Hot Stone Therapy',
            category_name: 'Hot Stone & Aroma',
            duration_minutes: 90,
            price: 275000,
            image: SPA_IMAGES.hotStone,
            description: 'Terapi batu vulkanik basalt hangat yang diletakkan dan dipijat lembut di sepanjang punggung serta bahu untuk relaksasi mendalam.',
            benefits: 'Melepas ketegangan otot dalam, meredakan stres, dan menghangatkan tubuh secara menyeluruh.'
        },
        {
            id: 4,
            name: 'Aromatherapy Essential Massage',
            category_name: 'Hot Stone & Aroma',
            duration_minutes: 75,
            price: 235000,
            image: SPA_IMAGES.aroma,
            description: 'Kombinasi pijatan lembut berirama dan pilihan minyak esensial alami (lavender, serai, atau eucalyptus) untuk ketenangan pikiran.',
            benefits: 'Menenangkan sistem saraf, melembapkan kulit kering, dan menghadirkan kesegaran aroma spa.'
        },
        {
            id: 5,
            name: 'Lulur Rempah & Body Scrub Ritual',
            category_name: 'Body Scrub & Ritual',
            duration_minutes: 90,
            price: 260000,
            image: SPA_IMAGES.aroma,
            description: 'Perawatan eksfoliasi tubuh dengan racikan lulur rempah alami dan pijat relaksasi untuk mengangkat sel kulit mati secara lembut.',
            benefits: 'Kulit terasa lebih halus, cerah alami, lembut, dan wangi segar rempah Nusantara.'
        },
        {
            id: 6,
            name: 'Family & Couple Sanctuary Package',
            category_name: 'Paket Spa Keluarga',
            duration_minutes: 120,
            price: 495000,
            image: SPA_IMAGES.sanctuary,
            description: 'Paket relaksasi lengkap di suite privat untuk pasangan atau keluarga: Traditional Massage, Foot Reflexology, dan minuman jahe hangat.',
            benefits: 'Momen quality time yang menenangkan bersama keluarga dalam privasi dan kenyamanan penuh.'
        }
    ];

    const FALLBACK_THERAPISTS = [
        {
            id: null,
            name: 'Sari Wulandari',
            specialty: 'Traditional Javanese & Deep Tissue',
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
            specialty: 'Hot Stone & Aromatherapy',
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
        if (text.includes('reflex') || text.includes('kaki') || text.includes('foot')) return SPA_IMAGES.reflexology;
        if (text.includes('stone') || text.includes('batu')) return SPA_IMAGES.hotStone;
        if (text.includes('scrub') || text.includes('lulur') || text.includes('aroma') || text.includes('essential')) return SPA_IMAGES.aroma;
        if (text.includes('couple') || text.includes('family') || text.includes('suite') || text.includes('paket')) return SPA_IMAGES.sanctuary;
        const pool = [SPA_IMAGES.hero, SPA_IMAGES.sanctuary, SPA_IMAGES.aroma, SPA_IMAGES.reflexology, SPA_IMAGES.hotStone];
        return pool[idx % pool.length];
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
        { src: SPA_IMAGES.hotStone, caption: 'Terapi Batu Basalt Hangat untuk Relaksasi Otot' },
        { src: SPA_IMAGES.aroma, caption: 'Racikan Lulur Rempah & Minyak Esensial Alami' }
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
            'Seluruh jadwal terapis dan ketersediaan ruangan tercatat secara real-time di SPA Monitoring System untuk menjaga kenyamanan dan ketepatan waktu.'
        ]
    };

    // -------------------------------------------------------------------------
    // 2. STATE & HELPERS
    // -------------------------------------------------------------------------
    let activeCategory = 'all';
    let searchKeyword = '';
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
                renderCategoryTabs();
                renderServicesGrid();
            });
        });
    }

    function renderServicesGrid() {
        const grid = document.getElementById('services-catalog-grid');
        const empty = document.getElementById('services-empty');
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
            return;
        }
        empty?.classList.add('hidden');

        grid.innerHTML = filtered.map((svc, idx) => `
            <article class="spa-card overflow-hidden flex flex-col justify-between" data-aos="fade-up" data-aos-delay="${(idx % 3) * 100}">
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
                const svc = filtered[Number(btn.getAttribute('data-open-service'))];
                if (svc) openServiceModal(svc);
            });
        });

        grid.querySelectorAll('[data-book-service]').forEach(btn => {
            btn.addEventListener('click', () => openBookingModal(btn.getAttribute('data-book-service')));
        });
    }

    document.getElementById('service-search')?.addEventListener('input', (e) => {
        searchKeyword = e.target.value || '';
        renderServicesGrid();
    });

    document.getElementById('services-reset-btn')?.addEventListener('click', () => {
        activeCategory = 'all';
        searchKeyword = '';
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
        if (!grid) return;

        grid.innerHTML = THERAPISTS.map((t, idx) => {
            const initials = String(t.name || 'T').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
            const isAvailable = t.status === 'active';
            const badgeClass = isAvailable ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
            const badgeLabel = isAvailable ? 'Tersedia' : 'Sedang Cuti';

            return `
                <article class="glass-card-3d rounded-2xl p-5 flex flex-col justify-between space-y-4" data-aos="fade-up" data-aos-delay="${(idx % 4) * 90}">
                    <div class="space-y-3">
                        <div class="flex items-center justify-between gap-2">
                            <div class="w-12 h-12 rounded-2xl bg-primary-500 text-white font-bold text-base flex items-center justify-center shadow-md">
                                ${escapeHtml(initials)}
                            </div>
                            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeClass}">
                                ${badgeLabel}
                            </span>
                        </div>

                        <div>
                            <h3 class="text-base font-bold text-gray-900">${escapeHtml(t.name)}</h3>
                            <p class="text-xs text-primary-700 font-medium mt-0.5">${escapeHtml(t.specialty)}</p>
                        </div>

                        <div class="rounded-xl bg-[#fafbea]/90 border border-primary-100 p-3 text-xs space-y-1 text-gray-600">
                            <div class="flex justify-between"><span>Jadwal</span><strong class="text-gray-800">${escapeHtml(t.schedule_days)}</strong></div>
                            <div class="flex justify-between"><span>Jam Kerja</span><strong class="text-gray-800">${escapeHtml(t.schedule_time)}</strong></div>
                            <div class="flex justify-between"><span>Rating</span><strong class="text-amber-600">★ ${Number(t.avg_rating || 4.9).toFixed(1)}</strong></div>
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

    // -------------------------------------------------------------------------
    // 6. STORY TABS, GALLERY & FAQ
    // -------------------------------------------------------------------------
    document.querySelectorAll('.story-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-story-tab');
            const paragraphs = STORY_TABS[key] || STORY_TABS.philosophy;

            document.querySelectorAll('.story-tab').forEach(b => {
                const active = b === btn;
                b.classList.toggle('bg-primary-500', active);
                b.classList.toggle('text-white', active);
                b.classList.toggle('shadow-sm', active);
                b.classList.toggle('bg-white', !active);
                b.classList.toggle('text-gray-600', !active);
                b.classList.toggle('border', !active);
                b.classList.toggle('border-gray-200', !active);
            });

            const panel = document.getElementById('story-panel-content');
            if (panel) panel.innerHTML = paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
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
                el.classList.remove('is-open', 'border-primary-200');
                el.classList.add('border-gray-200');
            });
            if (willOpen) {
                item.classList.add('is-open', 'border-primary-200');
                item.classList.remove('border-gray-200');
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
                `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)} (${s.duration_minutes} mnt • ${fmtIdr(s.price)})</option>`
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

    if (bookDateInput) {
        const today = new Date().toISOString().split('T')[0];
        bookDateInput.min = today;
        if (!bookDateInput.value) bookDateInput.value = today;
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

        const selectedOpt = bookTherapistSelect?.options[bookTherapistSelect.selectedIndex];
        const therapistIdAttr = selectedOpt?.getAttribute('data-tid');

        const payload = {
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
            const res = await fetch('/company-profile/booking', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': CSRF_TOKEN
                },
                body: JSON.stringify(payload)
            });
            const json = await res.json();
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
        if (bookDateInput) bookDateInput.value = new Date().toISOString().split('T')[0];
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
            const res = await fetch('/company-profile/partnership', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': CSRF_TOKEN
                },
                body: JSON.stringify(payload)
            });
            const json = await res.json();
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
