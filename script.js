// ==================== STATE MANAGEMENT ====================
let currentScene = 0;
let isMusicPlaying = false;
let isTransitioning = false;

// Welcome Message
const welcomeMsg = `Happy birthday yah pacar aku. btw i still can’t quite believe i get to call you mine — like, out of everyone in the world, it’s you. Bit unreal, yeah? But i wouldn’t have it any other way. Honestly, being with you just makes everything feel lighter and better. Even on my worst days, you somehow manage to make things okay again, and that means more to me than i probably say. you’re not just my girlfriend, you’re my safe place, my comfort, and my favourite person all in one.

i hope today treats you as gently and beautifully as you deserve. Go on, enjoy your day properly — eat loads, smile loads, and let yourself feel how loved you actually are (especially by me, obviously). and yeah, i know i don’t always say things perfectly, but i really do love you — more than you realise, more than i can explain properly. so here’s to you, my favourite girl. Happy birthday, love 🤍`;
// Letter Content
const letterParagraphs = [
  `happy birthday, my love. honestly, dari sejak kita ketemu di high school, hidup aku berubah pelan-pelan jadi lebih hangat. i still remember how i used to sit at the back, then suddenly moved to the front with silly excuses like “mau fokus” or “minta diajarin”. padahal cuma mau deket sama kamu. and now when i think about it, it was the beginning of something i never knew would mean this much to me.`,

  `aku juga nggak akan pernah lupa momen kita pulang sekolah bareng. duduk di atas motor yang sama, jalan tanpa tujuan, ngobrol random, kadang ketawa, kadang cuma diem. tapi anehnya, it never felt empty. it felt right. even waktu kita piket bareng yang harusnya capek, malah jadi hal yang aku tunggu. dari hal-hal kecil itu, aku sadar kalau kebahagiaan aku ternyata sesederhana bisa ada di dekat kamu.`,

  `and somewhere along the way, i fell for you. quietly, deeply, and completely. kamu bukan cuma cantik, tapi juga punya hati yang hangat, cara yang tulus dalam peduli, dan cara sederhana yang bikin aku ngerasa “pulang”. you make my world feel softer and more meaningful, and i’m so grateful i get to love you and be loved by you.`,

  `di ulang tahun kamu ini, aku cuma berharap kamu selalu bahagia, selalu dikelilingi hal-hal baik, dan selalu ngerasa dicintai. because you truly deserve that. and no matter what happens, aku akan tetap di sini. orang yang sama yang dulu nyari alasan buat deket sama kamu, dan sekarang masih milih kamu, every single day. happy birthday, sayang. and… sorry ya kalau ini jadi curhat panjang. but then again, when it comes to you, my heart always has too much to say.`
];

// Photo URLs (Replace dengan foto Anda)
const photoUrls = [
  'alexandra1.jpeg',
  'al3.jpeg',
  'al4.jpeg',
  'al5.jpeg',
  'al6.jpeg',
  'al7.jpeg',
  'al8.jpeg',
  'al9.jpeg',
  'al11.jpeg',
  'al12.jpeg',
  'al13.jpeg',
  'al14.jpeg',
  'al15.jpeg',
  'al16.jpeg',
  'al17.jpeg',
  'al18.jpeg',
  'al19.jpeg',
  'al20.jpeg',
  'al21.jpeg',
  'al22.jpeg',
  'al23.jpeg',
  'al24.jpeg',
  'al25.jpeg',
  'al26.jpeg',
  'al27.jpeg',
  'al28.jpeg',
  'al29.jpeg',
  'al30.jpeg',
  'al31.jpeg',
  'al32.jpeg',
  'al33.jpeg',
  'al34.jpeg',
  'al35.jpeg',

];


// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧁 Cinnamoroll Birthday Website Loading... 💖');
    
    initStarfield();
    initParticles();
    initFloatingElements();
    initGiftBox();
    initControls();
    initNavigation();
    initGallery();
    initKeyboardNavigation();
    
    // Create floating hearts and sparkles
    createFloatingHearts(document.getElementById('floatingHearts0'));
    createFloatingSparkles(document.getElementById('floatingSparkles0'));
    
    console.log('✨ Website Ready! Welcome to the magic! 🎉');
});

// ==================== STARFIELD ====================
function initStarfield() {
    const canvas = document.getElementById('starCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = [];
    const starCount = 100;

    // Create stars
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.6 + 0.2,
            twinkleSpeed: Math.random() * 0.02 + 0.01,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        stars.forEach(function(star) {
            star.opacity += Math.sin(Date.now() * star.twinkleSpeed * 0.001) * 0.005;
            star.opacity = Math.max(0.1, Math.min(0.9, star.opacity));

            star.x += star.vx;
            star.y += star.vy;

            if (star.x < 0) star.x = canvas.width;
            if (star.x > canvas.width) star.x = 0;
            if (star.y < 0) star.y = canvas.height;
            if (star.y > canvas.height) star.y = 0;

            ctx.fillStyle = 'rgba(255, 255, 255, ' + star.opacity + ')';
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();

            // Glow
            ctx.strokeStyle = 'rgba(255, 255, 255, ' + (star.opacity * 0.4) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius + 2, 0, Math.PI * 2);
            ctx.stroke();
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ==================== PARTICLES ====================
function initParticles() {
    const field = document.getElementById('particleField');
    if (!field) return;

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 5 + 2;
        const colors = ['#FFD6E8', '#E6D6FF', '#BFE9FF', '#AEE2FF'];
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.bottom = '-10px';
        particle.style.opacity = Math.random() * 0.6 + 0.3;
        particle.style.animationDuration = (6 + Math.random() * 4) + 's';

        field.appendChild(particle);

        setTimeout(function() {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 10000);
    }

    setInterval(createParticle, 600);
}

// ==================== FLOATING ELEMENTS ====================
function initFloatingElements() {
    const bg = document.getElementById('floatingBg');
    if (!bg) return;

    function createFloatingItem() {
        const items = ['☁️', '✨', '💕', '🌟', '💖'];
        const item = document.createElement('div');
        item.classList.add('float-item');
        item.textContent = items[Math.floor(Math.random() * items.length)];
        item.style.left = Math.random() * 100 + '%';
        item.style.top = Math.random() * 100 + '%';
        item.style.animationDuration = (20 + Math.random() * 10) + 's';

        bg.appendChild(item);

        setTimeout(function() {
            if (item.parentNode) {
                item.remove();
            }
        }, 14000);
    }

    setInterval(createFloatingItem, 1500);
}

// ==================== GIFT BOX ====================
function initGiftBox() {
    const giftBox = document.getElementById('giftBox');
    if (!giftBox) return;

    giftBox.addEventListener('click', function() {
        if (giftBox.classList.contains('opened')) return;

        giftBox.classList.add('opened');

        // Effects
        createConfetti(document.getElementById('confetti1'));
        createFloatingHearts(document.getElementById('floatingHearts0'));
        createFloatingSparkles(document.getElementById('floatingSparkles0'));

        // Go to next scene
        setTimeout(function() {
            nextScene();
        }, 1000);
    });
}

// ==================== CONTROLS ====================
function initControls() {
    const musicBtn = document.getElementById('musicBtn');
    const replayBtn = document.getElementById('replayBtn');
    const bgMusic = document.getElementById('bgMusic');

    if (musicBtn && bgMusic) {
        musicBtn.addEventListener('click', function() {
            if (isMusicPlaying) {
                bgMusic.pause();
                isMusicPlaying = false;
                musicBtn.textContent = '🔇';
            } else {
                bgMusic.play().catch(function(e) {
                    console.log('Music playback failed:', e);
                });
                isMusicPlaying = true;
                musicBtn.textContent = '🔊';
            }
        });
    }

    if (replayBtn) {
        replayBtn.addEventListener('click', function() {
            location.reload();
        });
    }
}

// ==================== NAVIGATION ====================
function initNavigation() {
    const dots = document.querySelectorAll('.dot');
    dots.forEach(function(dot, index) {
        dot.addEventListener('click', function() {
            goToScene(index);
        });
    });
}

// ==================== KEYBOARD NAVIGATION ====================
function initKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            previousScene();
        }
        if (e.key === 'ArrowRight') {
            nextScene();
        }
    });
}

// ==================== SCENE MANAGEMENT ====================
function showScene(index) {
    if (isTransitioning || index < 0 || index > 3) return;

    isTransitioning = true;

    // Hide all scenes
    const scenes = document.querySelectorAll('.scene');
    scenes.forEach(function(scene) {
        scene.classList.remove('active');
    });

    // Show scene
    const scene = document.getElementById('scene' + index);
    if (scene) {
        scene.classList.add('active');
    }

    currentScene = index;

    // Update navigation dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach(function(dot, i) {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });

    // Scene-specific logic
    if (index === 1) {
        setTimeout(function() {
            startWelcomeTyping();
            createFloatingHearts(document.querySelector('.hearts-display'));
        }, 300);
    } else if (index === 2) {
        setTimeout(function() {
            startLetterTyping();
            createConfetti(document.getElementById('confetti2'));
            createBalloons(document.getElementById('balloonsBox'));
            createSparkles(document.getElementById('sparklesBox'));
        }, 300);
    } else if (index === 3) {
        setTimeout(function() {
            createSparkles(document.querySelector('.gallery-sparkles'));
        }, 300);
    }

    setTimeout(function() {
        isTransitioning = false;
    }, 1000);
}

// ==================== NAVIGATION FUNCTIONS ====================
function nextScene() {
    if (currentScene < 3) {
        showScene(currentScene + 1);
        console.log('📄 Next Page: Scene ' + (currentScene + 1));
    } else {
        console.log('✨ You have reached the end! Enjoy the memories!');
    }
}

function previousScene() {
    if (currentScene > 0) {
        showScene(currentScene - 1);
        console.log('📄 Previous Page: Scene ' + (currentScene - 1));
    }
}

function goToScene(index) {
    showScene(index);
    console.log('📄 Jump to Scene ' + index);
}

// ==================== TYPING EFFECT ====================
function startWelcomeTyping() {
    const element = document.getElementById('welcomeMessage');
    if (!element) return;

    element.textContent = '';
    let index = 0;

    function type() {
        if (index < welcomeMsg.length) {
            element.textContent += welcomeMsg[index];
            index++;
            setTimeout(type, 30);
        }
    }

    type();
}

function startLetterTyping() {
    const paras = [
        document.getElementById('letterPara1'),
        document.getElementById('letterPara2'),
        document.getElementById('letterPara3'),
        document.getElementById('letterPara4')
    ];

    paras.forEach(function(para, paraIndex) {
        if (!para) return;

        setTimeout(function() {
            para.textContent = '';
            let charIndex = 0;
            const text = letterParagraphs[paraIndex];

            function typeChar() {
                if (charIndex < text.length) {
                    para.textContent += text[charIndex];
                    charIndex++;
                    setTimeout(typeChar, 25);
                }
            }

            typeChar();
        }, paraIndex * 200);
    });
}

// ==================== EFFECTS ====================
function createFloatingHearts(container) {
    if (!container) return;

    container.innerHTML = '';

    for (let i = 0; i < 3; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.textContent = '💕';
        heart.style.animationDelay = (i * 0.5) + 's';
        container.appendChild(heart);
    }
}

function createFloatingSparkles(container) {
    if (!container) return;

    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
        sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 200 + 'px');
        sparkle.style.animationDuration = (2 + Math.random()) + 's';
        sparkle.style.animationDelay = (i * 0.1) + 's';

        container.appendChild(sparkle);

        setTimeout(function() {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 3000);
    }
}

function createConfetti(container) {
    if (!container) return;

    container.innerHTML = '';
    const colors = ['#FFD6E8', '#E6D6FF', '#BFE9FF', '#AEE2FF'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (3 + Math.random() * 2) + 's';
        confetti.style.animationDelay = (Math.random() * 0.5) + 's';

        container.appendChild(confetti);
    }
}

function createBalloons(container) {
    if (!container) return;

    container.innerHTML = '';
    const colors = ['#FFD6E8', '#E6D6FF', '#BFE9FF', '#AEE2FF', '#FFE6F0'];

    for (let i = 0; i < 12; i++) {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.style.background = colors[Math.floor(Math.random() * colors.length)];
        balloon.style.left = Math.random() * 100 + '%';
        balloon.style.animationDuration = (7 + Math.random() * 3) + 's';
        balloon.style.animationDelay = (Math.random() * 1.5) + 's';

        container.appendChild(balloon);
    }
}

function createSparkles(container) {
    if (!container) return;

    for (let i = 0; i < 50; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 300 + 'px');
        sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 300 + 'px');
        sparkle.style.animationDuration = (2 + Math.random()) + 's';
        sparkle.style.animationDelay = (Math.random() * 0.5) + 's';

        container.appendChild(sparkle);

        setTimeout(function() {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 3000);
    }
}

// ==================== GALLERY ====================
function initGallery() {
    const gallery = document.getElementById('galleryHeart');
    if (!gallery) return;

    gallery.innerHTML = '';

    photoUrls.forEach(function(url, index) {
        const photoItem = document.createElement('div');
        photoItem.classList.add('photo-item');

        const img = document.createElement('img');
        img.src = url;
        img.alt = 'Memory ' + (index + 1);
        img.onerror = function() {
            this.src = 'https://via.placeholder.com/125?text=Photo&bg=FFD6E8';
        };

        photoItem.appendChild(img);
        gallery.appendChild(photoItem);

        // Hover effect
        photoItem.addEventListener('mouseenter', function() {
            createPhotoSparkles(photoItem);
        });
    });
}

function createPhotoSparkles(photoElement) {
    const rect = photoElement.getBoundingClientRect();
    const container = document.querySelector('.gallery-sparkles');

    if (!container) return;

    for (let i = 0; i < 12; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = (rect.left + rect.width / 2) + 'px';
        sparkle.style.top = (rect.top + rect.height / 2) + 'px';
        sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
        sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 200 + 'px');
        sparkle.style.animationDuration = '1.5s';

        container.appendChild(sparkle);

        setTimeout(function() {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 1500);
    }
}

// ==================== SMOOTH SCROLL ====================
window.addEventListener('scroll', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== ERROR HANDLING ====================
window.addEventListener('error', function(e) {
    console.warn('Error:', e.error);
});

// ==================== CONSOLE MESSAGES ====================
console.log('%c🧁 Cinnamoroll Birthday Website', 'font-size: 20px; color: #FFB6D9; font-weight: bold;');
console.log('%c✨ Made with love 💖', 'font-size: 14px; color: #E6D6FF;');
console.log('%c📄 Navigation:', 'font-size: 14px; color: #FFB6D9; font-weight: bold;');
console.log('%cUse Arrow Keys (Left/Right) to navigate\nClick buttons to move between scenes\nClick dots at bottom to jump to any scene', 'font-size: 12px; color: #666;');

// ==================== BUTTON HOVER SPARKLES ====================
document.addEventListener('DOMContentLoaded', function() {
    const navBtns = document.querySelectorAll('.nav-btn');
    
    navBtns.forEach(function(btn) {
        btn.addEventListener('mouseenter', function() {
            // Create small sparkles on button hover
            for (let i = 0; i < 5; i++) {
                const sparkle = document.createElement('div');
                sparkle.classList.add('sparkle');
                
                const rect = btn.getBoundingClientRect();
                sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
                sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
                sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 100 + 'px');
                sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 100 + 'px');
                sparkle.style.animationDuration = '1s';
                sparkle.style.width = '5px';
                sparkle.style.height = '5px';
                
                document.body.appendChild(sparkle);
                
                setTimeout(function() {
                    if (sparkle.parentNode) {
                        sparkle.remove();
                    }
                }, 1000);
            }
        });
    });
});