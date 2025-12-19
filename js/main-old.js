/**
 * SparkleClean Pro - Main JavaScript File
 * A Professional Cleaning Company Website
 * 
 * This file contains all JavaScript functionality for the website including:
 * - Mobile navigation toggle
 * - FAQ accordion functionality
 * - Testimonial slider
 * - Form validation and submission
 * - Scroll animations
 * - Back to top button
 * - Counter animations
 */

// ============================================
// DOM CONTENT LOADED - Initialize all functions
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileNav();
    initFAQAccordion();
    initTestimonialSlider();
    initFormValidation();
    initScrollAnimations();
    initBackToTop();
    initCounterAnimation();
    initSmoothScroll();
});

// ============================================
// MOBILE NAVIGATION TOGGLE
// ============================================
/**
 * Initializes the mobile navigation toggle functionality
 * Handles the hamburger menu button click and navigation display
 */
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    // Check if elements exist
    if (!navToggle || !mainNav) return;
    
    // Toggle navigation on button click
    navToggle.addEventListener('click', function() {
        // Toggle active class on button and navigation
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        
        // Update ARIA attributes for accessibility
        const isExpanded = this.classList.contains('active');
        this.setAttribute('aria-expanded', isExpanded);
        mainNav.setAttribute('aria-hidden', !isExpanded);
    });
    
    // Close navigation when clicking outside
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !mainNav.contains(event.target)) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            mainNav.setAttribute('aria-hidden', 'true');
        }
    });
    
    // Close navigation when pressing Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && mainNav.classList.contains('active')) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            mainNav.setAttribute('aria-hidden', 'true');
            navToggle.focus(); // Return focus to toggle button
        }
    });
    
    // Handle window resize - close mobile nav when resizing to desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('active');
        }
    });
}

// ============================================
// FAQ ACCORDION FUNCTIONALITY
// ============================================
/**
 * Initializes the FAQ accordion functionality
 * Handles expanding and collapsing FAQ items
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Check if FAQ items exist
    if (faqItems.length === 0) return;
    
    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (!question || !answer) return;
        
        // Click event handler
        question.addEventListener('click', function() {
            // Check if this item is currently active
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items (optional - comment out for multiple open)
            faqItems.forEach(function(otherItem) {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    if (otherQuestion) {
                        otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
            
            // Update ARIA attributes
            this.setAttribute('aria-expanded', !isActive);
        });
        
        // Keyboard accessibility - Enter and Space keys
        question.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.click();
            }
        });
    });
}

// ============================================
// TESTIMONIAL SLIDER
// ============================================
/**
 * Initializes the testimonial slider functionality
 * Handles automatic sliding and manual navigation
 */
function initTestimonialSlider() {
    const slider = document.querySelector('.testimonials-slider');
    
    // Check if slider exists
    if (!slider) return;
    
    const track = slider.querySelector('.testimonials-track');
    const cards = slider.querySelectorAll('.testimonial-card');
    const prevBtn = slider.querySelector('.testimonial-btn.prev');
    const nextBtn = slider.querySelector('.testimonial-btn.next');
    const dotsContainer = slider.querySelector('.testimonial-dots');
    
    // Check if required elements exist
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    let autoPlayInterval;
    const autoPlayDelay = 5000; // 5 seconds
    
    // Create dots if container exists
    if (dotsContainer) {
        cards.forEach(function(_, index) {
            const dot = document.createElement('button');
            dot.classList.add('testimonial-dot');
            dot.setAttribute('aria-label', 'Go to testimonial ' + (index + 1));
            if (index === 0) dot.classList.add('active');
            
            dot.addEventListener('click', function() {
                goToSlide(index);
                resetAutoPlay();
            });
            
            dotsContainer.appendChild(dot);
        });
    }
    
    const dots = dotsContainer ? dotsContainer.querySelectorAll('.testimonial-dot') : [];
    
    /**
     * Navigate to a specific slide
     * @param {number} index - The index of the slide to navigate to
     */
    function goToSlide(index) {
        // Handle wrap-around
        if (index < 0) {
            index = cards.length - 1;
        } else if (index >= cards.length) {
            index = 0;
        }
        
        currentIndex = index;
        
        // Move track
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        
        // Update dots
        dots.forEach(function(dot, i) {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    /**
     * Go to the next slide
     */
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }
    
    /**
     * Go to the previous slide
     */
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    /**
     * Start auto-play functionality
     */
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    /**
     * Reset auto-play timer
     */
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }
    
    // Event listeners for navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            resetAutoPlay();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            resetAutoPlay();
        });
    }
    
    // Keyboard navigation
    slider.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        } else if (event.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });
    
    // Pause auto-play on hover
    slider.addEventListener('mouseenter', function() {
        clearInterval(autoPlayInterval);
    });
    
    slider.addEventListener('mouseleave', function() {
        startAutoPlay();
    });
    
    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    slider.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });
    
    slider.addEventListener('touchend', function(event) {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
            resetAutoPlay();
        }
    }
    
    // Start auto-play
    startAutoPlay();
}

// ============================================
// FORM VALIDATION AND SUBMISSION
// ============================================
/**
 * Initializes form validation and handles form submission
 */
function initFormValidation() {
    const contactForm = document.getElementById('contact-form');
    const bookingForm = document.getElementById('booking-form');
    
    // Handle contact form
    if (contactForm) {
        setupFormValidation(contactForm);
    }
    
    // Handle booking form
    if (bookingForm) {
        setupFormValidation(bookingForm);
    }
}

/**
 * Sets up validation for a specific form
 * @param {HTMLFormElement} form - The form element to validate
 */
function setupFormValidation(form) {
    const formMessage = form.querySelector('.form-message');
    
    // Real-time validation on input
    form.querySelectorAll('.form-control').forEach(function(input) {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Remove error styling as user types
            this.classList.remove('error');
            const errorMsg = this.parentElement.querySelector('.field-error');
            if (errorMsg) {
                errorMsg.remove();
            }
        });
    });
    
    // Form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validate all fields
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(function(field) {
            if (!validateField(field)) {
                isValid = false;
            }
        });
        
        // Validate email format
        const emailField = form.querySelector('input[type="email"]');
        if (emailField && !validateEmail(emailField.value)) {
            showFieldError(emailField, 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate phone format if exists
        const phoneField = form.querySelector('input[type="tel"]');
        if (phoneField && phoneField.value && !validatePhone(phoneField.value)) {
            showFieldError(phoneField, 'Please enter a valid phone number');
            isValid = false;
        }
        
        if (isValid) {
            // Show success message (in a real application, this would send data to server)
            showFormMessage(formMessage, 'success', 'Thank you for your message! We will get back to you within 24 hours.');
            
            // Reset form
            form.reset();
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            showFormMessage(formMessage, 'error', 'Please fill in all required fields correctly.');
        }
    });
}

/**
 * Validates a single form field
 * @param {HTMLElement} field - The form field to validate
 * @returns {boolean} - Whether the field is valid
 */
function validateField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    
    // Remove existing error message
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.classList.remove('error');
    
    // Check required fields
    if (isRequired && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    return true;
}

/**
 * Shows an error message for a specific field
 * @param {HTMLElement} field - The form field
 * @param {string} message - The error message to display
 */
function showFieldError(field, message) {
    field.classList.add('error');
    
    // Create error message element
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = 'color: var(--color-error); font-size: 0.875rem; margin-top: 0.25rem; display: block;';
    
    field.parentElement.appendChild(errorElement);
}

/**
 * Shows a form-level message
 * @param {HTMLElement} messageElement - The message container element
 * @param {string} type - 'success' or 'error'
 * @param {string} message - The message to display
 */
function showFormMessage(messageElement, type, message) {
    if (!messageElement) return;
    
    messageElement.className = 'form-message ' + type;
    messageElement.textContent = message;
    messageElement.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(function() {
        messageElement.style.display = 'none';
    }, 5000);
}

/**
 * Validates email format
 * @param {string} email - The email to validate
 * @returns {boolean} - Whether the email is valid
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Validates phone number format
 * @param {string} phone - The phone number to validate
 * @returns {boolean} - Whether the phone number is valid
 */
function validatePhone(phone) {
    // Accept various phone formats
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
/**
 * Initializes scroll-triggered animations using Intersection Observer
 */
function initScrollAnimations() {
    // Check for IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
        // Fallback: show all elements immediately
        document.querySelectorAll('.animate-on-scroll').forEach(function(element) {
            element.classList.add('animated');
        });
        return;
    }
    
    // Create Intersection Observer
    const observerOptions = {
        root: null, // Use viewport
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before element is in view
        threshold: 0.1 // Trigger when 10% visible
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                // Add animation class
                entry.target.classList.add('animated');
                
                // Unobserve after animation (performance optimization)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation class
    document.querySelectorAll('.animate-on-scroll').forEach(function(element) {
        observer.observe(element);
    });
    
    // Also animate feature cards, service cards, etc.
    const animatableElements = document.querySelectorAll(
        '.feature-card, .service-card, .pricing-card, .team-card, .faq-item'
    );
    
    animatableElements.forEach(function(element, index) {
        // Add staggered animation delay
        element.style.transitionDelay = (index * 0.1) + 's';
        element.classList.add('animate-on-scroll');
        observer.observe(element);
    });
}

// ============================================
// BACK TO TOP BUTTON
// ============================================
/**
 * Initializes the back-to-top button functionality
 */
function initBackToTop() {
    const backToTopButton = document.querySelector('.back-to-top');
    
    // Check if button exists
    if (!backToTopButton) return;
    
    const scrollThreshold = 300; // Show button after scrolling 300px
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > scrollThreshold) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Scroll to top on click
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Keyboard accessibility
    backToTopButton.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.click();
        }
    });
}

// ============================================
// COUNTER ANIMATION
// ============================================
/**
 * Initializes animated number counters for statistics
 */
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    // Check if stat elements exist
    if (statNumbers.length === 0) return;
    
    // Check for IntersectionObserver support
    if (!('IntersectionObserver' in window)) {
        // Fallback: show numbers immediately
        return;
    }
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(function(stat) {
        observer.observe(stat);
    });
}

/**
 * Animates a counter from 0 to its target value
 * @param {HTMLElement} element - The element containing the number
 */
function animateCounter(element) {
    const text = element.textContent;
    // Extract number and suffix (e.g., "500+" -> 500, "+")
    const match = text.match(/(\d+)(\D*)/);
    
    if (!match) return;
    
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    const increment = target / steps;
    
    const timer = setInterval(function() {
        current += increment;
        
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, stepDuration);
}

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
/**
 * Initializes smooth scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or empty
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                event.preventDefault();
                
                // Get header height for offset
                const header = document.querySelector('.site-header');
                const headerHeight = header ? header.offsetHeight : 0;
                
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update focus for accessibility
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    });
}

// ============================================
// BOOKING DATE/TIME PICKER ENHANCEMENTS
// ============================================
/**
 * Sets minimum date for booking form date input
 */
function initBookingDatePicker() {
    const dateInput = document.querySelector('input[type="date"]');
    
    if (!dateInput) return;
    
    // Set minimum date to today
    const today = new Date();
    const todayFormatted = today.toISOString().split('T')[0];
    dateInput.setAttribute('min', todayFormatted);
    
    // Set maximum date to 3 months from now
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    const maxDateFormatted = maxDate.toISOString().split('T')[0];
    dateInput.setAttribute('max', maxDateFormatted);
}

// Call booking date picker initialization
document.addEventListener('DOMContentLoaded', initBookingDatePicker);

// ============================================
// SERVICE PRICE CALCULATOR
// ============================================
/**
 * Calculates estimated price based on selected options
 * This function can be called when users select different service options
 */
function calculateEstimatedPrice() {
    const serviceSelect = document.querySelector('#service-type');
    const sizeSelect = document.querySelector('#property-size');
    const priceDisplay = document.querySelector('#estimated-price');
    
    if (!serviceSelect || !sizeSelect || !priceDisplay) return;
    
    // Base prices for each service
    const servicePrices = {
        'residential': 80,
        'office': 100,
        'deep-clean': 150,
        'move-in-out': 200,
        'one-time': 90
    };
    
    // Size multipliers
    const sizeMultipliers = {
        'small': 1,
        'medium': 1.5,
        'large': 2,
        'extra-large': 2.5
    };
    
    const basePrice = servicePrices[serviceSelect.value] || 0;
    const multiplier = sizeMultipliers[sizeSelect.value] || 1;
    const estimatedPrice = Math.round(basePrice * multiplier);
    
    priceDisplay.textContent = '£' + estimatedPrice;
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Debounce function to limit how often a function is called
 * @param {Function} func - The function to debounce
 * @param {number} wait - The delay in milliseconds
 * @returns {Function} - The debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        
        clearTimeout(timeout);
        timeout = setTimeout(function() {
            func.apply(context, args);
        }, wait);
    };
}

/**
 * Throttle function to limit how often a function is called
 * @param {Function} func - The function to throttle
 * @param {number} limit - The minimum time between calls in milliseconds
 * @returns {Function} - The throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const context = this;
        const args = arguments;
        
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(function() {
                inThrottle = false;
            }, limit);
        }
    };
}

// ============================================
// PRINT FUNCTIONALITY
// ============================================
/**
 * Handles print preparation for quotes/booking confirmations
 */
function preparePrint() {
    // Add print timestamp
    const printTimestamp = document.createElement('div');
    printTimestamp.className = 'print-timestamp';
    printTimestamp.textContent = 'Printed on: ' + new Date().toLocaleDateString();
    document.body.appendChild(printTimestamp);
    
    // Trigger print
    window.print();
    
    // Remove timestamp after printing
    setTimeout(function() {
        printTimestamp.remove();
    }, 1000);
}

