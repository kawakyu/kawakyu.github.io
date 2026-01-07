// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll animation effect
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.route-card, .feature-card, .news-item');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }

    lastScroll = currentScroll;
});

// Simulate real-time operation status updates
const statusMessages = [
    { text: '全線正常運行中', color: '#10b981' },
    { text: '全線正常運行中', color: '#10b981' }
];

let statusIndex = 0;

function updateStatus() {
    const infoBanner = document.querySelector('.info-banner');
    const statusText = document.querySelector('.status-text');

    if (infoBanner && statusText) {
        statusIndex = (statusIndex + 1) % statusMessages.length;
        infoBanner.style.background = statusMessages[statusIndex].color;
        statusText.textContent = statusMessages[statusIndex].text;
    }
}

// Update status every 30 seconds
setInterval(updateStatus, 30000);

// Add hover effect to route map stations
document.addEventListener('DOMContentLoaded', () => {
    const stationDots = document.querySelectorAll('.station-dot');

    stationDots.forEach(dot => {
        dot.style.cursor = 'pointer';
        dot.style.transition = 'all 0.3s ease';

        dot.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.3)';
            this.style.filter = 'drop-shadow(0 0 8px rgba(30, 64, 175, 0.6))';
        });

        dot.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.filter = 'none';
        });
    });
});

// Add active state to navigation
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary-color)';
        }
    });
});