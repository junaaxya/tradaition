/*
Enhanced Classifier - Konsep AniMagi
Save as: js/classifier.js
*/

function classifyImage(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Validasi
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
        showNotification('❌ Format file tidak valid! (JPG, PNG)', 'error');
        return;
    }
    if (file.size > 5 * 1024 * 1024) {
        showNotification('❌ Ukuran file terlalu besar! (Max 5MB)', 'error');
        return;
    }

    const resultArea = document.getElementById('classifyResult');
    const content = document.getElementById('classifyContent');
    
    resultArea.classList.add('active');
    
    // Loading state baru
    content.innerHTML = `
        <div style="text-align: center; padding: 30px 20px;">
            <div class="loading-spinner" style="margin: 0 auto;"></div>
            <p style="margin-top: 20px; font-size: 16px; color: var(--text-dark); font-weight: 600;">
                🔄 Menganalisis gambar...
            </p>
        </div>
    `;

    // Preview
    const reader = new FileReader();
    reader.onload = function(event) {
        const preview = document.createElement('div');
        preview.style.cssText = 'text-align: center; margin-bottom: 20px;';
        preview.innerHTML = `
            <img src="${event.target.result}" 
                 style="max-width: 100%; max-height: 300px; border-radius: 6px; border: var(--border-style);"
                 alt="Preview">
        `;
        content.insertBefore(preview, content.firstChild);
    };
    reader.readAsDataURL(file);

    // Simulasi AI
    setTimeout(() => {
        // Ambil region acak dari data
        const regionKeys = Object.keys(regionsData);
        const selected = regionKeys[Math.floor(Math.random() * regionKeys.length)];
        const region = regionsData[selected];
        const confidence = (87 + Math.random() * 11).toFixed(1);

        // HTML Output baru
        content.style.opacity = '0';
        setTimeout(() => {
            content.innerHTML = `
                <div style="border: var(--border-style); border-radius: var(--card-radius); background: var(--card-tan); padding: 25px;">
                    <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 20px; flex-wrap: wrap;">
                        <span style="font-size: 60px;">${region.icon}</span>
                        <div>
                            <h3 style="font-family: var(--font-heading); font-size: 28px; font-weight: 900;">${region.name}</h3>
                            <p style="font-weight: 600;">${region.desc}</p>
                        </div>
                    </div>
                    
                    <div style="background: var(--bg-cream); border: var(--border-style); border-radius: 6px; padding: 15px; margin-bottom: 20px;">
                        <strong style="font-size: 16px;">Confidence Score:</strong>
                        <strong style="font-size: 22px; color: var(--text-dark); float: right;">${confidence}%</strong>
                        <div style="background: var(--card-tan); height: 10px; border-radius: 5px; overflow: hidden; margin-top: 30px; border: 2px solid var(--border-dark);">
                            <div style="background: var(--accent-yellow); height: 100%; width: ${confidence}%; transition: width 1.5s ease;"></div>
                        </div>
                    </div>

                    <p style="font-size: 15px; line-height: 1.7; margin-bottom: 25px;">
                        <strong>Sejarah:</strong> ${region.history}
                    </p>
                    
                    <button class="generate-btn" style="width: 100%; background: var(--accent-brown); color: var(--bg-cream);"
                            onclick="show360Viewer('${region.name}', '${region.model360}')">
                        🔄 Lihat Model 360°
                    </button>
                </div>

                <div style="margin-top: 25px; text-align: center;">
                    <button onclick="document.getElementById('fileInput').click()" 
                            class="cta-button" style="background: var(--bg-cream); border-color: var(--border-dark);">
                        Coba Gambar Lain
                    </button>
                </div>
            `;
            
            content.style.opacity = '1';
            content.style.transition = 'opacity 0.5s';
            
            showNotification('✅ Klasifikasi berhasil!', 'success');
        }, 300);
    }, 2000);
}

// Helper Notifikasi (Gaya Baru)
function showNotification(message, type = 'info') {
    const bgColor = type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff';
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 20px; /* Pindah ke bawah */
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