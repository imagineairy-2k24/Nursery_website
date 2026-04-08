document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-menu');
    const overlay = document.getElementById('drawer-overlay');
    const closeBtn = document.getElementById('drawer-close-btn');

    function openDrawer() {
        // Show overlay
        overlay.classList.remove('hidden');
        // Trigger fade-in on next frame
        requestAnimationFrame(() => {
            overlay.classList.remove('opacity-0');
            overlay.classList.add('opacity-100');
        });
        // Slide drawer in from right
        drawer.classList.remove('translate-x-full');
        drawer.classList.add('translate-x-0');
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        // Fade out overlay
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
        // Slide drawer out to right
        drawer.classList.remove('translate-x-0');
        drawer.classList.add('translate-x-full');
        // Re-enable body scroll
        document.body.style.overflow = '';
        // Hide overlay after animation completes
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
    }

    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    // Close drawer on link click (navigation)
    if (drawer) {
        drawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeDrawer);
        });
    }
});
