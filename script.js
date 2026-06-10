/**
 * Portfolio Landing Page - JavaScript
 * Minimalist Modern Style
 */

// ========================================
// Utility Functions
// ========================================

/**
 * Smooth scroll to a section
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

/**
 * Add animation class when element is in viewport
 */
function observeElements() {
    const options = {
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
    }, options);

    // Observe all animated elements
    const animatedElements = document.querySelectorAll(
        '.project-card, .about-content, .contact-content'
    );
    animatedElements.forEach(el => observer.observe(el));
}

/**
 * Add hover effect to project cards
 */
function setupProjectCardHovers() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Setup button interactions
 */
function setupButtons() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/**
 * Setup scroll animations
 */
function setupScrollAnimations() {
    const elements = document.querySelectorAll(
        '.hero-content, .about-grid, .projects-header, .contact-content'
    );

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            }
        });
    }, observerOptions);

    elements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

/**
 * Setup smooth scroll behavior for navigation
 */
function setupNavigation() {
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Handle escape key if needed
        }
    });

    // Highlight active section on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
    });
}

/**
 * Setup responsive behavior
 */
function setupResponsive() {
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Recalculate layouts if needed
        }, 250);
    });
}

/**
 * Add parallax effect to hero section
 */
function setupParallax() {
    const heroSection = document.querySelector('.hero');
    const heroBg = document.querySelector('.hero-bg');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    });
}

/**
 * Setup form interactions (if needed)
 */
function setupFormInteractions() {
    const emailButton = document.querySelector('.btn-large');
    
    if (emailButton) {
        emailButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'mailto:cpfl6355@naver.com';
        });
    }
}

/**
 * Setup social link interactions
 */
function setupSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href') === '#') {
                e.preventDefault();
                console.log('Social link clicked:', link.getAttribute('aria-label'));
            }
        });
    });
}

/**
 * Add loading animation
 */
function setupLoadingAnimation() {
    // Fade in body when page loads
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '1';
    });
}

/**
 * Setup accessibility features
 */
function setupAccessibility() {
    // Add focus visible styles
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

    // Announce dynamic content changes
    const announcer = document.createElement('div');
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.style.position = 'absolute';
    announcer.style.left = '-10000px';
    document.body.appendChild(announcer);
}

/**
 * Initialize all functionality
 */
function init() {
    console.log('Portfolio initialized');

    // Setup all features
    setupLoadingAnimation();
    setupProjectCardHovers();
    setupButtons();
    setupScrollAnimations();
    setupNavigation();
    setupResponsive();
    setupParallax();
    setupFormInteractions();
    setupSocialLinks();
    setupAccessibility();
    observeElements();

    // Trigger animations on page load
    window.addEventListener('load', () => {
        document.querySelectorAll('[class*="animate"]').forEach(el => {
            el.style.opacity = '1';
        });
    });
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// Additional Utilities
// ========================================

/**
 * Debounce function for performance
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for performance
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Get viewport dimensions
 */
function getViewportDimensions() {
    return {
        width: Math.max(document.documentElement.clientWidth, window.innerWidth || 0),
        height: Math.max(document.documentElement.clientHeight, window.innerHeight || 0)
    };
}

/**
 * Check if element is in viewport
 */
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Add CSS class with animation
 */
function addClassWithAnimation(element, className, duration = 300) {
    element.classList.add(className);
    return new Promise(resolve => {
        setTimeout(() => {
            resolve();
        }, duration);
    });
}

/**
 * Remove CSS class with animation
 */
function removeClassWithAnimation(element, className, duration = 300) {
    return new Promise(resolve => {
        setTimeout(() => {
            element.classList.remove(className);
            resolve();
        }, duration);
    });
}

/**
 * Toggle dark mode (if needed)
 */
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

/**
 * Load dark mode preference
 */
function loadDarkModePreference() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

/**
 * Handle tab switching in Cover Letter section
 * @param {Event} evt - Click event
 * @param {string} tabId - The ID of the tab content to show
 */
function openTab(evt, tabId) {
    // Hide all tab content
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all tab buttons
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show current tab content and add active class to clicked button
    const activeContent = document.getElementById(tabId);
    if (activeContent) {
        activeContent.classList.add('active');
    }
    evt.currentTarget.classList.add('active');
}

/**
 * Open project modal dialog
 * @param {string} modalId - The ID of the modal to open
 */
function openProjectModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close project modal dialog
 * @param {string} modalId - The ID of the modal to close
 */
function closeProjectModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Global modal dismiss listeners
document.addEventListener('DOMContentLoaded', () => {
    // Click outside modal window to close
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Escape key to close active modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal-overlay.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });
});

/**
 * Toggle timeline sublist content visibility
 * @param {HTMLButtonElement} btn - The toggle button element
 */
function toggleSublist(btn) {
    const sublist = btn.nextElementSibling;
    if (sublist && sublist.classList.contains('timeline-sublist')) {
        const isCollapsed = sublist.classList.contains('collapsed');
        if (isCollapsed) {
            sublist.classList.remove('collapsed');
            btn.innerHTML = btn.innerHTML.replace('보기 ▼', '접기 ▲');
            btn.classList.add('active');
        } else {
            sublist.classList.add('collapsed');
            btn.innerHTML = btn.innerHTML.replace('접기 ▲', '보기 ▼');
            btn.classList.remove('active');
        }
    }
}

// Export functions for use in HTML
window.scrollToSection = scrollToSection;
window.toggleDarkMode = toggleDarkMode;
window.openTab = openTab;
window.openProjectModal = openProjectModal;
window.closeProjectModal = closeProjectModal;
window.toggleSublist = toggleSublist;
