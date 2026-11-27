const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const floatingWhatsApp = document.querySelector('.floating-whatsapp');
const mobileNavigation = window.matchMedia('(max-width: 1050px)');
const obscuredWhatsAppTargets = new Set();

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 30);
}

function closeMenu() {
  menuToggle.classList.remove('open');
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
  document.body.style.overflow = '';
}

function toggleMenu() {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.classList.toggle('open', open);
  mainNav.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  document.body.style.overflow = open ? 'hidden' : '';
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
menuToggle.addEventListener('click', toggleMenu);
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
mobileNavigation.addEventListener('change', () => {
  closeMenu();
  updateFloatingWhatsApp();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

function updateFloatingWhatsApp() {
  floatingWhatsApp.classList.toggle('is-obscured', mobileNavigation.matches && obscuredWhatsAppTargets.size > 0);
}

const environmentButtons = document.querySelectorAll('.environment-options button');
const whatsappButton = document.querySelector('.whatsapp-button');

environmentButtons.forEach(button => {
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => {
    environmentButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    const message = `Olá! Conheci a Marcenaria Klain pelo site e gostaria de solicitar um orçamento para ${button.dataset.message}.`;
    whatsappButton.href = `https://wa.me/5511942630302?text=${encodeURIComponent(message)}`;
    whatsappButton.classList.add('visible');
    whatsappButton.removeAttribute('aria-disabled');
  });
});

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  const floatingWhatsAppObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) obscuredWhatsAppTargets.add(entry.target);
      else obscuredWhatsAppTargets.delete(entry.target);
    });
    updateFloatingWhatsApp();
  }, { threshold: 0.1 });

  document.querySelectorAll('#ambientes, .quality-list, .environment-selector, .contact-details, .footer-grid')
    .forEach(element => floatingWhatsAppObserver.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
}

document.getElementById('year').textContent = new Date().getFullYear();
