# Del chat al estante · micrositio

Prototipo de baja fidelidad del Grupo 8 (Cátedra Nacional Ingeniería y Paz en Colombia, UNAL Bogotá, 2026).
Lleva del tema que alguien consultó en la IA al catálogo de la biblioteca, a una ruta de lectura curada y a una lista para verificar lo que dijo la IA.

- Página estática: HTML, CSS y JavaScript, sin servidor ni base de datos.
- Sin registro, sin cookies, sin analítica y sin fuentes externas. No guarda lo que se escribe.
- No es un servicio oficial del SINAB.

## Archivos

| Archivo | Para qué sirve | ¿Se edita? |
|---|---|---|
| `rutas.js` | Rutas de lectura y enlace del catálogo | **Sí, es el único que la biblioteca necesita tocar** |
| `index.html` | Estructura de la página | Rara vez |
| `estilos.css` | Colores y tipografía | Rara vez |
| `app.js` | Búsqueda y presentación | No |

## Guía para crear una ruta de lectura

1. Abre `rutas.js` con cualquier editor de texto (Bloc de notas sirve).
2. Copia un bloque completo `{ id: ... esEjemplo: true, },`.
3. Pégalo justo antes del `];` final y cambia los textos:
   - `id`: nombre corto sin tildes ni espacios (por ejemplo, `calculo-integral`). Es lo que va en el QR.
   - `tema`: nombre visible del tema.
   - `palabrasClave`: cómo podría escribirlo un estudiante (sin importar tildes ni mayúsculas).
   - `porQueElLibro`: una frase sobre lo que el libro aporta y la IA no.
   - `titulos`: dos o tres libros con `capitulo` sugerido y `ubicacion` (sala y signatura).
   - `preguntaVerificacion`: una pregunta para contrastar la IA con el libro.
   - `aprobadaPor` y `fechaRevision`: quién la aprobó y cuándo.
   - `esEjemplo`: ponlo en `false` cuando una persona bibliotecaria la apruebe.
4. Guarda el archivo y súbelo al sitio.

Cuida las comillas `"` y las comas al final de cada línea: si falta una, la página no carga las rutas.

## Enlaces para los QR

- Ruta directa (etiquetas de estante): `…/?ruta=termodinamica`
- Tema prellenado: `…/?tema=entropia`
- Separador: la dirección principal del sitio.

## Enlace al catálogo

Está en `CONFIG.catalogo.plantilla` dentro de `rutas.js`. `{consulta}` se reemplaza por lo que escribe la persona.
Si deja de funcionar, busca cualquier término en ALUNA desde el navegador, copia la dirección de la página de resultados y pon `{consulta}` en lugar del término.

## Probarlo en tu computador

Haz doble clic en `index.html`. No necesita instalar nada.

## Publicarlo en GitHub Pages

1. Crea un repositorio público en GitHub (por ejemplo, `del-chat-al-estante`).
2. Sube estos archivos a la raíz del repositorio.
3. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
4. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io/del-chat-al-estante/`.
