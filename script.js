document.addEventListener('DOMContentLoaded', () => {
    // Hide preloader once the DOM and basic resources are ready
    const preloader = document.getElementById('preloader');

    // Fallback simply in case the image loading takes too long
    window.addEventListener('load', () => {
        if (preloader) preloader.classList.add('preloader-hidden');
    });

    // ==========================================================================
    // 1. Mobile Navigation Toggle
    // ==========================================================================
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navbar = document.querySelector('.navbar');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }));

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 2. Intersection Observer for Fade Animations
    // ==========================================================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Trigger Count Up if it's a stat number
                if (entry.target.classList.contains('stat-item') && !entry.target.classList.contains('counted')) {
                    const numElement = entry.target.querySelector('.stat-number');
                    if (numElement) {
                        animateValue(numElement, 0, parseInt(numElement.getAttribute('data-target')), 2000);
                        entry.target.classList.add('counted');
                    }
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-up, .fade-in, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // ==========================================================================
    // 3. Stats Count Up Animation
    // ==========================================================================
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start) + (end > 1000 ? '+' : '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // ==========================================================================
    // 4. Portfolio Filtering
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 10);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    // Initialize portfolio to show only the active category on page load
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    if (activeFilterBtn) {
        const initialValue = activeFilterBtn.getAttribute('data-filter');
        portfolioItems.forEach(item => {
            if (initialValue === 'all' || item.getAttribute('data-category') === initialValue) {
                item.style.display = 'block';
                item.style.opacity = '1';
            } else {
                item.style.display = 'none';
                item.style.opacity = '0';
            }
        });
    }

    // ==========================================================================
    // 4.5 Drag-to-Scroll for Portfolio Grid
    // ==========================================================================
    const slider = document.querySelector('.portfolio-grid');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (slider) {
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.style.cursor = 'grabbing';
            // Disable native smooth scroll behavior during manual drag for instantaneous response
            slider.style.scrollBehavior = 'auto';
            slider.style.scrollSnapType = 'none';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.style.cursor = 'grab';
            slider.style.scrollBehavior = 'smooth';
            slider.style.scrollSnapType = 'x mandatory';
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.style.cursor = 'grab';
            slider.style.scrollBehavior = 'smooth';
            slider.style.scrollSnapType = 'x mandatory';
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast multiplier
            slider.scrollLeft = scrollLeft - walk;
        });
    }

    // ==========================================================================
    // 5. Canvas Hero Scroll Animation
    // ==========================================================================
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const context = canvas.getContext('2d');
    const heroSection = document.getElementById('home');

    // Set canvas dimensions
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        renderFrame(images[lastFrameIndex]);
    });

    // Number of frames in our sequence
    const frameCount = 240;

    // Pad number with leading zeros (e.g., 1 -> '001')
    const currentFrame = index => {
        const folderNum = Math.ceil(index / 30);
        const folder = `ezgif-${folderNum}`;
        return `${folder}/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;
    };

    // Array to store preloaded images
    const images = [];
    let imagesLoaded = 0;
    let lastFrameIndex = 0;

    // Function to calculate image dimensions to cover the canvas (like background-size: cover)
    function renderFrame(img) {
        if (!img) return;

        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let renderWidth, renderHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            renderWidth = canvas.width;
            renderHeight = canvas.width / imgRatio;
            offsetX = 0;
            offsetY = (canvas.height - renderHeight) / 2;
        } else {
            renderHeight = canvas.height;
            renderWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - renderWidth) / 2;
            offsetY = 0;
        }

        // Clear canvas and draw new frame
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    }

    // Preload process
    for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        images.push(img);

        img.onload = () => {
            imagesLoaded++;
            // Render first frame as soon as it's ready
            if (i === 1) {
                renderFrame(images[0]);
                // Ensure preloader hides exactly when the first frame of the hero is ready to avoid flashing
                if (preloader) preloader.classList.add('preloader-hidden');
            }
        };
    }

    // Handle Scroll event linked to canvas frames
    window.addEventListener('scroll', () => {
        // Only run animation while hero section is in view
        const heroRect = heroSection.getBoundingClientRect();

        // When heroRect.top is 0, we are at the top of the section.
        // It goes negative as we scroll down.
        // When it reaches -(heroSection height - window height), we are at the end of the scroll container.

        if (heroRect.bottom < 0) return; // Scrolled past hero section completely

        // Calculate the maximum scrollable distance within the hero section
        const maxScrollDist = heroSection.offsetHeight - window.innerHeight;

        // Current scroll amount inside the hero section
        const scrollAmount = -heroRect.top;

        // Calculate scroll fractional progress (0 to 1)
        let scrollFraction = scrollAmount / maxScrollDist;

        // Clamp fraction between 0 and 1
        scrollFraction = Math.max(0, Math.min(1, scrollFraction));

        // Determine corresponding frame index based on fraction
        // Array is 0-indexed, so frame index goes from 0 to 239.
        const targetFrameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );

        // To avoid unneccessary draws, only update if frame has changed and the image is loaded
        if (targetFrameIndex !== lastFrameIndex && targetFrameIndex < images.length && images[targetFrameIndex].complete) {
            requestAnimationFrame(() => {
                renderFrame(images[targetFrameIndex]);
            });
            lastFrameIndex = targetFrameIndex;
        }
    }, { passive: true }); // passive true for better scrolling performance

});
