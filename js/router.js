/*
Enhanced Router - Konsep AniMagi
Save as: js/router.js
*/

// Page templates dengan layout baru
const pages = {
    home: `
        <section class="hero">
            <div class="hero-content">
                <h1>TradAItion.</h1>
                <p>Platform Cerdas Berbasis Deep Learning untuk Klasifikasi dan Generasi Baju Adat Nusantara.</p>
                <button class="cta-button" onclick="navigateTo('classify')">
                    Mulai Klasifikasi →
                </button>
            </div>
            
            <div class="hero-card-container"> <div class="hero-card"> <img src="assets/images/baju/placeholder.jpg" alt="Baju Adat Nusantara" class="hero-card-image">
                    
                    <div class="hero-card-ui-tabs">
                        <div class="ui-tab tab-stars">
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                        </div>
                        <div class="ui-tab tab-arrow">
                            <span>↑</span>
                        </div>
                    </div>

                </div>
            </div>
            </section>

        <section class="section">
            <h2 class="section-title">Fitur Unggulan</h2>
            <div class="feature-grid">
                <div class="feature-card" onclick="navigateTo('classify')">
                    <div class="feature-icon">🔍</div>
                    <h3>Klasifikasi Cerdas</h3>
                    <p>Identifikasi baju adat dari foto menggunakan Deep Learning.</p>
                </div>
                <div class="feature-card" onclick="navigateTo('generate')">
                    <div class="feature-icon">🎨</div>
                    <h3>Generasi Kreatif</h3>
                    <p>Generate desain baju adat baru dengan AI Generative (GANs).</p>
                </div>
                <div class="feature-card" onclick="navigateTo('encyclopedia')">
                    <div class="feature-icon">📚</div>
                    <h3>Ensiklopedia Digital</h3>
                    <p>Pelajari sejarah dan filosofi di balik setiap baju adat.</p>
                </div>
            </div>
        </section>
    `,

    classify: `
        <section class="section">
            <h2 class="section-title">🔍 Klasifikasi Baju Adat</h2>
            <div class="demo-box">
                <h3>AI Image Classification</h3>
                <div class="upload-area" onclick="document.getElementById('fileInput').click()">
                    <div class="upload-icon">📸</div>
                    <p><strong>Klik untuk upload foto baju adat</strong></p>
                    <p>Format: JPG, PNG, JPEG (Max 5MB)</p>
                </div>
                <input type="file" id="fileInput" accept="image/*" onchange="classifyImage(event)" style="display: none;">
                <div class="result-area" id="classifyResult">
                    <h4 style="font-family: var(--font-heading); font-size: 22px; margin-bottom: 15px;">📊 Hasil Klasifikasi:</h4>
                    <div id="classifyContent"></div>
                </div>
            </div>
        </section>
    `,

    generate: `
        <section class="section">
            <h2 class="section-title">🎨 Generate Desain Baju Adat</h2>
            <div class="demo-box">
                <h3>AI Generative Design</h3>
                <div style="display: flex; flex-direction: column; gap: 15px;">
                    <select class="select-region" id="regionSelect">
                        <option value="">🗺️ Pilih Daerah Asal</option>
                        </select>
                    <button class="generate-btn" onclick="generateDesign()">
                        ✨ Generate Desain AI
                    </button>
                </div>
                <div class="result-area" id="generateResult">
                    <h4 style="font-family: var(--font-heading); font-size: 22px; margin-bottom: 15px;">🎨 Hasil Generasi:</h4>
                    <div class="gallery" id="generatedGallery"></div>
                </div>
            </div>
        </section>
    `,

    encyclopedia: `
        <section class="section">
            <h2 class="section-title">📚 Ensiklopedia Baju Adat</h2>
            <p style="text-align: center; max-width: 700px; margin: 0 auto 40px; font-size: 18px;">
                Jelajahi kekayaan budaya Indonesia. Klik kartu untuk mempelajari sejarah dan filosofi di baliknya.
            </p>
            <div class="region-grid" id="regionGrid">
                </div>
        </section>
    `,

    about: `
        <section class="section">
            <div class="about-content">
                <h2>🎭 Tentang TradAItion</h2>
                <p>
                    <strong>TradAItion</strong> adalah platform inovatif yang menggabungkan kecerdasan buatan dengan pelestarian budaya Nusantara. 
                    Kami menggunakan teknologi Deep Learning untuk mengklasifikasi serta menghasilkan desain baju adat.
                </p>
                
                <h3>🚀 Teknologi</h3>
                <div class="tech-stack">
                    <div class="tech-item">
                        <h4>🧠 Deep Learning</h4>
                        <p>CNN & Transfer Learning untuk klasifikasi.</p>
                    </div>
                    <div class="tech-item">
                        <h4>✨ Generative AI</h4>
                        <p>GANs & Diffusion Models untuk desain kreatif.</p>
                    </div>
                </div>

                <h3>🎯 Tujuan Proyek</h3>
                <p>
                    ✅ Melestarikan budaya Nusantara melalui teknologi AI<br>
                    ✅ Memudahkan edukasi tentang baju adat Indonesia<br>
                    ✅ Menginspirasi generasi muda untuk cinta budaya lokal
                </p>
                
                <div style="background: var(--card-tan); padding: 20px; border-radius: 6px; margin-top: 30px; border: var(--border-style); text-align: center;">
                    <h4 style="font-family: var(--font-heading); font-size: 20px; margin-bottom: 10px;">📌 Kategori Lomba</h4>
                    <p style="font-size: 18px; margin: 0;">
                        <strong>Pelestarian dan Konservasi Kebudayaan</strong>
                    </p>
                </div>
            </div>
        </section>
    `
};

// Router functions
function initRouter() {
    const hash = window.location.hash.slice(1) || 'home';
    loadPage(hash);

    window.addEventListener('hashchange', () => {
        const page = window.location.hash.slice(1) || 'home';
        loadPage(page);
    });

    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateTo(page);
            
            const mobileNav = document.getElementById('mobileNav');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            if (mobileNav.classList.contains('active')) {
                mobileNav.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                mobileMenuBtn.textContent = '☰'; // Reset tombol
            }
        });
    });
    
    // Scroll effect untuk header
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

function loadPage(page) {
    const mainContent = document.getElementById('main-content');
    const loading = document.getElementById('loading');
    
    if (loading) loading.classList.add('active');
    
    mainContent.style.opacity = '0';
    mainContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        if (pages[page]) {
            mainContent.innerHTML = pages[page];
            updateActiveNav(page);
            initializePage(page);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            setTimeout(() => {
                mainContent.style.opacity = '1';
                mainContent.style.transform = 'translateY(0)';
            }, 50);
        } else {
            mainContent.innerHTML = pages.home;
            updateActiveNav('home');
            mainContent.style.opacity = '1';
            mainContent.style.transform = 'translateY(0)';
        }
        
        if (loading) loading.classList.remove('active');
    }, 400);
}

function navigateTo(page) {
    window.location.hash = page;
}

function updateActiveNav(page) {
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === page) {
            link.classList.add('active');
        }
    });
}

function initializePage(page) {
    if (page === 'encyclopedia') {
        loadEncyclopedia();
    }
    
    if (page === 'generate') {
        // Isi dropdown <select> secara dinamis
        const select = document.getElementById('regionSelect');
        if (select) {
            Object.entries(regionsData).forEach(([key, region]) => {
                const option = document.createElement('option');
                option.value = key;
                option.textContent = `${region.icon} ${region.name}`;
                select.appendChild(option);
            });
        }
    }
    
    // Animasi stagger untuk kartu
    // == DIUBAH ==: Memilih .hero-card-container, bukan .hero-card
    const animateElements = document.querySelectorAll('.feature-card, .region-card, .tech-item, .hero-card-container');
    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.animation = 'none'; // Hapus animasi lama
        
        setTimeout(() => {
            el.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (!mobileMenuBtn || !mobileNav) return;
    
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isActive = mobileNav.classList.toggle('active');
        mobileMenuBtn.setAttribute('aria-expanded', isActive);
        mobileMenuBtn.textContent = isActive ? '✕' : '☰';
    });
    
    document.addEventListener('click', (e) => {
        if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
            mobileNav.classList.remove('active');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
            mobileMenuBtn.textContent = '☰';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
        mainContent.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    }
});