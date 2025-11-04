/*
Logika 360 Viewer (Sprite Sheet)
Save as: js/viewer360.js
*/

function init360Viewer() {
    const modal = document.getElementById('viewer-modal');
    const closeBtn = document.getElementById('viewer-close');
    const viewerSprite = document.getElementById('viewer-sprite');
    const viewerContainer = document.getElementById('viewer-360');
    
    if (!modal || !closeBtn || !viewerSprite || !viewerContainer) {
        console.error('Elemen 360 Viewer tidak ditemukan!');
        return;
    }

    let isDragging = false;
    let startX = 0;
    let currentFrame = 0;
    const totalFrames = 36; // Asumsi ada 36 frame di sprite sheet Anda

    // Fungsi untuk menampilkan modal
    window.show360Viewer = (title, spriteUrl) => {
        document.getElementById('viewer-title').textContent = title;
        
        // Set sprite sheet
        viewerSprite.style.backgroundImage = `url(${spriteUrl})`;
        
        // Ukuran sprite: 3600% lebar, 100% tinggi (36 frame horizontal)
        viewerSprite.style.backgroundSize = `${totalFrames * 100}% 100%`;
        
        // Reset ke frame 0
        currentFrame = 0;
        updateFrame();
        
        modal.style.display = 'flex';
        modal.style.animation = 'fadeIn 0.3s ease';
    };

    // Fungsi untuk menutup modal
    const closeModal = () => {
        modal.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    };

    closeBtn.onclick = closeModal;
    modal.onclick = (e) => {
        if (e.target === modal) {
            closeModal();
        }
    };

    // Fungsi untuk update frame
    function updateFrame() {
        // Hitung posisi X untuk background
        const framePercentage = (currentFrame % totalFrames) / (totalFrames - 1);
        viewerSprite.style.backgroundPositionX = `${framePercentage * 100}%`;
    }

    // Event Listeners untuk Drag
    const startDrag = (e) => {
        isDragging = true;
        startX = e.pageX || (e.touches ? e.touches[0].pageX : 0);
        viewerContainer.style.cursor = 'grabbing';
    };

    const stopDrag = () => {
        isDragging = false;
        viewerContainer.style.cursor = 'grab';
    };

    const onDrag = (e) => {
        if (!isDragging) return;
        
        e.preventDefault();
        
        const currentX = e.pageX || (e.touches ? e.touches[0].pageX : 0);
        const deltaX = currentX - startX;
        
        // Sensitivitas: ubah frame setiap 10px pergerakan
        const sensitivity = 10; 
        
        if (Math.abs(deltaX) > sensitivity) {
            // Geser ke kanan (deltaX > 0) -> frame berkurang (putar ke kiri)
            // Geser ke kiri (deltaX < 0) -> frame bertambah (putar ke kanan)
            if (deltaX > 0) {
                currentFrame--;
            } else {
                currentFrame++;
            }
            
            // Loop frame
            if (currentFrame < 0) currentFrame = totalFrames - 1;
            if (currentFrame >= totalFrames) currentFrame = 0;
            
            updateFrame();
            startX = currentX; // Reset startX
        }
    };

    // Mouse events
    viewerContainer.addEventListener('mousedown', startDrag);
    document.addEventListener('mouseup', stopDrag);
    document.addEventListener('mousemove', onDrag);

    // Touch events
    viewerContainer.addEventListener('touchstart', startDrag);
    document.addEventListener('touchend', stopDrag);
    document.addEventListener('touchmove', onDrag);
    
    console.log('✅ 360 Viewer Initialized');
}