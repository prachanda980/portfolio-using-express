document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle Logic
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconMenu = document.getElementById('icon-menu');
    const iconClose = document.getElementById('icon-close');

    function toggleMenu() {
        if (!mobileMenu || !iconMenu || !iconClose) return;

        // Check if menu is currently closed (max-h-0)
        const isClosed = mobileMenu.classList.contains('max-h-0');

        if (isClosed) {
            // Open Menu
            mobileMenu.classList.remove('max-h-0', 'opacity-0');
            mobileMenu.classList.add('max-h-screen', 'opacity-100');

            iconMenu.classList.add('hidden');
            iconClose.classList.remove('hidden');
        } else {
            // Close Menu
            mobileMenu.classList.remove('max-h-screen', 'opacity-100');
            mobileMenu.classList.add('max-h-0', 'opacity-0');

            iconMenu.classList.remove('hidden');
            iconClose.classList.add('hidden');
        }
    }

    if (mobileBtn) {
        mobileBtn.addEventListener('click', toggleMenu);
    }

    // Close mobile menu when any link inside it is clicked
    const mobileLinks = document.querySelectorAll('#mobile-menu a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            const isClosed = mobileMenu.classList.contains('max-h-0');
            if (!isClosed) {
                toggleMenu();
            }
        });
    });

    // Smooth Scrolling for Anchors & Close Menu on Click
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                // Close mobile menu if open
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    toggleMenu(); // Use the same function to reset icons
                }

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Typing Animation Logic
    const texts = ["Backend Developer", "Learning ML & AI"];
    const typingElement = document.getElementById('typing-text');
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        if (!typingElement) return;

        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500; // Pause before typing next
        }

        setTimeout(type, typeSpeed);
    }

    if (typingElement) {
        type(); // Start
    }

    // Blog Modal Logic
    const modal = document.getElementById('blog-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDate = document.getElementById('modal-date');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');

    document.querySelectorAll('.read-more-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const title = btn.getAttribute('data-title');
            const date = btn.getAttribute('data-date');
            const content = btn.getAttribute('data-content');

            if (modal && modalTitle && modalDate && modalBody) {
                modalTitle.textContent = title;
                modalDate.textContent = date;
                // For now we assume excerpt is the content, user said they will add content manually via JSON
                // Ideally this should fetch 'content' property, currently reusing 'excerpt' or 'content' if available
                modalBody.innerHTML = `<p>${content}</p><br/><p class="text-slate-500 italic">[Full content will be populated from JSON]</p>`;

                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        });
    });

    function closeModal() {
        if (modal) {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    // Scroll Reveal Animation using IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('reveal-hidden');
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('reveal-hidden');
        observer.observe(el);
    });
});
