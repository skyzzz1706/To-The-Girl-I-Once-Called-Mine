document.addEventListener('DOMContentLoaded', () => {
    // 1. DOM Elements
    const pages = document.querySelectorAll('.page');
    const navContainer = document.getElementById('nav');
    const prevBtn = document.getElementById('prev-page-btn');
    const nextBtn = document.getElementById('next-page-btn');
    const heartsContainer = document.getElementById('heartsContainer');
    const musicBtn = document.getElementById('music-toggle-btn');
    const bgMusic = document.getElementById('bg-music');
    const soundWave = document.querySelector('.sound-wave');
    const bottleTrigger = document.getElementById('bottle-trigger');
    const letterOverlay = document.getElementById('letter-overlay');
    const closeLetter = document.getElementById('close-letter');

    let currentPage = 0;

    // 2. Create Floating Hearts Background (Referral Style)
    function createFloatingHeart() {
        if (!heartsContainer) return;
        
        const heart = document.createElement('div');
        heart.className = 'heart-float';
        // Alternate between outline and solid hearts
        heart.textContent = Math.random() > 0.35 ? '♡' : '❤️';
        
        // Randomize style
        heart.style.left = Math.random() * 100 + '%';
        const duration = 4 + Math.random() * 3; // 4s to 7s
        heart.style.animationDuration = duration + 's';
        
        const colors = ['#c4877a', '#f5c5b5', '#e8a090', '#8b4a4a', '#fdf8f3'];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        // Random size
        const fontSize = 0.8 + Math.random() * 1.2; // 0.8rem to 2rem
        heart.style.fontSize = fontSize + 'rem';
        
        heartsContainer.appendChild(heart);
        
        // Cleanup
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Spawning interval
    setInterval(createFloatingHeart, 800);

    // 3. Dynamic Page Navigation Dots Generator
    pages.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'nav-dot' + (index === 0 ? ' active' : '');
        dot.setAttribute('data-page', index);
        dot.addEventListener('click', () => {
            showPage(index);
        });
        navContainer.appendChild(dot);
    });

    const navDots = document.querySelectorAll('.nav-dot');

    // 4. Redirection-style Page Transition
    function showPage(index) {
        if (index < 0 || index >= pages.length) return;
        
        // Remove active class from all pages and dots
        pages.forEach(p => p.classList.remove('active'));
        navDots.forEach(d => d.classList.remove('active'));
        
        // Set active for target index
        pages[index].classList.add('active');
        if (navDots[index]) {
            navDots[index].classList.add('active');
        }
        
        currentPage = index;
        
        // Sync Arrow buttons disable states
        if (prevBtn) prevBtn.disabled = currentPage === 0;
        if (nextBtn) nextBtn.disabled = currentPage === pages.length - 1;
    }

    // 5. Arrow Controls Clicks
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) {
                showPage(currentPage - 1);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentPage < pages.length - 1) {
                showPage(currentPage + 1);
            }
        });
    }

    // 6. Keyboard navigation (Left / Right Arrow Keys)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
            if (currentPage < pages.length - 1) {
                showPage(currentPage + 1);
            }
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
            if (currentPage > 0) {
                showPage(currentPage - 1);
            }
        }
    });

    // 7. Background Audio Volume & Equalizer Wave Toggle
    let isMusicPlaying = false;
    if (bgMusic) {
        bgMusic.volume = 0.3; // Gentle default volume
    }

    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', () => {
            if (isMusicPlaying) {
                bgMusic.pause();
                soundWave.classList.remove('playing');
                isMusicPlaying = false;
            } else {
                bgMusic.play()
                    .then(() => {
                        soundWave.classList.add('playing');
                        isMusicPlaying = true;
                    })
                    .catch(err => {
                        console.log("Autoplay blocked. User gesture required first.", err);
                    });
            }
        });
    }

    // 8. Handwritten Letter overlay triggers
    if (bottleTrigger && letterOverlay) {
        bottleTrigger.addEventListener('click', () => {
            letterOverlay.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeLetter && letterOverlay) {
        closeLetter.addEventListener('click', () => {
            letterOverlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    // Close letter overlay when clicking on background backdrop mask
    if (letterOverlay) {
        letterOverlay.addEventListener('click', (e) => {
            if (e.target === letterOverlay) {
                letterOverlay.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Initialize first page
    showPage(0);
});
