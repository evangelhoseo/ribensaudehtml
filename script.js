// RIBEN Saúde - Script

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------
    // 1. Mobile Navigation Menu Toggle
    // ----------------------------------------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function openMenu() {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable page scrolling
    }

    function closeMenu() {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Enable page scrolling
    }

    if (mobileMenuBtn && mobileMenuClose && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', openMenu);
        mobileMenuClose.addEventListener('click', closeMenu);
        
        // Close menu when clicking on a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close menu when clicking outside the panel
        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) {
                closeMenu();
            }
        });
    }

    // ----------------------------------------------------
    // 2. Testimonials Carousel
    // ----------------------------------------------------
    const testimonials = [
        {
            text: 'Excelente atendimento! Fui para uma consulta e fui atendida com muita agilidade e atenção. A equipe é super prestativa e o ambiente é muito agradável. Recomendo demais!',
            name: 'Marcela Teixeira',
            initial: 'M'
        },
        {
            text: 'Atendimento rápido e profissional. Consegui minha consulta no mesmo dia e o médico foi muito atencioso. Preço justo e sem burocracia. Com certeza voltarei!',
            name: 'Roberto Silva',
            initial: 'R'
        },
        {
            text: 'Lugar incrível! Fiz vários exames e as consultas foram muito bem realizadas. A equipe é atenciosa e o espaço é moderno e confortável. Já indiquei para minha família!',
            name: 'Ana Clara Moreira',
            initial: 'A'
        }
    ];

    let currentSlide = 0;
    const track = document.getElementById('carousel-track');
    const dotsContainer = document.getElementById('carousel-dots');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    function isDesktop() {
        return window.innerWidth >= 1024;
    }

    function renderTestimonials() {
        if (!track) return;
        
        track.innerHTML = '';
        
        // Determine indices to display
        const indicesToShow = [];
        indicesToShow.push(currentSlide);
        
        if (isDesktop()) {
            // Desktop displays 2 slides
            indicesToShow.push((currentSlide + 1) % testimonials.length);
        }

        // Generate slide elements
        indicesToShow.forEach(idx => {
            const item = testimonials[idx];
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.innerHTML = `
                <div class="quote-icon">&quot;</div>
                <p class="testimonial-text">${item.text}</p>
                <div class="testimonial-author">
                    <div class="author-avatar">${item.initial}</div>
                    <div>
                        <strong>${item.name}</strong>
                        <div class="stars">★★★★★</div>
                    </div>
                </div>
            `;
            track.appendChild(card);
        });

        renderDots();
    }

    function renderDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';

        testimonials.forEach((_, idx) => {
            const dot = document.createElement('button');
            dot.className = `carousel-dot ${idx === currentSlide ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Depoimento ${idx + 1}`);
            dot.addEventListener('click', () => {
                currentSlide = idx;
                renderTestimonials();
            });
            dotsContainer.appendChild(dot);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % testimonials.length;
        renderTestimonials();
    }

    function prevSlide() {
        currentSlide = currentSlide === 0 ? testimonials.length - 1 : currentSlide - 1;
        renderTestimonials();
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }

    // Initialize carousel
    renderTestimonials();

    // Rerender on resize to adjust number of visible slides (1 vs 2)
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(renderTestimonials, 100);
    });

});
