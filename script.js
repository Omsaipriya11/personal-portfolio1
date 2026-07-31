/**
 * ==========================================================================
 * PERSONAL PORTFOLIO INTERACTIVE JAVASCRIPT
 * Developer: Om Sai Priya G
 * Features: Dark/Light Mode, Typing Animation, Scroll Reveal, Progress Bars,
 *           Project Filtering, Form Validation, & Mobile Drawer
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Dark / Light Theme Mode Toggle with localStorage Memory
       -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check if user previously saved a theme preference in browser localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');

    if (savedTheme) {
        body.className = savedTheme;
    } else {
        // Default to dark theme if no preference stored
        body.classList.add('dark-theme');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                body.classList.remove('dark-theme');
                body.classList.add('light-theme');
                localStorage.setItem('portfolio-theme', 'light-theme');
            } else {
                body.classList.remove('light-theme');
                body.classList.add('dark-theme');
                localStorage.setItem('portfolio-theme', 'dark-theme');
            }
        });
    }

    /* --------------------------------------------------------------------------
       2. Dynamic Typing Text Animation for Hero Section
       -------------------------------------------------------------------------- */
    const typedTextElement = document.getElementById('typed-text');

    if (typedTextElement) {
        // Read roles from data-words attribute or fallback array
        const rawWords = typedTextElement.getAttribute('data-words');
        const words = rawWords ? JSON.parse(rawWords) : ["Computer Science Student", "Full Stack Developer", "Python Enthusiast"];
        
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100; // milliseconds per character

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                // Remove character
                typedTextElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // faster deletion
            } else {
                // Add character
                typedTextElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100; // normal typing speed
            }

            // Word completed
            if (!isDeleting && charIndex === currentWord.length) {
                typingSpeed = 1800; // Pause at end of word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length; // Move to next word
                typingSpeed = 500; // Short pause before typing next word
            }

            setTimeout(typeEffect, typingSpeed);
        }

        // Start typing loop
        setTimeout(typeEffect, 500);
    }

    /* --------------------------------------------------------------------------
       3. Mobile Navigation Menu Toggle & Link Auto-Close
       -------------------------------------------------------------------------- */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-link');

    // Open Mobile Menu
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // Close Mobile Menu
    if (navClose && navMenu) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close Mobile Menu when clicking any nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) {
                navMenu.classList.remove('show-menu');
            }
        });
    });

    /* --------------------------------------------------------------------------
       4. Sticky Header Blur & Scroll-to-Top Button Visibility
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    window.addEventListener('scroll', () => {
        // Sticky Header effect on scroll
        if (window.scrollY >= 50) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }

        // Show/Hide Scroll Back to Top Button
        if (window.scrollY >= 350) {
            scrollTopBtn.classList.add('show-scroll');
        } else {
            scrollTopBtn.classList.remove('show-scroll');
        }
    });

    // Scroll to Top action
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* --------------------------------------------------------------------------
       5. Active Navigation Link Highlighting on Scroll
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id]');

    function scrollActiveHighlight() {
        const scrollY = window.pageYOffset;

        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 100;
            const sectionId = current.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (correspondingLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    correspondingLink.classList.add('active-link');
                } else {
                    correspondingLink.classList.remove('active-link');
                }
            }
        });
    }

    window.addEventListener('scroll', scrollActiveHighlight);

    /* --------------------------------------------------------------------------
       6. Project Category Filtering System
       -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.classList.remove('hide');
                    card.style.animation = 'fadeIn 0.5s ease forward';
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    /* --------------------------------------------------------------------------
       7. Scroll Reveal Animations & Animated Progress Bars / Counters
       -------------------------------------------------------------------------- */
    // Add reveal class to cards and headers dynamically
    const revealElements = document.querySelectorAll(
        '.glass-card, .section-header, .timeline-item, .project-card, .skills-group'
    );

    revealElements.forEach(el => el.classList.add('reveal-item'));

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // Animate Skill Progress Bars when skills section reveals
                if (entry.target.classList.contains('skills-group')) {
                    const progressLines = entry.target.querySelectorAll('.progress-line');
                    progressLines.forEach(line => {
                        const targetPercent = line.getAttribute('data-percent');
                        const fillSpan = line.querySelector('.progress-fill');
                        if (fillSpan && targetPercent) {
                            fillSpan.style.width = targetPercent;
                        }
                    });
                }

                // Animate Stat Counters when stat card reveals
                if (entry.target.classList.contains('stat-card')) {
                    const statNumber = entry.target.querySelector('.stat-number');
                    if (statNumber && !statNumber.classList.contains('counted')) {
                        statNumber.classList.add('counted');
                        const target = parseInt(statNumber.getAttribute('data-target'), 10) || 0;
                        animateCounter(statNumber, target, 1500);
                    }
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealOnScrollObserver.observe(el));

    // Also observe all stat cards specifically for counter animation
    document.querySelectorAll('.stat-card').forEach(stat => revealOnScrollObserver.observe(stat));

    // Number Counter Animation Helper
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    /* --------------------------------------------------------------------------
       8. Interactive Contact Form Validation & Success Toast
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formToast = document.getElementById('form-toast');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default page refresh

            // Get form input values
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');

            let isValid = true;

            // Validate Name
            if (!nameInput.value.trim()) {
                setError(nameInput, 'name-error');
                isValid = false;
            } else {
                removeError(nameInput);
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
                setError(emailInput, 'email-error');
                isValid = false;
            } else {
                removeError(emailInput);
            }

            // Validate Subject
            if (!subjectInput.value.trim()) {
                setError(subjectInput, 'subject-error');
                isValid = false;
            } else {
                removeError(subjectInput);
            }

            // Validate Message
            if (!messageInput.value.trim()) {
                setError(messageInput, 'message-error');
                isValid = false;
            } else {
                removeError(messageInput);
            }

            // If form is valid, trigger success feedback toast
            if (isValid) {
                if (formToast) {
                    formToast.classList.remove('hidden');
                    formToast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                // Reset form inputs
                contactForm.reset();

                // Auto-hide toast notification after 5 seconds
                setTimeout(() => {
                    if (formToast) {
                        formToast.classList.add('hidden');
                    }
                }, 5000);
            }
        });
    }

    function setError(inputElement, errorId) {
        const formGroup = inputElement.closest('.form-group');
        if (formGroup) {
            formGroup.classList.add('invalid');
        }
    }

    function removeError(inputElement) {
        const formGroup = inputElement.closest('.form-group');
        if (formGroup) {
            formGroup.classList.remove('invalid');
        }
    }
});
