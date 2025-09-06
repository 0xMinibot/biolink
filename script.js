/**
 * Bio Link Page Interactive JavaScript
 * Handles animations, interactions, and dynamic behaviors
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeInteractions();
    initializeThemeToggle();
    initializeScrollAnimations();
    initializeCopyToClipboard();
});

/**
 * Initialize entrance animations with staggered delays
 */
function initializeAnimations() {
    const animatedElements = document.querySelectorAll('.links-section, .skills-section');
    
    // Add intersection observer for scroll-triggered animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach((element, index) => {
        // Set initial state for scroll animations
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        observer.observe(element);
    });
}

/**
 * Initialize interactive hover effects and click animations
 */
function initializeInteractions() {
    // Enhanced link card interactions
    const linkCards = document.querySelectorAll('.link-card');
    
    linkCards.forEach(card => {
        // Add ripple effect on click
        card.addEventListener('click', function(e) {
            createRippleEffect(e, this);
            
            // Add click animation
            this.style.transform = 'scale(0.98) translateY(-2px)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });

        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
            
            // Animate the external link icon
            const externalIcon = this.querySelector('.fa-external-link-alt');
            if (externalIcon) {
                externalIcon.style.transform = 'translateX(4px) rotate(45deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            
            const externalIcon = this.querySelector('.fa-external-link-alt');
            if (externalIcon) {
                externalIcon.style.transform = '';
            }
        });
    });

    // Skill card interactions
    const skillCards = document.querySelectorAll('.skill-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = '';
            }
        });

        card.addEventListener('click', function() {
            // Add pulse animation on click
            this.style.animation = 'pulse 0.6s ease-in-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 600);
        });
    });

    // Profile image interaction
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('click', function() {
            this.style.animation = 'pulse 1s ease-in-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 1000);
        });
    }
}

/**
 * Create ripple effect on click
 */
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(99, 102, 241, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 1;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

/**
 * Initialize theme toggle functionality
 */
function initializeThemeToggle() {
    // Create theme toggle button
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.setAttribute('aria-label', 'Toggle dark mode');
    
    // Add theme toggle styles
    const style = document.createElement('style');
    style.textContent = `
        .theme-toggle {
            position: fixed;
            top: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: none;
            background: var(--card-background);
            color: var(--text-primary);
            box-shadow: var(--shadow-medium);
            cursor: pointer;
            transition: var(--transition-base);
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }
        
        .theme-toggle:hover {
            transform: scale(1.1);
            box-shadow: var(--shadow-large);
        }
        
        .theme-toggle:active {
            transform: scale(0.95);
        }
        
        body.dark-theme {
            --background: #0f172a;
            --card-background: #1e293b;
            --text-primary: #f1f5f9;
            --text-secondary: #cbd5e1;
            --text-light: #94a3b8;
            --border-color: #334155;
            --secondary-color: #1e293b;
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(themeToggle);
    
    // Theme toggle functionality
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        
        this.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        
        // Save theme preference
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        
        // Add rotation animation
        this.style.transform = 'rotate(360deg) scale(1.1)';
        setTimeout(() => {
            this.style.transform = '';
        }, 300);
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

/**
 * Initialize scroll-based animations
 */
function initializeScrollAnimations() {
    let ticking = false;
    
    function updateScrollAnimations() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax effect for profile image
        const profileImage = document.querySelector('.profile-image');
        if (profileImage) {
            profileImage.style.transform = `translateY(${rate * 0.1}px)`;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollAnimations);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

/**
 * Initialize copy to clipboard functionality
 */
function initializeCopyToClipboard() {
    // Add copy functionality to email and phone links
    const contactLinks = document.querySelectorAll('.contact-link');
    
    contactLinks.forEach(link => {
        const type = link.getAttribute('data-type');
        
        if (type === 'email' || type === 'phone') {
            link.addEventListener('contextmenu', function(e) {
                e.preventDefault();
                
                let textToCopy = '';
                if (type === 'email') {
                    textToCopy = this.href.replace('mailto:', '');
                } else if (type === 'phone') {
                    textToCopy = this.href.replace('tel:', '');
                }
                
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showToast(`${type === 'email' ? 'Email' : 'Phone number'} copied to clipboard!`);
                });
            });
        }
    });
}

/**
 * Show toast notification
 */
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // Add toast styles
    const style = document.createElement('style');
    style.textContent = `
        .toast {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary-color);
            color: white;
            padding: 12px 24px;
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-large);
            z-index: 1000;
            animation: toastSlideIn 0.3s ease-out;
        }
        
        @keyframes toastSlideIn {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
        
        .toast.fade-out {
            animation: toastSlideOut 0.3s ease-out forwards;
        }
        
        @keyframes toastSlideOut {
            from {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
            }
        }
    `;
    
    if (!document.querySelector('style[data-toast]')) {
        style.setAttribute('data-toast', 'true');
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Auto-remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

/**
 * Add CSS animations to stylesheet
 */
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    /* Smooth transitions for all interactive elements */
    .link-card, .skill-card, .profile-image, .theme-toggle {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    /* Enhanced focus states */
    .link-card:focus-visible,
    .skill-card:focus-visible,
    .theme-toggle:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
        transform: translateY(-2px);
    }
`;
document.head.appendChild(additionalStyles);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const focusedElement = document.activeElement;
        if (focusedElement.classList.contains('skill-card')) {
            e.preventDefault();
            focusedElement.click();
        }
    }
});

// Performance optimization: Debounce resize events
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
        // Recalculate animations if needed
        const animatedElements = document.querySelectorAll('[style*="transform"]');
        animatedElements.forEach(el => {
            el.style.transform = '';
        });
    }, 250);
});
