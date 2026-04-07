/* P4.3 – Efectos visibles con datos externos:
 * - index.html carga productos desde XML usando fetch
 * - catalogo.html carga productos desde JSON usando XMLHttpRequest */
const EVENTO_PRODUCTOS_CATALOGO_CARGADOS = 'catalogo:productos-cargados'

// Devuelve un mensaje de error más claro cuando se abre el HTML sin servidor.
const getMensajeErrorCarga = () => {
  if (window.location.protocol === 'file:') {
    return 'No se pueden cargar los productos abriendo el HTML directamente. Inicia un servidor local.'
  }

  return 'No se pudieron cargar los productos en este momento.'
}

// Muestra u oculta el texto de estado de carga en cada sección.
const setEstadoCarga = (elemento, mensaje) => {
  if (!elemento) return

  elemento.textContent = mensaje
  elemento.hidden = !mensaje
}

// Genera la estructura HTML común de una tarjeta de producto.
const crearTarjetaProducto = (producto, incluirDatosCatalogo = false) => {
  const item = document.createElement('li')
  item.className = 'tarjeta'

  if (incluirDatosCatalogo) {
    item.dataset.tipo = producto.tipo ?? ''
    item.dataset.nombre = producto.nombre ?? ''
    item.dataset.origen = producto.origen ?? ''
  }

  const figure = document.createElement('figure')
  figure.className = 'tarjeta-media'
  const image = document.createElement('img')
  image.className = 'tarjeta-imagen'
  image.src = producto.imagen ?? ''
  image.alt = producto.alt ?? producto.nombre ?? 'Producto Nextpresso'
  figure.appendChild(image)

  const label = document.createElement('p')
  label.className = 'tarjeta-etiqueta'
  label.textContent = producto.etiqueta ?? ''

  const title = document.createElement('h3')
  title.className = 'tarjeta-titulo'
  title.textContent = producto.nombre ?? ''

  const description = document.createElement('p')
  description.className = 'tarjeta-descripcion'
  description.textContent = producto.descripcion ?? ''

  const detail = document.createElement('p')
  detail.className = 'tarjeta-detalle'
  detail.textContent = producto.detalle ?? ''

  item.append(figure, label, title, description, detail)

  return item
}

// Carga un archivo de texto plano; en este caso se usa para el XML.
const cargarTexto = async ruta => {
  const respuesta = await fetch(ruta)
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`)
  return respuesta.text()
}

// Carga el catálogo JSON con XMLHttpRequest para usar una técnica distinta a fetch.
const cargarJsonConXhr = ruta => new Promise((resolve, reject) => {
  const peticion = new XMLHttpRequest()
  peticion.open('GET', ruta, true)
  peticion.responseType = 'json'

  peticion.onload = () => {
    if (peticion.status < 200 || peticion.status >= 300) {
      reject(new Error(`Error HTTP ${peticion.status}`))
      return
    }

    const respuesta = peticion.response ?? JSON.parse(peticion.responseText)
    resolve(respuesta)
  }

  peticion.onerror = () => reject(new Error('Error de red cargando JSON'))
  peticion.send()
})

const getTextoXml = (nodo, selector) => nodo.querySelector(selector)?.textContent?.trim() ?? ''

// Pinta los productos destacados de la portada.
const renderizarInicio = productos => {
  const listas = {
    cafe: document.getElementById('inicio-productos-cafe'),
    cafetera: document.getElementById('inicio-productos-cafetera')
  }

  Object.entries(productos).forEach(([tipo, items]) => {
    const lista = listas[tipo]
    if (!lista) return

    const fragment = document.createDocumentFragment()
    items.forEach(producto => fragment.appendChild(crearTarjetaProducto(producto)))
    lista.replaceChildren(fragment)
  })
}

// Pinta las tarjetas del catálogo completo y añade sus data-* para filtrar después.
const renderizarCatalogo = productos => {
  const listas = {
    cafe: document.getElementById('catalogo-productos-cafe'),
    cafetera: document.getElementById('catalogo-productos-cafeteras')
  }

  Object.values(listas).forEach(lista => lista?.replaceChildren())

  productos.forEach(producto => {
    const lista = listas[producto.tipo]
    if (!lista) return
    lista.appendChild(crearTarjetaProducto(producto, true))
  })
}

// Carga y parsea el XML de la portada.
const cargarProductosInicio = async () => {
  const estadoCafe = document.getElementById('estado-productos-inicio-cafe')
  const estadoCafetera = document.getElementById('estado-productos-inicio-cafetera')

  if (!estadoCafe && !estadoCafetera) return

  try {
    const contenidoXml = await cargarTexto('./data/productos-inicio.xml')
    const xml = new DOMParser().parseFromString(contenidoXml, 'application/xml')

    if (xml.querySelector('parsererror')) {
      throw new Error('XML inválido')
    }

    const productos = {
      cafe: [...xml.querySelectorAll('productos[tipo="cafe"] producto')].map(nodo => ({
        etiqueta: getTextoXml(nodo, 'etiqueta'),
        nombre: getTextoXml(nodo, 'nombre'),
        descripcion: getTextoXml(nodo, 'descripcion'),
        detalle: getTextoXml(nodo, 'detalle'),
        imagen: getTextoXml(nodo, 'imagen'),
        alt: getTextoXml(nodo, 'alt')
      })),
      cafetera: [...xml.querySelectorAll('productos[tipo="cafetera"] producto')].map(nodo => ({
        etiqueta: getTextoXml(nodo, 'etiqueta'),
        nombre: getTextoXml(nodo, 'nombre'),
        descripcion: getTextoXml(nodo, 'descripcion'),
        detalle: getTextoXml(nodo, 'detalle'),
        imagen: getTextoXml(nodo, 'imagen'),
        alt: getTextoXml(nodo, 'alt')
      }))
    }

    renderizarInicio(productos)
    setEstadoCarga(estadoCafe, '')
    setEstadoCarga(estadoCafetera, '')
  } catch (error) {
    const mensaje = getMensajeErrorCarga()
    setEstadoCarga(estadoCafe, mensaje)
    setEstadoCarga(estadoCafetera, mensaje)
    console.error('Error cargando productos de inicio:', error)
  }
}

// Carga el JSON del catálogo y notifica al filtro cuando termina.
const cargarProductosCatalogo = async () => {
  const listaCafe = document.getElementById('catalogo-productos-cafe')
  const listaCafeteras = document.getElementById('catalogo-productos-cafeteras')
  const estado = document.getElementById('catalogo-estado-carga')

  if (!listaCafe && !listaCafeteras) return

  try {
    setEstadoCarga(estado, 'Cargando catálogo desde JSON...')
    listaCafe?.replaceChildren()
    listaCafeteras?.replaceChildren()

    const datos = await cargarJsonConXhr('./data/catalogo-productos.json')
    const productos = Array.isArray(datos.productos) ? datos.productos : []

    renderizarCatalogo(productos)
    setEstadoCarga(estado, '')

    document.dispatchEvent(new CustomEvent(EVENTO_PRODUCTOS_CATALOGO_CARGADOS, {
      detail: { total: productos.length, actualizacion: datos.ultimaActualizacion ?? null }
    }))
  } catch (error) {
    const mensaje = getMensajeErrorCarga()
    setEstadoCarga(estado, mensaje)
    console.error('Error cargando catálogo:', error)
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Cada función sale por sí sola si la página actual no tiene sus contenedores.
  cargarProductosInicio()
  cargarProductosCatalogo()
})
