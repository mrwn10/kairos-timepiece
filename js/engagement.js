// Mobile Navigation Toggle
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

// Image Modal Functionality
const imageModal = document.getElementById('imageModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const imageDescription = document.getElementById('imageDescription');

// Open modal with image
function openImageModal(imgSrc, altText, description, title) {
    modalImage.src = imgSrc;
    modalImage.alt = altText;
    imageDescription.textContent = description || altText;
    modalTitle.textContent = title || 'Image Preview';
    imageModal.classList.add('active');
    body.style.overflow = 'hidden';
}

// Close modal
function closeImageModal() {
    imageModal.classList.remove('active');
    body.style.overflow = 'auto';
}

// Close modal with button
modalClose.addEventListener('click', closeImageModal);

// Close modal when clicking outside
imageModal.addEventListener('click', (e) => {
    if (e.target === imageModal) {
        closeImageModal();
    }
});

// Add click event to gallery images
function initializeGalleryImages() {
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(image => {
        image.addEventListener('click', function() {
            const imgElement = this.querySelector('img');
            const infoElement = this.nextElementSibling;
            const title = infoElement ? infoElement.querySelector('h4').textContent : '';
            const description = infoElement ? infoElement.querySelector('p').textContent : '';
            
            openImageModal(imgElement.src, imgElement.alt, description, title);
        });
    });
}

// Set active page
function setActivePage() {
    const currentPage = window.location.pathname.split('/').pop();
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else if (currentPage === '' && linkPage === 'index.html') {
            link.classList.add('active');
        }
    });
}

// Initialize animations
function initializeAnimations() {
    // Add animation classes on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe gallery items and process steps
    document.querySelectorAll('.gallery-item, .process-step, .engagement-stat, .type-card').forEach(el => {
        observer.observe(el);
    });
    
    // Initial animations
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.add('visible');
        }
    }, 300);
}

// Image lazy loading
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Load image
                const src = img.getAttribute('src');
                const newImage = new Image();
                newImage.src = src;
                
                newImage.onload = () => {
                    img.classList.add('loaded');
                    img.style.opacity = '1';
                };
                
                newImage.onerror = () => {
                    console.error(`Failed to load image: ${src}`);
                    // Fallback to placeholder
                    img.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjYwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjVmNWY1Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iIzc1NzU3NSI+S2Fpcm8ncyBUaW1lcGllY2U8L3RleHQ+PC9zdmc+';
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

// Smooth scrolling for anchor links
function initializeSmoothScrolling() {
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
}

// Active navigation link based on scroll position
function initializeScrollSpy() {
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
            
            if (href.includes('engagement.html')) {
                link.classList.add('active');
            }
        });
    });
}

// Keyboard shortcuts
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
                closeMenu();
            }
            if (imageModal.classList.contains('active')) {
                closeImageModal();
            }
        }
    });
}

// Window resize handler
function initializeResizeHandler() {
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Engagement page loaded successfully');
    
    // Set active page
    setActivePage();
    
    // Initialize gallery images
    initializeGalleryImages();
    
    // Initialize animations
    initializeAnimations();
    
    // Initialize lazy loading
    lazyLoadImages();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize scroll spy
    initializeScrollSpy();
    
    // Initialize keyboard shortcuts
    initializeKeyboardShortcuts();
    
    // Initialize resize handler
    initializeResizeHandler();
});

// Add CSS for additional animations
const style = document.createElement('style');
style.textContent = `
    .hero-content {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.8s ease;
    }
    
    .hero-content.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .gallery-item {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .gallery-item.animated {
        opacity: 1;
        transform: translateY(0);
    }
    
    .process-step {
        opacity: 0;
        transform: translateX(-20px);
        transition: all 0.6s ease;
    }
    
    .process-step.animated {
        opacity: 1;
        transform: translateX(0);
    }
    
    .engagement-stat {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .engagement-stat.animated {
        opacity: 1;
        transform: translateY(0);
    }
    
    .type-card {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .type-card.animated {
        opacity: 1;
        transform: translateY(0);
    }
    
    .nav-menu {
        transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    }
    
    .nav-link {
        transition: all 0.3s ease;
    }
    
    .gallery-image img {
        transition: transform 0.5s ease;
    }
    
    .image-overlay {
        transition: opacity 0.3s ease;
    }
    
    .cta-button {
        transition: all 0.3s ease;
    }
    
    .modal-overlay {
        transition: all 0.3s ease;
    }
    
    .modal-container {
        transition: all 0.3s ease;
    }
    
    .modal-close {
        transition: all 0.3s ease;
    }
    
    .nav-overlay {
        transition: opacity 0.3s ease;
    }
    
    img[loading="lazy"] {
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    img[loading="lazy"].loaded {
        opacity: 1;
    }
`;
document.head.appendChild(style);