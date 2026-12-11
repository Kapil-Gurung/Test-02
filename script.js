(function() {
    'use strict';

    // ==========================================
    // PRELOADER
    // ==========================================
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = `
        <div class="preloader-content">
            <div class="preloader-logo">
                <i class="fas fa-graduation-cap"></i>
            </div>
            <h3>Hill Point Secondary School</h3>
            <p>By Kapil Gurung & Dipson Thapa Magar</p>
            <div class="preloader-bar">
                <div class="preloader-progress"></div>
            </div>
        </div>
    `;
    document.body.appendChild(preloader);

    const preloaderStyle = document.createElement('style');
    preloaderStyle.textContent = `
        .preloader {
            position: fixed;
            inset: 0;
            background: linear-gradient(135deg, #0a1f3d, #1a3a5c);
            z-index: 999999;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        .preloader.hidden {
            opacity: 0;
            visibility: hidden;
        }
        .preloader-content {
            text-align: center;
            color: white;
        }
        .preloader-logo {
            width: 80px;
            height: 80px;
            background: rgba(201, 169, 97, 0.2);
            border: 2px solid #c9a961;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            font-size: 2.5rem;
            color: #c9a961;
            animation: pulse 1.5s ease-in-out infinite;
        }
        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
        .preloader-content h3 {
            color: white;
            font-size: 1.8rem;
            margin-bottom: 5px;
            font-family: 'Playfair Display', serif;
        }
        .preloader-content p {
            color: #c9a961;
            letter-spacing: 3px;
            text-transform: uppercase;
            font-size: 0.85rem;
            margin-bottom: 30px;
        }
        .preloader-bar {
            width: 200px;
            height: 3px;
            background: rgba(255,255,255,0.2);
            border-radius: 3px;
            overflow: hidden;
            margin: 0 auto;
        }
        .preloader-progress {
            height: 100%;
            background: #c9a961;
            width: 0;
            animation: loading 1.5s ease-in-out forwards;
        }
        @keyframes loading {
            0% { width: 0; }
            100% { width: 100%; }
        }
    `;
    document.head.appendChild(preloaderStyle);

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            setTimeout(() => preloader.remove(), 500);
        }, 1500);
    });

    // ==========================================
    // MAIN INITIALIZATION
    // ==========================================
    document.addEventListener('DOMContentLoaded', () => {

        // ==========================================
        // 1. CUSTOM CURSOR WITH SPOTLIGHT
        // ==========================================
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');
        const cursorSpotlight = document.querySelector('.cursor-spotlight');

        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;
        let spotlightX = 0, spotlightY = 0;
        let cursorVisible = true;

        if (cursorDot && window.innerWidth > 768) {
            // Track mouse position
            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;

                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
                cursorDot.style.opacity = '1';
            });

            // Smooth follow for outline
            function animateOutline() {
                outlineX += (mouseX - outlineX) * 0.15;
                outlineY += (mouseY - outlineY) * 0.15;
                cursorOutline.style.left = `${outlineX}px`;
                cursorOutline.style.top = `${outlineY}px`;
                requestAnimationFrame(animateOutline);
            }
            animateOutline();

            // Slower follow for spotlight
            function animateSpotlight() {
                spotlightX += (mouseX - spotlightX) * 0.05;
                spotlightY += (mouseY - spotlightY) * 0.05;
                cursorSpotlight.style.left = `${spotlightX}px`;
                cursorSpotlight.style.top = `${spotlightY}px`;
                requestAnimationFrame(animateSpotlight);
            }
            animateSpotlight();

            // Hover effect on interactive elements
            const hoverElements = document.querySelectorAll('a, button, .tilt-card, input, textarea, select, .gallery-item');
            hoverElements.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursorDot.classList.add('hover');
                    cursorOutline.classList.add('hover');
                });
                el.addEventListener('mouseleave', () => {
                    cursorDot.classList.remove('hover');
                    cursorOutline.classList.remove('hover');
                });
            });

            // Hide cursor when leaving window
            document.addEventListener('mouseleave', () => {
                cursorDot.style.opacity = '0';
                cursorOutline.style.opacity = '0';
                cursorSpotlight.style.opacity = '0';
            });

            document.addEventListener('mouseenter', () => {
                cursorDot.style.opacity = '1';
                cursorOutline.style.opacity = '1';
                cursorSpotlight.style.opacity = '1';
            });

            // Click effect
            document.addEventListener('mousedown', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(0.8)';
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(0.8)';
            });

            document.addEventListener('mouseup', () => {
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        }

        // ==========================================
        // 2. TYPEWRITER EFFECT
        // ==========================================
        const typewriterEl = document.querySelector('.typewriter');
        if (typewriterEl) {
            const words = ['Shaping Futures', 'Building Leaders', 'Inspiring Minds', 'Creating Excellence'];
            let wordIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let isPaused = false;

            function type() {
                const currentWord = words[wordIndex];
                
                if (isPaused) return;

                if (isDeleting) {
                    typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
                    charIndex++;
                }

                let typeSpeed = isDeleting ? 50 : 100;

                if (!isDeleting && charIndex === currentWord.length) {
                    typeSpeed = 2000;
                    isDeleting = true;
                    isPaused = true;
                    setTimeout(() => {
                        isPaused = false;
                        type();
                    }, typeSpeed);
                    return;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                    typeSpeed = 500;
                }

                setTimeout(type, typeSpeed);
            }

            setTimeout(type, 1500);
        }

        // ==========================================
        // 3. 3D TILT EFFECT WITH PERSPECTIVE
        // ==========================================
        const tiltCards = document.querySelectorAll('.tilt-card');
        
        tiltCards.forEach(card => {
            let isHovering = false;

            card.addEventListener('mousemove', (e) => {
                if (!isHovering) {
                    isHovering = true;
                    card.style.transition = 'none';
                }

                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 15;
                const rotateY = (centerX - x) / 15;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                isHovering = false;
                card.style.transition = 'transform 0.5s ease';
                card.style.transform = '';
            });
        });

        // ==========================================
        // 4. MAGNETIC BUTTONS
        // ==========================================
        const magneticBtns = document.querySelectorAll('.magnetic-btn');
        
        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
                btn.style.transition = 'transform 0.2s ease';
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
                btn.style.transition = 'transform 0.5s ease';
            });

            // Click ripple effect
            btn.addEventListener('click', (e) => {
                const ripple = document.createElement('span');
                ripple.className = 'ripple';
                const rect = btn.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                btn.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });

        // Add ripple styles
        const rippleStyle = document.createElement('style');
        rippleStyle.textContent = `
            .ripple {
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            }
            @keyframes rippleEffect {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(rippleStyle);

        // ==========================================
        // 5. MOBILE NAVIGATION
        // ==========================================
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.getElementById('nav');
        const navLinks = document.querySelectorAll('.nav-link');

        if (menuToggle && nav) {
            menuToggle.addEventListener('click', () => {
                menuToggle.classList.toggle('active');
                nav.classList.toggle('active');
                document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
            });

            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    menuToggle.classList.remove('active');
                    nav.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Close on outside click
            document.addEventListener('click', (e) => {
                if (!nav.contains(e.target) && !menuToggle.contains(e.target) && nav.classList.contains('active')) {
                    menuToggle.classList.remove('active');
                    nav.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }

        // ==========================================
        // 6. STICKY HEADER & SCROLL EFFECTS
        // ==========================================
        const header = document.getElementById('header');
        const backToTop = document.getElementById('backToTop');

        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;

            if (header) header.classList.toggle('scrolled', scrollY > 50);
            if (backToTop) backToTop.classList.toggle('show', scrollY > 400);

            updateActiveNav();
        }, { passive: true });

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // ==========================================
        // 7. ACTIVE NAV ON SCROLL
        // ==========================================
        const sections = document.querySelectorAll('section[id]');

        function updateActiveNav() {
            const scrollPosition = window.scrollY + 120;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }

        // ==========================================
        // 8. SMOOTH SCROLLING
        // ==========================================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
                }
            });
        });

        // ==========================================
        // 9. SCROLL-TRIGGERED REVEALS
        // ==========================================
        const revealElements = document.querySelectorAll(
            '.vm-card, .academic-card, .facility-card, .gallery-item, .step, .contact-item, .feature, .stat-item, .about-content, .section-header'
        );

        revealElements.forEach((el, index) => {
            const revealTypes = ['reveal-fade-up', 'reveal-fade-left', 'reveal-fade-right', 'reveal-scale'];
            const revealType = revealTypes[index % revealTypes.length];
            el.classList.add(revealType);
            el.style.transitionDelay = `${(index % 6) * 0.1}s`;
        });

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));

        // ==========================================
        // 10. ANIMATED COUNTER
        // ==========================================
        const counters = document.querySelectorAll('.stat-number');
        let counterAnimated = false;

        function animateCounter(counter) {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeProgress = 1 - Math.pow(1 - progress, 4);
                const currentValue = Math.floor(easeProgress * target);

                counter.textContent = currentValue + (target === 98 ? '%' : '+');

                if (progress < 1) {
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target + (target === 98 ? '%' : '+');
                }
            }
            requestAnimationFrame(update);
        }

        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            const statsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !counterAnimated) {
                        counters.forEach(animateCounter);
                        counterAnimated = true;
                        statsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });
            statsObserver.observe(statsSection);
        }

        // ==========================================
        // 11. CONFETTI EFFECT
        // ==========================================
        function createConfetti() {
            const container = document.getElementById('confettiContainer');
            const colors = ['#c9a961', '#0a1f3d', '#1a3a5c', '#a8894d', '#ffffff'];
            const confettiCount = 150;

            for (let i = 0; i < confettiCount; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 2 + 's';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                confetti.style.width = (Math.random() * 10 + 5) + 'px';
                confetti.style.height = confetti.style.width;
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                container.appendChild(confetti);

                setTimeout(() => confetti.remove(), 5000);
            }
        }

        // ==========================================
        // 12. ADMISSION FORM WITH VALIDATION
        // ==========================================
        const admissionForm = document.getElementById('admissionForm');
        if (admissionForm) {
            admissionForm.addEventListener('submit', (e) => {
                e.preventDefault();

                // Validate form
                if (!validateForm(admissionForm)) return;

                const btn = admissionForm.querySelector('button[type="submit"]');
                const originalHTML = btn.innerHTML;

                btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
                btn.disabled = true;

                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> Submitted!';
                    btn.style.background = '#10b981';
                    
                    // Trigger confetti!
                    createConfetti();

                    setTimeout(() => {
                        admissionForm.reset();
                        btn.innerHTML = originalHTML;
                        btn.disabled = false;
                        btn.style.background = '';
                        showNotification('Thank you for your inquiry! We will contact you soon.', 'success');
                    }, 2500);
                }, 1500);
            });

            // Real-time validation
            admissionForm.querySelectorAll('input, select, textarea').forEach(field => {
                field.addEventListener('blur', () => validateField(field));
                field.addEventListener('input', () => {
                    if (field.classList.contains('error')) {
                        validateField(field);
                    }
                });
            });
        }

        function validateForm(form) {
            let isValid = true;
            form.querySelectorAll('[required]').forEach(field => {
                if (!validateField(field)) isValid = false;
            });
            return isValid;
        }

        function validateField(field) {
            let isValid = true;
            const value = field.value.trim();

            const existingError = field.parentElement.querySelector('.field-error');
            if (existingError) existingError.remove();
            field.classList.remove('error');

            if (field.required && !value) {
                isValid = false;
            } else if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) isValid = false;
            } else if (field.type === 'tel' && value) {
                const phoneRegex = /^[\d\s\-\+\(\)]{8,15}$/;
                if (!phoneRegex.test(value)) isValid = false;
            }

            if (!isValid) {
                field.classList.add('error');
                const error = document.createElement('span');
                error.className = 'field-error';
                error.textContent = getErrorMessage(field);
                error.style.cssText = `
                    color: #ef4444;
                    font-size: 0.8rem;
                    margin-top: 5px;
                    display: block;
                `;
                field.parentElement.appendChild(error);
            }

            return isValid;
        }

        function getErrorMessage(field) {
            if (field.type === 'email') return 'Please enter a valid email address';
            if (field.type === 'tel') return 'Please enter a valid phone number';
            return 'This field is required';
        }

        // ==========================================
        // 13. NOTIFICATION SYSTEM
        // ==========================================
        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;

            const icons = {
                success: 'fa-check-circle',
                error: 'fa-exclamation-circle',
                info: 'fa-info-circle',
                warning: 'fa-exclamation-triangle'
            };

            notification.innerHTML = `
                <i class="fas ${icons[type]}"></i>
                <span>${message}</span>
                <button class="notification-close"><i class="fas fa-times"></i></button>
            `;

            if (!document.getElementById('notification-style')) {
                const style = document.createElement('style');
                style.id = 'notification-style';
                style.textContent = `
                    .notification {
                        position: fixed;
                        top: 100px;
                        right: 20px;
                        background: white;
                        padding: 15px 20px;
                        border-radius: 8px;
                        box-shadow: 0 10px 40px rgba(0,0,0,0.15);
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        z-index: 99999;
                        animation: slideInRight 0.4s ease;
                        max-width: 400px;
                        border-left: 4px solid;
                    }
                    @keyframes slideInRight {
                        from { transform: translateX(120%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    .notification-success { border-color: #10b981; }
                    .notification-success i:first-child { color: #10b981; }
                    .notification-error { border-color: #ef4444; }
                    .notification-error i:first-child { color: #ef4444; }
                    .notification-info { border-color: #3b82f6; }
                    .notification-info i:first-child { color: #3b82f6; }
                    .notification-close {
                        background: none;
                        border: none;
                        cursor: pointer;
                        color: #64748b;
                        padding: 0;
                        margin-left: auto;
                    }
                `;
                document.head.appendChild(style);
            }

            document.body.appendChild(notification);

            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => removeNotification(notification));

            setTimeout(() => removeNotification(notification), 5000);
        }

        function removeNotification(notification) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }

        // ==========================================
        // 14. GALLERY LIGHTBOX
        // ==========================================
        const galleryItems = document.querySelectorAll('.gallery-item');
        let currentImageIndex = 0;
        const galleryImages = [];

        galleryItems.forEach((item, index) => {
            const img = item.querySelector('img');
            galleryImages.push({ src: img.src, alt: img.alt });

            item.addEventListener('click', () => {
                currentImageIndex = index;
                openLightbox(currentImageIndex);
            });
        });

        function openLightbox(index) {
            const existingLightbox = document.querySelector('.lightbox');
            if (existingLightbox) existingLightbox.remove();

            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <button class="lightbox-nav lightbox-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
                <div class="lightbox-content">
                    <img src="${galleryImages[index].src}" alt="${galleryImages[index].alt}">
                    <div class="lightbox-caption">${galleryImages[index].alt}</div>
                    <div class="lightbox-counter">${index + 1} / ${galleryImages.length}</div>
                </div>
                <button class="lightbox-nav lightbox-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
                <button class="lightbox-close" aria-label="Close"><i class="fas fa-times"></i></button>
            `;
            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            if (!document.getElementById('lightbox-style')) {
                const style = document.createElement('style');
                style.id = 'lightbox-style';
                style.textContent = `
                    .lightbox { position: fixed; inset: 0; background: rgba(0, 0, 0, 0.95); z-index: 99999; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn 0.3s ease; }
                    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                    .lightbox-content { position: relative; max-width: 90%; max-height: 90vh; text-align: center; }
                    .lightbox-content img { max-width: 100%; max-height: 80vh; border-radius: 8px; box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
                    .lightbox-caption { color: white; margin-top: 15px; font-size: 1.1rem; }
                    .lightbox-counter { color: #c9a961; margin-top: 8px; font-size: 0.9rem; letter-spacing: 2px; }
                    .lightbox-close { position: absolute; top: 20px; right: 20px; background: #c9a961; color: #0a1f3d; border: none; width: 45px; height: 45px; border-radius: 50%; cursor: pointer; font-size: 1.1rem; transition: all 0.3s ease; z-index: 10; }
                    .lightbox-close:hover { background: #a8894d; transform: rotate(90deg); }
                    .lightbox-nav { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(201, 169, 97, 0.9); color: #0a1f3d; border: none; width: 50px; height: 50px; border-radius: 50%; cursor: pointer; font-size: 1.2rem; transition: all 0.3s ease; z-index: 10; }
                    .lightbox-prev { left: 20px; } .lightbox-next { right: 20px; }
                    .lightbox-nav:hover { background: #c9a961; transform: translateY(-50%) scale(1.1); }
                `;
                document.head.appendChild(style);
            }

            lightbox.querySelector('.lightbox-prev').addEventListener('click', () => navigateLightbox(-1));
            lightbox.querySelector('.lightbox-next').addEventListener('click', () => navigateLightbox(1));
            lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
            document.addEventListener('keydown', handleLightboxKeys);
        }

        function navigateLightbox(direction) {
            currentImageIndex = (currentImageIndex + direction + galleryImages.length) % galleryImages.length;
            const lightbox = document.querySelector('.lightbox');
            if (lightbox) {
                const img = lightbox.querySelector('.lightbox-content img');
                img.style.opacity = '0';
                setTimeout(() => {
                    img.src = galleryImages[currentImageIndex].src;
                    lightbox.querySelector('.lightbox-caption').textContent = galleryImages[currentImageIndex].alt;
                    lightbox.querySelector('.lightbox-counter').textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
                    img.style.opacity = '1';
                }, 200);
                img.style.transition = 'opacity 0.2s ease';
            }
        }

        function handleLightboxKeys(e) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }

        function closeLightbox() {
            const lightbox = document.querySelector('.lightbox');
            if (lightbox) {
                lightbox.style.animation = 'fadeIn 0.3s ease reverse';
                setTimeout(() => {
                    lightbox.remove();
                    document.body.style.overflow = '';
                }, 300);
            }
            document.removeEventListener('keydown', handleLightboxKeys);
        }

        // ==========================================
        // 15. ACCESSIBILITY ENHANCEMENTS
        // ==========================================
        // Skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#home';
        skipLink.textContent = 'Skip to main content';
        skipLink.className = 'skip-link';
        document.body.insertBefore(skipLink, document.body.firstChild);

        const skipStyle = document.createElement('style');
        skipStyle.textContent = `
            .skip-link {
                position: absolute;
                top: -40px;
                left: 0;
                background: #c9a961;
                color: white;
                padding: 8px 16px;
                z-index: 100000;
                transition: top 0.3s ease;
            }
            .skip-link:focus {
                top: 0;
            }
        `;
        document.head.appendChild(skipStyle);

        // ==========================================
        // 16. ERROR HANDLING
        // ==========================================
        window.addEventListener('error', (e) => {
            console.error('An error occurred:', e.error);
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Unhandled promise rejection:', e.reason);
        });

        // ==========================================
        // 17. CONSOLE BRANDING
        // ==========================================
        console.log('%c🎓 Hill Point Secondary School', 'font-size: 24px; font-weight: bold; color: #0a1f3d;');
        console.log('%cMatepani, Pokhara, Nepal', 'font-size: 14px; color: #c9a961;');
        console.log('%cUltimate Effects Edition Loaded!', 'font-size: 12px; color: #64748b; font-style: italic;');
        console.log('%c\n✨ All effects enabled: Custom cursor, 3D tilt, typewriter, confetti, glassmorphism, and more!', 'color: #64748b;');

    }); // End DOMContentLoaded

})(); // End IIFE
/* ---------- Swarm Rebuild Cursor Effect ---------- */
(function initSwarmRebuild() {
  // Only enable on desktop with fine pointer
  var hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!hasFinePointer || prefersReducedMotion) return;
  
  var swarm = document.getElementById('swarmRebuild');
  if (!swarm) return;
  
  var agents = swarm.querySelectorAll('.swarm-agent');
  var agentCount = agents.length; // Exactly 10
  
  // Physics state for each agent
  var particles = [];
  for (var i = 0; i < agentCount; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      vx: 0,
      vy: 0,
      // Target offset: arranged in a circle around the center
      angle: (i / agentCount) * Math.PI * 2,
      radius: i === 0 ? 0 : 14 // Center dot has 0 radius, others form a ring
    });
  }
  
  var mouseX = window.innerWidth / 2;
  var mouseY = window.innerHeight / 2;
  var prevMouseX = mouseX;
  var prevMouseY = mouseY;
  var mouseVelocity = 0;
  
  // Track mouse position
  document.addEventListener('mousemove', function(e) {
    prevMouseX = mouseX;
    prevMouseY = mouseY;
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Calculate velocity for scatter effect
    var dx = mouseX - prevMouseX;
    var dy = mouseY - prevMouseY;
    mouseVelocity = Math.sqrt(dx * dx + dy * dy);
  });
  
  // Animation loop
  function animate() {
    // Decay velocity when mouse stops (creates the "rebuild" snap-back)
    mouseVelocity *= 0.85; 
    
    for (var i = 0; i < agentCount; i++) {
      var p = particles[i];
      var el = agents[i];
      
      // 1. Calculate where this agent WANTS to be (the "rebuilt" shape)
      var targetX = mouseX + Math.cos(p.angle) * p.radius;
      var targetY = mouseY + Math.sin(p.angle) * p.radius;
      
      // 2. Add scatter force based on mouse movement direction and speed
      // When you move fast, they get pushed away from the target
      var scatterForce = mouseVelocity * 1.5;
      var scatterX = (mouseX - prevMouseX) * scatterForce * 0.1;
      var scatterY = (mouseY - prevMouseY) * scatterForce * 0.1;
      
      // 3. Spring physics: pull towards target + scatter
      var springStrength = 0.15; // How fast they rebuild (higher = snappier)
      var friction = 0.75;       // How much they glide (lower = more slide)
      
      var ax = (targetX + scatterX - p.x) * springStrength;
      var ay = (targetY + scatterY - p.y) * springStrength;
      
      p.vx = (p.vx + ax) * friction;
      p.vy = (p.vy + ay) * friction;
      
      p.x += p.vx;
      p.y += p.vy;
      
      // 4. Apply to DOM
      el.style.transform = 'translate(' + p.x + 'px, ' + p.y + 'px) translate(-50%, -50%)';
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
})();
