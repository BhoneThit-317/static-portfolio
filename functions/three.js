   // Register GSAP plugins
        let thisYear = new Date().getFullYear();
        document.getElementById('footerText').innerHTML = `© ${thisYear} Bhone Thit. Crafted with passion and cutting-edge technology ✨`;
        gsap.registerPlugin(ScrollTrigger);

        // Global variables
        let scene, camera, renderer, particles, globe, animationId;
        let mouseX = 0, mouseY = 0;
        let windowHalfX = window.innerWidth / 2;
        let windowHalfY = window.innerHeight / 2;

        // Initialize everything after page load
        window.addEventListener('load', () => {
            initLoader();
            initCursor();
            initThreeJS();
            initAnimations();
            initScrollEffects();
            initFormHandling();
            initScrollProgress();
            
            // Hide loader after everything is ready
            setTimeout(() => {
                document.getElementById('loader').classList.add('hidden');
            }, 1500);
        });

        // Loader initialization
        function initLoader() {
            const loader = document.getElementById('loader');
            
            // Animate loader elements
            gsap.fromTo('.loader-animation', 
                { scale: 0, rotation: 0 },
                { scale: 1, rotation: 360, duration: 1, ease: "back.out(1.7)" }
            );
        }

        // Advanced cursor system
        function initCursor() {
            const cursor = document.getElementById('cursor');
            const follower = document.getElementById('cursorFollower');

            let mouseX = 0, mouseY = 0;
            let followerX = 0, followerY = 0;

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                cursor.style.transform = `translate3d(${mouseX - 10}px, ${mouseY - 10}px, 0)`;
            });

            function animateFollower() {
                followerX += (mouseX - followerX - 20) * 0.15;
                followerY += (mouseY - followerY - 20) * 0.15;
                follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
                requestAnimationFrame(animateFollower);
            }
            animateFollower();

            // Cursor hover effects
            const hoverTargets = [
                ...document.querySelectorAll('a, button, .cta-button, .nav-item, .submit-button')
            ];
            hoverTargets.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.classList.add('cursor-hover');
                    follower.style.opacity = 0.8;
                });
                el.addEventListener('mouseleave', () => {
                    cursor.classList.remove('cursor-hover');
                    follower.style.opacity = 0.5;
                });
            });
        }

        // Three.js background
        function initThreeJS() {
            const container = document.getElementById('threejs-container');
            scene = new THREE.Scene();

            camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 60;

            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            container.appendChild(renderer.domElement);

            // Add globe
            const globeGeometry = new THREE.SphereGeometry(18, 64, 64);
            const globeMaterial = new THREE.MeshStandardMaterial({
                color: 0x00d9ff,
                transparent: true,
                opacity: 0.18,
                roughness: 0.6,
                metalness: 0.7
            });
            globe = new THREE.Mesh(globeGeometry, globeMaterial);
            scene.add(globe);

            // Add particles
            const particleGeometry = new THREE.BufferGeometry();
            const particleCount = 400;
            const positions = [];
            for (let i = 0; i < particleCount; i++) {
                const phi = Math.acos(2 * Math.random() - 1);
                const theta = 2 * Math.PI * Math.random();
                const r = 20 + Math.random() * 6;
                positions.push(
                    r * Math.sin(phi) * Math.cos(theta),
                    r * Math.sin(phi) * Math.sin(theta),
                    r * Math.cos(phi)
                );
            }
            particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            const particleMaterial = new THREE.PointsMaterial({
                color: 0xff6b9d,
                size: 0.8,
                transparent: true,
                opacity: 0.7
            });
            particles = new THREE.Points(particleGeometry, particleMaterial);
            scene.add(particles);

            // Lighting
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
            scene.add(ambientLight);
            const directionalLight = new THREE.DirectionalLight(0x00d9ff, 1.2);
            directionalLight.position.set(30, 40, 50);
            scene.add(directionalLight);

            // Animation loop
            function animate() {
                globe.rotation.y += 0.002;
                particles.rotation.y -= 0.001;
                renderer.render(scene, camera);
                animationId = requestAnimationFrame(animate);
            }
            animate();

            // Responsive resize
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }

        // GSAP entrance animations
        function initAnimations() {
            gsap.to('.hero-badge', { opacity: 1, y: 0, duration: 1, delay: 0.3 });
            gsap.to('.hero h1', { opacity: 1, y: 0, duration: 1, delay: 0.5 });
            gsap.to('.hero-subtitle', { opacity: 1, y: 0, duration: 1, delay: 0.7 });
            gsap.to('.hero-cta', { opacity: 1, y: 0, duration: 1, delay: 0.9 });

            gsap.utils.toArray('.fade-in-up').forEach((el, i) => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.3 + i * 0.2,
                    scrollTrigger: { trigger: el, start: 'top 80%' }
                });
            });
            gsap.utils.toArray('.fade-in-left').forEach((el, i) => {
                gsap.to(el, {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    delay: 0.3 + i * 0.2,
                    scrollTrigger: { trigger: el, start: 'top 85%' }
                });
            });
            gsap.utils.toArray('.fade-in-right').forEach((el, i) => {
                gsap.to(el, {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    delay: 0.3 + i * 0.2,
                    scrollTrigger: { trigger: el, start: 'top 85%' }
                });
            });
            gsap.utils.toArray('.scale-in').forEach((el, i) => {
                gsap.to(el, {
                    opacity: 1,
                    scale: 1,
                    duration: 1,
                    delay: 0.3 + i * 0.15,
                    scrollTrigger: { trigger: el, start: 'top 90%' }
                });
            });
            gsap.utils.toArray('.project-card').forEach((el, i) => {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.2 + i * 0.15,
                    scrollTrigger: { trigger: el, start: 'top 85%' }
                });
            });
        }

        // Scroll-triggered effects
        function initScrollEffects() {
            // Smooth scroll for nav links
            document.querySelectorAll('.nav-item').forEach(link => {
                link.addEventListener('click', function(e) {
                    const targetId = this.getAttribute('href').replace('#', '');
                    const target = document.getElementById(targetId);
                    if (target) {
                        e.preventDefault();
                        window.scrollTo({
                            top: target.offsetTop - 40,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }

        // Contact form handling
        function initFormHandling() {
            const form = document.getElementById('contactForm');
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                // Simple feedback animation
                gsap.to(form, { scale: 0.98, duration: 0.2, yoyo: true, repeat: 1 });
                setTimeout(() => {
                    alert('Thank you for reaching out! I will get back to you soon.');
                    form.reset();
                }, 600);
            });
        }

        // Scroll progress bar
        function initScrollProgress() {
            const progressBar = document.getElementById('scrollProgress');
            window.addEventListener('scroll', () => {
                const scrollTop = window.scrollY;
                const docHeight = document.body.scrollHeight - window.innerHeight;
                const progress = (scrollTop / docHeight) * 100;
                progressBar.style.width = progress + '%';
            });
        }