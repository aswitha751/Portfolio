/**
 * ASWITHA K. Portfolio Interactions & Animations Controller
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Custom Cursor Tracker
    // ==========================================
    const cursorRing = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.custom-cursor-dot');

    if (cursorRing && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            // Instant dot movement
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;

            // Smoothed ring movement using simple animation delay
            cursorRing.animate({
                left: `${e.clientX}px`,
                top: `${e.clientY}px`
            }, { duration: 150, fill: 'forwards' });
        });

        // Hover effect listener
        const interactiveElements = document.querySelectorAll('a, button, .pro-skill-card, .timeline-card, .project-card, .cert-card, input, textarea');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('link-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('link-hover');
            });
        });
    }

    // ==========================================
    // 2. Mouse Radial Glow Follower
    // ==========================================
    const mouseGlow = document.querySelector('.mouse-glow');
    if (mouseGlow) {
        document.addEventListener('mousemove', (e) => {
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        });
    }

    // ==========================================
    // 3. Scroll Progress Indicator & Navbar Glow
    // ==========================================
    const scrollIndicator = document.getElementById('scroll-indicator');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;

        if (scrollIndicator) {
            scrollIndicator.style.width = `${scrolled}%`;
        }

        // Navbar stickiness & design transition
        if (winScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top indicator reveal
        if (winScroll > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // 4. Particle Canvas System
    // ==========================================
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];

        // Match canvas dimensions to the window
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Particle model class
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 0.4 - 0.2;
                this.speedY = Math.random() * 0.4 - 0.2;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Screen boundaries bounce loop
                if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
            }

            draw() {
                ctx.fillStyle = '#64ffda';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Instantiating particles relative to screen width
        function init() {
            particlesArray = [];
            const numParticles = Math.floor((canvas.width * canvas.height) / 15000);
            for (let i = 0; i < numParticles; i++) {
                particlesArray.push(new Particle());
            }
        }
        init();
        window.addEventListener('resize', init);

        // Drawing thin linking mesh lines
        function connectParticles() {
            const maxDistance = 120;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    const distSq = ((particlesArray[a].x - particlesArray[b].x) ** 2) +
                        ((particlesArray[a].y - particlesArray[b].y) ** 2);
                    const distance = Math.sqrt(distSq);

                    if (distance < maxDistance) {
                        const alpha = (1 - (distance / maxDistance)) * 0.15;
                        ctx.strokeStyle = `rgba(100, 255, 218, ${alpha})`;
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        // Particle game loop
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animate);
        }
        animate();
    }

    // ==========================================
    // 5. Hero Dynamic Typing Effect
    // ==========================================
    const typingElement = document.getElementById('typing-element');
    if (typingElement) {
        const roles = [
            'Electronics & Communication Engineering Student',

        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 120;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                // Pause at complete word
                typingSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 500;
            }

            setTimeout(type, typingSpeed);
        }
        setTimeout(type, 1000);
    }

    // ==========================================
    // 6. Intersection Observer (Scroll Reveal)
    // ==========================================
    const revealSections = document.querySelectorAll('.scroll-reveal');
    const progressBars = document.querySelectorAll('.progress-bar');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // If the section containing progress bars reveals, animate bars
                if (entry.target.id === 'skills') {
                    progressBars.forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width');
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealSections.forEach(section => {
        revealObserver.observe(section);
    });

    // ==========================================
    // 7. Active Navigation Highlighting on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 8. Mobile Hamburger Menu
    // ==========================================
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-links');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on link clicks
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 9. Interactive Telemetry Simulator Widget Actions
    // ==========================================
    // Socks Test Action
    const testSocksBtn = document.querySelector('.trigger-telemetry-socks');
    const pressureField = document.getElementById('sock-pressure');
    const tempField = document.getElementById('sock-temp');

    if (testSocksBtn) {
        testSocksBtn.addEventListener('click', () => {
            testSocksBtn.disabled = true;
            testSocksBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Reading...';

            let count = 0;
            const interval = setInterval(() => {
                // Generate random mock patient telemetry values
                const randomPressure = Math.floor(Math.random() * 40) + 60; // 60-100 N
                const randomBPM = Math.floor(Math.random() * 15) + 68; // 68-83 BPM

                pressureField.textContent = `${randomPressure} N`;
                tempField.textContent = `${randomBPM} BPM`;

                count++;
                if (count > 8) {
                    clearInterval(interval);
                    testSocksBtn.disabled = false;
                    testSocksBtn.innerHTML = '<i class="fa-solid fa-check"></i> Sensors OK';

                    setTimeout(() => {
                        testSocksBtn.innerHTML = '<i class="fa-solid fa-heart-pulse"></i> Test Sensors';
                    }, 2500);
                }
            }, 300);
        });
    }

    // Ambulance Route Optimization Action
    const routeAmbBtn = document.querySelector('.trigger-telemetry-amb');
    const ambSpeedField = document.getElementById('amb-speed');
    const ambRouteField = document.getElementById('amb-route');
    const gridCar = document.querySelector('.grid-car');

    if (routeAmbBtn) {
        routeAmbBtn.addEventListener('click', () => {
            routeAmbBtn.disabled = true;
            routeAmbBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Optimization Active';

            // Trigger temporary visual grid-car pulse and update stats
            gridCar.style.color = '#64ffda';
            gridCar.style.filter = 'drop-shadow(0 0 10px #64ffda)';

            setTimeout(() => {
                ambSpeedField.textContent = '82 KM/H';
                ambRouteField.textContent = 'OPTIMIZED (7.1 km)';
                ambRouteField.style.color = '#64ffda';

                routeAmbBtn.disabled = false;
                routeAmbBtn.innerHTML = '<i class="fa-solid fa-shield-halved"></i> Route Optimized';

                // Trigger Toast feedback
                showToast('Ambulance Dispatch Alert', 'Emergency routing recalculated. Dispatch delay reduced by 4.2 minutes.');

                setTimeout(() => {
                    gridCar.style.color = '#ff3300';
                    gridCar.style.filter = 'drop-shadow(0 0 5px #ff3300)';
                    routeAmbBtn.innerHTML = '<i class="fa-solid fa-map-location-dot"></i> Mock Route';
                }, 4000);
            }, 1200);
        });
    }

    // ==========================================
    // 10. CV Resume Button Trigger Action
    // ==========================================
    const cvBtn = document.getElementById('download-cv-btn');
    if (cvBtn) {
        cvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast('Resume Downloaded', 'ASWITHA_K_Resume.pdf successfully downloaded (Mock simulation).');
        });
    }

    // ==========================================
    // 11. Form Submission & Toast Alert Simulation
    // ==========================================
    const contactForm = document.getElementById('portfolio-contact-form');
    const toast = document.getElementById('toast-notif');
    const toastTitle = document.getElementById('toast-title');
    const toastMsg = document.getElementById('toast-message');

    function showToast(title, message) {
        if (toast && toastTitle && toastMsg) {
            toastTitle.textContent = title;
            toastMsg.textContent = message;
            toast.classList.add('active');

            setTimeout(() => {
                toast.classList.remove('active');
            }, 4000);
        }
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('form-submit-btn');
            const name = document.getElementById('form-name').value;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Transmitting...</span> <i class="fa-solid fa-satellite-dish fa-spin"></i>';

            setTimeout(() => {
                showToast('Transmission Successful!', `Thank you ${name}. Your message has been routed to Aswitha.`);
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
            }, 1500);
        });
    }
});
