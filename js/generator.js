/*
Enhanced Generator - Konsep AniMagi
Save as: js/generator.js
*/

function generateDesign() {
    const select = document.getElementById('regionSelect');
    const selectedValue = select.value;
    
    if (!selectedValue) {
        showGeneratorNotification('⚠️ Pilih daerah terlebih dahulu!', 'warning');
        return;
    }

    const resultArea = document.getElementById('generateResult');
    const gallery = document.getElementById('generatedGallery');
    
    resultArea.classList.add('active');
    
    // Loading state baru
    gallery.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 40px 20px;">
            <div class="loading-spinner" style="margin: 0 auto;"></div>
            <p style="margin-top: 20px; font-size: 16px; color: var(--text-dark); font-weight: 600;">
                🎨 Generating desain AI...
            </p>
        </div>
    `;

    // Simulasi AI
    setTimeout(() => {
        const region = regionsData[selectedValue];
        gallery.innerHTML = '';
        
        const styles = [
            { name: 'Modern Fusion', icon: '✨' },
            { name: 'Klasik Otentik', icon: '🏛️' },
            { name: 'Minimalis', icon: '🎨' },
        ];
        
        // HTML Kartu Gallery Baru
        styles.forEach((style, i) => {
            const item = document.createElement('div');
            item.className = 'gallery-item'; // Style dari style.css
            item.style.animation = `slideInUp 0.6s ease ${i * 0.15}s backwards`;
            item.style.padding = '0'; // Hapus padding default
            
            item.innerHTML = `
                <div style="height: 180px; background: var(--card-tan); display: flex; align-items: center; justify-content: center; font-size: 72px; border-bottom: var(--border-style); border-top-left-radius: 6px; border-top-right-radius: 6px;">
                    ${style.icon}
                </div>
                <div style="padding: 15px; text-align: center;">
                    <strong style="font-family: var(--font-heading); font-size: 18px; display: block; margin-bottom: 5px;">
                        ${style.name}
                    </strong>
                    <p style="font-size: 14px; opacity: 0.8; margin-bottom: 15px;">${region.name.split('-')[0]}</p>
                    <button class="cta-button" style="width: 100%; padding: 10px; font-size: 14px; background: var(--accent-brown); color: var(--bg-cream);"
                            onclick="event.stopPropagation(); show360Viewer('${region.name} - ${style.name}', '${region.model360}')">
                        Lihat 360°
                    </button>
                </div>
            `;
            
            gallery.appendChild(item);
        });
        
        showGeneratorNotification('✅ Berhasil generate 3 desain!', 'success');
    }, 2000);
}

// Ensiklopedia (Kartu Baru dengan Gambar)
function loadEncyclopedia() {
    const regionGrid = document.getElementById('regionGrid');
    if (!regionGrid) return;
    
    regionGrid.innerHTML = '';
    
    Object.entries(regionsData).forEach(([key, region], index) => {
        const card = document.createElement('div');
        card.className = 'region-card';
        card.style.animation = `slideInUp 0.6s ease ${index * 0.08}s backwards`;
        
        // HTML Kartu Ensiklopedia Baru
        card.innerHTML = `
            <img src="${region.image}" alt="${region.name}" class="region-card-image" onerror="this.src='assets/images/baju/placeholder.jpg'">
            <div class="region-card-content">
                <h3>${region.name}</h3>
                <p>${region.desc}</p>
                <span class="region-icon">${region.icon}</span>
            </div>
        `;
        
        card.addEventListener('click', () => {
            showRegionDetail(key, region);
        });
        
        regionGrid.appendChild(card);
    });
}

// Modal Detail (Style Baru + Tombol 360)
function showRegionDetail(key, region) {
    const modal = document.createElement('div');
    modal.className = 'viewer-modal'; // Menggunakan style modal 360
    modal.style.display = 'flex';
    modal.style.animation = 'fadeIn 0.3s';
    
    modal.innerHTML = `
        <div class="viewer-content" style="max-width: 800px; max-height: 90vh; overflow-y: auto; margin-top: 5vh; margin-bottom: 5vh;">
            <button class="viewer-close-btn">&times;</button>
            
            <div style="text-align: center; margin-bottom: 25px;">
                <span style="font-size: 80px;">${region.icon}</span>
                <h2 style="font-family: var(--font-heading); font-size: 32px; font-weight: 900; margin-bottom: 10px;">
                    ${region.name}
                </h2>
                <p style="font-size: 18px; font-style: italic; opacity: 0.9;">${region.desc}</p>
            </div>
            
            <div style="background: var(--card-tan); border: var(--border-style); border-radius: 6px; padding: 20px; margin-bottom: 15px;">
                <h3 style="font-family: var(--font-heading); font-size: 22px; margin-bottom: 10px;">📖 Sejarah & Filosofi</h3>
                <p style="font-size: 16px; line-height: 1.8;">
                    ${region.history}
                </p>
            </div>
            
            <div style="background: var(--card-tan); border: var(--border-style); border-radius: 6px; padding: 20px; margin-bottom: 25px;">
                <h3 style="font-family: var(--font-heading); font-size: 22px; margin-bottom: 10px;">🎨 Karakteristik</h3>
                <p style="font-size: 16px; line-height: 1.8;">
                    ${region.characteristics}
                </p>
            </div>
            
            <button class="generate-btn" style="width: 100%; background: var(--accent-brown); color: var(--bg-cream);"
                    onclick="event.stopPropagation(); show360Viewer('${region.name}', '${region.model360}')">
                🔄 Lihat Model 360°
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => modal.remove(), 300);
    };

    modal.querySelector('.viewer-close-btn').onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) {
            closeModal();
        }
    };
}

// Notifikasi (Gaya Baru)
function showGeneratorNotification(message, type = 'info') {
    const bgColor = type === 'success' ? '#28a745' : type === 'warning' ? '#ffc107' : '#007bff';
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--text-dark);
        color: var(--bg-cream);
        padding: 14px 22px;
        border-radius: var(--card-radius);
        border: var(--border-style);
        border-color: ${bgColor};
        box-shadow: 0 5px 0 ${bgColor};
        z-index: 10000;
        font-size: 16px;
        font-weight: 700;
        animation: slideInUp 0.4s ease, fadeOut 0.4s ease 2.6s forwards;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}