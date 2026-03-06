// Global Variables
let currentPage = 1;
const totalPages = 8;
const secretCode = "14062025"; //password

// Initialize floating hearts
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['💕', '💗', '💖', '💝', '💓', '❤'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 10) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 15000);
    }, 300);
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    showPage(1);
    initializeAudioPlayer();
});

// Initialize Audio Player Controls
function initializeAudioPlayer() {
    const audio = document.getElementById('audioPlayer');
    const albumArt = document.getElementById('albumArt');
    
    if (audio && albumArt) {
        // Add event listeners for play/pause
        audio.addEventListener('play', () => {
            albumArt.classList.add('playing');
        });
        
        audio.addEventListener('pause', () => {
            albumArt.classList.remove('playing');
        });
        
        audio.addEventListener('ended', () => {
            albumArt.classList.remove('playing');
        });
        
        // Optional: Set initial volume to 70%
        audio.volume = 0.7;
    }
}

// Show specific page
function showPage(pageNumber) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById('page' + pageNumber);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageNumber;
    }
    
    // Pause audio if leaving page 5
    if (pageNumber !== 5) {
        const audio = document.getElementById('audioPlayer');
        if (audio && !audio.paused) {
            audio.pause();
        }
    }
}

// Go to next page
function nextPage() {
    if (currentPage < totalPages) {
        showPage(currentPage + 1);
    }
}

// Check code input
function checkCode() {
    const input = document.getElementById('codeInput');
    const errorMsg = document.getElementById('errorMsg');
    const enteredCode = input.value.trim();
    
    if (enteredCode === secretCode) {
        errorMsg.textContent = '';
        input.value = '';
        nextPage();
    } else {
        errorMsg.textContent = '❌ Gamau Password Salah😠😠😠😠';
        input.value = '';
        
        // Shake animation
        input.style.animation = 'shake 0.5s';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    }
}

// Add shake animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Allow Enter key for code submission
document.addEventListener('DOMContentLoaded', () => {
    const codeInput = document.getElementById('codeInput');
    if (codeInput) {
        codeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkCode();
            }
        });
    }
});

// Show sad message when "No ty" is clicked
function showSadMessage() {
    const confirmTitle = document.querySelector('#page7 .confirm-title');
    const originalText = confirmTitle.textContent;
    
    confirmTitle.textContent = '🥺 Aww... please? I worked really hard on this...';
    confirmTitle.style.color = '#e91e63';
    
    setTimeout(() => {
        confirmTitle.textContent = originalText;
        confirmTitle.style.color = '#333';
    }, 3000);
}

// Restart from beginning
function restart() {
    showPage(1);
    // Reset audio
    const audio = document.getElementById('audioPlayer');
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
}

// Add parallax effect to hearts (disabled on mobile for performance)
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const hearts = document.querySelectorAll('.floating-heart');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        hearts.forEach((heart, index) => {
            const speed = (index % 3 + 1) * 10;
            heart.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
}

// Add click effect to buttons
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
        
        // Add touch feedback for mobile
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
});

// Prevent double-tap zoom on iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Confetti effect on final page
function createConfetti() {
    const colors = ['#e91e63', '#f48fb1', '#f8bbd0', '#ff80ab', '#ff4081'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            
            document.body.appendChild(confetti);
            
            const duration = Math.random() * 3 + 2;
            const rotation = Math.random() * 360;
            
            confetti.animate([
                { 
                    transform: `translateY(0) rotate(0deg)`,
                    opacity: 1
                },
                { 
                    transform: `translateY(100vh) rotate(${rotation}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }, i * 30);
    }
}

// Trigger confetti when reaching final page
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.id === 'page8' && mutation.target.classList.contains('active')) {
            createConfetti();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const page8 = document.getElementById('page8');
    if (page8) {
        observer.observe(page8, { attributes: true, attributeFilter: ['class'] });
    }
});

// Preload images for smooth experience
function preloadImages() {
    const images = [
        'https://i.pinimg.com/originals/8d/6b/3a/8d6b3ae149b0bca278e627db15c0e661.gif',
        'https://i.pinimg.com/originals/8f/87/79/8f877993cbca2f74d369f5bb69b47f5d.gif'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

window.addEventListener('DOMContentLoaded', preloadImages);