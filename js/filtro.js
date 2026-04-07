/* JS del catálogo: filtros de búsqueda, tipo y origen. */
/* P4.2 – Efecto 3: Filtros del catálogo con sintaxis ES6 */
document.addEventListener('DOMContentLoaded', () => {
  const EVENTO_PRODUCTOS_CATALOGO_CARGADOS = 'catalogo:productos-cargados'
  const search = document.getElementById('busqueda-catalogo');
  const type = document.getElementById('filtro-tipo');
  const origin = document.getElementById('filtro-origen');
  const reset = document.getElementById('limpiar-filtros');
  const counter = document.getElementById('catalogo-contador');
  const empty = document.getElementById('catalogo-sin-resultados');
  const features = document.getElementById('catalogo-caracteristicas-cafe');

  if (!search || !type || !origin || !reset || !counter || !empty || !features) return;

  let cards = [];
  let lists = [];

  // Normaliza texto para buscar sin tildes ni mayúsculas
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  // Búsqueda: el nombre o el origen deben empezar por los caracteres introducidos
  const matchesSearch = (c, q) =>
    !q ||
    norm(c.dataset.nombre).startsWith(q) ||
    norm(c.dataset.origen).startsWith(q);

  // Reconstruye el select de origen cuando cambian las tarjetas disponibles.
  const actualizarOrigenes = () => {
    const origenActual = origin.disabled ? 'todos' : origin.value;
    origin.replaceChildren(new Option('Todos los orígenes', 'todos'));

    const origenes = [...new Set(
      cards.filter(c => c.dataset.tipo === 'cafe').map(c => c.dataset.origen).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, 'es'));

    origenes.forEach(o => {
      origin.appendChild(new Option(o, o));
    });

    origin.value = [...origin.options].some(opt => opt.value === origenActual) ? origenActual : 'todos';
  };

  // Aplica los filtros y actualiza contador, listas y mensaje vacío.
  const apply = () => {
    if (!cards.length) {
      counter.textContent = 'Mostrando 0 productos'
      empty.hidden = false
      return
    }

    const q = norm(search.value);
    const ty = type.value;

    // El filtro de origen no aplica a cafeteras
    origin.disabled = ty === 'cafetera';
    if (origin.disabled) origin.value = 'todos';
    const or = origin.value; // Se lee después del posible reset
    features.hidden = ty === 'cafetera';

    // Muestra u oculta cada tarjeta según los tres filtros
    cards.forEach(c => {
      const visible =
        matchesSearch(c, q) &&
        (ty === 'todos' || c.dataset.tipo === ty) &&
        // El origen solo filtra cafés; las cafeteras pasan siempre
        (or === 'todos' || c.dataset.tipo !== 'cafe' || c.dataset.origen === or);
      c.classList.toggle('oculto-catalogo', !visible);
      c.setAttribute('aria-hidden', String(!visible));
    });

    // Oculta las listas que quedaron sin tarjetas visibles
    lists.forEach(list => {
      const allHidden = [...list.querySelectorAll('.tarjeta')].every(c => c.classList.contains('oculto-catalogo'));
      list.hidden = allHidden;
      // Solo oculta la sección padre en el caso de las cafeteras
      if (list.id === 'catalogo-productos-cafeteras') {
        const section = list.parentElement?.closest('.seccion');
        if (section) section.hidden = allHidden;
      }
    });

    const n = cards.filter(c => !c.classList.contains('oculto-catalogo')).length;
    counter.textContent = `Mostrando ${n} producto${n === 1 ? '' : 's'}`;
    empty.hidden = n !== 0;
  };

  // Relee las tarjetas desde el DOM tras la carga dinámica del JSON.
  const refrescarCatalogo = () => {
    cards = [...document.querySelectorAll('.tarjeta[data-tipo]')]
    lists = [
      document.getElementById('catalogo-productos-cafe'),
      document.getElementById('catalogo-productos-cafeteras')
    ].filter(Boolean)
    actualizarOrigenes()
    apply()
  };

  search.addEventListener('input', apply);
  type.addEventListener('change', apply);
  origin.addEventListener('change', apply);
  reset.addEventListener('click', () => {
    search.value = '';
    type.value = origin.value = 'todos';
    apply();
  });

  // Reaplica el filtro cuando productos.js vuelve a pintar el catálogo.
  document.addEventListener(EVENTO_PRODUCTOS_CATALOGO_CARGADOS, refrescarCatalogo);
  refrescarCatalogo();
});
