// Animations and Effects for EmmyTech Enterprise

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeScrollAnimations();
    initializeHoverEffects();
    initializeFloatingElements();
    initializePageTransitions();
});

// Particle Background Animation
function initializeParticles() {
    const particlesContainer = document.getElementById('particles-bg');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 6 + 2;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const opacity = Math.random() * 0.6 + 0.1;
    const animationDuration = Math.random() * 20 + 10;
    const animationDelay = Math.random() * 5;
    
    // Apply styles
    particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${posX}%;
        top: ${posY}%;
        opacity: ${opacity};
        animation-duration: ${animationDuration}s;
        animation-delay: ${animationDelay}s;
    `;
    
    container.appendChild(particle);
}

// Scroll Animations
function initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .service-card, .portfolio-item, .stat-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
}

// Hover Effects
function initializeHoverEffects() {
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.card, .client-card, .pricing-card, .portfolio-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });
}

// Floating Elements Animation
function initializeFloatingElements() {
    const floatingElements = document.querySelectorAll('.card-1, .card-2, .card-3');
    
    floatingElements.forEach((element, index) => {
        // Each card has a slightly different animation
        element.style.animation = `float ${6 + index * 2}s ease-in-out infinite ${index * 2}s`;
    });
}

// Page Transition Effects
function initializePageTransitions() {
    const pageSections = document.querySelectorAll('.page-section');
    
    // Observe section changes
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const target = mutation.target;
                if (target.classList.contains('active')) {
                    animateSectionEntrance(target);
                }
            }
        });
    });
    
    pageSections.forEach(section => {
        observer.observe(section, { attributes: true });
    });
}

function animateSectionEntrance(section) {
    // Reset animation state
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    
    // Animate in
    setTimeout(() => {
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
    }, 100);
    
    // Animate child elements with staggered delay
    const animatedChildren = section.querySelectorAll('.feature-card, .service-card, .stat-card');
    animatedChildren.forEach((child, index) => {
        child.style.opacity = '0';
        child.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            child.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
    });
}

// Typing Animation
function typeText(element, text, speed = 50) {
    return new Promise((resolve) => {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        
        type();
    });
}

// Count Up Animation
function animateCountUp(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Gradient Animation
function animateGradient(element) {
    let hue = 0;
    
    setInterval(() => {
        hue = (hue + 1) % 360;
        element.style.background = `linear-gradient(135deg, hsl(${hue}, 70%, 60%), hsl(${(hue + 60) % 360}, 70%, 60%))`;
    }, 50);
}

// Parallax Scrolling Effect
function initializeParallax() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Loading Bar Animation
function animateLoadingBar(progress) {
    const loadingBar = document.querySelector('.loading-progress');
    if (loadingBar) {
        loadingBar.style.width = `${progress}%`;
    }
}

// Ripple Effect
function createRippleEffect(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Initialize ripple effects on buttons
function initializeRippleEffects() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-outline, .btn-hero-primary, .btn-hero-secondary');
    
    buttons.forEach(button => {
        button.addEventListener('click', createRippleEffect);
    });
}

// Staggered Animation for Lists
function staggerListItems(listSelector, delay = 100) {
    const listItems = document.querySelectorAll(listSelector);
    
    listItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * delay);
    });
}

// Initialize all animations
function initializeAllAnimations() {
    initializeParticles();
    initializeScrollAnimations();
    initializeHoverEffects();
    initializeFloatingElements();
    initializePageTransitions();
    initializeParallax();
    initializeRippleEffects();
}

// Export functions for global use
window.Animations = {
    typeText,
    animateCountUp,
    animateGradient,
    staggerListItems,
    initializeAllAnimations
};

// Auto-initialize on load
document.addEventListener('DOMContentLoaded', initializeAllAnimations);
// Enhanced animations for video background
function initializeVideoAnimations() {
    // Parallax effect for video background
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const video = document.querySelector('.video-background video');
        
        if (video && scrolled < window.innerHeight) {
            const speed = 0.5;
            video.style.transform = `translateY(${scrolled * speed}px)`;
        }
    });
    
    // Interactive cursor effects
    document.addEventListener('mousemove', function(e) {
        const cards = document.querySelectorAll('.floating-cards .card');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        cards.forEach((card, index) => {
            const moveX = (x - 0.5) * 20;
            const moveY = (y - 0.5) * 20;
            const delay = index * 100;
            
            setTimeout(() => {
                card.style.transform = `translate(${moveX}px, ${moveY}px)`;
            }, delay);
        });
    });
}

// Update initializeAllAnimations function
function initializeAllAnimations() {
    initializeParticles();
    initializeScrollAnimations();
    initializeHoverEffects();
    initializeFloatingElements();
    initializePageTransitions();
    initializeParallax();
    initializeRippleEffects();
    initializeVideoAnimations(); // Add this line
}