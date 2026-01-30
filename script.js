// ==========================================
// Load Components
// ==========================================
async function loadComponent(elementId, componentPath) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
    } catch (error) {
        console.error(`Error loading component ${componentPath}:`, error);
    }
}

// ==========================================
// Main Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
    // Load all components
    await Promise.all([
        loadComponent('navbar-section', 'components/navbar.html'),
        loadComponent('about-section', 'components/about.html'),
        loadComponent('skills-section', 'components/skills.html'),
        loadComponent('portfolio-section', 'components/portfolio.html'),
        loadComponent('contact-section', 'components/contact.html')
    ]);

    // Initialize Logic
    initNavbar();
    initScrollObserver();
    initTilt();
    initGlitchEffect();
});

// ==========================================
// Navbar Active State
// ==========================================
function initNavbar() {
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-pill');

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 300) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ==========================================
// Scroll Reveal Observer
// ==========================================
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }
        });
    }, { threshold: 0.1 });

    const animatedElements = document.querySelectorAll('.bento-box, .project-card, .tech-chip, .contact-cyber');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) scale(0.95)';
        el.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)'; // Bouncy effect
        observer.observe(el);
    });
}

// ==========================================
// Vanilla Tilt Effect (3D Hover)
// ==========================================
function initTilt() {
    const cards = document.querySelectorAll('.avatar-frame, .bento-box');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation deg
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });
}

// ==========================================
// Glitch Text Effect (Random Chars)
// ==========================================
function initGlitchEffect() {
    const glitchTexts = document.querySelectorAll('.glitch-text');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*';

    glitchTexts.forEach(text => {
        const originalText = text.getAttribute('data-text');

        text.addEventListener('mouseover', () => {
            let iterations = 0;
            const interval = setInterval(() => {
                text.innerText = text.innerText.split('')
                    .map((char, index) => {
                        if (index < iterations) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');

                if (iterations >= originalText.length) clearInterval(interval);
                iterations += 1 / 3;
            }, 30);
        });
    });
}
