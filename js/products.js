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

// Product Data - Chronological order: available, reserved, sold out
const products = [
    {
        id: 1,
        title: "Seiko 5 SNKK40J1 (7S26-02W0)",
        category: "seiko",
        description: "Seiko 5 automatic with day-date function in English and Arabic, black dial, and see-through case back.",
        price: "₱3,500",
        status: "available",
        image: "../img/watch7.jpg",
        details: {
            "Movement": "7S26 automatic",
            "Features": "Day-date, English and Arabic language, 21 jewel",
            "Case Material": "Stainless steel",
            "Case Thickness": "About 11 mm",
            "Case Diameter": "Approximately 39mm",
            "Case Back": "See-through",
            "Lume": "On hands and indices",
            "Dial": "Black",
            "Water Resistance": "30 meters",
            "Condition": "9/10",
            "Issues": "Minimal scratch"
        },
        note: "You're dealing with a pre-owned watch, manage your expectations. Water resistance sufficient for daily use but not recommended for swimming."
    },
    {
        id: 2,
        title: "Seiko 5 SNKL45K1 'Baby SARB' (7S26-01V0)",
        category: "seiko",
        description: "Seiko 5 'Baby SARB' with day-date in English and Spanish, black dial, newly polished and with new glass.",
        price: "₱4,200",
        status: "available",
        image: "../img/watch6.jpg",
        details: {
            "Movement": "7S26 automatic",
            "Features": "Day-date, English and Spanish language, 21 jewel",
            "Case Material": "Stainless steel",
            "Case Thickness": "About 10.5 mm",
            "Case Diameter": "Approximately 37mm",
            "Case Back": "See-through",
            "Lume": "On hands and indices",
            "Dial": "Black",
            "Water Resistance": "30 meters",
            "Polishing": "Newly polished",
            "Glass": "New glass",
            "Condition": "9/10",
            "Issues": "Minimal dents and scratches"
        },
        note: "You're dealing with a pre-owned watch, manage your expectations. Water resistance sufficient for daily use but not recommended for swimming."
    },
    {
        id: 3,
        title: "Seiko 5 Automatic 7009-3110",
        category: "seiko",
        description: "Vintage Seiko 5 President Day-date with automatic movement, gold dial, and two-tone jubilee strap.",
        price: "₱8,000",
        status: "available",
        image: "../img/watch4.jpg",
        details: {
            "Movement": "7009 Automatic Movement",
            "Case Material": "Stainless steel",
            "Case Thickness": "About 10-12mm",
            "Case Diameter": "Approximately 38mm (without the crown)",
            "Strap": "Two tone jubilee strap",
            "Dial": "Gold",
            "Water Resistance": "30 meters",
            "Condition": "9/10",
            "Polishing": "Newly polished",
            "Glass": "New glass",
            "Issues": "Minimal scratches",
            "Status": "Working perfectly"
        },
        note: "You're dealing with a pre-owned watch, manage your expectations. Water resistance sufficient for daily use but not recommended for swimming."
    },
    {
        id: 4,
        title: "Vintage Enicar Automatic 775-02-11",
        category: "vintage",
        description: "Ladies Enicar automatic watch with day indicator, gold-tone fluted bezel, and two-tone president strap.",
        price: "₱6,500",
        status: "reserved",
        image: "../img/watch5.jpg",
        details: {
            "Movement": "Automatic Movement",
            "Features": "Day indicator at 3 o'clock",
            "Case Material": "Stainless steel with gold-tone fluted bezel",
            "Strap": "Two tone president strap",
            "Dial": "Gold",
            "Wrist Size": "7 inches",
            "Condition": "9/10",
            "Reference": "775-02-11",
            "Type": "Ladies watch"
        },
        note: "You're dealing with a pre-owned watch, manage your expectations."
    },
    {
        id: 5,
        title: "Seiko 5 SNKK22J1",
        category: "seiko",
        description: "Classic Seiko 5 with automatic movement, day-date function, and 30m water resistance.",
        price: "₱3,500",
        status: "sold",
        image: "../img/watch1.jpg",
        details: {
            "Movement": "7S26 automatic",
            "Features": "Day-date (English/Spanish), 21 jewel",
            "Case Material": "Stainless steel",
            "Case Thickness": "11 mm",
            "Case Diameter": "37mm",
            "Case Back": "See-through",
            "Lume": "On hands and indices",
            "Dial": "Black",
            "Strap": "Leather (Aftermarket)",
            "Water Resistance": "30 meters",
            "Model": "7S26-02W0 Automatic",
            "Condition": "8/10 (Minimal scratches)"
        },
        note: "Pre-owned watch. Water resistance sufficient for daily use but not recommended for swimming."
    },
    {
        id: 6,
        title: "Vintage Seiko 5 Automatic",
        category: "vintage",
        description: "Vintage Seiko 5 automatic with day-date function and newly serviced movement.",
        price: "₱3,000",
        status: "sold",
        image: "../img/watch2.jpg",
        details: {
            "Reference": "7009-3100",
            "Movement": "7009 Automatic",
            "Features": "Day-date, 21 jewel",
            "Water Resistance": "5ATM (50 meters)",
            "Case Size": "35mm",
            "Dial": "Silver dial",
            "Status": "Newly serviced",
            "Condition": "9/10",
            "Issues": "Minimal scratches",
            "Model": "7009-3100 Automatic",
            "Includes": "Original box included"
        },
        note: "Pre-owned watch, recently serviced and ready to wear. Manage your expectations for vintage timepieces."
    },
    {
        id: 7,
        title: "Seiko Diver's 7002-7001",
        category: "seiko",
        description: "Iconic Seiko diver's watch with 150m water resistance and rotating bezel.",
        price: "₱4,500",
        status: "sold",
        image: "../img/watch3.jpg",
        details: {
            "Movement": "7002 Automatic Movement",
            "Case Material": "Stainless steel",
            "Case Diameter": "42mm",
            "Lug Width": "22mm",
            "Dial": "Black",
            "Water Resistance": "150 meters",
            "Bezel": "Rotating bezel with 60-minute markings",
            "Condition": "9/10",
            "Issues": "Minimal scratches",
            "Model": "7002-7001 Diver"
        },
        note: "Pre-owned diver's watch in excellent condition. Perfect for daily wear or diving activities."
    }
];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const noResults = document.getElementById('noResults');
const loadingIndicator = document.getElementById('loadingIndicator');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const loadMoreContainer = document.getElementById('loadMoreContainer');
const availableCount = document.getElementById('availableCount');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalContent = document.getElementById('modalContent');

// Load More Variables
let currentIndex = 0;
const itemsPerLoad = 3;

// Create product card HTML
function createProductCard(product) {
    const statusColors = {
        available: 'available',
        reserved: 'reserved',
        sold: 'sold'
    };
    
    const statusText = {
        available: 'Available',
        reserved: 'Reserved',
        sold: 'Sold'
    };

    return `
        <div class="product-card" data-id="${product.id}" data-status="${product.status}">
            <div class="product-image">
                <img src="${product.image}" 
                     alt="${product.title}"
                     loading="lazy">
                <span class="status-badge ${statusColors[product.status]}">
                    ${statusText[product.status]}
                </span>
            </div>
            <div class="product-content">
                <h3>${product.title}</h3>
                <p class="price">${product.price}</p>
                <p class="product-description">${product.description}</p>
                <div class="product-actions">
                    <button class="view-details-btn" data-id="${product.id}">
                        <i class="fas fa-search"></i> View Details
                    </button>
                    ${product.status === 'available' ? `
                        <a href="https://www.instagram.com/kairos_timepiece_?igsh=MTJneGk4M3JlZnVlYQ==" 
                           target="_blank" 
                           class="order-now-btn">
                            <i class="fab fa-instagram"></i> Order Now
                        </a>
                    ` : product.status === 'reserved' ? `
                        <button class="order-now-btn" style="background: var(--reserved-tag); cursor: not-allowed;">
                            <i class="fas fa-clock"></i> Reserved
                        </button>
                    ` : `
                        <button class="order-now-btn" style="background: var(--sold-tag); cursor: not-allowed;">
                            <i class="fas fa-ban"></i> Sold Out
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Create modal content
function createModalContent(product) {
    const statusColors = {
        available: 'available',
        reserved: 'reserved',
        sold: 'sold'
    };
    
    const statusText = {
        available: 'Available',
        reserved: 'Reserved',
        sold: 'Sold'
    };

    return `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <p class="modal-price">${product.price}</p>
        <span class="modal-status ${statusColors[product.status]}">
            ${statusText[product.status]}
        </span>
        <p class="modal-description">${product.description}</p>
        
        ${product.details ? `
            <div class="modal-specs">
                <h4>Full Specifications</h4>
                <div class="modal-specs-grid">
                    ${Object.entries(product.details).map(([key, value]) => `
                        <div class="modal-spec-item">
                            <strong>${key}:</strong>
                            <span>${value}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : ''}
        
        ${product.note ? `
            <div class="modal-note">
                <p><strong>Note:</strong> ${product.note}</p>
            </div>
        ` : ''}
        
        <div class="modal-actions">
            ${product.status === 'available' ? `
                <a href="https://www.instagram.com/kairos_timepiece_?igsh=MTJneGk4M3JlZnVlYQ==" 
                   target="_blank" 
                   class="order-now-btn">
                    <i class="fab fa-instagram"></i> Order on Instagram
                </a>
            ` : ''}
            <button class="view-details-btn" onclick="closeModal()">
                <i class="fas fa-times"></i> Close
            </button>
        </div>
    `;
}

// Open modal
function openModal(product) {
    modalTitle.textContent = product.title;
    modalContent.innerHTML = createModalContent(product);
    modalOverlay.classList.add('active');
    body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modalOverlay.classList.remove('active');
    body.style.overflow = 'auto';
}

// Load initial products
function loadInitialProducts() {
    // Show loading indicator
    loadingIndicator.style.display = 'block';
    noResults.style.display = 'none';
    loadMoreContainer.style.display = 'none';
    
    // Clear grid
    productsGrid.innerHTML = '';
    
    // Calculate available count
    const availableProducts = products.filter(p => p.status === 'available').length;
    availableCount.textContent = availableProducts;
    
    // Reset current index
    currentIndex = 0;
    
    // Simulate loading delay
    setTimeout(() => {
        if (products.length === 0) {
            productsGrid.style.display = 'none';
            noResults.style.display = 'block';
            loadingIndicator.style.display = 'none';
        } else {
            productsGrid.style.display = 'grid';
            noResults.style.display = 'none';
            
            // Load first 3 products
            loadMoreProducts();
            
            // Hide loading indicator
            loadingIndicator.style.display = 'none';
        }
    }, 800);
}

// Load more products
function loadMoreProducts() {
    const nextProducts = products.slice(currentIndex, currentIndex + itemsPerLoad);
    
    nextProducts.forEach(product => {
        productsGrid.innerHTML += createProductCard(product);
    });
    
    currentIndex += itemsPerLoad;
    
    // Update load more button visibility
    if (currentIndex >= products.length) {
        loadMoreContainer.style.display = 'none';
    } else {
        loadMoreContainer.style.display = 'block';
    }
    
    // Add event listeners to new buttons
    addProductEventListeners();
}

// Add event listeners to product buttons
function addProductEventListeners() {
    // View Details buttons
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);
            
            if (product) {
                openModal(product);
            }
        });
    });
    
    // Sold/Reserved buttons feedback
    document.querySelectorAll('.order-now-btn[style*="cursor: not-allowed"]').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Visual feedback
            const originalHTML = this.innerHTML;
            if (this.style.background.includes('reserved')) {
                this.innerHTML = '<i class="fas fa-exclamation-circle"></i> Currently Reserved';
            } else {
                this.innerHTML = '<i class="fas fa-exclamation-circle"></i> Sold Out';
            }
            this.style.opacity = '0.7';
            
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.style.opacity = '';
            }, 1500);
        });
    });
}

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
        
        if (href.includes('products.html')) {
            link.classList.add('active');
        }
    });
});

// Close menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
            closeMenu();
        }
        if (modalOverlay.classList.contains('active')) {
            closeModal();
        }
    }
});

// Close menu when window is resized to desktop size
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        closeMenu();
    }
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

// Active page indicator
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
                    if (parent.classList.contains('product-image')) {
                        parent.classList.add('loaded');
                    }
                    
                    img.classList.add('loaded');
                    img.style.opacity = '1';
                };
                
                newImage.onerror = () => {
                    console.error(`Failed to load image: ${src}`);
                    if (parent.classList.contains('product-image')) {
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
    console.log('Products page loaded successfully');
    
    // Set active page
    setActivePage();
    
    // Load initial products
    loadInitialProducts();
    
    // Initialize lazy loading
    lazyLoadImages();
    
    // Trigger animations
    setTimeout(() => {
        const coverContent = document.querySelector('.cover-content');
        if (coverContent) {
            coverContent.classList.add('visible');
        }
        
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach((card, index) => {
            card.style.animationPlayState = 'running';
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }, 300);
    
    // Modal close button
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', loadMoreProducts);
});

// Add CSS for additional animations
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
    
    .product-card {
        transition: all 0.3s ease;
    }
    
    .product-image img {
        transition: transform 0.5s ease;
    }
    
    .view-details-btn {
        transition: all 0.3s ease;
    }
    
    .order-now-btn {
        transition: all 0.3s ease;
    }
    
    .load-more-btn {
        transition: all 0.3s ease;
    }
    
    .load-more-btn i {
        transition: transform 0.3s ease;
    }
    
    .story-image img {
        transition: transform 0.5s ease;
    }
    
    .pricing-card {
        transition: all 0.3s ease;
    }
    
    .nav-overlay {
        transition: opacity 0.3s ease;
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
    
    .cover-image {
        transition: transform 20s ease;
    }
    
    .status-badge {
        transition: all 0.3s ease;
    }
    
    .spinner {
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(style);