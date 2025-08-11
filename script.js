// MyImmune Website - Enhanced JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initNavigation();
    initHeroAnimations();
    initScrollAnimations();
    initFormValidation();
    initTestimonialSlider();
    initParticleSystem();
    initCounterAnimations();
    initSmoothScrolling();
    initMobileMenu();
    
    // Navigation functionality
    function initNavigation() {
        const navbar = document.querySelector('.navbar');
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
        
        // Mobile menu toggle
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }
        
        // Close mobile menu when clicking on links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Hero section animations
    function initHeroAnimations() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroStats = document.querySelector('.hero-stats');
        const heroCta = document.querySelector('.hero-cta');
        
        // Staggered entrance animations
        setTimeout(() => heroTitle.classList.add('animate-in'), 300);
        setTimeout(() => heroSubtitle.classList.add('animate-in'), 600);
        setTimeout(() => heroStats.classList.add('animate-in'), 900);
        setTimeout(() => heroCta.classList.add('animate-in'), 1200);
        
        // Floating animation for hero elements
        animateFloat(heroTitle, 0.5);
        animateFloat(heroSubtitle, 0.3);
    }
    
    // Scroll-triggered animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Trigger counter animations for stats
                    if (entry.target.classList.contains('tech-stats') || 
                        entry.target.classList.contains('hero-stats')) {
                        animateCounters(entry.target);
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        document.querySelectorAll('.tech-feature, .app-card, .research-item, .team-member, .testimonial-card').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Counter animations
    function initCounterAnimations() {
        const counters = document.querySelectorAll('[data-target]');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
    
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    }
    
    // Form validation and submission
    function initFormValidation() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                if (validateForm()) {
                    showFormSuccess();
                    // Here you would typically send the form data to your backend
                    console.log('Form submitted successfully');
                }
            });
            
            // Real-time validation
            const inputs = contactForm.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => validateField(input));
                input.addEventListener('input', () => clearFieldError(input));
            });
        }
    }
    
    function validateForm() {
        const form = document.getElementById('contactForm');
        const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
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
        let errorMessage = '';
        
        // Remove existing error
        clearFieldError(field);
        
        // Validation rules
        if (field.hasAttribute('required') && !value) {
            errorMessage = 'This field is required';
            isValid = false;
        } else if (field.type === 'email' && value && !isValidEmail(value)) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
        }
        
        if (!isValid) {
            showFieldError(field, errorMessage);
        }
        
        return isValid;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function showFieldError(field, message) {
        field.classList.add('error');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#ef4444';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        
        field.parentNode.appendChild(errorDiv);
    }
    
    function clearFieldError(field) {
        field.classList.remove('error');
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }
    
    function showFormSuccess() {
        const form = document.getElementById('contactForm');
        const successMessage = document.createElement('div');
        successMessage.className = 'form-success';
        successMessage.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-check-circle" style="font-size: 3rem; color: #10b981; margin-bottom: 1rem;"></i>
                <h3 style="color: #10b981; margin-bottom: 1rem;">Thank you for your interest!</h3>
                <p style="color: #6b7280;">We'll be in touch within 24 hours to discuss how MyImmune can help accelerate your research.</p>
            </div>
        `;
        
        form.innerHTML = '';
        form.appendChild(successMessage);
    }
    
    // Testimonial slider functionality
    function initTestimonialSlider() {
        const testimonials = document.querySelectorAll('.testimonial-card');
        let currentIndex = 0;
        
        // Auto-rotate testimonials
        setInterval(() => {
            testimonials.forEach((testimonial, index) => {
                testimonial.style.opacity = index === currentIndex ? '1' : '0.7';
                testimonial.style.transform = index === currentIndex ? 'scale(1.05)' : 'scale(1)';
            });
            
            currentIndex = (currentIndex + 1) % testimonials.length;
        }, 5000);
        
        // Add hover effects
        testimonials.forEach(testimonial => {
            testimonial.addEventListener('mouseenter', () => {
                testimonial.style.transform = 'scale(1.05)';
                testimonial.style.opacity = '1';
            });
            
            testimonial.addEventListener('mouseleave', () => {
                testimonial.style.transform = 'scale(1)';
                testimonial.style.opacity = '0.7';
            });
        });
    }
    
    // Particle system for hero section
    function initParticleSystem() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        
        // Create floating particles
        for (let i = 0; i < 20; i++) {
            createParticle(heroSection);
        }
        
        // Continuous particle generation
        setInterval(() => {
            if (Math.random() < 0.3) {
                createParticle(heroSection);
            }
        }, 1000);
    }
    
    function createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: ${getRandomColor()};
            border-radius: 50%;
            opacity: ${Math.random() * 0.5 + 0.3};
            pointer-events: none;
            z-index: 1;
        `;
        
        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        container.appendChild(particle);
        
        // Animate particle
        animateParticle(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 8000);
    }
    
    function animateParticle(particle) {
        const startX = parseFloat(particle.style.left);
        const startY = parseFloat(particle.style.top);
        const endX = startX + (Math.random() - 0.5) * 20;
        const endY = startY - Math.random() * 30;
        
        particle.animate([
            { 
                transform: 'translate(0, 0)',
                opacity: parseFloat(particle.style.opacity)
            },
            { 
                transform: `translate(${endX - startX}px, ${endY - startY}px)`,
                opacity: 0
            }
        ], {
            duration: 8000,
            easing: 'ease-out'
        });
    }
    
    function getRandomColor() {
        const colors = ['#0ea5e9', '#8b5cf6', '#ea580c', '#10b981'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Smooth scrolling for navigation links
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Mobile menu functionality
    function initMobileMenu() {
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
                
                // Animate hamburger to X
                const spans = navToggle.querySelectorAll('span');
                spans.forEach((span, index) => {
                    if (navToggle.classList.contains('active')) {
                        if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                        if (index === 1) span.style.opacity = '0';
                        if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                    } else {
                        span.style.transform = 'none';
                        span.style.opacity = '1';
                    }
                });
            });
        }
    }
    
    // Floating animation utility
    function animateFloat(element, intensity = 0.5) {
        if (!element) return;
        
        const keyframes = [
            { transform: 'translateY(0px)' },
            { transform: `translateY(-${10 * intensity}px)` },
            { transform: 'translateY(0px)' }
        ];
        
        element.animate(keyframes, {
            duration: 3000 + Math.random() * 2000,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    }
    
    // Parallax effect for hero section
    function initParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            const heroBackground = document.querySelector('.hero-background');
            
            if (hero && heroBackground) {
                const rate = scrolled * -0.5;
                heroBackground.style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    // Initialize parallax
    initParallax();
    
    // Add loading animation
    function showLoadingAnimation() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: opacity 0.5s ease;
            ">
                <div style="text-align: center;">
                    <div class="dna-loader" style="
                        width: 60px;
                        height: 60px;
                        margin: 0 auto 1rem;
                        position: relative;
                    ">
                        <div style="
                            width: 100%;
                            height: 100%;
                            border: 3px solid #0ea5e9;
                            border-radius: 50%;
                            border-top-color: transparent;
                            animation: spin 1s linear infinite;
                        "></div>
                    </div>
                    <h3 style="color: #0ea5e9; margin-bottom: 0.5rem;">MyImmune</h3>
                    <p style="color: #6b7280;">Decoding the future of immunology</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(loader);
        
        // Hide loader after page loads
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }, 1500);
    }
    
    // Show loading animation on page load
    showLoadingAnimation();
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        .animate-in {
            animation: slideInUp 0.8s ease forwards;
        }
        
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .floating-particle {
            transition: all 0.3s ease;
        }
        
        .navbar.scrolled {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .nav-menu.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            padding: 1rem;
            border-top: 1px solid #e5e7eb;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .form-group input.error,
        .form-group select.error,
        .form-group textarea.error {
            border-color: #ef4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
        }
        
        .field-error {
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
        }
        
        .form-success {
            animation: fadeIn 0.5s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
        }
        
        @media (max-width: 768px) {
            .nav-menu {
                display: none;
            }
            
            .nav-menu.active {
                display: flex;
            }
        }
    `;
    
    document.head.appendChild(style);
    
    // Performance optimization: Throttle scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    // Apply throttling to scroll events
    window.addEventListener('scroll', throttle(() => {
        // Scroll-based animations
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }, 16));
    
    // Add intersection observer for lazy loading images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close mobile menu
            const navMenu = document.querySelector('.nav-menu');
            const navToggle = document.querySelector('.nav-toggle');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        }
    });
    
    // Add focus management for accessibility
    document.addEventListener('focusin', (e) => {
        if (e.target.matches('.btn, input, select, textarea, a')) {
            e.target.style.outline = '2px solid #0ea5e9';
            e.target.style.outlineOffset = '2px';
        }
    });
    
    document.addEventListener('focusout', (e) => {
        if (e.target.matches('.btn, input, select, textarea, a')) {
            e.target.style.outline = 'none';
        }
    });
    
    console.log('🎉 MyImmune website enhanced with advanced animations and interactions!');
});
