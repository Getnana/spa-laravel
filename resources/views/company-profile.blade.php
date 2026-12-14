<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>The Infinity — Family Massage &amp; Reflexology | Company Profile</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://unpkg.com/aos@2.3.4/dist/aos.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#fafbea',
                            100: '#f0f2cc',
                            200: '#e0e49a',
                            300: '#c9cf60',
                            400: '#b5bc3c',
                            500: '#A4AA26',
                            600: '#8c911d',
                            700: '#717517',
                            800: '#5a5d12',
                            900: '#44460e',
                        }
                    }
                }
            }
        }
    </script>
    <link rel="stylesheet" href="/assets/company-profile/company-profile.css?v=8">
</head>
<body class="bg-[#f5f3ea] text-gray-800 antialiased selection:bg-primary-200 selection:text-primary-900">

    <!-- 1. TOP NAVBAR (Minimalist Luxury Header matching Design) -->
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100/90 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
                <!-- Brand Logo -->
                <a href="#beranda" class="flex items-center gap-3 group focus:outline-none">
                    <span class="w-11 h-11 rounded-full bg-white border border-primary-400/70 p-0.5 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-105 transition-transform">
                        <img src="/assets/img/logo spa.png" alt="Logo The Infinity Spa" class="w-full h-full object-cover rounded-full">
                    </span>
                    <div class="leading-tight">
                        <span class="font-display text-xl sm:text-2xl font-bold tracking-tight text-gray-900 block">The Infinity</span>
                        <span class="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500 block">Family Massage &amp; Reflexology</span>
                    </div>
                </a>

                <!-- Desktop Navigation -->
                <nav class="hidden lg:flex items-center gap-7 text-[13px] font-medium text-gray-600" aria-label="Navigasi Utama">
                    <a href="#tentang" class="hover:text-primary-700 transition-colors">Tentang Kami</a>
                    <a href="#layanan" class="hover:text-primary-700 transition-colors">Layanan Spa</a>
                    <a href="#terapis" class="hover:text-primary-700 transition-colors">Terapis</a>
                    <a href="#reservasi-info" class="hover:text-primary-700 transition-colors">FAQ</a>
                    <a href="#kontak" class="hover:text-primary-700 transition-colors">Hubungi Kami</a>
                </nav>

                <!-- Right Controls: Login + Reservasi Spa -->
                <div class="flex items-center gap-2.5 sm:gap-3">
                    <a id="member-nav-btn" href="/#/login"
                        class="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-gray-50/80 hover:bg-primary-50 hover:border-primary-300 text-xs font-semibold text-gray-700 transition">
                        <svg class="w-3.5 h-3.5 text-primary-600" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/>
                        </svg>
                        <span>Login</span>
                    </a>

                    <button id="nav-book-btn" type="button"
                        class="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#8d9638] hover:bg-[#7b842e] text-white text-xs sm:text-[13px] font-semibold shadow-sm transition transform hover:-translate-y-0.5">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.9" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/>
                        </svg>
                        <span>Reservasi Spa</span>
                    </button>

                    <!-- Mobile Menu Toggle -->
                    <button id="mobile-menu-btn" type="button" aria-label="Buka Menu" aria-expanded="false"
                        class="lg:hidden w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-700 hover:bg-gray-50 transition">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16"/>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Mobile Dropdown Menu -->
            <div id="mobile-menu" class="hidden lg:hidden pb-4 pt-2 border-t border-gray-100 space-y-1">
                <a href="#tentang" class="mobile-nav-link block px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-700">Tentang Kami</a>
                <a href="#layanan" class="mobile-nav-link block px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-700">Layanan Spa</a>
                <a href="#terapis" class="mobile-nav-link block px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-700">Terapis</a>
                <a href="#reservasi-info" class="mobile-nav-link block px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-700">FAQ</a>
                <a href="#kontak" class="mobile-nav-link block px-3 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-primary-50 hover:text-primary-700">Hubungi Kami</a>
                <div class="pt-2 flex gap-2">
                    <a href="/#/login" id="mobile-member-btn" class="flex-1 px-4 py-2.5 rounded-xl border border-primary-300 bg-primary-50 text-xs font-semibold text-primary-800 text-center">
                        Login
                    </a>
                    <button type="button" id="mobile-book-btn" class="flex-1 px-4 py-2.5 rounded-xl bg-[#8d9638] text-xs font-semibold text-white">
                        Reservasi Spa
                    </button>
                </div>
            </div>
        </div>
    </header>

    <main>
        <!-- 2. HERO SECTION WITH SERENE SPA ROOM IMAGE BACKGROUND -->
        <section id="beranda" class="hero-video-section relative overflow-hidden text-white min-h-[88vh] flex items-center">
            <!-- Animated Spa Room Background Layer -->
            <div class="pointer-events-none absolute inset-0 overflow-hidden">
                <img src="/assets/company-profile/hero-spa-room.jpg" alt="" aria-hidden="true"
                     class="hero-kenburns w-full h-full object-cover object-center">
            </div>

            <!-- Refined Dark Olive Gradient Overlay for High Typography Contrast -->
            <div class="pointer-events-none absolute inset-0 hero-video-overlay"></div>
            <div class="pointer-events-none absolute inset-0 bg-noise-subtle opacity-25"></div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 relative z-10 w-full">
                <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <!-- Left Copy -->
                    <div class="lg:col-span-6 space-y-6" data-aos="fade-right" data-aos-duration="850">
                        <div class="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/30 rounded-full px-4 py-1.5 shadow-lg">
                            <svg class="w-3.5 h-3.5 text-[#f4df9b]" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                            <span class="text-xs font-medium tracking-wide text-white">Wellness &amp; Sanctuary</span>
                        </div>

                        <h1 class="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-semibold leading-[1.06] tracking-tight text-white drop-shadow-md">
                            Hadirkan Waktu Rileks &amp; Manjakan kenyamanan Diri Bersama Keluarga
                        </h1>

                        <p class="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed font-normal drop-shadow-sm">
                          Ruang Nyaman untuk Bersantai dan Memanjakan Diri. Nikmati pijat tradisional Nusantara, refleksi, hingga terapi batu panas bersama terapis profesional kami dalam suasana private yang tenang.
                        </p>

                        <div class="flex flex-wrap items-center gap-3.5 pt-1">
                            <button id="hero-book-spa-btn" type="button"
                                class="btn-spa-gold btn-elevated px-7 py-3.5 rounded-xl text-sm font-bold text-gray-900 inline-flex items-center gap-2">
                                <span>Booking Sekarang</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/>
                                </svg>
                            </button>
                            <a href="#layanan"
                                class="btn-elevated px-6 py-3.5 rounded-xl border border-white/55 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-sm font-semibold inline-flex items-center gap-2">
                                <span>Lihat Layanan Kami</span>
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3"/>
                                </svg>
                            </a>
                        </div>

                        <!-- Three Clean Trust Labels -->
                        <div class="pt-5 border-t border-white/25 max-w-lg flex flex-wrap items-center gap-x-8 gap-y-2.5 text-xs font-medium text-white/95">
                            <span class="inline-flex items-center gap-2">
                                <svg class="w-3.5 h-3.5 text-[#f4df9b]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                                </svg>
                                <span>Layanan Lengkap</span>
                            </span>
                            <span class="inline-flex items-center gap-2">
                                <svg class="w-3.5 h-3.5 text-[#f4df9b]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/>
                                </svg>
                                <span>Terapis Bersertifikat</span>
                            </span>
                            <span class="inline-flex items-center gap-2">
                                <svg class="w-3.5 h-3.5 text-[#f4df9b]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"/>
                                </svg>
                                <span>Kamar Private</span>
                            </span>
                        </div>
                    </div>

                    <!-- Right Hero Framed Glassmorphic Spa Card -->
                    <div class="lg:col-span-6" data-aos="zoom-in" data-aos-delay="150" data-aos-duration="900">
                        <div class="hero-glass-frame rounded-[2rem] p-3 shadow-2xl transition-transform duration-500 hover:-translate-y-1.5">
                            <div class="relative rounded-[1.5rem] overflow-hidden bg-[#f5efe3]">
                                <img src="/assets/company-profile/hero-spa.jpg"
                                     alt="Ruang Perawatan The Infinity Family Massage & Reflexology"
                                     class="w-full h-[330px] sm:h-[430px] object-cover object-center transition-transform duration-700 hover:scale-105">
                                <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>

                                <!-- Floating Glass Overlay Pill -->
                                <div class="hero-live-pill absolute bottom-3.5 left-3.5 right-3.5 bg-white/95 backdrop-blur-md border border-white rounded-2xl p-4 sm:p-4.5 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                                    <div class="space-y-1 min-w-0">
                                        <div class="flex flex-wrap items-center gap-2">
                                            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-100 text-[10px] font-bold uppercase tracking-[0.14em] text-primary-800">
                                                <span class="relative flex h-2 w-2">
                                                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                    <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                                </span>
                                                Wellness &amp; Sanctuary
                                            </span>
                                            <span class="text-[11px] font-semibold text-emerald-700">Siap Melayani</span>
                                        </div>
                                        <p class="text-sm sm:text-base font-bold text-gray-900">
                                            Buka Setiap Hari <span class="text-primary-600 mx-1">•</span> 09.00 – 21.00 WIB
                                        </p>
                                        <p id="hero-live-highlight" class="text-xs text-gray-600 font-medium transition-opacity duration-300">
                                            Reservasi anti-bentrok &amp; pilihan terapis sesuai preferensi
                                        </p>
                                    </div>
                                    <button type="button" id="open-gallery-hero-btn"
                                        class="btn-elevated px-4 py-2.5 rounded-xl bg-[#8d9638] hover:bg-[#7b842e] text-white text-xs font-semibold whitespace-nowrap self-start sm:self-center shadow-md">
                                        Lihat Galeri →
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 3. TENTANG KAMI & FASILITAS SANCTUARY (Textured Cream Mesh + Parallax Spa Layer) -->
        <section id="tentang" class="section-textured-cream relative overflow-hidden py-16 sm:py-24">
            <!-- Parallax Soft Spa Backdrop -->
            <div class="pointer-events-none absolute inset-0 overflow-hidden">
                <img src="/assets/company-profile/spa-aroma.jpg" alt="" aria-hidden="true" data-parallax="0.14"
                     class="parallax-img w-full h-[125%] -top-[12%] relative object-cover opacity-[0.11] blur-[2px]">
                <div class="absolute inset-0 bg-gradient-to-b from-[#f6f4ea]/90 via-[#faf8f0]/80 to-[#f3f0e2]/92"></div>
                <div class="absolute inset-0 bg-noise-subtle opacity-25"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <!-- Left: Balanced 3D Elevated Spa Gallery Collage -->
                    <div class="lg:col-span-6" data-aos="fade-right" data-aos-duration="800">
                        <div class="grid grid-cols-12 gap-3.5 sm:gap-4 h-[340px] sm:h-[420px]">
                            <div class="col-span-7 h-full">
                                <button type="button" id="open-gallery-btn"
                                    class="glass-card-3d group relative w-full h-full rounded-3xl overflow-hidden block text-left">
                                    <img src="/assets/company-profile/spa-sanctuary.jpg"
                                         alt="Suite Pijat Privat The Infinity Spa"
                                         class="w-full h-full object-cover group-hover:scale-105 transition duration-700">
                                    <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent"></div>
                                    <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                                        <span class="px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md text-xs font-semibold text-gray-800 shadow-lg">
                                            Suite Terapi Privat →
                                        </span>
                                    </div>
                                </button>
                            </div>
                            <div class="col-span-5 grid grid-rows-2 gap-3.5 sm:gap-4 h-full">
                                <div class="glass-card-3d relative rounded-2xl overflow-hidden group h-full">
                                    <img src="/assets/company-profile/spa-aroma.jpg"
                                         alt="Lulur Rempah & Minyak Esensial Spa"
                                         class="w-full h-full object-cover group-hover:scale-105 transition duration-700">
                                    <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
                                    <span class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-gray-800 shadow">
                                        Aromaterapi Alami
                                    </span>
                                </div>
                                <div class="glass-card-3d relative rounded-2xl overflow-hidden group h-full">
                                    <img src="/assets/company-profile/spa-reflexology.jpg"
                                         alt="Layanan Foot Reflexology Keluarga"
                                         class="w-full h-full object-cover group-hover:scale-105 transition duration-700">
                                    <div class="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
                                    <span class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-[11px] font-semibold text-gray-800 shadow">
                                        Refleksi Keluarga
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Story & Interactive Tabs -->
                    <div class="lg:col-span-6 space-y-6" data-aos="fade-left" data-aos-duration="800" data-aos-delay="100">
                        <div class="space-y-2.5">
                            <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100/80 border border-primary-300/60 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-800">
                                Tentang The Infinity Spa
                            </span>
                            <h2 class="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-gray-900 leading-[1.14]">
                                Kenyamanan Spa Keluarga dengan Pelayanan Profesional
                            </h2>
                        </div>

                        <div class="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-primary-200/60 shadow-sm">
                            <button type="button" data-story-tab="philosophy" class="story-tab is-active px-4 py-2 rounded-xl text-xs font-semibold bg-primary-500 text-white shadow-sm transition">Filosofi Spa</button>
                            <button type="button" data-story-tab="sanctuary" class="story-tab px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:text-primary-800 transition">Ruang &amp; Fasilitas</button>
                            <button type="button" data-story-tab="hygiene" class="story-tab px-4 py-2 rounded-xl text-xs font-semibold text-gray-600 hover:text-primary-800 transition">Standar Terapi</button>
                        </div>

                        <div id="story-panel-content" class="glass-panel rounded-2xl p-5 sm:p-6 space-y-3 text-sm text-gray-700 leading-relaxed">
                            <p>
                                The Infinity Family Massage &amp; Reflexology hadir sebagai ruang pemulihan bagi individu maupun keluarga. Setiap sesi pijat dirancang untuk meredakan ketegangan otot, melancarkan peredaran darah, dan mengembalikan kebugaran tubuh.
                            </p>
                            <p>
                                Seluruh perawatan menggunakan minyak aromaterapi hangat, rempah lulur alami, handuk higienis bersuhu nyaman, serta dipandu langsung oleh terapis terlatih.
                            </p>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                            <div class="glass-card-3d rounded-2xl p-4 flex items-start gap-3 sm:block sm:space-y-1.5">
                                <span class="w-8 h-8 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/>
                                    </svg>
                                </span>
                                <div>
                                    <p class="text-xs font-bold text-primary-900">100% Minyak Alami</p>
                                    <p class="text-[11px] text-gray-600 mt-0.5 leading-snug">Minyak esensial hangat &amp; aman di kulit</p>
                                </div>
                            </div>
                            <div class="glass-card-3d rounded-2xl p-4 flex items-start gap-3 sm:block sm:space-y-1.5">
                                <span class="w-8 h-8 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"/>
                                    </svg>
                                </span>
                                <div>
                                    <p class="text-xs font-bold text-primary-900">Ruang Privat</p>
                                    <p class="text-[11px] text-gray-600 mt-0.5 leading-snug">Suite Single, Couple &amp; Family</p>
                                </div>
                            </div>
                            <div class="glass-card-3d rounded-2xl p-4 flex items-start gap-3 sm:block sm:space-y-1.5">
                                <span class="w-8 h-8 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                                    </svg>
                                </span>
                                <div>
                                    <p class="text-xs font-bold text-primary-900">Jadwal Teratur</p>
                                    <p class="text-[11px] text-gray-600 mt-0.5 leading-snug">Bebas antre &amp; tepat waktu</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 4. MENU LAYANAN & KATEGORI SPA (Deep Olive Parallax Sanctuary + 3D Cards) -->
        <section id="layanan" class="section-dark-olive relative overflow-hidden py-16 sm:py-24 text-white">
            <!-- Parallax Blurred Sanctuary Background -->
            <div class="pointer-events-none absolute inset-0 overflow-hidden">
                <img src="/assets/company-profile/spa-sanctuary.jpg" alt="" aria-hidden="true" data-parallax="0.14"
                     class="parallax-img w-full h-[125%] -top-[12%] relative object-cover opacity-20 blur-[3px]">
                <div class="absolute inset-0 bg-gradient-to-br from-[#1f240e]/92 via-[#2e3616]/88 to-[#22280f]/94"></div>
                <div class="absolute inset-0 bg-noise-subtle opacity-20"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8" data-aos="fade-up">
                    <div>
                        <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#d5de74]">Layanan Spa</span>
                        <h2 class="font-display text-3xl sm:text-4xl font-bold text-white mt-1">Menu Treatment The Infinity Spa</h2>
                        <p class="text-sm text-white/75 mt-1.5 max-w-xl">
                            Menampilkan pilihan treatment unggulan. Klik lihat semua atau pilih kategori untuk menjelajahi seluruh menu kami.
                        </p>
                    </div>

                    <div class="flex flex-col sm:flex-row sm:items-center gap-3">
                        <div class="relative">
                            <input id="service-search" type="search" placeholder="Cari layanan spa..."
                                class="w-full sm:w-64 pl-9 pr-3 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/25 text-xs sm:text-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#d5de74] focus:border-[#d5de74] transition">
                            <svg class="w-4 h-4 text-white/65 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0Z"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <!-- Dynamic Category Filter Tabs -->
                <div id="service-category-tabs" class="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter Kategori Layanan Spa" data-aos="fade-up" data-aos-delay="80"></div>

                <!-- Dynamic Services Grid -->
                <div id="services-catalog-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"></div>

                <!-- Show All / Collapse Toggle -->
                <div id="services-toggle-wrap" class="hidden mt-10 text-center">
                    <button type="button" id="services-toggle-btn"
                        class="btn-spa-gold btn-elevated inline-flex items-center gap-2.5 px-7 py-3 rounded-xl text-xs sm:text-sm font-bold text-gray-900 shadow-lg">
                        <span id="services-toggle-label">Lihat Semua Menu Treatment</span>
                        <svg id="services-toggle-icon" class="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
                        </svg>
                    </button>
                </div>

                <!-- Empty State -->
                <div id="services-empty" class="hidden text-center py-12 rounded-2xl border border-dashed border-white/25 bg-white/5 backdrop-blur-md mt-4">
                    <p class="font-display text-2xl font-bold text-white">Layanan tidak ditemukan</p>
                    <p class="text-xs text-white/70 mt-1 mb-4">Coba kata kunci lain atau tampilkan semua kategori treatment.</p>
                    <button type="button" id="services-reset-btn" class="btn-spa-gold btn-elevated px-5 py-2.5 rounded-xl text-gray-900 text-xs font-bold transition">
                        Tampilkan Semua Layanan
                    </button>
                </div>
            </div>
        </section>

        <!-- 5. TIM TERAPIS & JADWAL KETERSEDIAAN (Textured Stone-Cream Parallax) -->
        <section id="terapis" class="section-textured-warm relative overflow-hidden py-16 sm:py-24">
            <div class="pointer-events-none absolute inset-0 overflow-hidden">
                <img src="/assets/company-profile/spa-reflexology.jpg" alt="" aria-hidden="true" data-parallax="0.12"
                     class="parallax-img w-full h-[125%] -top-[12%] relative object-cover opacity-[0.10] blur-[3px]">
                <div class="absolute inset-0 bg-gradient-to-tr from-[#f7f5eb]/92 via-[#eff1dd]/84 to-[#f8f6ed]/92"></div>
                <div class="absolute inset-0 bg-noise-subtle opacity-25"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10" data-aos="fade-up">
                    <div class="space-y-2">
                        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100/80 border border-primary-300/60 text-[11px] font-bold uppercase tracking-[0.18em] text-primary-800">
                            Tim Terapis
                        </span>
                        <h2 class="font-display text-3xl sm:text-4xl font-bold text-gray-900">Terapis Profesional &amp; Jadwal Kerja</h2>
                        <p class="text-sm text-gray-600 max-w-xl">
                            Pilih terapis berpengalaman sesuai keahlian dan jadwal ketersediaan yang Anda inginkan.
                        </p>
                    </div>
                    <button type="button" id="therapists-book-btn"
                        class="btn-elevated px-5 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-xs font-semibold shadow-sm self-start md:self-auto transition">
                        Reservasi Sekarang →
                    </button>
                </div>

                <div id="therapists-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"></div>

                <div id="therapists-toggle-wrap" class="hidden mt-9 text-center">
                    <button type="button" id="therapists-toggle-btn"
                        class="btn-elevated inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-primary-300 bg-white/90 hover:bg-primary-500 hover:text-white text-primary-800 text-xs font-semibold shadow-sm transition">
                        <span id="therapists-toggle-label">Lihat Semua Terapis</span>
                        <svg id="therapists-toggle-icon" class="w-4 h-4 transition-transform duration-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
                        </svg>
                    </button>
                </div>
            </div>
        </section>

        <!-- 6. FAQ & FORMULIR PERTANYAAN / PAKET GRUP (Unified Textured Parallax Glass Section) -->
        <section id="reservasi-info" class="section-textured-stone relative overflow-hidden py-16 sm:py-24 border-t border-primary-200/60">
            <div class="pointer-events-none absolute inset-0 overflow-hidden">
                <img src="/assets/company-profile/hero-spa.jpg" alt="" aria-hidden="true" data-parallax="0.12"
                     class="parallax-img w-full h-[125%] -top-[12%] relative object-cover opacity-[0.12] blur-[3px]">
                <div class="absolute inset-0 bg-gradient-to-br from-[#f2efe2]/90 via-[#faf9f2]/85 to-[#e9ebd4]/90"></div>
                <div class="absolute inset-0 bg-noise-subtle opacity-25"></div>
            </div>

            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10" data-aos="fade-up">
                    <div>
                        <span class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                            <span class="w-5 h-[2px] bg-primary-500 rounded-full"></span>
                            Informasi &amp; Bantuan
                        </span>
                        <h2 class="font-display text-3xl sm:text-4xl font-bold text-gray-900 mt-1.5">Panduan Singkat &amp; Hubungi Kami</h2>
                    </div>
                    <!-- Quick 3-Step Journey Pill -->
                    <div class="inline-flex flex-wrap items-center gap-2 bg-white/75 backdrop-blur-md border border-white/90 rounded-2xl px-3.5 py-2 shadow-sm text-[11px] font-semibold text-gray-700">
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-primary-50 text-primary-800">
                            <span class="w-4 h-4 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">1</span>
                            Pilih Layanan
                        </span>
                        <span class="text-primary-400">→</span>
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-primary-50 text-primary-800">
                            <span class="w-4 h-4 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">2</span>
                            Atur Jadwal
                        </span>
                        <span class="text-primary-400">→</span>
                        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-primary-50 text-primary-800">
                            <span class="w-4 h-4 rounded-full bg-primary-500 text-white text-[10px] font-bold flex items-center justify-center">3</span>
                            Datang &amp; Relaksasi
                        </span>
                    </div>
                </div>

                <div class="grid lg:grid-cols-12 gap-8 items-start">
                    <!-- Left: Silky-Smooth Concise FAQ + Payment Pills -->
                    <div class="lg:col-span-6 space-y-5" data-aos="fade-right" data-aos-duration="800">
                        <div class="space-y-3" id="faq-accordion">
                            <div class="faq-item faq-card is-open rounded-2xl overflow-hidden">
                                <button type="button" aria-expanded="true" class="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-3.5">
                                    <div class="flex items-center gap-3 min-w-0">
                                        <span class="faq-num w-7 h-7 rounded-xl border border-primary-200 bg-primary-50 text-primary-700 text-xs font-bold flex items-center justify-center flex-shrink-0">01</span>
                                        <span class="text-sm font-semibold text-gray-900">Bagaimana cara reservasi?</span>
                                    </div>
                                    <span class="faq-chevron-wrap w-7 h-7 rounded-full bg-gray-100/80 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="faq-chevron w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
                                        </svg>
                                    </span>
                                </button>
                                <div class="faq-content">
                                    <div class="faq-inner pl-[3.75rem] pr-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Klik tombol <strong>Reservasi Spa</strong>, lalu pilih layanan, terapis, tanggal, dan jam kedatangan yang diinginkan.
                                    </div>
                                </div>
                            </div>

                            <div class="faq-item faq-card rounded-2xl overflow-hidden">
                                <button type="button" aria-expanded="false" class="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-3.5">
                                    <div class="flex items-center gap-3 min-w-0">
                                        <span class="faq-num w-7 h-7 rounded-xl border border-primary-200 bg-primary-50 text-primary-700 text-xs font-bold flex items-center justify-center flex-shrink-0">02</span>
                                        <span class="text-sm font-semibold text-gray-900">Bisa pilih terapis sendiri?</span>
                                    </div>
                                    <span class="faq-chevron-wrap w-7 h-7 rounded-full bg-gray-100/80 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="faq-chevron w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
                                        </svg>
                                    </span>
                                </button>
                                <div class="faq-content">
                                    <div class="faq-inner pl-[3.75rem] pr-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Bisa. Pilih terapis favorit Anda di bagian <strong>Terapis</strong> atau langsung saat mengisi form booking.
                                    </div>
                                </div>
                            </div>

                            <div class="faq-item faq-card rounded-2xl overflow-hidden">
                                <button type="button" aria-expanded="false" class="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-3.5">
                                    <div class="flex items-center gap-3 min-w-0">
                                        <span class="faq-num w-7 h-7 rounded-xl border border-primary-200 bg-primary-50 text-primary-700 text-xs font-bold flex items-center justify-center flex-shrink-0">03</span>
                                        <span class="text-sm font-semibold text-gray-900">Kapan sebaiknya datang sebelum jadwal?</span>
                                    </div>
                                    <span class="faq-chevron-wrap w-7 h-7 rounded-full bg-gray-100/80 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="faq-chevron w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
                                        </svg>
                                    </span>
                                </button>
                                <div class="faq-content">
                                    <div class="faq-inner pl-[3.75rem] pr-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Disarankan tiba 10–15 menit lebih awal untuk registrasi singkat dan menikmati welcome drink hangat.
                                    </div>
                                </div>
                            </div>

                            <div class="faq-item faq-card rounded-2xl overflow-hidden">
                                <button type="button" aria-expanded="false" class="faq-trigger w-full px-5 py-4 flex items-center justify-between text-left gap-3.5">
                                    <div class="flex items-center gap-3 min-w-0">
                                        <span class="faq-num w-7 h-7 rounded-xl border border-primary-200 bg-primary-50 text-primary-700 text-xs font-bold flex items-center justify-center flex-shrink-0">04</span>
                                        <span class="text-sm font-semibold text-gray-900">Bagaimana cara ubah jadwal atau batal?</span>
                                    </div>
                                    <span class="faq-chevron-wrap w-7 h-7 rounded-full bg-gray-100/80 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="faq-chevron w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/>
                                        </svg>
                                    </span>
                                </button>
                                <div class="faq-content">
                                    <div class="faq-inner pl-[3.75rem] pr-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
                                        Hubungi resepsionis melalui WhatsApp atau kirim pesan di formulir samping minimal 2 jam sebelum sesi dimulai.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="glass-panel rounded-2xl p-5 space-y-3.5">
                            <div class="flex items-center justify-between">
                                <p class="text-xs font-bold uppercase tracking-wider text-primary-800">Metode Pembayaran di Outlet</p>
                                <span class="text-[11px] text-gray-500 font-medium">Bayar saat di tempat</span>
                            </div>
                            <div class="grid grid-cols-2 gap-2.5 text-xs font-semibold text-gray-700" id="payment-methods-grid">
                                <button type="button" data-payment-method="qris" data-payment-note="QRIS: Scan langsung di meja kasir (mendukung GoPay, OVO, DANA, ShopeePay, dan m-Banking)." class="payment-pill px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 shadow-sm">
                                    <span class="payment-icon w-7 h-7 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"/></svg>
                                    </span>
                                    <span>QRIS</span>
                                </button>
                                <button type="button" data-payment-method="transfer" data-payment-note="Transfer Bank: Tersedia rekening BCA, Mandiri, dan BRI — konfirmasi di resepsionis." class="payment-pill px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 shadow-sm">
                                    <span class="payment-icon w-7 h-7 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18"/></svg>
                                    </span>
                                    <span>Transfer Bank</span>
                                </button>
                                <button type="button" data-payment-method="card" data-payment-note="Debit / Kredit: Mesin EDC tersedia di kasir untuk kartu Visa, Mastercard, dan GPN." class="payment-pill px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 shadow-sm">
                                    <span class="payment-icon w-7 h-7 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"/></svg>
                                    </span>
                                    <span>Debit / Kredit</span>
                                </button>
                                <button type="button" data-payment-method="cash" data-payment-note="Tunai di Outlet: Pembayaran langsung di resepsionis setelah sesi terapi selesai." class="payment-pill px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 shadow-sm">
                                    <span class="payment-icon w-7 h-7 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center flex-shrink-0">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z"/></svg>
                                    </span>
                                    <span>Tunai di Outlet</span>
                                </button>
                            </div>
                            <p id="payment-method-note" class="text-[11px] text-primary-800/90 bg-primary-50/80 border border-primary-200/60 rounded-xl px-3 py-2 transition-all duration-300">
                                Klik salah satu metode pembayaran untuk melihat detailnya.
                            </p>
                        </div>
                    </div>

                    <!-- Right: Simple Inquiry / Group & Partnership Form -->
                    <div class="lg:col-span-6" id="kontak" data-aos="fade-left" data-aos-duration="800" data-aos-delay="120">
                        <div class="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
                            <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
                                <div>
                                    <h3 class="font-display text-2xl font-bold text-gray-900">Pertanyaan &amp; Paket Grup</h3>
                                    <p class="text-xs text-gray-600 mt-0.5">Untuk reservasi keluarga besar, voucher, atau kemitraan.</p>
                                </div>
                                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-semibold text-emerald-700">
                                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    Masuk ke Tim Kami
                                </span>
                            </div>

                            <form id="partnership-form" class="space-y-4">
                                <div class="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label for="partner-name" class="block text-xs font-semibold text-gray-700 mb-1.5">Nama Lengkap</label>
                                        <input id="partner-name" type="text" required minlength="2" value="{{ $memberSession['full_name'] ?? '' }}" placeholder="Nama Anda"
                                            class="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    </div>
                                    <div>
                                        <label for="partner-business" class="block text-xs font-semibold text-gray-700 mb-1.5">Keluarga / Instansi (Opsional)</label>
                                        <input id="partner-business" type="text" placeholder="Opsional / Nama grup"
                                            class="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    </div>
                                </div>

                                <div class="grid sm:grid-cols-2 gap-4">
                                    <div>
                                        <label for="partner-email" class="block text-xs font-semibold text-gray-700 mb-1.5">Email</label>
                                        <input id="partner-email" type="email" required placeholder="nama@email.com"
                                            class="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    </div>
                                    <div>
                                        <label for="partner-phone" class="block text-xs font-semibold text-gray-700 mb-1.5">No. WhatsApp</label>
                                        <input id="partner-phone" type="text" required minlength="6" placeholder="0812xxxxxxxx"
                                            class="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    </div>
                                </div>

                                <div>
                                    <label for="partner-type" class="block text-xs font-semibold text-gray-700 mb-1.5">Keperluan</label>
                                    <select id="partner-type"
                                        class="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                        <option value="Reservasi Paket Keluarga">Reservasi Paket Keluarga</option>
                                        <option value="Pertanyaan Umum & Layanan">Pertanyaan Umum &amp; Layanan</option>
                                        <option value="Voucher & Corporate Wellness">Voucher &amp; Paket Grup</option>
                                        <option value="Kemitraan Outlet Spa">Kemitraan Outlet Spa</option>
                                    </select>
                                </div>

                                <div>
                                    <label for="partner-message" class="block text-xs font-semibold text-gray-700 mb-1.5">Pesan</label>
                                    <textarea id="partner-message" rows="3" required minlength="10" placeholder="Tuliskan pertanyaan atau jadwal yang diinginkan..."
                                        class="w-full px-4 py-2.5 rounded-xl bg-white/90 border border-gray-200 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"></textarea>
                                </div>

                                <div id="partner-error" class="hidden p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"></div>

                                <button id="partner-submit-btn" type="submit"
                                    class="btn-elevated w-full py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold">
                                    Kirim Pesan
                                </button>
                            </form>

                            <div id="partner-success" class="hidden text-center py-6 space-y-4">
                                <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
                                    </svg>
                                </div>
                                <div>
                                    <span id="partner-ref-code" class="inline-block px-3 py-1 rounded-full bg-primary-100 text-xs font-bold text-primary-800">PRT-0000</span>
                                    <h3 class="font-display text-2xl font-bold text-gray-900 mt-2">Pesan Terkirim!</h3>
                                    <p id="partner-success-desc" class="text-xs sm:text-sm text-gray-600 mt-1">Tim kami akan segera menghubungi Anda.</p>
                                </div>
                                <button id="partner-reset-btn" type="button" class="px-5 py-2 rounded-xl border border-primary-400 text-primary-700 text-xs font-semibold hover:bg-primary-50 transition">
                                    Kirim Pesan Lainnya
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- 9. FOOTER -->
    <footer class="bg-[#232712] text-white/85 pt-14 pb-8 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-white/10">
                <div class="md:col-span-5 space-y-4">
                    <div class="flex items-center gap-3">
                        <span class="w-11 h-11 rounded-full bg-white border-2 border-primary-400 p-0.5 flex items-center justify-center overflow-hidden shadow-sm">
                            <img src="/assets/img/logo spa.png" alt="Logo The Infinity Spa" class="w-full h-full object-cover rounded-full">
                        </span>
                        <div>
                            <p class="font-display text-2xl font-bold text-white leading-tight">The Infinity</p>
                            <p class="text-[10px] uppercase tracking-[0.2em] text-primary-300 font-semibold">Family Massage &amp; Reflexology</p>
                        </div>
                    </div>
                    <p class="text-xs sm:text-[13px] text-white/70 max-w-sm leading-relaxed">
                        Ruang relaksasi keluarga dengan layanan pijat tradisional, refleksi, aromaterapi, dan perawatan tubuh alami dalam suasana privat yang tenang.
                    </p>
                </div>

                <div class="md:col-span-3 space-y-2.5 text-xs">
                    <p class="font-bold uppercase tracking-wider text-white mb-3">Navigasi</p>
                    <a href="#tentang" class="block text-white/70 hover:text-primary-200 transition">Tentang Kami</a>
                    <a href="#layanan" class="block text-white/70 hover:text-primary-200 transition">Layanan Spa</a>
                    <a href="#terapis" class="block text-white/70 hover:text-primary-200 transition">Tim Terapis</a>
                    <a href="#reservasi-info" class="block text-white/70 hover:text-primary-200 transition">FAQ &amp; Hubungi Kami</a>
                </div>

                <div class="md:col-span-4 space-y-2.5 text-xs text-white/75">
                    <p class="font-bold uppercase tracking-wider text-white mb-3">Outlet &amp; Jam Operasional</p>
                    <p class="leading-relaxed">Jl. Kemang Harmoni No. 28, Jakarta Selatan</p>
                    <p>WhatsApp / Telepon: <span class="text-white font-medium">(021) 789-4510</span></p>
                    <p>Email: <span class="text-white font-medium">halo@theinfinityspa.id</span></p>
                    <p>Buka Setiap Hari: <span class="text-primary-300 font-semibold">09.00 – 21.00 WIB</span></p>
                </div>
            </div>

            <div class="pt-6 text-center text-xs text-white/55">
                <p>&copy; 2026 The Infinity Family Massage &amp; Reflexology. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- MODAL 1: SERVICE DETAIL MODAL -->
    <div id="service-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" data-close-modal="service-modal"></div>
        <div class="relative z-10 w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-gray-100">
            <button type="button" data-close-modal="service-modal" aria-label="Tutup Detail Layanan"
                class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 border border-gray-200 text-gray-700 hover:bg-gray-100 flex items-center justify-center shadow transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
                </svg>
            </button>

            <div class="grid md:grid-cols-12">
                <div class="md:col-span-5 bg-primary-50">
                    <img id="sm-image" src="" alt="" class="w-full h-56 md:h-full object-cover">
                </div>
                <div class="md:col-span-7 p-6 sm:p-7 space-y-4">
                    <div>
                        <span id="sm-category" class="inline-block px-2.5 py-0.5 rounded-full bg-primary-100 text-primary-800 text-[11px] font-bold uppercase tracking-wider"></span>
                        <h3 id="sm-title" class="font-display text-3xl font-bold text-gray-900 mt-2"></h3>
                        <div class="flex items-center gap-3 mt-2">
                            <span id="sm-price" class="text-xl font-bold text-primary-600"></span>
                            <span id="sm-duration" class="text-xs px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 font-semibold"></span>
                        </div>
                    </div>

                    <p id="sm-description" class="text-sm text-gray-600 leading-relaxed"></p>

                    <div class="rounded-2xl bg-[#fafbea] border border-primary-100 p-4 space-y-1.5">
                        <p class="text-xs font-bold text-primary-800 uppercase tracking-wider">Manfaat Perawatan</p>
                        <p id="sm-benefits" class="text-xs text-gray-600 leading-relaxed"></p>
                    </div>

                    <button type="button" id="sm-book-btn"
                        class="w-full py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold shadow-md transition">
                        Reservasi Treatment Ini →
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- MODAL 2: SPA RESERVATION MODAL (Connected to /company-profile/booking) -->
    <div id="booking-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <div class="fixed inset-0 bg-black/60 backdrop-blur-sm" data-close-modal="booking-modal"></div>
        <div class="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-gray-100">
            <button type="button" data-close-modal="booking-modal" aria-label="Tutup Reservasi"
                class="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
                </svg>
            </button>

            <div class="flex items-center gap-3 mb-5">
                <span class="w-11 h-11 rounded-full bg-primary-50 border border-primary-200 p-0.5 flex items-center justify-center overflow-hidden">
                    <img src="/assets/img/logo spa.png" alt="Logo" class="w-full h-full object-cover rounded-full">
                </span>
                <div>
                    <span class="text-[11px] uppercase tracking-[0.18em] text-primary-600 font-bold">The Infinity Spa</span>
                    <h3 class="font-display text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">Reservasi Jadwal Treatment</h3>
                </div>
            </div>

            <form id="web-booking-form" class="space-y-4">
                <input type="hidden" id="book-time" value="10:00">

                <div class="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label for="book-service-select" class="block text-xs font-semibold text-gray-700 mb-1.5">Pilih Layanan Spa</label>
                        <select id="book-service-select" required
                            class="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"></select>
                    </div>
                    <div>
                        <label for="book-therapist-select" class="block text-xs font-semibold text-gray-700 mb-1.5">Pilih Terapis (Opsional)</label>
                        <select id="book-therapist-select"
                            class="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"></select>
                    </div>
                </div>

                <div class="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label for="book-date" class="block text-xs font-semibold text-gray-700 mb-1.5">Tanggal Kunjungan</label>
                        <input id="book-date" type="date" required
                            class="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    </div>
                    <div>
                        <label class="block text-xs font-semibold text-gray-700 mb-1.5">Jam Kedatangan</label>
                        <div class="flex flex-wrap gap-1.5">
                            <button type="button" data-time="10:00" class="slot-pill px-3 py-2 rounded-xl border border-primary-500 bg-primary-500 text-xs font-semibold text-white">10:00</button>
                            <button type="button" data-time="13:00" class="slot-pill px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600">13:00</button>
                            <button type="button" data-time="15:30" class="slot-pill px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600">15:30</button>
                            <button type="button" data-time="18:00" class="slot-pill px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600">18:00</button>
                        </div>
                    </div>
                </div>

                <div class="grid sm:grid-cols-2 gap-4">
                    <div>
                        <label for="book-name" class="block text-xs font-semibold text-gray-700 mb-1.5">Nama Lengkap</label>
                        <input id="book-name" type="text" required minlength="2" value="{{ $memberSession['full_name'] ?? '' }}" placeholder="Contoh: Rina Putri"
                            class="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    </div>
                    <div>
                        <label for="book-contact" class="block text-xs font-semibold text-gray-700 mb-1.5">No. WhatsApp / Email</label>
                        <input id="book-contact" type="text" required minlength="5" placeholder="0812xxxx atau email"
                            class="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    </div>
                </div>

                <div>
                    <label for="book-notes" class="block text-xs font-semibold text-gray-700 mb-1.5">Catatan Khusus (Opsional)</label>
                    <input id="book-notes" type="text" placeholder="Contoh: Tekanan pijat sedang, fokus area bahu"
                        class="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                </div>

                <div id="book-error" class="hidden p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"></div>

                <button id="book-submit-btn" type="submit"
                    class="w-full py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white text-sm font-bold shadow-lg transition">
                    Konfirmasi Reservasi Spa
                </button>
            </form>

            <div id="book-success" class="hidden text-center py-6 space-y-4">
                <div class="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>
                    </svg>
                </div>
                <div>
                    <span id="res-code" class="inline-block px-3 py-1 rounded-full bg-primary-100 text-xs font-bold text-primary-800">SPA-0000</span>
                    <h4 class="font-display text-3xl font-bold text-gray-900 mt-2">Reservasi Dicatat!</h4>
                    <p class="text-xs text-gray-500 mt-1">Status awal: <strong class="text-amber-700">Pending</strong> • Tim resepsionis akan mengonfirmasi jadwal Anda.</p>
                </div>
                <div class="rounded-2xl bg-[#fafbea] border border-primary-200 p-4 text-left text-xs space-y-2">
                    <div class="flex justify-between"><span class="text-gray-500">Layanan</span><strong id="res-summary-service" class="text-gray-900"></strong></div>
                    <div class="flex justify-between"><span class="text-gray-500">Terapis</span><strong id="res-summary-therapist" class="text-gray-900"></strong></div>
                    <div class="flex justify-between"><span class="text-gray-500">Jadwal</span><strong id="res-summary-schedule" class="text-gray-900"></strong></div>
                    <div class="flex justify-between"><span class="text-gray-500">Tamu</span><strong id="res-summary-guest" class="text-gray-900"></strong></div>
                </div>
                <button id="book-reset-btn" type="button" class="px-6 py-2.5 rounded-xl border border-primary-400 text-primary-700 text-xs font-semibold hover:bg-primary-50 transition">
                    Buat Reservasi Lainnya
                </button>
            </div>
        </div>
    </div>

    <!-- MODAL 3: SANCTUARY GALLERY LIGHTBOX -->
    <div id="gallery-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
        <div class="fixed inset-0 bg-black/80 backdrop-blur-sm" data-close-modal="gallery-modal"></div>
        <div class="relative z-10 w-full max-w-3xl rounded-3xl bg-white overflow-hidden shadow-2xl">
            <button type="button" data-close-modal="gallery-modal" aria-label="Tutup Galeri"
                class="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-gray-800 hover:bg-white flex items-center justify-center shadow transition">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/>
                </svg>
            </button>

            <div class="relative h-72 sm:h-[440px] bg-gray-900">
                <img id="gal-img" src="/assets/company-profile/hero-spa.jpg" alt="Galeri The Infinity Spa" class="w-full h-full object-cover">
                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-5 flex items-end justify-between gap-4">
                    <div>
                        <p class="text-[11px] uppercase tracking-widest text-primary-300 font-semibold">Galeri The Infinity Spa</p>
                        <p id="gal-caption" class="font-display text-2xl font-bold text-white">The Infinity Family Massage &amp; Reflexology</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <button type="button" id="gal-prev" aria-label="Sebelumnya" class="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center transition">←</button>
                        <button type="button" id="gal-next" aria-label="Berikutnya" class="w-9 h-9 rounded-full bg-white/20 hover:bg-white/35 text-white flex items-center justify-center transition">→</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- TOAST NOTIFICATION -->
    <div id="toast-container" class="fixed bottom-5 right-5 z-[60] space-y-2 max-w-xs w-full pointer-events-none"></div>

    @php
        $bootPayload = [
            'memberSession' => $memberSession,
            'spaCategories' => $spaCategories,
            'spaServices'   => $spaServices,
            'spaTherapists' => $spaTherapists,
        ];
    @endphp
    <!-- Safe Boot Payload from Laravel -->
    <script id="company-profile-boot" type="application/json">@json($bootPayload)</script>
    <script src="https://unpkg.com/aos@2.3.4/dist/aos.js"></script>
    <script src="/assets/company-profile/company-profile.js?v=12"></script>
</body>
</html>
