/**
 * APP.JS — Logika Interaktif Portfolio (Vanilla ES6+)
 * Modular, bebas framework berat, dan menerapkan prinsip aksesibilitas.
 */

document.addEventListener('DOMContentLoaded', () => {
    initYear();
    initThemeToggle();
    initMobileMenu();
    initProfileImageFallback();
    renderSkills();
    initProjectsSection();
    renderLabs();
    renderTeaching();
    renderCertificates();
    initCaseStudyModal();
    initCopyEmail();
    initActiveNavObserver();
});

/* ---------------------------------------------------------------------
   UTILITAS: Escape HTML sederhana & ikon SVG inline yang konsisten
   --------------------------------------------------------------------- */
function escapeHtml(text = '') {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getSkillIconSvg(type) {
    const icons = {
        code: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>`,
        smartphone: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><path stroke-linecap="round" d="M11 18h2"/></svg>`,
        globe: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>`,
        layers: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m12 3 9 5-9 5-9-5 9-5Zm0 10 9 5-9 5-9-5"/></svg>`,
    };
    return icons[type] || icons.code;
}

function getAccentClasses(accent) {
    const map = {
        emerald:
            'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
        sky: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25',
        amber: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25',
        indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25',
    };
    return map[accent] || map.emerald;
}

/* Mockup visual ringan berbasis HTML/CSS untuk thumbnail kartu proyek */
function renderProjectThumbnail(project) {
    if (project.thumbnailUrl) {
        return `<img src="${escapeHtml(project.thumbnailUrl)}" alt="Pratinjau ${escapeHtml(project.title)}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />`;
    }

    const mockups = {
        'browser-dashboard': `
            <div class="w-full h-full p-4 flex flex-col justify-between bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800/80 dark:to-slate-900">
                <div class="flex items-center gap-1.5">
                    <span class="w-2 h-2 rounded-full bg-rose-400/80"></span>
                    <span class="w-2 h-2 rounded-full bg-amber-400/80"></span>
                    <span class="w-2 h-2 rounded-full bg-emerald-400/80"></span>
                    <span class="ml-2 h-2 w-24 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                </div>
                <div class="grid grid-cols-3 gap-2 my-3">
                    <div class="h-10 rounded-lg bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-700/60 p-2"><div class="h-1.5 w-8 rounded bg-emerald-500/70 mb-1.5"></div><div class="h-2.5 w-12 rounded bg-slate-300 dark:bg-slate-700"></div></div>
                    <div class="h-10 rounded-lg bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-700/60 p-2"><div class="h-1.5 w-6 rounded bg-sky-500/70 mb-1.5"></div><div class="h-2.5 w-10 rounded bg-slate-300 dark:bg-slate-700"></div></div>
                    <div class="h-10 rounded-lg bg-white/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-700/60 p-2"><div class="h-1.5 w-9 rounded bg-indigo-500/70 mb-1.5"></div><div class="h-2.5 w-11 rounded bg-slate-300 dark:bg-slate-700"></div></div>
                </div>
                <div class="flex items-end gap-1.5 h-10 px-1">
                    <div class="flex-1 h-4 rounded-t bg-emerald-500/35"></div>
                    <div class="flex-1 h-7 rounded-t bg-emerald-500/55"></div>
                    <div class="flex-1 h-5 rounded-t bg-emerald-500/40"></div>
                    <div class="flex-1 h-9 rounded-t bg-emerald-500/80"></div>
                    <div class="flex-1 h-6 rounded-t bg-emerald-500/50"></div>
                </div>
            </div>`,
        'browser-pwa': `
            <div class="w-full h-full p-4 flex items-center justify-center bg-gradient-to-br from-emerald-50 to-slate-200 dark:from-emerald-950/40 dark:to-slate-900">
                <div class="w-40 rounded-2xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-700/70 p-3 shadow-sm">
                    <div class="flex items-center justify-between mb-2">
                        <span class="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">02:45</span>
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    </div>
                    <div class="h-2 w-20 rounded bg-slate-300 dark:bg-slate-700 mb-1.5"></div>
                    <div class="h-1.5 w-28 rounded bg-slate-200 dark:bg-slate-800 mb-3"></div>
                    <div class="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"><div class="h-full w-2/3 bg-emerald-500 rounded-full"></div></div>
                </div>
            </div>`,
        'mobile-app': `
            <div class="w-full h-full p-4 flex items-center justify-center bg-gradient-to-br from-sky-50 to-slate-200 dark:from-sky-950/40 dark:to-slate-900">
                <div class="w-24 h-36 rounded-2xl bg-white dark:bg-slate-950 border-2 border-slate-300 dark:border-slate-700 p-2 flex flex-col justify-between shadow-md">
                    <div class="w-8 h-1 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto"></div>
                    <div class="grid grid-cols-2 gap-1.5 my-2 flex-1">
                        <div class="rounded-md bg-sky-500/20"></div>
                        <div class="rounded-md bg-slate-200 dark:bg-slate-800"></div>
                        <div class="rounded-md bg-slate-200 dark:bg-slate-800"></div>
                        <div class="rounded-md bg-emerald-500/25"></div>
                    </div>
                    <div class="h-4 rounded-md bg-sky-500/80"></div>
                </div>
            </div>`,
        'figma-artboard': `
            <div class="w-full h-full p-4 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-200 dark:from-indigo-950/40 dark:to-slate-900">
                <div class="relative w-48 h-28 border border-dashed border-indigo-400/70 rounded-xl p-2.5 bg-white/60 dark:bg-slate-950/40">
                    <span class="absolute -top-2.5 left-2 px-1.5 rounded bg-indigo-500 text-white font-mono text-[9px]">Frame / Storefront</span>
                    <div class="grid grid-cols-12 gap-2 h-full pt-1">
                        <div class="col-span-5 rounded-lg bg-slate-900/85 dark:bg-slate-800"></div>
                        <div class="col-span-7 flex flex-col justify-center gap-1.5">
                            <div class="h-2.5 w-20 rounded bg-indigo-500/60"></div>
                            <div class="h-1.5 w-24 rounded bg-slate-300 dark:bg-slate-700"></div>
                            <div class="h-1.5 w-16 rounded bg-slate-300 dark:bg-slate-700"></div>
                            <div class="mt-1 h-5 w-16 rounded-md bg-slate-900 dark:bg-emerald-500/80"></div>
                        </div>
                    </div>
                </div>
            </div>`,
        'iot-telemetry': `
            <div class="w-full h-full p-4 flex flex-col justify-center gap-2 bg-gradient-to-br from-emerald-50 to-indigo-100 dark:from-slate-900 dark:to-indigo-950/40 font-mono text-[10px]">
                <div class="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-700">
                    <span class="text-slate-600 dark:text-slate-400">RFID_STATUS</span>
                    <span class="text-emerald-600 dark:text-emerald-400 font-semibold">LOCKED</span>
                </div>
                <div class="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-700">
                    <span class="text-slate-600 dark:text-slate-400">SW420_VIB</span>
                    <span class="text-indigo-600 dark:text-indigo-400 font-semibold">NORMAL</span>
                </div>
                <div class="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-700">
                    <span class="text-slate-600 dark:text-slate-400">TG_BOT</span>
                    <span class="text-emerald-600 dark:text-emerald-400 font-semibold">ONLINE</span>
                </div>
            </div>`,
        'ai-console': `
            <div class="w-full h-full p-4 flex items-center justify-center bg-gradient-to-br from-indigo-50 to-emerald-50 dark:from-indigo-950/40 dark:to-slate-900 font-mono text-[10px]">
                <div class="w-full max-w-[230px] rounded-xl bg-slate-900 text-slate-200 p-3 border border-slate-700 shadow-sm space-y-1.5">
                    <div class="text-emerald-400">$ prompt --format=prd</div>
                    <div class="text-slate-400">&gt; Menyusun alur fitur...</div>
                    <div class="text-indigo-300">&gt; Output JSON siap pakai.</div>
                </div>
            </div>`,
    };

    return mockups[project.mockupType] || mockups['browser-dashboard'];
}

/* ---------------------------------------------------------------------
   1. TAHUN FOOTER OTOMATIS
   --------------------------------------------------------------------- */
function initYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}

/* ---------------------------------------------------------------------
   2. DARK / LIGHT MODE TOGGLE (Persist di localStorage, default: Dark)
   --------------------------------------------------------------------- */
function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
        toggleBtn.setAttribute(
            'aria-label',
            isDark ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'
        );
    });
}

/* ---------------------------------------------------------------------
   3. MENU NAVIGASI MOBILE
   --------------------------------------------------------------------- */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const iconOpen = document.getElementById('iconMenuOpen');
    const iconClose = document.getElementById('iconMenuClose');

    if (!toggleBtn || !mobileMenu) return;

    function setMenuOpen(isOpen) {
        mobileMenu.classList.toggle('hidden', !isOpen);
        iconOpen.classList.toggle('hidden', isOpen);
        iconClose.classList.toggle('hidden', !isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    }

    toggleBtn.addEventListener('click', () => {
        const currentlyHidden = mobileMenu.classList.contains('hidden');
        setMenuOpen(currentlyHidden);
    });

    // Tutup otomatis saat tautan diklik
    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    // Tutup saat menekan Escape atau saat layar kembali ke desktop
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            setMenuOpen(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
            setMenuOpen(false);
        }
    });
}

/* ---------------------------------------------------------------------
   4. FALLBACK FOTO PROFIL (Tampilkan monogram US jika link gagal muat)
   --------------------------------------------------------------------- */
function initProfileImageFallback() {
    const img = document.getElementById('profileImage');
    const fallback = document.getElementById('profileFallback');
    if (!img || !fallback) return;

    const showFallback = () => {
        img.classList.add('hidden');
        fallback.classList.remove('hidden');
        fallback.classList.add('flex');
    };

    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) {
        showFallback();
    }
}

/* ---------------------------------------------------------------------
   5. RENDER TECH STACK & SKILLS (4 Kartu)
   --------------------------------------------------------------------- */
function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    container.innerHTML = PORTFOLIO_DATA.skills
        .map(
            (group) => `
            <article class="bento-card bento-card-interactive p-6 flex flex-col gap-4">
                <div class="w-10 h-10 rounded-xl border flex items-center justify-center ${getAccentClasses(group.accent)}">
                    ${getSkillIconSvg(group.iconType)}
                </div>
                <div>
                    <h3 class="text-base font-bold text-slate-900 dark:text-white">${escapeHtml(group.title)}</h3>
                    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                        ${escapeHtml(group.subtitle)}
                    </p>
                </div>
                <ul class="flex flex-wrap gap-1.5 mt-auto pt-1" aria-label="Teknologi ${escapeHtml(group.title)}">
                    ${group.tools
                    .map(
                        (tool) => `
                        <li class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">
                            ${escapeHtml(tool)}
                        </li>`
                    )
                    .join('')}
                </ul>
            </article>`
        )
        .join('');
}

/* ---------------------------------------------------------------------
   6. FILTER & RENDER FEATURED PROJECTS
   --------------------------------------------------------------------- */
function initProjectsSection() {
    const filtersEl = document.getElementById('projectFilters');
    const gridEl = document.getElementById('projectsGrid');
    if (!filtersEl || !gridEl) return;

    let activeCategory = 'all';

    function renderFilterButtons() {
        filtersEl.innerHTML = PORTFOLIO_DATA.projectCategories
            .map((cat) => {
                const isActive = cat.id === activeCategory;
                const activeClasses =
                    'bg-emerald-600 text-white border-emerald-600 shadow-sm';
                const idleClasses =
                    'bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500/50';
                return `
                    <button
                        type="button"
                        data-filter="${escapeHtml(cat.id)}"
                        aria-pressed="${isActive}"
                        class="px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${isActive ? activeClasses : idleClasses}">
                        ${escapeHtml(cat.label)}
                    </button>`;
            })
            .join('');

        filtersEl.querySelectorAll('button').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeCategory = btn.dataset.filter;
                renderFilterButtons();
                renderProjectCards();
            });
        });
    }

    function renderProjectCards() {
        const filtered =
            activeCategory === 'all'
                ? PORTFOLIO_DATA.projects
                : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

        gridEl.innerHTML = filtered
            .map(
                (project) => `
                <article class="bento-card bento-card-interactive group overflow-hidden flex flex-col">
                    <div class="h-44 border-b border-slate-200 dark:border-slate-800 overflow-hidden">
                        ${renderProjectThumbnail(project)}
                    </div>
                    <div class="p-6 flex-1 flex flex-col gap-4">
                        <div class="flex items-center justify-between gap-2 text-xs font-mono">
                            <span class="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                ${escapeHtml(project.categoryLabel)}
                            </span>
                            <span class="text-slate-500 dark:text-slate-400">${escapeHtml(project.year)}</span>
                        </div>
                        <div>
                            <h3 class="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                ${escapeHtml(project.title)}
                            </h3>
                            <p class="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                                ${escapeHtml(project.summary)}
                            </p>
                        </div>
                        <div class="flex flex-wrap gap-1.5 mt-auto">
                            ${project.techStack
                        .map(
                            (tech) => `
                                <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800/80 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                                    ${escapeHtml(tech)}
                                </span>`
                        )
                        .join('')}
                        </div>
                        <div class="pt-3 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
                            <button
                                type="button"
                                data-open-modal="project"
                                data-item-id="${escapeHtml(project.id)}"
                                class="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded">
                                Detail Studi Kasus
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0-4 4m4-4H3"/>
                                </svg>
                            </button>
                            ${project.repoUrl
                        ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="font-mono text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">Source ↗</a>`
                        : ''
                    }
                        </div>
                    </div>
                </article>`
            )
            .join('');
    }

    renderFilterButtons();
    renderProjectCards();
}

/* ---------------------------------------------------------------------
   7. RENDER LABS & PROTOTYPING (AI & IoT)
   --------------------------------------------------------------------- */
function renderLabs() {
    const container = document.getElementById('labsGrid');
    if (!container) return;

    container.innerHTML = PORTFOLIO_DATA.labs
        .map(
            (lab) => `
            <article class="bento-card bento-card-interactive p-6 flex flex-col gap-4 border-indigo-500/20 dark:border-indigo-500/20">
                <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span class="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25 font-medium">
                        ${escapeHtml(lab.badge)}
                    </span>
                    <span class="text-slate-500 dark:text-slate-400">${escapeHtml(lab.status)}</span>
                </div>
                <div>
                    <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                        ${escapeHtml(lab.title)}
                    </h3>
                    <p class="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                        ${escapeHtml(lab.summary)}
                    </p>
                </div>
                <div class="flex flex-wrap gap-1.5 mt-auto">
                    ${lab.stack
                    .map(
                        (tag) => `
                        <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                            ${escapeHtml(tag)}
                        </span>`
                    )
                    .join('')}
                </div>
                <div class="pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                    <button
                        type="button"
                        data-open-modal="lab"
                        data-item-id="${escapeHtml(lab.id)}"
                        class="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded">
                        Lihat Catatan Eksperimen
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0-4 4m4-4H3"/>
                        </svg>
                    </button>
                </div>
            </article>`
        )
        .join('');
}

/* ---------------------------------------------------------------------
   8. RENDER TEACHING & COMMUNITY EXPERIENCE
   --------------------------------------------------------------------- */
function renderTeaching() {
    const container = document.getElementById('teachingTimeline');
    if (!container) return;

    container.innerHTML = PORTFOLIO_DATA.teaching
        .map(
            (item) => `
            <article class="bento-card bento-card-interactive overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <!-- Slot Foto Kegiatan (Rasio 16:9, mudah diganti URL foto asli) -->
                <a href="${escapeHtml(item.detailUrl)}" target="_blank" rel="noopener noreferrer" class="absolute inset-0 z-10"></a>
                <div class="md:col-span-5 relative min-h-[190px] bg-gradient-to-br from-slate-100 to-emerald-50 dark:from-slate-800/80 dark:to-emerald-950/30 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex items-center justify-center p-6 text-center">
                    ${item.photoUrl
                    ? `<img src="${escapeHtml(item.photoUrl)}" alt="${escapeHtml(item.photoLabel)}" loading="lazy" class="w-full h-full object-cover" />`
                    : `<div>
                                <div class="w-11 h-11 mx-auto mb-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                                        <rect x="3" y="5" width="18" height="14" rx="2"/>
                                        <circle cx="8.5" cy="10" r="1.5"/>
                                        <path stroke-linecap="round" stroke-linejoin="round" d="m21 15-5-5-4 4-2-2-7 7"/>
                                    </svg>
                                </div>
                                <p class="font-mono text-[11px] text-slate-600 dark:text-slate-400">${escapeHtml(item.photoLabel)}</p>
                            </div>`
                }
                </div>

                <!-- Detail Pengalaman -->
                <div class="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                    <div>
                        <div class="flex flex-wrap items-center gap-2.5 mb-2 font-mono text-xs">
                            <span class="text-emerald-600 dark:text-emerald-400 font-semibold">${escapeHtml(item.period)}</span>
                            <span aria-hidden="true" class="text-slate-300 dark:text-slate-700">•</span>
                            <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                ${escapeHtml(item.impact)}
                            </span>
                        </div>
                        <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                            ${escapeHtml(item.institution)}
                        </h3>
                        <p class="text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                            ${escapeHtml(item.role)}
                        </p>
                        <p class="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                            ${escapeHtml(item.summary)}
                        </p>
                    </div>

                    <ul class="flex flex-wrap gap-1.5" aria-label="Materi yang diajarkan">
                        ${item.topics
                    .map(
                        (topic) => `
                            <li class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                                ${escapeHtml(topic)}
                            </li>`
                    )
                    .join('')}
                    </ul>
                </div>
            </article>`
        )
        .join('');
}

/* ---------------------------------------------------------------------
   10. RENDER CERTIFICATES & TRAINING HISTORY
   --------------------------------------------------------------------- */
function renderCertificates() {
    const container = document.getElementById('certificatesTimeline');
    if (!container) return;

    container.innerHTML = PORTFOLIO_DATA.certificates
        .map(
            (item) => `
            <article class="bento-card bento-card-interactive overflow-hidden grid grid-cols-1 md:grid-cols-12">
                <!-- Slot Foto Kegiatan (Rasio 16:9, mudah diganti URL foto asli) -->
                <a href="${escapeHtml(item.detailUrl)}" target="_blank" rel="noopener noreferrer" class="absolute inset-0 z-10"></a>
                <div class="md:col-span-5 relative min-h-[190px] bg-gradient-to-br from-slate-100 to-emerald-50 dark:from-slate-800/80 dark:to-emerald-950/30 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex items-center justify-center p-6 text-center">
                    ${item.photoUrl
                    ? `<img src="${escapeHtml(item.photoUrl)}" alt="${escapeHtml(item.photoLabel)}" loading="lazy" class="w-full h-full object-cover" />`
                    : `<div>
                                <div class="w-11 h-11 mx-auto mb-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">
                                        <rect x="3" y="5" width="18" height="14" rx="2"/>
                                        <circle cx="8.5" cy="10" r="1.5"/>
                                        <path stroke-linecap="round" stroke-linejoin="round" d="m21 15-5-5-4 4-2-2-7 7"/>
                                    </svg>
                                </div>
                                <p class="font-mono text-[11px] text-slate-600 dark:text-slate-400">${escapeHtml(item.photoLabel)}</p>
                            </div>`
                }
                </div>

                <!-- Detail Pengalaman -->
                <div class="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                    <div>
                        <div class="flex flex-wrap items-center gap-2.5 mb-2 font-mono text-xs">
                            <span class="text-emerald-600 dark:text-emerald-400 font-semibold">${escapeHtml(item.period)}</span>
                            <span aria-hidden="true" class="text-slate-300 dark:text-slate-700">•</span>
                            <span class="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                                ${escapeHtml(item.impact)}
                            </span>
                        </div>
                        <h3 class="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                            ${escapeHtml(item.institution)}
                        </h3>
                        <p class="text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                            ${escapeHtml(item.role)}
                        </p>
                        <p class="text-sm text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
                            ${escapeHtml(item.summary)}
                        </p>
                    </div>

                    <ul class="flex flex-wrap gap-1.5" aria-label="Materi yang diajarkan">
                        ${item.topics
                    .map(
                        (topic) => `
                            <li class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/70 font-mono text-[11px] text-slate-700 dark:text-slate-300">
                                ${escapeHtml(topic)}
                            </li>`
                    )
                    .join('')}
                    </ul>
                </div>
            </article>`
        )
        .join('');
}

/* ---------------------------------------------------------------------
   11. MODAL STUDI KASUS (Aksesibel dengan Keyboard & Focus Return)
   --------------------------------------------------------------------- */
function initCaseStudyModal() {
    const modal = document.getElementById('caseStudyModal');
    const backdrop = document.getElementById('modalBackdrop');
    const closeBtn = document.getElementById('modalCloseBtn');
    const badgeEl = document.getElementById('modalBadge');
    const titleEl = document.getElementById('modalTitle');
    const bodyEl = document.getElementById('modalBody');

    if (!modal || !closeBtn) return;

    let lastFocusedElement = null;

    function openModal(sourceType, itemId, triggerEl) {
        const list = sourceType === 'lab' ? PORTFOLIO_DATA.labs : PORTFOLIO_DATA.projects;
        const item = list.find((entry) => entry.id === itemId);
        if (!item) return;

        lastFocusedElement = triggerEl;

        const isLab = sourceType === 'lab';
        const techList = isLab ? item.stack : item.techStack;
        const badgeText = isLab ? item.badge : `${item.categoryLabel} • ${item.year}`;
        const badgeClasses = isLab
            ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25'
            : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25';

        badgeEl.innerHTML = `<span class="inline-block px-2.5 py-1 rounded-full border font-mono text-[11px] font-semibold ${badgeClasses}">${escapeHtml(badgeText)}</span>`;
        titleEl.textContent = item.title;

        bodyEl.innerHTML = `
            <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                ${escapeHtml(item.summary)}
            </p>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                    <h4 class="font-mono text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400 font-semibold mb-2">Masalah</h4>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(item.problem)}</p>
                </div>
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                    <h4 class="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-semibold mb-2">Solusi / Pendekatan</h4>
                    <p class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">${escapeHtml(item.solution)}</p>
                </div>
            </div>

            <div>
                <h4 class="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2.5">Poin Utama</h4>
                <ul class="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    ${item.highlights
                .map(
                    (point) => `
                        <li class="flex items-start gap-2.5">
                            <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                            <span>${escapeHtml(point)}</span>
                        </li>`
                )
                .join('')}
                </ul>
            </div>

            <div>
                <h4 class="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-2.5">Tech Stack &amp; Komponen</h4>
                <div class="flex flex-wrap gap-1.5">
                    ${techList
                .map(
                    (tech) => `
                        <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-300">
                            ${escapeHtml(tech)}
                        </span>`
                )
                .join('')}
                </div>
            </div>

            <div class="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
                ${item.demoUrl
                ? `<a href="${escapeHtml(item.demoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors">Buka Demo / Pratinjau ↗</a>`
                : ''
            }
                ${item.repoUrl
                ? `<a href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:border-emerald-500/60 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors">Lihat di GitHub</a>`
                : ''
            }
            </div>
        `;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
        closeBtn.focus();
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.classList.remove('overflow-hidden');
        if (lastFocusedElement) {
            lastFocusedElement.focus();
            lastFocusedElement = null;
        }
    }

    // Event delegation agar tombol dari hasil filter tetap berfungsi
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open-modal]');
        if (!trigger) return;
        openModal(trigger.dataset.openModal, trigger.dataset.itemId, trigger);
    });

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

/* ---------------------------------------------------------------------
   12. COPY EMAIL INSTAN + TOAST NOTIFICATION
   --------------------------------------------------------------------- */
function initCopyEmail() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    if (!copyBtn || !toast || !toastMsg) return;

    let toastTimer = null;

    function showToast(message) {
        toastMsg.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2800);
    }

    async function copyText(text) {
        // Gunakan Clipboard API modern; fallback textarea untuk akses file:// lokal
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const tempInput = document.createElement('textarea');
        tempInput.value = text;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'fixed';
        tempInput.style.opacity = '0';
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
    }

    copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email;
        try {
            await copyText(email);
            showToast('Email berhasil disalin ke clipboard!');
        } catch {
            showToast('Gagal menyalin otomatis. Silakan salin manual.');
        }
    });
}

/* ---------------------------------------------------------------------
   13. ACTIVE NAVIGATION INDICATOR (IntersectionObserver)
   --------------------------------------------------------------------- */
function initActiveNavObserver() {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('[data-nav-link]');
    if (!sections.length || !navLinks.length) return;

    const setActiveLink = (id) => {
        navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', isMatch);
            if (isMatch) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        },
        {
            rootMargin: '-35% 0px -55% 0px',
            threshold: 0,
        }
    );

    sections.forEach((section) => observer.observe(section));
}