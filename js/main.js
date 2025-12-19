/* SparkleClean Pro - Main JavaScript */

document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
    initFAQAccordion();
    initTestimonialSlider();
    initFormValidation();
    initScrollAnimations();
    initBackToTop();
    initCounterAnimation();
    initSmoothScroll();
});

/* Mobile Navigation */
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (!navToggle || !mainNav) return;
    
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        this.setAttribute('aria-expanded', this.classList.contains('active'));
    });
    
    document.addEventListener('click', function(event) {
        if (!navToggle.contains(event.target) && !mainNav.contains(event.target)) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && mainNav.classList.contains('active')) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });
    
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navToggle.classList.remove('active');
            mainNav.classList.remove('active');
        }
    });
}

/* FAQ Accordion */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;
    
    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        if (!question) return;
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(function(otherItem) {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                }
            });
            
            item.classList.toggle('active');
            this.setAttribute('aria-expanded', !isActive);
        });
        
        question.addEventListener('keydown', function(event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                this.click();
            }
        });
    });
}

/* Testimonial Slider */
function initTestimonialSlider() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;
    
    const track = slider.querySelector('.testimonials-track');
    const cards = slider.querySelectorAll('.testimonial-card');
    const prevBtn = slider.querySelector('.testimonial-btn.prev');
    const nextBtn = slider.querySelector('.testimonial-btn.next');
    const dotsContainer = slider.querySelector('.testimonial-dots');
    
    if (!track || cards.length === 0) return;
    
    let currentIndex = 0;
    let autoPlayInterval;
    const autoPlayDelay = 5000;
    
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
    
    function goToSlide(index) {
        if (index < 0) index = cards.length - 1;
        else if (index >= cards.length) index = 0;
        
        currentIndex = index;
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        
        dots.forEach(function(dot, i) {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
    
    function nextSlide() {
        goToSlide(currentIndex + 1);
    }
    
    function prevSlide() {
        goToSlide(currentIndex - 1);
    }
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
    }
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }
    
    if (prevBtn) prevBtn.addEventListener('click', function() { prevSlide(); resetAutoPlay(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { nextSlide(); resetAutoPlay(); });
    
    startAutoPlay();
    slider.addEventListener('mouseenter', function() { clearInterval(autoPlayInterval); });
    slider.addEventListener('mouseleave', function() { startAutoPlay(); });
}

/* Form Validation */
function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate="true"]');
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const formFields = form.querySelectorAll('.form-control');
            let isValid = true;
            
            formFields.forEach(function(field) {
                if (!validateField(field)) isValid = false;
            });
            
            if (isValid) {
                const messageElement = form.querySelector('.form-message');
                if (messageElement) {
                    showFormMessage(messageElement, 'success', 'Thank you! Your message has been sent successfully.');
                }
                form.reset();
            } else {
                const messageElement = form.querySelector('.form-message');
                if (messageElement) {
                    showFormMessage(messageElement, 'error', 'Please fix the errors above and try again.');
                }
            }
        });
        
        const formFields = form.querySelectorAll('.form-control');
        formFields.forEach(function(field) {
            field.addEventListener('blur', function() {
                validateField(this);
            });
            
            field.addEventListener('input', function() {
                const existingError = this.parentElement.querySelector('.field-error');
                if (existingError) existingError.remove();
                this.classList.remove('error');
            });
        });
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const isRequired = field.hasAttribute('required');
    
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) existingError.remove();
    field.classList.remove('error');
    
    if (isRequired && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    if (value && fieldType === 'email' && !validateEmail(value)) {
        showFieldError(field, 'Please enter a valid email address');
        return false;
    }
    
    if (value && fieldType === 'tel' && !validatePhone(value)) {
        showFieldError(field, 'Please enter a valid phone number');
        return false;
    }
    
    return true;
}

function showFieldError(field, message) {
    field.classList.add('error');
    const errorElement = document.createElement('span');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = 'color: var(--color-error); font-size: 0.875rem; margin-top: 0.25rem; display: block;';
    field.parentElement.appendChild(errorElement);
}

function showFormMessage(messageElement, type, message) {
    if (!messageElement) return;
    messageElement.className = 'form-message ' + type;
    messageElement.textContent = message;
    messageElement.style.display = 'block';
    setTimeout(function() { messageElement.style.display = 'none'; }, 5000);
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^[\d\s\-\+\(\)]{10,}$/.test(phone);
}

/* Scroll Animations */
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.animate-on-scroll').forEach(function(el) {
            el.classList.add('animated');
        });
        return;
    }
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.1 });
    
    document.querySelectorAll('.animate-on-scroll').forEach(function(el) {
        observer.observe(el);
    });
    
    const animatableElements = document.querySelectorAll('.feature-card, .service-card, .pricing-card, .team-card, .faq-item');
    animatableElements.forEach(function(el, index) {
        el.style.transitionDelay = (index * 0.1) + 's';
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

/* Back to Top Button */
function initBackToTop() {
    const backToTopButton = document.querySelector('.back-to-top');
    if (!backToTopButton) return;
    
    const scrollThreshold = 300;
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > scrollThreshold) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* Counter Animation */
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;
    
    if (!('IntersectionObserver' in window)) return;
    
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

function animateCounter(element) {
    const text = element.textContent;
    const match = text.match(/(\d+)(\D*)/);
    if (!match) return;
    
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    const duration = 2000;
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

/* Smooth Scroll */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(event) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            const target = document.querySelector(href);
            if (target) {
                event.preventDefault();
                const header = document.querySelector('.site-header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                target.setAttribute('tabindex', '-1');
                target.focus();
            }
        });
    });
}
