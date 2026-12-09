const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}));

// Progressive reveal, with a graceful fallback for browsers without IntersectionObserver.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach((item, index) => {
    if (item.classList.contains('service-row') || item.classList.contains('skill-group') || item.classList.contains('timeline-item')) {
      item.style.setProperty('--delay', `${(index % 4) * 65}ms`);
    }
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Project filters
const filterButtons = document.querySelectorAll('.filter-button');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    projectCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Case-study dialog: content is deliberately labelled as sample material.
const projectData = {
  north: {
    category: 'BUSINESS WEBSITE · SAMPLE CONCEPT',
    title: 'Northline Studio',
    summary: 'A visual direction for an independent creative studio, built around a confident editorial layout and a calm, natural palette.',
    objective: 'Give a small creative practice a clear digital home that communicates its point of view and makes its services easy to understand.',
    approach: 'Large typographic moments, generous negative space, a restrained palette and a responsive composition that keeps the message central.',
    features: 'Editorial hero, service overview, selected work presentation, responsive navigation and clear contact path.',
    tech: 'HTML5 · CSS3 · JavaScript'
  },
  folio: {
    category: 'PERSONAL PROJECT · SAMPLE CONCEPT',
    title: 'Fieldnotes',
    summary: 'A quiet digital scrapbook concept for collecting visual references, personal notes and small everyday observations.',
    objective: 'Explore how a simple interface can make personal archiving feel lightweight, organised and enjoyable.',
    approach: 'A warm neutral palette, compact navigation and modular content blocks with a focus on legibility.',
    features: 'Collection overview, visual entry cards, category navigation and responsive reading layout.',
    tech: 'HTML5 · CSS3 · JavaScript'
  },
  vault: {
    category: 'WEB APPLICATION · SAMPLE CONCEPT',
    title: 'Vaultspace',
    summary: 'A dashboard interface concept for organising personal content in one calm, structured workspace.',
    objective: 'Create a clear starting point for a user managing different types of personal digital content.',
    approach: 'A compact sidebar, strong hierarchy, quiet surfaces and reusable interface patterns.',
    features: 'Dashboard layout, navigation states, content summaries and responsive application shell.',
    tech: 'HTML5 · CSS3 · JavaScript · Supabase (planned)'
  }
};
const dialog = document.querySelector('#project-dialog');
const closeDialog = document.querySelector('.dialog-close');
document.querySelectorAll('.project-open').forEach(button => {
  button.addEventListener('click', () => {
    const data = projectData[button.closest('.project-card').dataset.project];
    document.querySelector('#dialog-category').textContent = data.category;
    document.querySelector('#dialog-title').textContent = data.title;
    document.querySelector('#dialog-summary').textContent = data.summary;
    document.querySelector('#dialog-objective').textContent = data.objective;
    document.querySelector('#dialog-approach').textContent = data.approach;
    document.querySelector('#dialog-features').textContent = data.features;
    document.querySelector('#dialog-tech').textContent = data.tech;
    document.querySelector('#dialog-cover').className = `dialog-cover ${button.querySelector('.project-visual').classList[1]}`;
    dialog.showModal();
    document.body.classList.add('dialog-open');
  });
});
function dismissDialog() {
  dialog.close();
  document.body.classList.remove('dialog-open');
}
closeDialog.addEventListener('click', dismissDialog);
dialog.addEventListener('click', event => {
  if (event.target === dialog) dismissDialog();
});
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && dialog.open) dismissDialog();
});

// Contact form validates locally and prepares an email; no backend is implied.
const contactForm = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!contactForm.reportValidity()) {
    status.textContent = 'Please complete each field with valid information.';
    return;
  }
  const formData = new FormData(contactForm);
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const subject = formData.get('subject').trim();
  const message = formData.get('message').trim();
  const body = `Hello Dip,\n\n${message}\n\nFrom: ${name}\nReply email: ${email}`;
  const mailto = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Your email app should open with the message prepared. Replace hello@example.com with your real email first.';
  window.location.href = mailto;
});

document.querySelector('#year').textContent = new Date().getFullYear();
