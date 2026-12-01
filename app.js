(function () {
    'use strict';

    const BASE_URL = 'https://calcca-dev-ed.develop.my.salesforce-sites.com/opt';
    const STORAGE_KEY_LANG = 'uce_public_sites_lang';

    const ENERGY_PRODUCTS = [
        {
            id: 'eco-glow',
            name: 'Eco Glow',
            tier: 'Standard Clean',
            color: '#2A8BF2',
            description:
                'Our foundational clean energy service delivering reliable, lower-emission electricity at competitive rates.'
        },
        {
            id: 'eco-glow-60',
            name: 'Eco Glow 60% Renewable',
            tier: '60% Renewable',
            color: '#73B9F8',
            description:
                'A balanced clean energy option sourced from 60% certified renewable wind, solar, and geothermal power.'
        },
        {
            id: 'grid-green-100',
            name: 'Grid Green 100% Renewable',
            tier: '100% Renewable',
            color: '#B886F4',
            description:
                'Power your home or business with 100% zero-emission renewable electricity from California and western clean energy.'
        },
        {
            id: 'native-nova-100',
            name: 'Native Nova 100% Local Renewable',
            tier: '100% Local',
            color: '#1DA69A',
            description:
                'Our premier 100% locally sourced renewable energy plan, directly supporting community solar and storage projects.'
        }
    ];

    const PUBLIC_SITES = [
        {
            id: 'opt-customers',
            title: 'Not Sure? Find Your Option',
            pagePath: '',
            description:
                'Answer one quick question and we will guide you to the right energy service form for your account.',
            buttonText: 'Start Guide',
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
        },
        {
            id: 'opt-in',
            title: 'Enroll in Clean Energy',
            pagePath: '/OptInPage',
            description:
                'Current PG&E customer? Join Universal Clean Energy to power your home or business with cleaner electricity.',
            buttonText: 'Enroll Now',
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>`
        },
        {
            id: 'opt-change',
            title: 'Change Your Energy Plan',
            pagePath: '/OptChangePage',
            description:
                'Already a Universal Clean Energy customer? Upgrade or switch your current renewable energy plan.',
            buttonText: 'Change Plan',
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>`
        },
        {
            id: 'opt-out',
            title: 'Return to PG&E Service',
            pagePath: '/OptOutPage',
            description:
                'Current Universal Clean Energy customer? Submit a request to opt out and return to PG&E generation service.',
            buttonText: 'Opt Out',
            icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`
        }
    ];

    let currentLang = localStorage.getItem(STORAGE_KEY_LANG) || 'en';
    let activePopupUrl = '';

    const productsGrid = document.getElementById('productsGrid');
    const sitesGrid = document.getElementById('sitesGrid');
    const languageSelect = document.getElementById('languageSelect');
    const currentYearEl = document.getElementById('currentYear');
    const siteModal = document.getElementById('siteModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalExternalBtn = document.getElementById('modalExternalBtn');
    const modalLoader = document.getElementById('modalLoader');
    const siteIframe = document.getElementById('siteIframe');
    const heroQuickGuideBtn = document.getElementById('heroQuickGuideBtn');
    const bannerEnrollBtn = document.getElementById('bannerEnrollBtn');

    function buildSiteUrl(site) {
        const langParam = currentLang ? `?language=${encodeURIComponent(currentLang)}` : '';
        return `${BASE_URL}${site.pagePath}${langParam}`;
    }

    function openSitePopup(site) {
        const url = buildSiteUrl(site);
        activePopupUrl = url;
        modalTitle.textContent = site.title;
        modalLoader.classList.remove('hidden');
        siteIframe.src = url;
        siteModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        modalCloseBtn.focus();
    }

    function closeSitePopup() {
        siteModal.classList.add('hidden');
        siteIframe.src = 'about:blank';
        activePopupUrl = '';
        document.body.style.overflow = '';
    }

    function openCenteredWindow(url, title) {
        const width = 960;
        const height = 780;
        const left = Math.max(0, Math.round((window.screen.width - width) / 2));
        const top = Math.max(0, Math.round((window.screen.height - height) / 2));
        window.open(
            url,
            title || 'UniversalCleanEnergy',
            `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
        );
    }

    function attachCard3DTilt(card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    }

    function renderProducts() {
        if (!productsGrid) return;
        productsGrid.innerHTML = '';

        ENERGY_PRODUCTS.forEach((product) => {
            const card = document.createElement('article');
            card.className = 'product-card';
            card.style.setProperty('--product-color', product.color);

            card.innerHTML = `
                <div>
                    <div class="product-header">
                        <span class="product-tier">${product.tier}</span>
                        <span class="product-swatch" aria-hidden="true"></span>
                    </div>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                </div>
            `;

            attachCard3DTilt(card);
            productsGrid.appendChild(card);
        });
    }

    function renderSites() {
        sitesGrid.innerHTML = '';

        PUBLIC_SITES.forEach((site) => {
            const card = document.createElement('article');
            card.className = 'site-card';

            card.innerHTML = `
                <div>
                    <div class="card-top">
                        <div class="card-icon" aria-hidden="true">${site.icon}</div>
                    </div>
                    <h3 class="card-title">${site.title}</h3>
                    <p class="card-desc">${site.description}</p>
                </div>
                <div class="card-actions">
                    <button type="button" class="btn btn-primary open-site-btn" data-site-id="${site.id}">
                        ${site.buttonText}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </div>
            `;

            attachCard3DTilt(card);
            sitesGrid.appendChild(card);
        });

        sitesGrid.querySelectorAll('.open-site-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const siteId = btn.getAttribute('data-site-id');
                const site = PUBLIC_SITES.find((s) => s.id === siteId);
                if (site) {
                    openSitePopup(site);
                }
            });
        });
    }

    /* ======================================================================
       3D Clean Energy Particle & Energy Grid Canvas Animation
       ====================================================================== */
    function initCleanEnergy3DCanvas() {
        const canvas = document.getElementById('cleanEnergyCanvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let mouseX = 0;
        let mouseY = 0;
        let angleY = 0;
        const nodes = [];
        const NODE_COUNT = 58;

        function resize() {
            const rect = canvas.parentElement.getBoundingClientRect();
            width = canvas.width = rect.width;
            height = canvas.height = rect.height;
        }

        // Create 3D nodes distributed in space
        for (let i = 0; i < NODE_COUNT; i++) {
            nodes.push({
                x: (Math.random() - 0.5) * 900,
                y: (Math.random() - 0.5) * 420,
                z: (Math.random() - 0.5) * 600,
                radius: Math.random() * 2.2 + 1.4,
                vy: (Math.random() - 0.5) * 0.25,
                glow: i % 3 === 0 ? '#34D399' : '#7DD3FC'
            });
        }

        canvas.parentElement.addEventListener('mousemove', (e) => {
            const rect = canvas.parentElement.getBoundingClientRect();
            mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.4;
            mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.25;
        });

        function project(node, rotY, rotX) {
            const cosY = Math.cos(rotY);
            const sinY = Math.sin(rotY);
            const x1 = node.x * cosY - node.z * sinY;
            const z1 = node.z * cosY + node.x * sinY;

            const cosX = Math.cos(rotX);
            const sinX = Math.sin(rotX);
            const y2 = node.y * cosX - z1 * sinX;
            const z2 = z1 * cosX + node.y * sinX;

            const fov = 520;
            const scale = fov / (fov + z2 + 340);
            return {
                sx: width * 0.52 + x1 * scale,
                sy: height * 0.48 + y2 * scale,
                scale,
                z: z2
            };
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            angleY += 0.0022;
            const rotY = angleY + mouseX;
            const rotX = mouseY;

            const projected = nodes.map((n) => {
                n.y += n.vy;
                if (n.y > 210 || n.y < -210) n.vy *= -1;
                return { node: n, p: project(n, rotY, rotX) };
            });

            // Draw clean energy network connections
            for (let i = 0; i < projected.length; i++) {
                for (let j = i + 1; j < projected.length; j++) {
                    const a = projected[i].p;
                    const b = projected[j].p;
                    const dx = a.sx - b.sx;
                    const dy = a.sy - b.sy;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 135) {
                        const alpha = (1 - dist / 135) * 0.28;
                        ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(a.sx, a.sy);
                        ctx.lineTo(b.sx, b.sy);
                        ctx.stroke();
                    }
                }
            }

            // Draw glowing 3D energy particles
            projected.forEach(({ node, p }) => {
                if (p.scale <= 0) return;
                const r = Math.max(1, node.radius * p.scale * 1.4);
                ctx.beginPath();
                ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
                ctx.fillStyle = node.glow;
                ctx.globalAlpha = Math.min(0.9, Math.max(0.2, p.scale));
                ctx.fill();
                ctx.globalAlpha = 1;
            });

            requestAnimationFrame(animate);
        }

        window.addEventListener('resize', resize);
        resize();
        animate();
    }

    /* Animated counter for hero visual stats */
    function animateCounters() {
        document.querySelectorAll('.counter').forEach((el) => {
            const target = parseInt(el.getAttribute('data-target'), 10) || 0;
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 35));
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    el.textContent = target;
                    clearInterval(timer);
                } else {
                    el.textContent = current;
                }
            }, 24);
        });
    }

    // Event Listeners
    languageSelect.value = currentLang;
    languageSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        localStorage.setItem(STORAGE_KEY_LANG, currentLang);
    });

    if (heroQuickGuideBtn) {
        heroQuickGuideBtn.addEventListener('click', () => {
            openSitePopup(PUBLIC_SITES[0]);
        });
    }

    if (bannerEnrollBtn) {
        bannerEnrollBtn.addEventListener('click', () => {
            openSitePopup(PUBLIC_SITES[1]);
        });
    }

    siteIframe.addEventListener('load', () => {
        modalLoader.classList.add('hidden');
    });

    modalCloseBtn.addEventListener('click', closeSitePopup);

    siteModal.addEventListener('click', (e) => {
        if (e.target === siteModal) {
            closeSitePopup();
        }
    });

    modalExternalBtn.addEventListener('click', () => {
        if (activePopupUrl) {
            openCenteredWindow(activePopupUrl, modalTitle.textContent);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !siteModal.classList.contains('hidden')) {
            closeSitePopup();
        }
    });

    if (currentYearEl) {
        currentYearEl.textContent = new Date().getFullYear();
    }

    renderProducts();
    renderSites();
    initCleanEnergy3DCanvas();
    animateCounters();
})();
