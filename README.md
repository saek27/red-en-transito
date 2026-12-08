# Traza 807 · Seguridad en redes Wi-Fi empresariales

Experiencia interactiva de 25 minutos para SC 807, Universidad Fidélitas. El público predice un resultado, observa un paquete y contrasta la decisión con la regla o la bitácora que la explica. Todos los recorridos, contadores y terminales funcionan en el navegador; no envían tráfico a routers, servicios ni máquinas virtuales.

**Abrir en Windows:** extraer todo el ZIP, abrir la carpeta que contiene este README y hacer doble clic en **index.html**. No abrir el HTML desde dentro de la vista comprimida. No requiere instalación, npm, Internet, cuentas ni servidor. La copia de un solo HTML que acompaña la entrega también se abre directamente. Para editar, usar la versión por carpetas.

**Exponer:** abrir en una pestaña, pulsar F y P. P activa las notas en la MISMA pantalla (también las verá el público si duplican el monitor). El reloj descuenta solo mientras el modo presentador está activo. Mantiene el tiempo de cada bloque al cambiar y volver; su botón permite reiniciarlo. Al consumir el 80 % pasa a ámbar y al vencer, a rojo. No avanza solo entre escenas.

| Control | Acción |
|---|---|
| ← / → o Espacio | Anterior / siguiente escena (Espacio avanza). Al entrar en una escena el recorrido arranca. |
| 1 / 2 / 3 | Ir al primer tema de cada bloque; enlaces directos #teoria, #packet-tracer y #virtualbox. |
| P / F | Notas y reloj / pantalla completa. Esc sale del modo de pantalla completa. |
| R | Reiniciar la animación de la escena. El contador de coincidencias acumula solicitudes durante el ensayo; recargar lo limpia. |
| T / Esc | Abrir herramientas / cerrar la ventana. |
| Reproducir / Pausa, Paso a paso, 0.5× / 1× / 2× | Controlar el paquete dentro de una escena sin cambiar de tema. Con movimiento reducido puede avanzarse sin interpolación. |
| Enviar | Iniciar una solicitud con las selecciones actuales; reinicia su trayectoria. |
| Herramientas → Imprimir / PDF | Imprimir el guion completo con ACL y bibliografía desde cualquier escena. |

## Guion de 25 minutos
El tiempo asignado incluye la intervención oral, las preguntas al aula y la comparación de resultados; no es la duración de la animación. Un presentador por bloque, editable en data.js.

| Minuto | Presentador | Pantalla | Acción oral |
|---|---|---|---|
| 0:00–1:00 | Isaac | 1. ¿Hasta dónde llega un invitado? | Pide un voto: web interna, externa o ambas. Guarda las predicciones para contrastarlas con la segunda red. |
| 1:00–2:00 | Isaac | 2. El cifrado tiene un punto de llegada. | Señala exactamente el AP. Los canales 1 y 6 organizan la radio: no filtran el puerto 22. |
| 2:00–3:00 | Isaac | 3. Entrar al Wi-Fi no concede la intranet. | Usa el mínimo privilegio (NIST AC-6): el invitado necesita una visita HTTP externa, no una consola administrativa. |
| 3:00–4:15 | Isaac | 4. La primera coincidencia decide. | Haz que la clase prediga el efecto antes de mover el deny. Restituye el orden y compara el resultado. |
| 4:15–5:15 | Isaac | 5. 32 bits, dos instrucciones. | Cambia de /24 al bloque interno 10.0.0.0/8; termina con any. Deja que alguien explique qué significa el color. |
| 5:15–6:10 | Isaac | 6. La consola tiene su propio filtro. | Distingue el puerto TCP 22 de las cinco líneas VTY 0 a 4. Muestra el detalle de comandos. |
| 6:10–7:00 | Isaac | 7. ¿Quién alcanza a ver el fallo? | Relaciona el riesgo de adivinación (MITRE T1110.001) con una prueba defensiva. Ahora cambia del servidor al router de Packet Tracer. |
| 7:00–8:05 | Esteban | 8. La intranet responde al invitado. | Enseña la respuesta Empresa XYZ y señala por dónde volvió. |
| 8:05–9:00 | Esteban | 9. El invitado alcanza la gestión. | Contrasta el puerto 22 con el 80 anterior. En el laboratorio existía autenticación antes de aplicar las ACL. |
| 9:00–10:10 | Esteban | 10. R1 corta la ruta hacia adentro. | Alterna SIN y CON filtros y envía de nuevo. Señala la línea que aumenta su contador. |
| 10:10–11:00 | Esteban | 11. El invitado conserva la web externa. | Abre la réplica “Servicio externo de prueba”. Un ping usa ICMP: su resultado no sustituye esta prueba HTTP. |
| 11:00–13:00 | Esteban | 12. La web interna sigue disponible. | Prueba Corporativo → Web interna, luego Usuario cableado → Web interna. Cambia uno a SSH para mostrar el límite. |
| 13:00–14:05 | Esteban | 13. Administración sí alcanza SSH. | Compara Admin → SSH con Invitado → SSH. En la prueba completa el invitado ya cae en INVITADOS_IN. |
| 14:05–15:00 | Esteban | 14. El tráfico local puede evitar R1. | Sigue la línea entre laptops: el router no se ilumina. Di que es un ejemplo conceptual. |
| 15:00–16:00 | Esteban | 15. Cuatro pruebas, dos escenarios. | Pide que elijan una tarjeta. Antes de revelar el resultado, que indiquen dirección, puerto y regla. |
| 16:00–17:15 | Jeremy | 16. Dos máquinas, una red interna. | Muestra HTTP 200 y ubuntu-sc807. Identifica eth0 en Kali y enp0s3 en Ubuntu; no confundas este enlace virtual con un enlace Wi-Fi. |
| 17:15–18:30 | Jeremy | 17. UFW decide antes de OpenSSH. | Diferencia reglas observadas de ejemplo ilustrativo. Identificar una IP permitida no demuestra quién usa la cuenta. |
| 18:30–19:45 | Jeremy | 18. Fail2ban escucha la bitácora. | Empieza en Currently banned: 0. Lee la unidad de cada parámetro y pregunta si un fallo hace 90 s contaría. |
| 19:45–21:30 | Jeremy | 19. Del fallo registrado al bloqueo. | Alterna ambos modos. Señala el origen y la hora del ban. Un Permission denied demuestra rechazo de autenticación, no bloqueo de red. |
| 21:30–23:05 | Jeremy | 20. SSH se detiene. HTTP responde. | No pruebes el bloqueo con una sesión SSH abierta de antemano. El mensaje del cliente solo no atribuye la causa a Fail2ban. |
| 23:05–24:30 | Jeremy | 21. El acceso autorizado vuelve. | Correlaciona hora, IP, cuenta y accesos exitosos. Si una cuenta fue comprometida, revoca credenciales y revisa sesiones abiertas. |
| 24:30–25:00 | Jeremy | 22. El servicio correcto, para el origen correcto. | Cierra en 30 segundos con las tres conclusiones. La bibliografía y las preguntas quedan disponibles fuera del cronómetro. |

## Publicar en GitHub Pages

1. En la cuenta de GitHub que presentará el sitio, crear un repositorio nuevo llamado **red-en-transito**, con visibilidad **Public**. No subir capturas privadas, contraseñas ni máquinas virtuales. En esta entrega las credenciales del manual no se incluyen.
2. En la raíz de la rama **main**, subir **index.html, data.js, css/, js/, README.md y .nojekyll**. Si se usa la interfaz web: **Add file → Upload files → Commit changes**. Los archivos deben quedar directamente en la raíz, no bajo otra carpeta. No subir el ZIP como único archivo.
3. Abrir **Settings → Pages → Build and deployment → Source: Deploy from a branch**. Elegir **main**, carpeta **/(root)** y **Save**.
4. Esperar a que finalice **pages build and deployment** en **Actions**. Usar **Visit site** desde Pages. Para la cuenta propuesta, la dirección esperada es **https://saek27.github.io/red-en-transito/**; solo queda activa tras la publicación. Comprobar directamente **#packet-tracer** y **#virtualbox**.
5. Alternativa con Git y GitHub CLI desde la carpeta extraída (sin inicializar otro repositorio si ya se trabaja desde un clon). Requiere autenticación de la persona que publicará:
```sh
git init -b main
git add .
git commit -m "Presentación interactiva de seguridad Wi-Fi SC807"
gh auth login
gh repo create red-en-transito --public --source=. --remote=origin --push
```
Después activa Pages como en el paso 3. En un repositorio que ya creaste en la web, usa su clon, copia los archivos dentro, confirma y ejecuta git push; no intentes crearlo dos veces.

Documentación: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Qué editar

- **data.js**: D.blocks define nombre del expositor y segundos por bloque. Cada llamada S define la duración y el contenido de una pantalla. D.sites, D.dst y D.radio describen la red; D.rules contiene las ACL; D.vm, D.ufw y D.jail describen Ubuntu. D.frames, D.makePT y D.makeFail relacionan los recorridos con comandos y observaciones. D.refs contiene las referencias del marco teórico disponible.
- **js/engine.js** evalúa las líneas de ACL en orden. En las herramientas, el probador acepta únicamente el subconjunto explícito de sintaxis que muestra la interfaz; rechaza entradas no admitidas.
- **js/diagram.js** dibuja equipos y enlaces originales en SVG. **js/labs.js** contiene los talleres y **js/app.js** la navegación, los pasos, el cronómetro y los diálogos. **css/site.css** define el tema y la vista de impresión.
- **js/main.mjs** importa los componentes ES en HTTP(S). Para cumplir el requisito de doble clic, **js/load.js** carga exactamente los mismos archivos como scripts clásicos con file://. No usa fetch para cargar datos ni rutas absolutas.
- Paleta: cian = HTTP; violeta = SSH; rojo + destello = descarte; verde + respuesta = permitido. Las rutas discontinuas pueden representar radio o señalización de registros: consulta los nombres de los equipos. La animación representa decisiones lógicas; no recrea todos los protocolos de enlace ni el intercambio completo de TCP.

## Cinco pruebas para ensayar antes de clase

1. Navegación: P y 2. Debe verse el reloj del bloque de nueve minutos y las notas de Esteban. Volver con 1. Probar F en el proyector.
2. Teoría: en la escena 4 subir el rechazo interno sobre el permiso. La web se deniega. Bajarlo: se permite. Escena 5: alternar /24, /8 y any para comparar 24, 8 y 0 bits.
3. Packet Tracer: elegir Invitado → Web interna y Enviar. Sin filtros llega Empresa XYZ. Con filtros se detiene en R1; la primera línea de INVITADOS_IN suma una coincidencia. Cambiar a Web externa: la respuesta regresa al cliente. Probar Administración → SSH; todavía se exige cuenta local.
4. VirtualBox: en la escena de fallos elegir el umbral 1 de práctica y después el modelo de tres. La línea de tiempo distingue Failed password de Ban. En la siguiente escena SSH falla y HTTP devuelve 200. En recuperación vuelve a verse ubuntu-sc807.
5. Entrega: desconectar Internet y abrir index.html después de extraer. Probar el enlace de Pages desde otra ventana una vez publicado. T → Imprimir / PDF debe mostrar todas las escenas, no solo la que está en pantalla.

## Fidelidad, diferencias y pendientes

- El grupo ejecutó **dos escenarios de Packet Tracer**, inicial y final. El manual propone archivos intermedios, entre ellos solo VTY: la presentación usa la VTY intermedia únicamente como hipótesis gráfica, no como evidencia de un tercer ensayo.
- El servidor externo es un servicio HTTP de documentación, no acceso general a Internet. La posibilidad de llegar a HTTP desde Administración se identifica como inferida de la configuración y no medida en la matriz proporcionada.
- Dos entornos independientes: Packet Tracer usa los segmentos 10.0.X.0/24; las VM están en LAB_SC807. **SC807** es el perfil de NetworkManager de Kali. UFW decide admisión por origen/puerto; Fail2ban usa el journal para reaccionar a fallos y solicita una regla de bloqueo nueva.
- Fail2ban: archivo base 3/60/300; ensayo temporal con 1 fallo de la cuenta propia. El procedimiento escrito de recuperación manual y las horas ilustrativas de Ban/Unban no prueban que así haya expirado o se haya retirado el bloqueo del ensayo. La evidencia aportada muestra el acceso recuperado.
- **// VERIFICAR** en data.js: faltan el PDF final SC807_ProyectoFinal_G6_WiFi_LN.pdf y Proyecto.pkt. Cotejar Tabla 2 y apariencia de las cuatro pruebas con esos originales. Las subredes de invitados y usuarios sí están confirmadas por el manual. La bibliografía se tomó del informe disponible hasta el marco teórico. Las réplicas gráficas y los contadores se etiquetan como simulados; no son capturas originales.
- La duración base es **25 minutos**, según el último encargo (7 + 9 + 9). Si la clase mantiene el límite anterior de 20, reservar 5 para teoría (no abrir herramientas opcionales), 7 para la comparación Packet Tracer y 8 para VirtualBox y cierre. Para ajustar el reloj usar 300, 420 y 480 segundos en D.blocks.
- Inspiración pedagógica: CriptoToshiro, https://cesartoshiro.github.io/CriptoToshiro/#teoria. Código, composición visual e iconos propios de esta presentación.
