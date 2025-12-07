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

// Notice banner functionality
const noticeBanner = document.querySelector('.notice-banner');
const noticeCloseBtn = document.querySelector('.notice-close');
let noticeHidden = localStorage.getItem('noticeHidden');

// Check if notice was previously hidden
if (noticeHidden === 'true') {
    noticeBanner.style.display = 'none';
    // Adjust hero margin
    document.querySelector('.about-hero').style.marginTop = '70px';
}

// Close notice banner
if (noticeCloseBtn) {
    noticeCloseBtn.addEventListener('click', () => {
        noticeBanner.style.display = 'none';
        // Store preference in localStorage
        localStorage.setItem('noticeHidden', 'true');
        // Adjust hero margin
        document.querySelector('.about-hero').style.marginTop = '70px';
    });
}

// CTA button click tracking
document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const btnText = this.textContent.trim();
        console.log(`CTA button clicked: ${btnText}`);
        
        // Visual feedback for buttons
        if (!this.classList.contains('primary')) {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        }
    });
});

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

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.about-hero');
    
    if (heroSection && scrolled < 1000) {
        const rate = scrolled * -0.3;
        heroSection.style.backgroundPosition = `center ${rate}px`;
    }
});

// Timeline item hover effects
document.querySelectorAll('.timeline-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0)';
    });
});

// Active page indicator
function setActivePage() {
    const currentPage = window.location.pathname.split('/').pop();
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Image lazy loading
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const parent = img.parentElement;
                
                // Load image
                const src = img.getAttribute('src');
                const newImage = new Image();
                newImage.src = src;
                
                newImage.onload = () => {
                    // Remove loading animation
                    if (parent.classList.contains('founder-image') || 
                        parent.classList.contains('timeline-image')) {
                        parent.classList.add('loaded');
                    }
                    
                    img.classList.add('loaded');
                    img.style.opacity = '1';
                };
                
                newImage.onerror = () => {
                    // Fallback if image fails to load
                    console.error(`Failed to load image: ${src}`);
                    if (parent.classList.contains('founder-image') || 
                        parent.classList.contains('timeline-image')) {
                        parent.classList.add('loaded');
                    }
                };
                
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px',
        threshold: 0.1
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize everything
document.addEventListener('DOMContentLoaded', function() {
    console.log('About page loaded successfully');
    
    // Set active page
    setActivePage();
    
    // Initialize lazy loading
    lazyLoadImages();
    
    // Trigger animations
    setTimeout(() => {
        const sections = document.querySelectorAll('.about-intro, .journey-section, .what-we-do, .current-status, .team-section, .cta-section');
        sections.forEach((section, index) => {
            section.style.animationPlayState = 'running';
        });
    }, 300);
});

// Add CSS for additional animations
const style = document.createElement('style');
style.textContent = `
    .notice-banner {
        transition: all 0.3s ease;
    }
    
    .cta-btn i {
        transition: transform 0.3s ease;
    }
    
    .timeline-image img {
        transition: transform 0.5s ease;
    }
    
    .founder-image img {
        transition: transform 0.5s ease;
    }
    
    .social-link {
        transition: all 0.3s ease;
    }
    
    .service {
        transition: all 0.3s ease;
    }
    
    .stock-item {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);