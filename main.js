// Main JavaScript for EmmyTech Enterprise Platform

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    initializeTheme();
    initializeNavigation();
    initializeWhatsAppIntegration();
    initializePageTransitions();
    initializeFormValidation();
    initializeLoadingScreen();
    
    // Initialize other modules after load
    setTimeout(() => {
        initializeAnimations();
        initializeAIAssistant();
        initializeDashboard();
    }, 1000);
}

// Theme Management
function initializeTheme() {
    const themeSwitcher = document.getElementById('theme-switcher');
    const savedTheme = localStorage.getItem('emmytech-theme') || 'light';
    
    // Set initial theme
    setTheme(savedTheme);
    
    // Theme switcher event
    themeSwitcher.addEventListener('click', toggleTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('emmytech-theme', theme);
    
    const themeIcon = document.querySelector('.theme-icon');
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// Navigation Management
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    // Mobile menu toggle
    mobileToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            navigateToSection(targetId);
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });
    });
    
    // Active link highlighting
    window.addEventListener('scroll', highlightActiveSection);
}

function navigateToSection(sectionId) {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Add active class to corresponding nav link
        const targetLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        if (targetLink) {
            targetLink.classList.add('active');
        }
        
        // Scroll to top of section
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

function highlightActiveSection() {
    const sections = document.querySelectorAll('.page-section');
    const navLinks = document.querySelectorAll('.nav-link');
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop - 100 && 
            window.scrollY < sectionTop + sectionHeight - 100) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// WhatsApp Integration
function initializeWhatsAppIntegration() {
    const whatsappButtons = document.querySelectorAll('#whatsapp-contact, #whatsapp-direct');
    const phoneNumber = '+2349054580216';
    const defaultMessage = 'Hello EmmyTech, I\'m interested in your services';
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            const encodedMessage = encodeURIComponent(defaultMessage);
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            window.open(whatsappURL, '_blank');
        });
    });
    
    // Contact form WhatsApp integration
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const service = formData.get('service');
            
            const message = `Hello EmmyTech, I'm ${name}. I'm interested in your ${service} services.`;
            const encodedMessage = encodeURIComponent(message);
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            
            window.open(whatsappURL, '_blank');
        });
    }
}

// Page Transitions
function initializePageTransitions() {
    // Add transition classes to sections
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => {
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
}

// Form Validation
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showNotification('Please fill all required fields correctly.', 'error');
            } else {
                showNotification('Form submitted successfully!', 'success');
            }
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Remove existing error styles
    field.classList.remove('error');
    
    // Check required fields
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        field.classList.add('error');
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            field.classList.add('error');
        }
    }
    
    return isValid;
}

// Notifications System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--bg-primary);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        padding: 1rem 1.5rem;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        max-width: 400px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    // Type-specific styles
    if (type === 'success') {
        notification.style.borderLeft = '4px solid var(--success-color)';
    } else if (type === 'error') {
        notification.style.borderLeft = '4px solid var(--error-color)';
    } else if (type === 'warning') {
        notification.style.borderLeft = '4px solid var(--warning-color)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            closeNotification(notification);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    return icons[type] || icons.info;
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Loading Screen
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const loadingProgress = document.querySelector('.loading-progress');
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        loadingProgress.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 500);
        }
    }, 200);
}

// Service Plan Tabs
function initializeServiceTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide pricing cards
            pricingCards.forEach(card => {
                if (card.getAttribute('data-plan') === targetTab || targetTab === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Portfolio Filtering
function initializePortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active filter
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
}

// Smooth Scrolling for Anchor Links
function initializeSmoothScrolling() {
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
}

// Initialize all components when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    initializeServiceTabs();
    initializePortfolioFilter();
    initializeSmoothScrolling();
});

// Export functions for use in other modules
window.App = {
    navigateToSection,
    showNotification,
    validateForm
};
// Video Background Controls
function initializeVideoBackground() {
    const video = document.getElementById('hero-video');
    const muteBtn = document.getElementById('video-mute');
    const pauseBtn = document.getElementById('video-pause');
    const videoBackground = document.querySelector('.video-background');
    
    if (!video) return;
    
    // Show loading state
    videoBackground.classList.add('loading');
    
    // Video loaded event
    video.addEventListener('loadeddata', function() {
        videoBackground.classList.remove('loading');
    });
    
    // Video error fallback
    video.addEventListener('error', function() {
        videoBackground.classList.remove('loading');
        const fallback = document.querySelector('.video-fallback');
        fallback.style.display = 'block';
        console.warn('Video failed to load, using gradient fallback');
    });
    
    // Mute/Unmute control
    if (muteBtn) {
        muteBtn.addEventListener('click', function() {
            video.muted = !video.muted;
            const icon = this.querySelector('.mute-icon');
            icon.textContent = video.muted ? '🔇' : '🔊';
        });
    }
    
    // Play/Pause control
    if (pauseBtn) {
        pauseBtn.addEventListener('click', function() {
            if (video.paused) {
                video.play();
                this.querySelector('.pause-icon').textContent = '⏸️';
            } else {
                video.pause();
                this.querySelector('.pause-icon').textContent = '▶️';
            }
        });
    }
    
    // Ensure video plays when tab becomes active
    document.addEventListener('visibilitychange', function() {
        if (!document.hidden && video.paused) {
            video.play().catch(e => console.log('Video play interrupted:', e));
        }
    });
    
    // Fallback for autoplay restrictions
    video.play().catch(function(error) {
        console.log('Autoplay prevented:', error);
        // Show play button if autoplay is blocked
        if (pauseBtn) {
            pauseBtn.style.display = 'flex';
            pauseBtn.querySelector('.pause-icon').textContent = '▶️';
        }
    });
}

// Update the initializeApp function to include video background
function initializeApp() {
    initializeTheme();
    initializeNavigation();
    initializeWhatsAppIntegration();
    initializePageTransitions();
    initializeFormValidation();
    initializeLoadingScreen();
    initializeVideoBackground(); // Add this line
    
    setTimeout(() => {
        initializeAnimations();
        initializeAIAssistant();
        initializeDashboard();
    }, 1000);
}
