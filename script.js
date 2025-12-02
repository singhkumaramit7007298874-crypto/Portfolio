/* Lightweight interactive behaviors:
   - mobile nav toggle
   - ScrollReveal animations
   - simple particles via particles.js (loaded dynamically)
   - contact form basic behaviour (no external email service here)
*/

document.addEventListener('DOMContentLoaded', () => {

  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-btn');
  const navLinks = document.getElementById('nav-links');
  menuBtn?.addEventListener('click', () => navLinks.classList.toggle('show'));

  // Scroll reveal (small config)
  if (window.ScrollReveal) {
    ScrollReveal().reveal('.hero-content', { delay: 200, origin: 'left', distance: '30px' });
    ScrollReveal().reveal('.hero-card', { delay: 300, origin: 'right', distance: '20px' });
    ScrollReveal().reveal('.about-text', { delay: 200, origin: 'bottom', distance: '20px' });
    ScrollReveal().reveal('.about-stats .stat', { interval: 120 });
    ScrollReveal().reveal('.skill', { interval: 80, origin: 'bottom', distance: '18px' });
    ScrollReveal().reveal('.contact-form', { delay: 200, origin: 'left', distance: '20px' });
    ScrollReveal().reveal('.contact-card', { delay: 250, origin: 'right', distance: '20px' });
  }

  // Load particles.js dynamically and configure
  const particlesScript = document.createElement('script');
  particlesScript.src = 'https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js';
  particlesScript.onload = () => {
    if (window.particlesJS) {
      particlesJS('particles-js', {
        particles: {
          number: { value: 60, density: { enable: true, value_area: 800 } },
          color: { value: "#00d1c1" },
          shape: { type: "circle" },
          opacity: { value: 0.25, random: false },
          size: { value: 3, random: true },
          line_linked: { enable: true, distance: 140, color: "#00d1c1", opacity: 0.06, width: 1 },
          move: { enable: true, speed: 1, out_mode: "out" }
        },
        interactivity: {
          detect_on: "canvas",
          events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" } },
          modes: { repulse: { distance: 100 }, push: { particles_nb: 4 } }
        },
        retina_detect: true
      });
    }
  };
  document.body.appendChild(particlesScript);

  // Contact form - basic UX: prevent reload and show a message (replace with EmailJS/Formspree for real sending)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Sending...';

      // simulate send
      setTimeout(() => {
        btn.textContent = 'Send Message';
        btn.disabled = false;
        alert('Thank you! Your message was captured locally. To actually send messages, integrate EmailJS or Formspree.');
        form.reset();
      }, 900);
    });
  }
});
