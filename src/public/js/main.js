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

            let codeExamples = [];
            try {
                codeExamples = JSON.parse(btn.getAttribute('data-code-examples') || '[]');
            } catch (e) {
                console.error('Error parsing code examples:', e);
            }

            if (modal && modalTitle && modalDate && modalBody) {
                modalTitle.textContent = title;
                modalDate.textContent = date;

                let htmlContent = `<div class="space-y-6"><p>${content}</p></div>`;

                if (codeExamples.length > 0) {
                    htmlContent += `<div class="mt-8 space-y-8">`;

                    codeExamples.forEach(example => {
                        htmlContent += `
                            <div>
                                ${example.title ? `<h4 class="text-white font-bold text-lg mb-2 flex items-center gap-2"><span class="w-1 h-4 bg-blue-500 rounded-full"></span>${example.title}</h4>` : ''}
                                ${example.description ? `<p class="text-slate-400 text-sm mb-4 leading-relaxed">${example.description}</p>` : ''}
                                
                                <div class="rounded-xl overflow-hidden border border-blue-900/30 bg-[#0a0a0a] shadow-lg shadow-blue-900/10">
                                    <div class="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5">
                                        <div class="flex items-center gap-3">
                                            <div class="flex gap-1.5">
                                                <div class="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
                                                <div class="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
                                                <div class="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
                                            </div>
                                            <span class="text-xs font-mono text-blue-400 uppercase tracking-wider">${example.language || 'text'}</span>
                                        </div>
                                        <button class="text-xs text-slate-500 hover:text-white transition" onclick="navigator.clipboard.writeText(this.parentElement.nextElementSibling.innerText).then(() => this.textContent = 'Copied!').catch(() => this.textContent = 'Error')">Copy</button>
                                    </div>
                                    <pre class="p-4 overflow-x-auto custom-scrollbar"><code class="text-sm font-mono text-slate-300 whitespace-pre block">${example.code}</code></pre>
                                </div>
                            </div>
                        `;
                    });

                    htmlContent += `</div>`;
                }

                modalBody.innerHTML = htmlContent;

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
