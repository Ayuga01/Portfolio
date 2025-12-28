/**
 * Portfolio JavaScript
 * Vanilla JS for scroll animations, navbar state, side navigation, theme toggle, and smooth interactions
 */

(function () {
    'use strict';

    // ========================================
    // THEME TOGGLE
    // ========================================
    const initThemeToggle = () => {
        const themeToggle = document.getElementById('themeToggle');
        const html = document.documentElement;

        // Check for saved theme preference or default to dark
        const savedTheme = localStorage.getItem('theme') || 'dark';
        html.setAttribute('data-theme', savedTheme);

        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const currentTheme = html.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

                html.setAttribute('data-theme', newTheme);
                localStorage.setItem('theme', newTheme);

                // Add a subtle animation
                themeToggle.style.transform = 'rotate(360deg)';
                setTimeout(() => {
                    themeToggle.style.transform = '';
                }, 300);
            });
        }
    };

    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    const initScrollReveal = () => {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -80px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal-up').forEach(el => {
            observer.observe(el);
        });
    };

    // ========================================
    // NAVBAR STATE
    // ========================================
    const initNavbar = () => {
        const navbar = document.getElementById('navbar');
        const navToggle = document.getElementById('navToggle');
        const navLinks = document.querySelector('.nav-links');

        // Scroll state
        const handleScroll = () => {
            const currentScroll = window.scrollY;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };

        // Throttle scroll handler
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        // Mobile toggle
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                navToggle.setAttribute('aria-expanded',
                    navLinks.classList.contains('active'));
            });

            navLinks.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                });
            });
        }
    };

    // ========================================
    // SIDE NAVIGATION
    // ========================================
    const initSideNav = () => {
        const sideNavDots = document.querySelectorAll('.side-nav-dot');
        const sections = document.querySelectorAll('section[id]');

        if (!sideNavDots.length || !sections.length) return;

        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentSection = entry.target.id;

                    sideNavDots.forEach(dot => {
                        dot.classList.remove('active');
                        if (dot.dataset.section === currentSection) {
                            dot.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            observer.observe(section);
        });
    };

    // ========================================
    // SMOOTH SCROLL
    // ========================================
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');

                if (targetId === '#') return;

                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const navHeight = document.getElementById('navbar').offsetHeight;
                    const targetPosition = targetElement.offsetTop - navHeight - 40;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ========================================
    // HERO ANIMATION ON LOAD
    // ========================================
    const initHeroAnimation = () => {
        setTimeout(() => {
            document.querySelectorAll('.hero .reveal-up').forEach(el => {
                el.classList.add('visible');
            });
        }, 100);
    };

    // ========================================
    // INITIALIZE
    // ========================================
    const init = () => {
        initThemeToggle();
        initScrollReveal();
        initNavbar();
        initSideNav();
        initSmoothScroll();
        initHeroAnimation();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
