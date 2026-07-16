// =========================================================
// CÉSAR — Alarmas & Electricidad
// Interacciones: menú móvil, tablero de llaves, scroll reveal
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Año dinámico en el footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Menú móvil ---------- */
  const header = document.querySelector('.site-header');
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (navToggle && header) {
    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    // Cerrar el menú al tocar un link
    mobileNav?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        header.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Tablero de llaves (servicios) ---------- */
  // En touch/click, cada llave se "prende" y queda así para poder leer
  // la descripción cómodamente; tocarla de nuevo la apaga.
  const breakers = document.querySelectorAll('.breaker:not(.breaker--cta)');

  breakers.forEach(breaker => {
    const switchBtn = breaker.querySelector('.breaker__switch');
    if (!switchBtn) return;

    const setState = (on) => {
      breaker.classList.toggle('is-on', on);
      switchBtn.setAttribute('aria-pressed', String(on));
    };

    switchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const nowOn = !breaker.classList.contains('is-on');
      setState(nowOn);
    });

    switchBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchBtn.click();
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => io.observe(el));
  } else {
    // Fallback: si no hay soporte, se muestran directamente
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Header: sombra al hacer scroll ---------- */
  const onScroll = () => {
    if (window.scrollY > 8) {
      header?.classList.add('is-scrolled');
    } else {
      header?.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

});
