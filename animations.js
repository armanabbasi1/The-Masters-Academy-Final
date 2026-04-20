// Advanced Hero Section Animations & Interactions

// Scroll Animations for Hero Section
window.addEventListener('scroll', function() {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        
        if (scrollPercent >= 0 && scrollPercent <= 1) {
            // Parallax effect for background orbs
            const bgElements = document.querySelectorAll('.gradient-orb');
            bgElements.forEach(el => {
                el.style.transform = `translate(${scrollPercent * 30}px, ${scrollPercent * 30}px)`;
            });
        }
    }
});

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Button ripple effect with Material Design inspiration
document.querySelectorAll('.btn-primary-gold, .btn-secondary-outline').forEach(button => {
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    
    button.addEventListener('click', function(e) {
        // Only create ripple for actual clicks, not programmatic ones
        if (e.clientX !== 0 && e.clientY !== 0) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple-animation 0.6s ease-out forwards';
            ripple.style.pointerEvents = 'none';
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => ripple.remove(), 600);
        }
    });
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    /* Smooth entrance animations */
    @keyframes slideInLeftStaggered {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .hero-content {
        animation: slideInLeftStaggered 0.8s ease-out;
    }
`;
document.head.appendChild(style);

// Observer for intersection animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe floating cards for animation
document.querySelectorAll('.floating-card').forEach(card => {
    observer.observe(card);
});

// Enhanced stat counter animation
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    const startAnimation = () => {
        statNumbers.forEach(stat => {
            const text = stat.textContent;
            const isNumeric = !isNaN(parseInt(text));
            
            if (isNumeric) {
                const endValue = parseInt(text);
                let currentValue = 0;
                const increment = endValue / 30;
                
                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= endValue) {
                        stat.textContent = text;
                        clearInterval(counter);
                    } else {
                        stat.textContent = Math.floor(currentValue) + (text.includes('%') ? '%' : '+');
                    }
                }, 50);
            }
        });
    };
    
    // Trigger animation when stats are visible
    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startAnimation();
                    observer.unobserve(entry.target);
                }
            });
        });
        observer.observe(statsSection);
    }
}

// Initialize stat animations
animateStats();

// Mouse follow effect for floating cards (optional enhancement)
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.floating-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const distance = Math.sqrt(x * x + y * y);
        if (distance < 200) {
            card.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        }
    });
});
