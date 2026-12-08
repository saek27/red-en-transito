# Traza 807 · Seguridad en redes Wi-Fi empresariales

Sitio de Grupo 6 para SC 807 Seguridad Informática, Universidad Fidélitas. La teoría se presenta en tarjetas que aparecen una por una. Las secciones prácticas recrean las decisiones de red de Packet Tracer y VirtualBox; los recorridos, contadores y terminales funcionan dentro del navegador y no envían tráfico al laboratorio.

## Cómo abrirlo

- **En línea:** [Traza 807 en GitHub Pages](https://saek27.github.io/red-en-transito/).
- **En tu equipo:** descargá el proyecto (en GitHub, **Code → Download ZIP**), extraé todo el ZIP y abrí **index.html** desde la carpeta extraída. No requiere conexión, servidor ni instalación.

| Control | Acción |
|---|---|
| ← | Ocultar la última tarjeta revelada o volver a la pantalla anterior. En la práctica, volver a la escena anterior. |
| → / Espacio | Revelar la siguiente tarjeta; después de la última, pasar de pantalla. En la práctica, avanzar de escena. |
| 1 / 2 / 3 | Abrir Teoría, Packet Tracer o VirtualBox. Los enlaces directos usan `#teoria`, `#packet-tracer` y `#virtualbox`. |
| F | Alternar pantalla completa. |
| R | Reiniciar las tarjetas de la pantalla o la animación de la escena. |
| Esc | Cerrar Fuentes y créditos o salir de pantalla completa. |
| Reproducir, Pausa, Paso a paso, Reiniciar y Velocidad | Controlar el recorrido dentro de la escena práctica. |
| Enviar | En Packet Tracer, iniciar una solicitud desde el origen hacia el destino seleccionado. |

## Estructura

| Ruta | Contenido |
|---|---|
| `index.html` | Navegación, espacio de contenido, plantilla de las prácticas y créditos. |
| `data.js` | Tarjetas, escenarios, configuración del laboratorio y bibliografía. |
| `css/site.css` | Estilos, guía visual del tráfico y versión para impresión. |
| `js/app.js` | Navegación, tarjetas, controles y resultados de las simulaciones. |
| `js/diagram.js`, `js/engine.js` | Topologías SVG y evaluación local de las ACL. |
| `js/labs.js` | Reordenador de ACL y visualizador de wildcard de Packet Tracer. |
| `js/load.js`, `js/main.mjs` | Carga por archivo local o mediante módulos en HTTP(S). |

## Editar el contenido

En `data.js`, las llamadas `T(...)` definen el título, el texto de entrada, el bloque de práctica asociado y las tarjetas de cada pantalla de teoría. Cada tarjeta incluye un título, una definición y, si corresponde, un ejemplo o una tabla. Las llamadas `S(...)` definen las prácticas. `D.sites`, `D.dst`, `D.radio`, `D.rules`, `D.vm` y `D.frames` reúnen direcciones, reglas y recorridos. `D.team` y `D.refs` alimentan los créditos. Los comentarios `// VERIFICAR` identifican datos pendientes de cotejo.

## Publicar en GitHub Pages

1. En un repositorio público, subí los archivos y carpetas del proyecto directamente a la raíz de `main`, donde debe quedar `index.html`. Conservá la estructura y las rutas relativas.
2. En **Settings → Pages → Build and deployment**, elegí **Deploy from a branch**, seleccioná **`main`** y **`/(root)`**, y guardá.
3. En **Actions**, revisá que **pages build and deployment** termine correctamente. En **Settings → Pages**, pulsá **Visit site** y comprobá que carguen los tres enlaces directos.

[Documentación de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
