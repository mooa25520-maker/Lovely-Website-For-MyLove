document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    const music = document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = document.getElementById('musicIcon');
    let isPlaying = false;

    const updateIcon = (play) => {
        if (!musicIcon) return;
        musicIcon.innerHTML = play
            ? `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
             d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />`
            : `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
             d="M9 19V6l12-3v13" />`;
    };

    // شغل الصوت بعد أول كليك في الصفحة
    document.body.addEventListener('click', () => {
        if (!isPlaying) {
            music.play();
            updateIcon(true);
            isPlaying = true;
        }
    }, { once: true });

    // زرار التحكم
    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isPlaying) {
            music.pause();
            updateIcon(false);
        } else {
            music.play();
            updateIcon(true);
        }
        isPlaying = !isPlaying;
    });


    // 3. Floating Hearts
    const heartContainer = document.getElementById('heart-container');
    if (heartContainer) {
        const createHeart = () => {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="#e11d48"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
            heart.style.left = Math.random() * 100 + '%';
            const duration = Math.random() * 10 + 5;
            heart.style.animationDuration = duration + 's';
            heart.style.opacity = Math.random() * 0.5 + 0.1;
            heartContainer.appendChild(heart);
            setTimeout(() => heart.remove(), duration * 1000);
        };
        setInterval(createHeart, 1000);
    }

    // 4. Dynamic Gallery
 
});
