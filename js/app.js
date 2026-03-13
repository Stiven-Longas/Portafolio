/* ============================================================
   PORTAFOLIO — HECTOR S. LONGAS
   app.js
   ============================================================ */

// ===========================
// CURSOR PERSONALIZADO
// ===========================
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';

  // El ring sigue con un ligero delay
  setTimeout(() => {
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top  = e.clientY + 'px';
  }, 80);
});

// Agrandar el ring al pasar sobre elementos interactivos
const interactivos = document.querySelectorAll(
  'a, button, .interes-card, .project-card, .tech-icon, input, textarea'
);

interactivos.forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
});


// ===========================
// EFECTO TYPEWRITER (HERO)
// ===========================
const roles = [
  'Full Stack Developer',
  'React Developer',
  'Node.js Developer',
  'UI/UX Enthusiast',
];

let roleIndex  = 0;
let charIndex  = 0;
let deleting   = false;

const typedEl = document.getElementById('typedText');

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    // Escribiendo
    typedEl.textContent = currentRole.slice(0, ++charIndex);

    if (charIndex === currentRole.length) {
      // Terminó de escribir — espera antes de borrar
      deleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    // Borrando
    typedEl.textContent = currentRole.slice(0, --charIndex);

    if (charIndex === 0) {
      deleting   = false;
      roleIndex  = (roleIndex + 1) % roles.length;
    }
  }

  const speed = deleting ? 50 : 90;
  setTimeout(typeEffect, speed);
}

typeEffect();


// ===========================
// SCROLL REVEAL
// ===========================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));


// ===========================
// ANIMACIÓN BARRAS DE SKILLS
// ===========================
const skillsSection = document.getElementById('skills');
let skillsAnimated  = false;

function animateSkillBars() {
  if (skillsAnimated) return;

  const distanceFromTop = window.innerHeight - skillsSection.getBoundingClientRect().top;

  if (distanceFromTop >= 200) {
    skillsAnimated = true;

    document.querySelectorAll('.skill-fill').forEach(bar => {
      bar.style.width = bar.dataset.nivel + '%';
    });
  }
}

window.addEventListener('scroll', animateSkillBars);
animateSkillBars(); // Por si ya está visible al cargar


// ===========================
// MENÚ RESPONSIVE (MÓVIL)
// ===========================
const menuBtn  = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Cerrar menú al hacer click en un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


// ===========================
// FORMULARIO DE CONTACTO
// ===========================
const contactForm = document.getElementById('contactForm');
const btnSend     = document.getElementById('btnSend');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  // Feedback visual al enviar
  btnSend.innerHTML = '<i class="fa-solid fa-check"></i> ¡Mensaje Enviado!';
  btnSend.style.background = '#00d4aa';
  btnSend.disabled = true;

  // Resetear después de 3 segundos
  setTimeout(() => {
    btnSend.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar Mensaje';
    btnSend.style.background = '';
    btnSend.disabled = false;
    contactForm.reset();
  }, 3000);
});
