(() => {
  const mount = document.getElementById('site-header');
  if (!mount) return;

  const path = (location.pathname || '').split('/').pop() || 'index.html';
  const current = path === '' ? 'index.html' : path;
  const isHome = current === 'index.html';

  const links = [
    { href: 'index.html', label: 'Home', icon: 'fa-house' },
    { href: 'about.html', label: 'About Us', icon: 'fa-circle-info' },
    { href: 'programs.html', label: 'Programs', icon: 'fa-graduation-cap' },
    { href: 'gallery.html', label: 'Gallery', icon: 'fa-images' },
    { href: 'contact.html', label: 'Contact', icon: 'fa-envelope' },
  ];

  // Fixed + spacer: `body { overflow-x: hidden }` breaks `position: sticky` in many browsers.
  const navClass = isHome
    ? 'bg-white/80 backdrop-blur-md fixed top-0 left-0 right-0 z-40 border-b border-gray-100 shadow-sm'
    : 'bg-white fixed top-0 left-0 right-0 z-40 border-b border-gray-100 shadow-sm';

  const desktopLinkClass = (href) =>
    href === current
      ? 'text-primary border-b-2 border-primary pb-1'
      : 'hover:text-primary transition-colors';

  const drawerLinkClass = (href) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-purple-50 hover:text-primary transition-colors${
      href === current ? ' bg-purple-50 text-primary' : ''
    }`;

  mount.innerHTML = `
    <nav class="${navClass}">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <div class="flex items-center gap-2">
            <div class="text-3xl text-yellow-500">
              <i class="fa-solid fa-star"></i>
            </div>
            <div class="leading-tight">
              <h1 class="text-primary font-black text-xl tracking-tight">Little Stars</h1>
              <p class="text-xs text-gray-500 font-bold tracking-widest uppercase">Nursery School</p>
            </div>
          </div>

          <div class="hidden lg:flex space-x-8 items-center font-bold text-gray-600">
            ${links
              .map(
                (l) =>
                  `<a href="${l.href}" class="${desktopLinkClass(l.href)}">${l.label}</a>`
              )
              .join('')}
          </div>

          <div class="hidden lg:block">
            <a href="#" class="${
              isHome
                ? 'bg-green-500 hover:bg-green-600 text-white font-bold py-2.5 px-6 rounded-full transition-all flex items-center gap-2 shadow-md hover:shadow-lg'
                : 'bg-[#22c55e] hover:bg-[#16a34a] text-white font-bold py-2.5 px-6 rounded-full transition-all flex items-center gap-2 shadow-sm hover:shadow-md'
            }">
              <i class="fa-brands fa-whatsapp text-xl"></i>
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div class="lg:hidden flex items-center">
            <button id="mobile-menu-btn" class="text-primary text-2xl" aria-label="Open menu">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div class="h-20 shrink-0" aria-hidden="true"></div>

    <div id="drawer-overlay" class="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] hidden transition-opacity duration-300 opacity-0"></div>

    <div id="mobile-menu" class="fixed top-0 right-0 h-full w-[80%] max-w-[320px] bg-white z-[70] shadow-2xl transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col">
      <div class="flex items-center justify-between px-6 py-5 border-b border-gray-100">
        <div class="flex items-center gap-2">
          <div class="text-2xl text-yellow-500"><i class="fa-solid fa-star"></i></div>
          <div class="leading-tight">
            <p class="text-primary font-black text-lg tracking-tight">Little Stars</p>
            <p class="text-xs text-gray-500 font-bold tracking-widest uppercase">Nursery School</p>
          </div>
        </div>
        <button id="drawer-close-btn" class="text-gray-400 hover:text-gray-700 text-2xl transition-colors" aria-label="Close menu">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <nav class="flex flex-col p-6 gap-1 font-bold text-gray-700 flex-1 overflow-y-auto">
        ${links
          .map(
            (l) => `
              <a href="${l.href}" class="${drawerLinkClass(l.href)}">
                <i class="fa-solid ${l.icon} text-primary w-5 text-center"></i> ${l.label}
              </a>
            `
          )
          .join('')}
      </nav>

      <div class="p-6 border-t border-gray-100">
        <a href="#" class="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full transition-all flex items-center justify-center gap-2 shadow-lg text-base">
          <i class="fa-brands fa-whatsapp text-xl"></i>
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  `;
})();

