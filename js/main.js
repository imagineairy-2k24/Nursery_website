document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-menu');
    const overlay = document.getElementById('drawer-overlay');
    const closeBtn = document.getElementById('drawer-close-btn');

    const TRANSITION_MS = 300;

    function openDrawer() {
        overlay.classList.remove('hidden');
        requestAnimationFrame(() => {
            overlay.classList.remove('opacity-0');
            overlay.classList.add('opacity-100');
        });
        drawer.classList.remove('translate-x-full');
        drawer.classList.add('translate-x-0');
        drawer.classList.remove('pointer-events-none');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
        drawer.classList.remove('translate-x-0');
        drawer.classList.add('translate-x-full');
        document.body.style.overflow = '';
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, TRANSITION_MS);
    }

    /** Close drawer, then navigate so the slide-out finishes before the page unloads. */
    function closeDrawerThenNavigate(href) {
        const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (instant) {
            window.location.assign(href);
            return;
        }
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
        drawer.classList.remove('translate-x-0');
        drawer.classList.add('translate-x-full');
        drawer.classList.add('pointer-events-none');
        document.body.style.overflow = '';
        setTimeout(() => {
            window.location.assign(href);
        }, TRANSITION_MS);
    }

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    if (drawer) {
        drawer.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || href === '#' || href.startsWith('#')) {
                    e.preventDefault();
                    closeDrawer();
                    return;
                }
                if (link.target === '_blank') {
                    e.preventDefault();
                    const url = href;
                    closeDrawer();
                    window.open(url, '_blank', 'noopener,noreferrer');
                    return;
                }
                e.preventDefault();
                closeDrawerThenNavigate(href);
            });
        });
    }
});
