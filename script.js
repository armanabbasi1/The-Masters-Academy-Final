// WhatsApp Button
document.getElementById('whatsappBtn').addEventListener('click', function() {
    const myNumber = "923168465437";
    const msg = "Assalam-o-Alaikum! I want to inquire about admissions for Board Exams at The Masters Academy.";
    
    const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`;
    
    window.open(whatsappUrl, '_blank');
});

// Handle all WhatsApp buttons
document.querySelectorAll('.whatsappBtnHero').forEach(button => {
    button.addEventListener('click', function() {
        const myNumber = "923168465437";
        const msg = "Assalam-o-Alaikum! I want to inquire about admissions for Board Exams at The Masters Academy.";
        
        const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`;
        
        window.open(whatsappUrl, '_blank');
    });
});

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navWrapper = document.getElementById('navWrapper');
const navLinks = document.querySelectorAll('.nav-links a');
const whatsappBtn = document.getElementById('whatsappBtn');

// Toggle menu
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navWrapper.classList.toggle('active');
});

// Close menu when link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navWrapper.classList.remove('active');
    });
});

// Close menu when button is clicked
whatsappBtn.addEventListener('click', function() {
    hamburger.classList.remove('active');
    navWrapper.classList.remove('active');
});

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const isClickInsideNav = navWrapper.contains(event.target);
    const isClickInsideHamburger = hamburger.contains(event.target);
    
    if (!isClickInsideNav && !isClickInsideHamburger && navWrapper.classList.contains('active')) {
        hamburger.classList.remove('active');
        navWrapper.classList.remove('active');
    }
});

// Close menu on window resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        hamburger.classList.remove('active');
        navWrapper.classList.remove('active');
    }
});

// FAQ Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        const target = document.querySelector(href);
        if (target) {
            // Add animation class
            target.classList.add('scroll-target-active');
            
            // Smooth scroll with offset for fixed header
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Remove animation class after scroll completes
            setTimeout(() => {
                target.classList.remove('scroll-target-active');
            }, 1500);
        }
    });
});

// Form Submission Handler
document.addEventListener('DOMContentLoaded', function() {
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const selectedClass = this.querySelector('select').value;
            const message = this.querySelector('textarea').value;

            // Create WhatsApp message
            const whatsappMessage = `Hi! I'm interested in joining The Masters Academy.\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nClass: ${selectedClass}\nMessage: ${message}`;
            
            const phoneNumber = "923168465437";
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

            // Open WhatsApp
            window.open(whatsappUrl, '_blank');

            // Reset form with animation
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '✓ Thank You!';
            submitBtn.style.background = '#d4af37';
            
            setTimeout(() => {
                this.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
            }, 2000);
        });
    }
});

// Active nav link highlighting on scroll
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY + 100;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.style.color = '#ffffff';
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.borderColor = '#d4af37';
                    link.style.color = '#d4af37';
                }
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.querySelectorAll('.faculty-card, .contact-card, .feature-card, .faq-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.6s ease-out';
    scrollObserver.observe(element);
});

// Loader Hide Functionality
document.addEventListener('DOMContentLoaded', function() {
    const loaderWrapper = document.getElementById('loader-wrapper');
    if (loaderWrapper) {
        setTimeout(() => {
            loaderWrapper.style.opacity = '0';
            loaderWrapper.style.transition = 'opacity 0.5s ease-out';
            setTimeout(() => {
                loaderWrapper.style.display = 'none';
            }, 500);
        }, 2500);
    }
});

// WhatsApp Badge Floating Button
document.addEventListener('DOMContentLoaded', function() {
    const whatsappBadge = document.getElementById('whatsappBtnBadge');
    if (whatsappBadge) {
        whatsappBadge.addEventListener('click', function() {
            const myNumber = "923168465437";
            const msg = "Assalam-o-Alaikum! I want to inquire about admissions for Board Exams at The Masters Academy. Please share details about discount and batches.";
            
            const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`;
            window.open(whatsappUrl, '_blank');
        });
        
        // Add pulse animation on hover
        whatsappBadge.style.cursor = 'pointer';
    }
});

// Function to open WhatsApp
function openWhatsAppInquiry() {
    const myNumber = "923168465437"; // Your number
    const msg = "Assalam-o-Alaikum! I saw your website and want to book a FREE Demo Class for Board Exam preparation.";
    
    const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`;
    
    window.open(whatsappUrl, '_blank');
}

// Target all buttons with class 'whatsappBtnHero'
const heroButtons = document.querySelectorAll('.whatsappBtnHero');

heroButtons.forEach(button => {
    button.addEventListener('click', openWhatsAppInquiry);
});

// Email Us button handler
if (document.querySelector('.btn-outline-gold')) {
    document.querySelector('.btn-outline-gold').addEventListener('click', function() {
        const email = "muhammadarmanqari@gmail.com";
        const subject = "Inquiry from Website";
        const body = "Assalam-o-Alaikum!\\n\\nI am interested in learning more about The Masters Academy.";
        
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}

window.addEventListener("load", function() {
    const loader = document.getElementById("loader-wrapper");
    
    // Halka sa delay taake user animation dekh sake (optional)
    setTimeout(() => {
        loader.classList.add("loader-hidden");
    }, 1500); // 1.5 seconds baad gayab ho jayega
});
document.getElementById('whatsappBtnBadge').addEventListener('click', function() {
    const myNumber = "923168465437"; // 0316 8465437
    const msg = "Assalam-o-Alaikum! I saw the Admission Offer of 30% Discount. Please guide me about the registration and fees structure.";
    
    const whatsappUrl = `https://wa.me/${myNumber}?text=${encodeURIComponent(msg)}`;
    
    window.open(whatsappUrl, '_blank');
});