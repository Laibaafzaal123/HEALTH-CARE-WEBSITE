const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');
  const mobileCta = document.getElementById('mobile-cta');
  const overlay = document.getElementById('mobile-overlay');

  function openMenu() {
      nav.classList.remove('hidden');
      mobileCta.classList.remove('hidden');
      nav.classList.add('animate-slide-down');
      iconOpen.classList.add('hidden');
      iconClose.classList.remove('hidden');
      btn.setAttribute('aria-expanded', 'true');
      overlay?.classList.add('active');
      setTimeout(() => nav.classList.remove('animate-slide-down'), 300);
  }

  function closeMenu() {
      nav.classList.add('hidden');
      mobileCta.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      overlay?.classList.remove('active');
  }

  btn.addEventListener('click', () => {
      if (nav.classList.contains('hidden')) {
          openMenu();
      } else {
          closeMenu();
      }
  });

  document.addEventListener('click', (e) => {
      if (window.innerWidth >= 768) return;
      if (!btn.contains(e.target) && !nav.contains(e.target)) {
          closeMenu();
      }
  });

  overlay?.addEventListener('click', closeMenu);
  // SweetAlert for Book Now
const bookBtn = document.getElementById('book-btn');
bookBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent form default
    Swal.fire({
        icon: 'success',
        title: 'Booked!',
        text: 'Your appointment has been successfully booked.',
        confirmButtonColor: '#0084D4'
    });
});

// SweetAlert for Contact Us
const contactBtn = document.getElementById('contact-btn');
contactBtn.addEventListener('click', (e) => {
    e.preventDefault(); // Prevent default behavior
    Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'Our help desk will contact you soon.',
        confirmButtonColor: '#0084D4'
    });
});

