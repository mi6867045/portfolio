/**
 * Alex Carter - Portfolio Website JavaScript Actions
 * Custom interactions: Typewriter, Scroll Reveal, Theme Switcher, Navigation, Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Theme Toggle (Dark / Light Mode)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    // Check localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        bodyElement.classList.add('light-theme');
        bodyElement.classList.remove('dark-theme');
    } else {
        bodyElement.classList.add('dark-theme');
        bodyElement.classList.remove('light-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('light-theme')) {
            bodyElement.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            bodyElement.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
        // Prevent body scrolling when menu is open
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    };

    const closeMenu = () => {
        mobileToggle.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
    };

    mobileToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !mobileToggle.contains(e.target)) {
            closeMenu();
        }
    });

    /* ==========================================================================
       Sticky Header Navigation
       ========================================================================== */
    const header = document.getElementById('header');
    
    const handleScrollHeader = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScrollHeader);
    handleScrollHeader(); // Run once in case page loads scrolled down

    /* ==========================================================================
       Typewriter Effect
       ========================================================================== */
    const dynamicTextEl = document.getElementById('dynamic-text');
    const phrases = [
        "modern web apps.",
        "interactive user experiences.",
        "scalable API services.",
        "pixel-perfect designs."
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            dynamicTextEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deleting
        } else {
            dynamicTextEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // standard typing
        }

        // Handle typing state changes
        if (!isDeleting && charIndex === currentPhrase.length) {
            // Finished typing, pause
            typingSpeed = 2000; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting, move to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // short pause before typing next
        }

        setTimeout(typeEffect, typingSpeed);
    };

    // Start Typewriter
    if (dynamicTextEl) {
        setTimeout(typeEffect, 1000);
    }

    /* ==========================================================================
       Active Navigation Track & Scroll Reveal Elements
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    // Observer options
    const sectionObserverOptions = {
        root: null,
        threshold: 0.25, // trigger when 25% of section is visible
        rootMargin: "-80px 0px 0px 0px" // offset for sticky header
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Scroll Reveal Observer
    const revealObserverOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Unobserve after revealing to prevent repeated triggering
                // revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    scrollRevealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================================================
       Contact Form Validation & Submission
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const successBanner = document.getElementById('form-success');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clean visual error states
            const formGroups = contactForm.querySelectorAll('.form-group');
            formGroups.forEach(group => group.classList.remove('invalid'));

            let isFormValid = true;

            // Simple validation rules
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');

            if (!nameInput.value.trim()) {
                nameInput.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value)) {
                emailInput.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            if (!subjectInput.value.trim()) {
                subjectInput.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            if (!messageInput.value.trim()) {
                messageInput.closest('.form-group').classList.add('invalid');
                isFormValid = false;
            }

            if (isFormValid) {
                // Change button state to submitting
                submitBtn.disabled = true;
                const origBtnText = submitBtn.querySelector('span').textContent;
                submitBtn.querySelector('span').textContent = 'Sending Message...';

                // Simulate API call delay (1.5 seconds)
                setTimeout(() => {
                    // Show success banner
                    successBanner.classList.add('show');
                    
                    // Reset form fields
                    contactForm.reset();

                    // Restore button state
                    submitBtn.disabled = false;
                    submitBtn.querySelector('span').textContent = origBtnText;

                    // Automatically hide banner after 5 seconds
                    setTimeout(() => {
                        successBanner.classList.remove('show');
                    }, 5000);

                }, 1500);
            }
        });

        // Clear error class when typing in field
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('invalid');
            });
        });
    }
});
