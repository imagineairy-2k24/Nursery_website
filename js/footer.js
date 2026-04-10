(() => {
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  const path = (location.pathname || '').split('/').pop() || 'index.html';
  const current = path === '' ? 'index.html' : path;

  const quickLinks = [
    { href: 'index.html', label: 'Home' },
    { href: 'about.html', label: 'About Us' },
    { href: 'programs.html', label: 'Programs' },
    { href: 'gallery.html', label: 'Gallery' },
    { href: 'contact.html', label: 'Contact' },
  ];

  const quickLinkClass = (href) =>
    href === current
      ? 'hover:text-yellow-400 transition-colors text-yellow-400'
      : 'hover:text-yellow-400 transition-colors';

  mount.innerHTML = `
    <footer class="bg-[#1a2332] text-gray-300 pt-16 pb-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div class="flex items-center gap-2 mb-6">
              <div class="text-3xl text-yellow-500">
                <i class="fa-solid fa-star"></i>
              </div>
              <div class="leading-tight">
                <h2 class="text-white font-black text-xl tracking-tight">Little Stars</h2>
                <p class="text-xs text-blue-300 font-bold tracking-widest uppercase">Nursery School</p>
              </div>
            </div>
            <p class="text-sm font-medium leading-relaxed mb-6">
              Nurturing young minds with care, creativity, and confidence.
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 hover:text-white transition-colors"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 hover:text-white transition-colors"><i class="fa-brands fa-instagram"></i></a>
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"><i class="fa-brands fa-youtube"></i></a>
              <a href="#" class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors"><i class="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>

          <div>
            <h3 class="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul class="space-y-3 text-sm font-medium">
              ${quickLinks
                .map(
                  (l) =>
                    `<li><a href="${l.href}" class="${quickLinkClass(l.href)}">${l.label}</a></li>`
                )
                .join('')}
            </ul>
          </div>

          <div>
            <h3 class="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul class="space-y-4 text-sm font-medium">
              <li class="flex items-start gap-3">
                <i class="fa-solid fa-location-dot mt-1 text-yellow-400"></i>
                <span>123 Green Avenue, Whitefield,<br>Bangalore - 560066</span>
              </li>
              <li class="flex items-center gap-3">
                <i class="fa-solid fa-phone text-yellow-400"></i>
                <span>+91 98765 43210</span>
              </li>
              <li class="flex items-center gap-3">
                <i class="fa-solid fa-envelope text-yellow-400"></i>
                <span>hello@littlestars.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-white font-bold text-lg mb-6">School Timings</h3>
            <ul class="space-y-4 text-sm font-medium">
              <li class="flex items-start gap-3">
                <i class="fa-regular fa-calendar mt-1 text-yellow-400"></i>
                <div>
                  <p class="text-white">Monday - Friday</p>
                  <p>8:30 AM - 1:30 PM</p>
                </div>
              </li>
              <li class="flex items-start gap-3">
                <i class="fa-regular fa-calendar mt-1 text-yellow-400"></i>
                <div>
                  <p class="text-white">Saturday</p>
                  <p>9:00 AM - 12:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500">
          <p>&copy; 2026 Little Stars Nursery School. All Rights Reserved.</p>
          <div class="flex gap-4">
            <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" class="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  `;
})();
