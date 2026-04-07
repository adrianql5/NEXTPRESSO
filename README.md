# NEXTPRESSO

NEXTPRESSO es un sitio web multipágina para una marca ficticia de café de especialidad. El proyecto presenta una propuesta de negocio que combina cafetería, obrador y tienda, y lo hace a través de una experiencia web centrada en producto, identidad de marca y contenido divulgativo sobre el mundo del café.

La web incluye una portada con productos destacados, un catálogo filtrable, una página corporativa, una sección informativa sobre orígenes y preparación del café, y una página de contacto con validación de formulario en cliente. Se trata de un proyecto frontend estático, sin backend, apoyado en datos locales y recursos multimedia.

Proyecto realizado por Adrián Quiroga Linares y Miguel Ángel Sandar Romero.

## Qué ofrece el proyecto

- Página de inicio con propuesta de valor y productos destacados.
- Catálogo dinámico de cafés y cafeteras con filtros por texto, tipo y origen.
- Sección "El Mundo del Café" con contenido educativo sobre proveedores, tuestes y preparación.
- Página "Sobre Nosotros" con historia de marca, obrador y fundadores.
- Formulario de contacto con validación en tiempo real.
- Navegación responsive y pequeños efectos de interacción.

## Tecnologías utilizadas

### Frontend

- HTML5 semántico para la estructura de todas las páginas.
- CSS3 organizado por páginas y estilos globales.
- JavaScript ES6 para la interacción, renderizado dinámico y validaciones.
- jQuery para algunos efectos de interfaz, como el botón de volver arriba y animaciones simples.
- Bootstrap 5 para la maquetación en la página `nosotros.html`.

### Datos y contenido

- JSON para el catálogo completo de productos.
- XML para los productos destacados de la portada.
- Recursos multimedia locales en formato PNG, JPG y MP4.

### Técnicas implementadas

- Carga de datos con `fetch`.
- Carga de datos con `XMLHttpRequest`.
- Manipulación del DOM para renderizar tarjetas de producto.
- Uso de `data-*` para filtrar contenido en el catálogo.
- Validación de formularios del lado del cliente.
- Diseño responsive con menú hamburguesa.

## Estructura del proyecto

```text
NEXTPRESSO/
├── index.html
├── catalogo.html
├── mundoCafe.html
├── nosotros.html
├── contacto.html
├── css/
├── js/
├── data/
├── resources/
└── Memoria.pdf
```

## Páginas principales

- `index.html`: portada del sitio y acceso a las secciones clave.
- `catalogo.html`: catálogo dinámico con filtros.
- `mundoCafe.html`: contenido informativo sobre orígenes, beneficios y preparación.
- `nosotros.html`: presentación de la marca, el obrador y los fundadores.
- `contacto.html`: datos de contacto y formulario validado en cliente.

## Scripts principales

- `js/global.js`: navegación responsive y botón de scroll hacia arriba.
- `js/productos.js`: carga y renderizado de productos desde XML y JSON.
- `js/filtro.js`: lógica de filtrado del catálogo.
- `js/formulario.js`: validación del formulario de contacto.

## Cómo ejecutarlo en local

Como el proyecto carga datos externos con `fetch` y `XMLHttpRequest`, no conviene abrir los archivos HTML directamente con doble clic. Lo correcto es levantar un servidor local.

Ejemplo con Python:

```bash
python3 -m http.server 8000
```

Después, abre en el navegador:

```text
http://localhost:8000
```

## Objetivo del proyecto

Este proyecto está enfocado en el desarrollo de una web corporativa y comercial de tipo estático, con especial atención a:

- maquetación semántica,
- organización de estilos por secciones,
- interacción con JavaScript en cliente,
- consumo de datos locales en distintos formatos,
- usabilidad básica y adaptación responsive,
- presentación visual de una marca y su catálogo.

## Documentación adicional

El archivo `Memoria.pdf` complementa el proyecto con documentación adicional.
