// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        const isActive = navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', isActive);
        // Prevent body scroll when menu is open
        if (isActive) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !hamburger.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

// Throttle scroll event for better performance
let ticking = false;
function updateActiveNav() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const scrollPosition = window.pageYOffset || window.scrollY;
        if (scrollPosition >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateActiveNav);
        ticking = true;
    }
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animate Skill Bars on Scroll
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

// Check if IntersectionObserver is supported
if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillProgress = entry.target;
                const width = skillProgress.getAttribute('data-width');
                if (width) {
                    skillProgress.style.width = width + '%';
                }
                skillObserver.unobserve(skillProgress);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-progress').forEach(progress => {
        skillObserver.observe(progress);
    });
} else {
    // Fallback for browsers without IntersectionObserver
    document.querySelectorAll('.skill-progress').forEach(progress => {
        const width = progress.getAttribute('data-width');
        if (width) {
            progress.style.width = width + '%';
        }
    });
}

// Navbar Background on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Fade In Animation on Scroll
if ('IntersectionObserver' in window) {
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Apply fade animation to timeline items
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(item);
    });

    // Apply fade animation to feedback cards
    const feedbackCards = document.querySelectorAll('.feedback-card');
    if (feedbackCards.length > 0) {
        if (fadeObserver) {
            feedbackCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                fadeObserver.observe(card);
            });
            
            // Fallback: Show cards after 2 seconds if observer doesn't trigger
            setTimeout(() => {
                feedbackCards.forEach(card => {
                    if (card.style.opacity === '0' || parseFloat(card.style.opacity) < 0.1) {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }
                });
            }, 2000);
        } else {
            // Show immediately if no observer
            feedbackCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }
    }

    // Apply fade animation to achievement cards
    const achievementCards = document.querySelectorAll('.achievement-card');
    if (achievementCards.length > 0) {
        if (fadeObserver) {
            achievementCards.forEach(card => {
                // Set initial hidden state
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                fadeObserver.observe(card);
            });
            
            // Fallback: Show cards after 2 seconds if observer doesn't trigger
            setTimeout(() => {
                achievementCards.forEach(card => {
                    if (card.style.opacity === '0' || parseFloat(card.style.opacity) < 0.1) {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }
                });
            }, 2000);
        } else {
            // Show immediately if no observer
            achievementCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }
    }

    // Apply fade animation to certificate cards
    const certificateCards = document.querySelectorAll('.certificate-card');
    if (certificateCards.length > 0) {
        if (fadeObserver) {
            certificateCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                fadeObserver.observe(card);
            });
            
            // Fallback: Show cards after 2 seconds if observer doesn't trigger
            setTimeout(() => {
                certificateCards.forEach(card => {
                    if (card.style.opacity === '0' || parseFloat(card.style.opacity) < 0.1) {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }
                });
            }, 2000);
        } else {
            // Show immediately if no observer
            certificateCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }
    }

    // Apply fade animation to project cards
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
        if (fadeObserver) {
            projectCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                fadeObserver.observe(card);
            });
            
            // Fallback: Show cards after 2 seconds if observer doesn't trigger
            setTimeout(() => {
                projectCards.forEach(card => {
                    if (card.style.opacity === '0' || parseFloat(card.style.opacity) < 0.1) {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }
                });
            }, 2000);
        } else {
            // Show immediately if no observer
            projectCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }
    }
} else {
    // Fallback: show all items immediately
    document.querySelectorAll('.timeline-item, .feedback-card, .achievement-card, .certificate-card, .project-card').forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    });
}

// Typing Effect for Hero Title (Optional Enhancement) - Disabled to avoid HTML parsing issues
// Uncomment if you want typing effect (requires text-only content)
/*
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const originalText = heroTitle.textContent || heroTitle.innerText;
    heroTitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < originalText.length) {
            heroTitle.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    setTimeout(typeWriter, 500);
}
*/

// Add parallax effect to hero section (disabled for better performance)
// Uncomment if you want parallax effect
/*
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});
*/

// Initialize on page load
window.addEventListener('load', () => {
    // Set initial active nav link
    if (navLinks && navLinks.length > 0) {
        navLinks[0].classList.add('active');
    }
    
    // Trigger skill bar animation if already in view
    document.querySelectorAll('.skill-progress').forEach(progress => {
        const rect = progress.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const width = progress.getAttribute('data-width');
            if (width) {
                progress.style.width = width + '%';
            }
        }
    });
});

// Handle window resize for mobile menu
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu && hamburger) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/cferdinandi/smooth-scroll@15.0.0/dist/smooth-scroll.polyfills.min.js';
    document.head.appendChild(script);
}

// Profile Photo Upload Functionality
(function() {
    const heroProfileInput = document.getElementById('heroProfileInput');
    const aboutProfileInput = document.getElementById('aboutProfileInput');
    const heroProfilePhoto = document.getElementById('heroProfilePhoto');
    const heroProfileIcon = document.getElementById('heroProfileIcon');
    const aboutProfilePhoto = document.getElementById('aboutProfilePhoto');
    const aboutIcon = document.getElementById('aboutIcon');

    // Load saved profile photos from localStorage
    function loadProfilePhotos() {
        const savedHeroPhoto = localStorage.getItem('heroProfilePhoto');
        const savedAboutPhoto = localStorage.getItem('aboutProfilePhoto');

        // Hero Profile Photo
        if (savedHeroPhoto && heroProfilePhoto && heroProfileIcon) {
            heroProfilePhoto.src = savedHeroPhoto;
            heroProfilePhoto.style.display = 'block';
            heroProfileIcon.style.display = 'none';
        } else if (heroProfilePhoto) {
            // If default src is set in HTML, show it
            const defaultSrc = heroProfilePhoto.getAttribute('data-default-src') || heroProfilePhoto.getAttribute('src');
            if (defaultSrc && defaultSrc.trim() !== '') {
                heroProfilePhoto.src = defaultSrc;
                heroProfilePhoto.style.display = 'block';
                heroProfileIcon.style.display = 'none';
            }
        }

        // About Profile Photo
        if (savedAboutPhoto && aboutProfilePhoto && aboutIcon) {
            aboutProfilePhoto.src = savedAboutPhoto;
            aboutProfilePhoto.style.display = 'block';
            aboutIcon.style.display = 'none';
        } else if (aboutProfilePhoto) {
            // If default src is set in HTML, show it
            const defaultSrc = aboutProfilePhoto.getAttribute('data-default-src') || aboutProfilePhoto.getAttribute('src');
            if (defaultSrc && defaultSrc.trim() !== '') {
                aboutProfilePhoto.src = defaultSrc;
                aboutProfilePhoto.style.display = 'block';
                aboutIcon.style.display = 'none';
            }
        }
    }

    // Handle hero profile photo upload
    if (heroProfileInput) {
        heroProfileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const photoUrl = e.target.result;
                    if (heroProfilePhoto && heroProfileIcon) {
                        heroProfilePhoto.src = photoUrl;
                        heroProfilePhoto.style.display = 'block';
                        heroProfileIcon.style.display = 'none';
                        localStorage.setItem('heroProfilePhoto', photoUrl);
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Handle about profile photo upload
    if (aboutProfileInput) {
        aboutProfileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const photoUrl = e.target.result;
                    if (aboutProfilePhoto && aboutIcon) {
                        aboutProfilePhoto.src = photoUrl;
                        aboutProfilePhoto.style.display = 'block';
                        aboutIcon.style.display = 'none';
                        localStorage.setItem('aboutProfilePhoto', photoUrl);
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Initialize on page load
    loadProfilePhotos();
})();

