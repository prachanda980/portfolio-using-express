(function () {
    'use strict';

    var header = document.getElementById('site-header');
    var btn = document.getElementById('menu-btn');
    var menu = document.getElementById('mobile-menu');
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ----- Mobile menu -----
    function setMenu(open) {
        if (!btn || !menu) return;
        btn.setAttribute('aria-expanded', String(open));
        btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        menu.hidden = !open;
    }
    if (btn && menu) {
        btn.addEventListener('click', function () {
            setMenu(btn.getAttribute('aria-expanded') !== 'true');
        });
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth >= 860) setMenu(false);
        });
    }

    // ----- Scroll reveal -----
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { revealObserver.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('in'); });
    }

    // ----- Active section highlight and header border -----
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="/#"], .mobile-menu a[href^="/#"]'));
    var sections = ['about', 'experience', 'projects', 'skills', 'education', 'contact']
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);
    var currentId = null;

    function setActive(id) {
        if (id === currentId) return;
        currentId = id;
        links.forEach(function (a) {
            var active = a.getAttribute('href') === '/#' + id;
            a.classList.toggle('active', active);
            if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
    }

    function updateSpy() {
        if (!sections.length) return;
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        var line = window.innerHeight * 0.4;
        var id = null;
        sections.forEach(function (s) {
            if (s.getBoundingClientRect().top <= line) id = s.id;
        });
        if (atBottom) id = sections[sections.length - 1].id;
        setActive(id);
    }

    function onScroll() {
        if (header) header.classList.toggle('scrolled', window.scrollY > 8);
        updateSpy();
    }

    // One rAF-throttled handler keeps scrolling cheap.
    var ticking = false;
    function requestUpdate() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    }
    onScroll();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    // ----- Same-page links: smooth scroll without a full reload -----
    document.querySelectorAll('a[href^="/#"], a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var hash = a.getAttribute('href').replace(/^\//, '');
            var target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
            if (!target || window.location.pathname !== '/') return;
            e.preventDefault();
            target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
            history.replaceState(null, '', hash);
        });
    });
})();
