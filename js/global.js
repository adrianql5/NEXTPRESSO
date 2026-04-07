/* JS global: navegación responsive y botón para volver arriba. */
/* P4.1 – Efecto 1: Menú hamburguesa responsive */
document.addEventListener('DOMContentLoaded', () => {
  // Activa el menú hamburguesa en ambas variantes de navegación.
  document.querySelectorAll('.nav-principal, .nav-secundario').forEach(nav => {
    const toggle = nav.querySelector('.nav-toggle');
    const links = nav.querySelectorAll('ul a');
    if (!toggle || !links.length) return;

    const setOpen = open => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    links.forEach(link => link.addEventListener('click', () => setOpen(false)));
  });
});

/* P4.2 – Efecto 4: Botón scroll-to-top con jQuery (objetos jQuery + ES6 en efecto 3) */
$(document).ready(function () {
  // Inserta el botón al cargar la página para no duplicarlo en el HTML.
  const $btn = $('<button>', { id: 'scroll-top', text: '↑', 'aria-label': 'Volver arriba' });
  $('body').append($btn);

  // Muestra el botón solo cuando el usuario ya ha hecho scroll.
  $(window).on('scroll', function () {
    $(this).scrollTop() > 300 ? $btn.fadeIn(300) : $btn.fadeOut(200);
  });

  // Desplaza la página suavemente hasta arriba.
  $btn.on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });
});
