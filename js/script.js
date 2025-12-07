// Mobile Navigation Toggle - Fixed X Button
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const body = document.body;

// Create overlay element
const navOverlay = document.createElement('div');
navOverlay.className = 'nav-overlay';
document.body.appendChild(navOverlay);

// Function to close menu
function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    body.style.overflow = 'auto';
}

// Function to open menu
function openMenu() {
    hamburger.classList.add('active');
    navMenu.classList.add('active');
    navOverlay.classList.add('active');
    body.style.overflow = 'hidden';
}

// Toggle menu on hamburger click
hamburger.addEventListener('click', () => {
    if (hamburger.classList.contains('active')) {
        closeMenu();
    } else {
        openMenu();
    }
});

// Close mobile menu when clicking on overlay
navOverlay.addEventListener('click', closeMenu);

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
        
        // Update active state
        navLinks.forEach(item => item.classList.remove('active'));
        link.classList.add('active');
    });
});

// View More / View Less functionality for product details
document.querySelectorAll('.view-more').forEach(button => {
    button.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const detailsSection = document.getElementById(targetId);
        
        // Close all other open details sections
        document.querySelectorAll('.product-full-details').forEach(section => {
            if (section !== detailsSection && section.classList.contains('active')) {
                section.classList.remove('active');
                const otherButton = section.closest('.product-card').querySelector('.view-more');
                if (otherButton) {
                    otherButton.classList.remove('active');
                    otherButton.innerHTML = 'View Full Details <i class="fas fa-chevron-down"></i>';
                }
            }
        });
        
        // Toggle active class
        detailsSection.classList.toggle('active');
        this.classList.toggle('active');
        
        // Change text and icon
        if (detailsSection.classList.contains('active')) {
            this.innerHTML = 'View Less <i class="fas fa-chevron-up"></i>';
        } else {
            this.innerHTML = 'View Full Details <i class="fas fa-chevron-down"></i>';
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        // Home page active state
        if (current === '' && href === 'index.html') {
            link.classList.add('active');
        }
        // Other pages active state
        else if (href.includes(current) && current !== '') {
            link.classList.add('active');
        }
    });
});

// Image lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }
});

// Sold Out button interaction (visual feedback only)
document.querySelectorAll('.sold-out-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Visual feedback
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-exclamation-circle"></i> Currently Unavailable';
        this.style.backgroundColor = '#e0e0e0';
        
        setTimeout(() => {
            this.innerHTML = originalText;
            this.style.backgroundColor = '';
        }, 1500);
    });
});

// Instagram link click tracking
document.querySelectorAll('.social-icon').forEach(icon => {
    icon.addEventListener('click', function(e) {
        console.log('Instagram link clicked from footer');
    });
});

// Cover section animation on scroll
const coverSection = document.querySelector('.cover-section');
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const coverObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Close menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.innerWidth <= 768 && navMenu.classList.contains('active')) {
        closeMenu();
    }
});

// Close menu when window is resized to desktop size
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        closeMenu();
    }
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .cover-content {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.8s ease;
    }
    
    .cover-content.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .nav-menu {
        transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .nav-link {
        transition: all 0.3s ease;
    }
    
    .product-full-details {
        transition: max-height 0.5s ease;
    }
    
    .view-more i {
        transition: transform 0.3s ease;
    }
    
    .sold-out-btn {
        transition: all 0.3s ease;
    }
    
    .nav-overlay {
        transition: opacity 0.3s ease;
    }
    
    .cover-image {
        transition: transform 20s ease;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .product-card {
        animation: fadeInUp 0.6s ease forwards;
        opacity: 0;
    }
    
    .product-card:nth-child(1) { animation-delay: 0.1s; }
    .product-card:nth-child(2) { animation-delay: 0.2s; }
    .product-card:nth-child(3) { animation-delay: 0.3s; }
`;
document.head.appendChild(style);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    console.log('Kairo\'s Timepiece website loaded successfully');
    
    // Make cover content visible after a delay
    setTimeout(() => {
        document.querySelector('.cover-content').classList.add('visible');
    }, 300);
    
    // Initialize product card animations
    setTimeout(() => {
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach((card, index) => {
            card.style.animationPlayState = 'running';
        });
    }, 500);
});

// Parallax effect for cover section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const coverImage = document.querySelector('.cover-image');
    
    if (coverImage && scrolled < 1000) {
        const rate = scrolled * -0.5;
        coverImage.style.transform = `translateY(${rate}px) scale(${1 + scrolled * 0.0002})`;
    }
});