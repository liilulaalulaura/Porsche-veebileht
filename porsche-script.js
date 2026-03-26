/* ===================================
   PORSCHE WEBSITE - JAVASCRIPT
   Interactive Features & Smooth Scrolling
   ================================= */

// ===== MOBILE MENU TOGGLE =====
/**
 * Toggles the mobile navigation menu
 * Adds/removes the 'hidden' class to show/hide menu
 */
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    // Toggle menu visibility
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        
        // Close menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ===== SMOOTH SCROLL NAVIGATION =====
    /**
     * Smooth scroll behavior for anchor links
     * Added to all navigation links
     */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== SCROLL ANIMATION OBSERVER =====
    /**
     * Intersection Observer API for triggering animations on scroll
     * Elements with data-animate attribute will fade in when visible
     */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideUpFade 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with data-animate attribute
    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // ===== NAVBAR SCROLL EFFECT =====
    /**
     * Adds a visual effect to navbar when user scrolls
     * Changes navbar appearance based on scroll position
     */
    const navbar = document.querySelector('nav');
    let lastScrollY = 0;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Change navbar style based on scroll position
        if (scrollY > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.boxShadow = 'none';
        }

        // Hide navbar on scroll down, show on scroll up (optional)
        if (scrollY > lastScrollY && scrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScrollY = scrollY;
    }, { passive: true });

    navbar.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';

    // ===== SCROLL PROGRESS INDICATOR =====
    /**
     * Optional: Adds a visual scroll progress line at the top
     * Uncomment if you want to use it
     */
    const progressLine = document.createElement('div');
    progressLine.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 2px;
        background: linear-gradient(90deg, #dc2626, #991b1b);
        width: 0%;
        z-index: 100;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressLine);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressLine.style.width = scrolled + '%';
    }, { passive: true });

    // ===== BUTTON HOVER EFFECTS =====
    /**
     * Adds subtle effects to all CTA buttons
     * Enhances user feedback on interaction
     */
    document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });

        // Add click feedback
        button.addEventListener('click', function() {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                width: 20px;
                height: 20px;
                animation: rippleAnimation 0.6s ease-out;
                pointer-events: none;
            `;

            // Add ripple animation if not exists
            if (!document.querySelector('style[data-ripple]')) {
                const style = document.createElement('style');
                style.setAttribute('data-ripple', 'true');
                style.textContent = `
                    @keyframes rippleAnimation {
                        0% {
                            transform: scale(0);
                            opacity: 1;
                        }
                        100% {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }

            // Get click position
            const rect = this.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            ripple.style.left = (x - 10) + 'px';
            ripple.style.top = (y - 10) + 'px';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            // Remove ripple after animation
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ===== LAZY LOAD IMAGES =====
    /**
     * Implements lazy loading for images
     * Improves page load performance
     */
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===== DARK MODE / LIGHT MODE TOGGLE (Optional) =====
    /**
     * Uncomment if you want to add dark/light mode functionality
     */
    // const toggleTheme = () => {
    //     document.body.classList.toggle('light-mode');
    //     localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
    // };

    // ===== PARALLAX SCROLL EFFECT (Optional) =====
    /**
     * Creates parallax scrolling effect for hero section
     * Uncomment to enable
     */
    // const heroSection = document.querySelector('.hero-bg');
    // window.addEventListener('scroll', () => {
    //     const scrollPosition = window.scrollY;
    //     if (scrollPosition < window.innerHeight) {
    //         heroSection.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    //     }
    // }, { passive: true });

    // ===== FORM VALIDATION (If forms are added) =====
    /**
     * Validates form inputs and provides user feedback
     * Can be extended for email/contact forms
     */
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // Add your form validation logic here
            console.log('Form submitted');
        });
    });

    // ===== KEYBOARD NAVIGATION =====
    /**
     * Adds keyboard navigation support
     * Escape key closes modals and menus
     */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            mobileMenu?.classList.add('hidden');
        }
    });

    // ===== PERFORMANCE OPTIMIZATION =====
    /**
     * Requestanimationframe for smooth animations
     * Reduces CPU/GPU usage
     */
    let animationFrameId;
    const smoothScroll = () => {
        // Animation logic here
        animationFrameId = requestAnimationFrame(smoothScroll);
    };

    // ===== ACCESSIBILITY IMPROVEMENTS =====
    /**
     * Ensures keyboard users can navigate properly
     * Adds focus indicators
     */
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

    // ===== PREFERS REDUCED MOTION CHECK =====
    /**
     * Respects user's accessibility preferences
     * Disables animations if user prefers reduced motion
     */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.documentElement.style.scrollBehavior = 'auto';
        document.querySelectorAll('[style*="animation"]').forEach(el => {
            el.style.animation = 'none';
        });
    }

    // ===== WINDOW RESIZE HANDLER =====
    /**
     * Handles responsive behavior on window resize
     */
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Recalculate positions if needed
            console.log('Window resized');
        }, 250);
    });

    // ===== UTILITY FUNCTIONS =====

    /**
     * Gets scroll position percentage
     * @returns {number} Scroll percentage (0-100)
     */
    function getScrollPercentage() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        return (window.scrollY / windowHeight) * 100;
    }

    /**
     * Triggers animation on specific element
     * @param {Element} element - Target element
     * @param {string} animationName - Name of CSS animation
     */
    function triggerAnimation(element, animationName) {
        element.style.animation = `${animationName} 0.6s ease-out`;
    }

    /**
     * Smoothly scrolls to element
     * @param {Element} element - Target element
     * @param {number} offset - Scroll offset in pixels
     */
    function scrollToElement(element, offset = 0) {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }

    // Make utility functions globally accessible if needed
    window.porsche = {
        getScrollPercentage,
        triggerAnimation,
        scrollToElement
    };

    // ===== INITIALIZATION COMPLETE =====
    console.log('Porsche website initialized successfully');
});

// ===== SERVICE WORKER REGISTRATION (Optional PWA) =====
/**
 * Uncomment to enable Progressive Web App features
 */
// if ('serviceWorker' in navigator) {
//     navigator.serviceWorker.register('sw.js')
//         .then(reg => console.log('Service Worker registered'))
//         .catch(err => console.log('SW registration failed'));
// }
