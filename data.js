// Fuente editable del curso. Las prácticas no envían tráfico real.
(() => {
const D=window.TRAZA={};
D.blocks=[['teoria','Teoría'],['packet-tracer','Packet Tracer'],['virtualbox','VirtualBox']];
D.sites={guest:['Invitado','10.0.50.10',50,'INVITADOS_IN'],corp:['Corporativo','10.0.40.10',40,'CORP_IN'],user:['Usuario cableado','10.0.20.10',20,'USUARIOS_IN'],admin:['Administración','10.0.10.10',10,'ADMIN_VTY']};
D.dst={inside:['Web interna','10.0.30.10',80,'Empresa XYZ','WEB INTERNA - VLAN 30'],outside:['Web externa','203.0.113.10',80,'Servicio externo de prueba','WEB EXTERNA SIMULADA'],r1:['SSH de R1','10.0.30.1',22]};
D.radio={corp:['EmpresaXYZ-Corp',1],guest:['EmpresaXYZ-Guest',6]};
D.vm={net:'LAB_SC807',kali:'192.168.77.10',ubuntu:'192.168.77.20',host:'ubuntu-sc807',user:'operador',max:3,window:60,ban:300};
const stations=D.sites, dst=D.dst, v=D.vm;
D.rules={};
for(const key of ['guest','corp','user']){
 const src='10.0.'+stations[key][2]+'.0 0.0.0.255';
 D.rules[key]=[...(key==='guest'?[]:['permit tcp '+src+' host '+dst.inside[1]+' eq 80']),'deny ip '+src+' 10.0.0.0 0.255.255.255','permit tcp '+src+' host '+dst.outside[1]+' eq 80','deny ip any any'];
}
D.rules.admin=['permit 10.0.10.0 0.0.0.255','deny any'];
D.vty=['ip access-list standard ADMIN_VTY',...D.rules.admin,'line vty 0 4','access-class ADMIN_VTY in','transport input ssh','login local','exec-timeout 5 0','ip ssh version 2','enable secret <secreto de práctica>'];
D.vtyMeaning=['Crea la lista estándar: aquí solo cuenta el origen.','Autoriza el segmento administrativo.','Descarta los demás orígenes.','Selecciona las cinco terminales virtuales, de 0 a 4.','Aplica la lista al acceso entrante de gestión.','Admite SSH y excluye Telnet.','Exige una cuenta local de R1.','Cierra la terminal tras cinco minutos de inactividad.','Usa la versión 2 del protocolo.','Protege el acceso privilegiado; el valor no se publica.'];
D.jail='[sshd]\nenabled = true\nbackend = systemd\nport = 22\nmaxretry = 3\nfindtime = 60\nbantime = 300\nbanaction = nftables-multiport';
D.ufw=['sudo ufw default deny incoming','sudo ufw allow proto tcp from '+v.kali+' to any port 22','sudo ufw allow proto tcp from '+v.kali+' to any port 80','sudo ufw enable','sudo ufw status numbered'];
D.team=['Isaac Ruiz Herrera','Jeremy Picado Chavarría','Esteban Llaguno Thomas'];
// VERIFICAR: sin Proyecto.pkt ni el PDF final, falta cotejar Tabla 2 y las cuatro réplicas de Packet Tracer con sus originales.
// VERIFICAR: la captura de recuperación confirma SSH operativo; no distingue retirada manual del bloqueo de su vencimiento.
D.scenes=[];
function T(key,title,dek,practice,cards){D.scenes.push({b:0,key,title,dek,practice,cards})}
function S(b,key,title,dek,heading,body,opt={}){D.scenes.push({b,key,title,dek,heading,body,...opt})}
T('seguridad','Seguridad de la información','Quién puede ver, cambiar o usar los recursos de Empresa XYZ.','Ambos',[
 ['Tríada CIA','Confidencialidad: impedir que invitados lean la web interna. Integridad: impedir cambios no autorizados en R1. Disponibilidad: mantener accesibles las webs autorizadas.'],
 ['Amenaza, vulnerabilidad y riesgo','Una amenaza puede causar daño; una vulnerabilidad es una debilidad; el riesgo combina la posibilidad de daño con su impacto.','Ejemplo: un usuario curioso aprovecha la falta de filtros para leer información de la intranet.'],
 ['Autenticación y autorización','Autenticar comprueba una identidad o una credencial. Autorizar decide qué acción o servicio se permite.','La clave Wi-Fi abre la puerta a la red, pero no decide quién puede usar la web interna.'],
 ['Mínimo privilegio y defensa en profundidad','NIST AC-6 limita permisos a lo necesario. La defensa en profundidad pone controles en puntos distintos: si uno falla, otro aún puede detener el acceso.','Invitados reciben HTTP externo; R1 exige origen administrativo y cuenta válida.']
]);
T('redes','Fundamentos de redes','Una dirección ubica un equipo; un puerto identifica el servicio que solicita.','Ambos',[
 ['Modelo por capas','Enlace: WPA2 protege la radio. Red: R1 enruta IPv4; las ACL y UFW examinan IP. Transporte: las reglas extendidas y UFW también comprueban puertos TCP.','Aplicación: HTTP, HTTPS y SSH. SSH verifica credenciales; Fail2ban lee sus registros y solicita un bloqueo en el firewall.'],
 ['IPv4, máscaras y subredes','Una dirección IPv4 tiene 32 bits. Una máscara /24 (255.255.255.0) reserva los primeros 24 para identificar la red. Segmentar permite aplicar políticas distintas a cada grupo.','Administración 10.0.10.0/24 · Usuarios cableados 10.0.20.0/24 · Servicios internos 10.0.30.0/24 · Wi-Fi corporativo 10.0.40.0/24 · Wi-Fi invitados 10.0.50.0/24.'],
 ['Router y puerta de enlace','Un router consulta su tabla para enviar paquetes entre redes. La puerta de enlace del cliente es el router al que entrega el tráfico destinado fuera de su subred.','En invitados, la puerta de enlace de R1 es 10.0.50.1.'],
 ['TCP, servicios y pruebas','TCP ofrece una conexión confiable. Puertos habituales: HTTP 80, HTTPS 443 y SSH 22. Ping usa ICMP, sin puertos TCP.','Un ping fallido no demuestra que HTTP esté bloqueado; se comprueba solicitando la página en su puerto.']
]);
T('wifi','Wi-Fi empresarial','El enlace inalámbrico protege la radio; la política de red controla el acceso a servicios.','Packet Tracer',[
 ['WLAN, punto de acceso y SSID','Una WLAN es una red local inalámbrica. El AP conecta sus clientes con la red; el SSID es el nombre que el equipo ve al escoger una WLAN.','EmpresaXYZ-Corp y EmpresaXYZ-Guest identifican las redes corporativa y de invitados.'],
 ['Canales 1 y 6','Los canales separan transmisiones dentro del espectro de radio de 2,4 GHz. Ayudan a reducir el solapamiento y las interferencias; no filtran puertos ni destinos.','EmpresaXYZ-Corp usa el canal 1; EmpresaXYZ-Guest, el 6.'],
 ['WPA2 Personal, PSK y AES-CCMP','WPA2 Personal usa una clave compartida (PSK) que no identifica personas. AES-CCMP protege las tramas por radio; ese cifrado de enlace termina en el AP.','HTTPS puede proteger la comunicación con el servidor más allá del AP.'],
 ['Enterprise y Client Isolation','WPA2/WPA3 Enterprise con 802.1X y RADIUS permite credenciales individuales. Client Isolation evita la comunicación directa entre clientes cuando el AP aplica el aislamiento.','El tráfico local del mismo AP puede quedarse en ese segmento sin pasar por R1 ni por su ACL.']
]);
T('acl','Listas de control de acceso en Cisco IOS','Una ACL es una lista ordenada de condiciones para permitir o denegar tráfico.','Packet Tracer',[
 ['Estándar, extendida y wildcard','La estándar revisa la IPv4 de origen. La extendida puede revisar origen, destino, protocolo y puertos. `host` indica una IP exacta; `any`, cualquier IP.','Wildcard: 0 compara y 1 deja variar. 0.0.0.255 compara 24 bits; 0.255.255.255 compara solo el primer octeto (8 bits).'],
 ['La primera coincidencia decide','IOS evalúa de arriba abajo y deja de leer al encontrar la primera regla que coincide. La excepción debe ir antes del rechazo general. Si ninguna regla coincide, hay denegación implícita.'],
 ['Activación en interfaz o VTY','`ip access-group … in` aplica una ACL al tráfico que entra por una interfaz. `access-class` limita quién puede acceder a las líneas VTY.'],
 ['Las cuatro ACL de Empresa XYZ','Cada lista tiene un lugar de aplicación y un alcance distinto.',null,[
  ['Lista','Dónde se aplica','Política'],
  ['ADMIN_VTY','Líneas VTY','Solo administración puede iniciar SSH de gestión.'],
  ['INVITADOS_IN','Entrada de invitados','Deniega destinos internos; permite HTTP a la web externa de prueba.'],
  ['CORP_IN','Entrada del Wi-Fi corporativo','Permite HTTP a las webs interna y externa; deniega el resto.'],
  ['USUARIOS_IN','Entrada de usuarios cableados','Permite HTTP a las webs interna y externa; deniega el resto.']
 ]],
 ['Límites de estas ACL','Las listas IPv4 usadas en el proyecto evalúan cada paquete sin mantener estado de conexión. No cuentan contraseñas erróneas ni comprueban cuentas.']
]);
T('ssh','Administración remota segura de R1','La gestión de R1 exige tanto un origen permitido como una cuenta válida.','Packet Tracer',[
 ['SSH, Telnet y clave RSA','Telnet transmite comandos y credenciales sin cifrar. SSHv2 cifra la sesión y el cliente autentica al router al verificar su clave de host RSA.'],
 ['Terminales virtuales (VTY)','Las VTY son líneas lógicas de administración. `transport input ssh` admite SSH y excluye Telnet; `login local` consulta las cuentas del propio R1.','`line vty 0 4` selecciona cinco líneas virtuales, no cinco puertos TCP.'],
 ['Modo privilegiado e inactividad','`enable secret` protege el modo privilegiado y guarda un hash del secreto. `exec-timeout 5 0` cierra una sesión tras cinco minutos y cero segundos sin actividad.'],
 ['Dos requisitos de acceso','`ADMIN_VTY` permite solicitudes desde 10.0.10.0/24. La autenticación exige además una cuenta local válida; pertenecer a esa subred por sí solo no concede la sesión.']
]);
T('virtualizacion','Virtualización y ataques a contraseñas','El laboratorio separa el entorno de prueba y usa las bitácoras para evaluar qué ocurrió.','VirtualBox',[
 ['VM, red interna y NAT','Virtualizar permite correr sistemas invitados en un mismo equipo. Una VM tiene sus propios recursos virtuales. La red interna une solo las VM conectadas al mismo segmento; NAT permite salida a través del anfitrión.','LAB_SC807 está aislada de la red externa: no tiene salida a Internet durante la prueba.'],
 ['Cliente y servidor','Kali Linux solicita servicios; Ubuntu Server atiende con OpenSSH y nginx. Las dos VM son independientes de Packet Tracer.','Kali: '+v.kali+'/24. Ubuntu: '+v.ubuntu+'/24.'],
 ['Fuerza bruta y diccionario','La fuerza bruta exhaustiva busca entre combinaciones; el diccionario limita la búsqueda a candidatos seleccionados. MITRE agrupa la adivinación de contraseñas en T1110.001.'],
 ['Bitácora y huella ED25519','`journalctl` consulta el registro de systemd; `/var/log/auth.log` puede registrar autenticación si el sistema lo configura. La huella ED25519 identifica la clave pública del servidor SSH.','La bitácora documenta eventos. Comparar la huella con una copia confiable ayuda a verificar que se trata del Ubuntu esperado.']
]);
T('defensa','Defensa del servidor y respuesta a incidentes','Una defensa combina filtros preventivos con medidas que reaccionan a la evidencia.','VirtualBox',[
 ['UFW · control preventivo','Aplica una política por defecto y permite excepciones por origen, protocolo y puerto antes de que la conexión llegue al servicio.','Entrada denegada por defecto; Kali tiene excepciones TCP 22 y 80.'],
 ['Fail2ban · control reactivo','Un jail asocia bitácora, filtro y acción. `maxretry` fija los fallos requeridos; `findtime`, su ventana; `bantime`, la duración del bloqueo. `banaction` indica cómo aplicarlo.','La configuración de referencia usa 3 fallos en 60 segundos y un bloqueo de 300 segundos.'],
 ['El orden cambia la evidencia','Si un filtro descarta la conexión primero, SSH no recibe la autenticación y no registra un fallo que Fail2ban pueda contar.'],
 ['IP bloqueada y sesión abierta','Bloquear una IP no identifica a la persona ni revoca por sí solo una sesión ya abierta. Para comprobar el bloqueo se revisan los registros y se prueba una conexión nueva.'],
 ['Preparar, detectar, responder y recuperar','NIST SP 800-61 Rev. 3 distingue la preparación continua de la respuesta: detectar y analizar, contener y responder, y recuperar los servicios.','Se pasa a Packet Tracer para seguir la decisión de R1 antes de ver la evidencia del servidor.']
]);

S(1,'open','¿Hasta dónde llega un invitado?','Una laptop conoce la clave del Wi-Fi. Elige qué debería poder abrir antes de seguir su primera solicitud.','Una pregunta para el aula','La web interna guarda información de Empresa XYZ. La web externa representa un servicio público de prueba. El router también tiene su propia puerta de administración.');
S(1,'radio','El cifrado tiene un punto de llegada.','Sigue la trama desde la laptop hasta el AP. Después del salto de radio, cambia la pregunta de seguridad.','WPA2 Personal + AES-CCMP','El cliente demuestra que conoce la clave compartida. El AP descifra la trama Wi-Fi; el cifrado del enlace termina ahí. HTTPS, si se usa, protege otra capa.');
S(1,'identity','Entrar al Wi-Fi no concede la intranet.','Una misma conexión encuentra decisiones distintas en el AP, el router y la aplicación.','¿Qué comprueba cada uno?','La PSK acredita que el equipo conoce una clave compartida. R1 autoriza un flujo por origen, destino y servicio. La aplicación debe comprobar la identidad y los permisos de su usuario.');
S(1,'pt','La intranet responde al invitado.','Escenario inicial · Ambas WLAN conservan WPA2. Todavía no se aplicaron las ACL de comunicación.','Una exposición observable','Que una página interna cargue desde invitados demuestra que ese flujo alcanzó el servidor. No hace falta conocer una contraseña corporativa para observar esta página de prueba.',{q:['guest','inside',false]});
S(1,'pt','El invitado alcanza la gestión.','Escenario inicial · El servicio SSH de R1 queda al alcance de un origen que no debería administrarlo.','Llegar no equivale a entrar','El router todavía verifica la cuenta. Que un invitado reciba una solicitud de autenticación demuestra exposición del servicio, no una cuenta comprometida.',{q:['guest','r1',false]});
S(1,'pt','R1 corta la ruta hacia adentro.','Escenario fortalecido · Repite la primera solicitud sin cambiar la laptop ni la web.','INVITADOS_IN','La primera regla niega cualquier tráfico IP desde invitados al bloque interno 10.0.0.0/8. El paquete muere al entrar en R1; no llegó hasta el servidor.',{q:['guest','inside',true]});
S(1,'pt','El invitado conserva la web externa.','Mismo cliente y misma asociación inalámbrica; ahora cambia solo el destino.','Una excepción concreta','La ACL permite TCP al puerto 80 del servidor externo simulado. No abre todo Internet ni autoriza HTTPS por el puerto 443.',{q:['guest','outside',true]});
S(1,'pt','La web interna sigue disponible.','Compara la red corporativa con la de usuarios cableados en el selector de origen.','CORP_IN y USUARIOS_IN','En ambas listas la excepción al servidor interno precede al rechazo del bloque interno. Las dos permiten además HTTP al servidor externo y descartan el resto.',{q:['corp','inside',true]});
S(1,'wild','32 bits, dos instrucciones.','Cambia la wildcard: cada cero exige coincidencia; cada uno deja variar ese bit.','Leer la wildcard','Con 0.0.0.255 se comparan los primeros 24 bits. Con 0.255.255.255 basta el primer octeto. Una wildcard puede ser discontinua.');
S(1,'order','La primera coincidencia decide.','Mueve el rechazo de redes internas por encima de la excepción HTTP. La laptop y el servidor conservan la misma IP.','La excepción va primero','La ACL extendida revisa protocolo, origen, destino y, cuando corresponde, puerto. En cuanto una línea coincide, R1 deja de leer. Sin coincidencia se aplica una denegación implícita.');
S(1,'manage','La consola tiene su propio filtro.','Una ACL de interfaz revisa paquetes. Las terminales virtuales de R1 revisan quién puede solicitar una sesión administrativa.','Dos puntos de decisión','ip access-group aplica la lista al tráfico entrante de una interfaz. access-class se aplica en VTY. Incluso desde una IP autorizada, R1 pide una cuenta local.');
S(1,'pt','Administración sí alcanza SSH.','Escenario fortalecido · La VTY acepta el origen administrativo y todavía exige autenticación.','ADMIN_VTY','Si por hipótesis un paquete de invitado superara la interfaz, la lista estándar en VTY aún negaría ese origen. Es una explicación de la segunda capa; el grupo ejecutó solo dos escenarios.',{q:['admin','r1',true]});
S(1,'local','El tráfico local puede evitar R1.','Dos clientes del mismo AP pueden intercambiar tráfico local sin cruzar la interfaz de entrada del router.','Límite de la prueba','Una ACL de R1 no inspecciona ese trayecto. Client Isolation en el AP es una recomendación para invitados; no se ensayó en los dos archivos.');
S(1,'gallery','Cuatro pruebas, dos escenarios.','Lee los resultados por servicio. Una prueba positiva comprueba disponibilidad; una negativa exige identificar el punto de descarte.','Cómo defender la evidencia','Las tarjetas son réplicas pedagógicas. Una respuesta HTTP confirma el flujo probado. Un timeout, aislado, no identifica la causa: consulta la interfaz y la ACL.');
S(2,'connect','Dos máquinas, una red interna.','VirtualBox · Laboratorio aislado con cuentas propias de práctica. Packet Tracer no está conectado a estas máquinas.','Conectividad y confianza','Kali y Ubuntu comparten LAB_SC807, sin router ni Internet. Ping confirma alcance ICMP. HTTP y SSH se comprueban por separado. La huella de la clave del servidor se compara fuera de la sesión.');
S(2,'ufw','UFW decide antes de OpenSSH.','La entrada se deniega por defecto. Únicamente la IP de Kali tiene excepciones TCP a 22 y 80.','Una política por origen y puerto','La animación usa un origen distinto como ejemplo. Si UFW lo descarta, SSH no escribe un fallo de contraseña. El firewall sí puede generar su propio registro.');
S(2,'layers','¿Quién alcanza a ver el fallo?','Un paquete puede detenerse antes de que OpenSSH llegue a pedir una contraseña.','UFW y Fail2ban','UFW limita qué conexiones llegan al servicio. Fail2ban lee fallos registrados por SSH y solicita un bloqueo temporal de la IP. La IP no identifica a la persona.');
S(2,'jail','Fail2ban escucha la bitácora.','La jaula sshd usa el journal de systemd para contar los fallos que coinciden con su filtro.','Tres parámetros medibles','maxretry = 3 fallos dentro de findtime = 60 segundos. bantime = 300 segundos. La acción nftables-multiport limita el bloqueo al puerto configurado.');
S(2,'fail','Del fallo registrado al bloqueo.','Compara tres eventos ficticios dentro de una ventana de 60 s con el ensayo documentado de un único fallo.','Umbral normal y ensayo','En el ensayo se bajó maxretry a 1 de forma temporal. Un error de la cuenta propia bastó para probar la defensa. No se demostró compromiso ni se ejecuta software contra una red.');
S(2,'split','SSH se detiene. HTTP responde.','Dos solicitudes nuevas salen de la misma IP y llegan al mismo servidor. Solo cambia el puerto.','Una contención selectiva','La lista de IP bloqueadas incluía a Kali. Una conexión SSH nueva recibió Connection refused; HTTP devolvió 200 OK. Los dos resultados juntos descartan una caída total de Ubuntu.');
S(2,'recover','El acceso autorizado vuelve.','El bloqueo temporal contiene las conexiones nuevas. La recuperación exige comprobar el servicio otra vez.','Recuperar y documentar','La recuperación manual contempla restaurar el umbral y retirar el bloqueo de prueba. La captura posterior confirma que SSH volvió a responder ubuntu-sc807; no distingue entre retirada manual y expiración.');
S(2,'end','El servicio correcto, para el origen correcto.','Una red útil conserva lo que el usuario necesita y deja una prueba legible de lo que rechazó.','Qué cambiaríamos en producción','Wi-Fi empresarial con 802.1X/RADIUS; aislamiento entre invitados; HTTPS en la web; llaves SSH, sin acceso directo de root y registros centralizados en un SIEM.');
})();

// VERIFICAR: la ficha oficial de Packet Tracer está confirmada; cotejar la redacción de su cita APA con el PDF final.
window.TRAZA.refs=[
 "Canonical. (s. f.). Firewall. Ubuntu Server documentation. https://ubuntu.com/server/docs/how-to/security/firewalls/",
 "Cisco. (2008, 21 de enero). Wi-Fi Protected Access 2 (WPA 2) configuration example. https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/67134-wpa2-config.html",
 "Cisco. (2014, 25 de julio). Cisco IOS CLI for initial configuration. https://www.cisco.com/c/en/us/td/docs/routers/access/1900/software/configuration/guide/Software_Configuration/appendixAcli.html",
 "Cisco. (2025a, 28 de enero). Configure commonly used IP ACLs. https://www.cisco.com/c/en/us/support/docs/ip/access-lists/26448-ACLsamples.html",
 "Cisco. (2025b, 15 de octubre). Configure IP access lists. https://www.cisco.com/c/en/us/support/docs/security/ios-firewall/23602-confaccesslists.html",
 "Cisco. (2026, 30 de julio). Configure SSH on routers. https://www.cisco.com/c/en/us/support/docs/security-vpn/secure-shell-ssh/4145-ssh.html",
 "Cisco. (s. f.). Cisco Packet Tracer. Cisco Networking Academy. https://www.netacad.com/cisco-packet-tracer",
 "Fail2ban. (s. f.). Fail2ban [Software]. GitHub. Recuperado el 23 de noviembre de 2026, de https://github.com/fail2ban/fail2ban",
 "Fielding, R. T., Nottingham, M., & Reschke, J. (Eds.). (2022). HTTP semantics (RFC 9110). Internet Engineering Task Force. https://doi.org/10.17487/RFC9110",
 "Joint Task Force. (2020). Security and privacy controls for information systems and organizations (NIST SP 800-53 Rev. 5). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-53r5",
 "MITRE. (2026, 3 de noviembre). Brute force: Password guessing (T1110.001). MITRE ATT&CK. https://attack.mitre.org/techniques/T1110/001/",
 "Nelson, A., Rekhi, S., Souppaya, M., & Scarfone, K. (2025). Incident response recommendations and considerations for cybersecurity risk management: A CSF 2.0 community profile (NIST SP 800-61 Rev. 3). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-61r3",
 "Nieles, M., Dempsey, K., & Pillitteri, V. Y. (2017). An introduction to information security (NIST SP 800-12 Rev. 1). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-12r1",
 "Oracle. (s. f.). Virtual networking. Oracle VirtualBox User Guide for Release 7.2. https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/networkingdetails.html",
 "Souppaya, M., & Scarfone, K. (2012). Guidelines for securing wireless local area networks (WLANs) (NIST SP 800-153). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-153",
 "Ylonen, T., & Lonvick, C. (2006). The secure shell (SSH) transport layer protocol (RFC 4253). Internet Engineering Task Force. https://doi.org/10.17487/RFC4253"
];
// Un fotograma reúne recorrido, observación, comando y explicación.
(() => {
const D=TRAZA,v=D.vm;
const F=(route,msg,cmd='',why='',opts={})=>({route:route.split(' '),msg,cmd,why,...opts});
D.frame=F;
const curl='curl -I --max-time 5 http://'+v.ubuntu,ssh='ssh '+v.user+'@'+v.ubuntu+' hostname',status='sudo fail2ban-client status sshd';
D.frames={
open:[F('guest ag','1 / 3 · La laptop conoce la clave compartida.','WPA2 Personal · AES','Confidencialidad: la web interna no debería responder a invitados.'),F('ag r1','2 / 3 · R1 recibe la solicitud.','SSH · TCP/22','Integridad: restringe quién puede llegar a la configuración del router.'),F('r1 outside','3 / 3 · Destino previsto: la web externa.','HTTP · TCP/80','Disponibilidad: el servicio autorizado debe seguir respondiendo.',{ok:true})],
radio:[F('guest ag','Trama cifrada por radio · WPA2 / AES-CCMP','SSID: EmpresaXYZ-Guest · canal 6','El AP y el cliente protegen el enlace de radio.'),F('ag r1','El AP descifra la trama Wi-Fi y reenvía el tráfico.','EmpresaXYZ-Corp · canal 1','Ninguno de esos canales define permisos de red.')],
identity:[F('guest ag','Asociación · conocimiento de la PSK','WPA2 Personal','Una clave de grupo no identifica individualmente al usuario.'),F('ag r1','Autorización · ¿origen y servicio permitidos?','INVITADOS_IN','El router comprueba la política de tráfico.'),F('r1 outside','Aplicación · cada cuenta tiene sus propios permisos.','NIST AC-6 · mínimo privilegio','La aplicación decide qué datos y operaciones concede.',{ok:true})],
order:[F('corp ac sw r1','HTTP corporativo → R1','ip access-list extended CORP_IN','Usa los botones de orden y observa la primera coincidencia.')],
wild:[F('corp ac sw r1','Comparar los bits del origen.','10.0.40.0 0.0.0.255','Elige un preset o cambia los octetos en la calculadora.')],
manage:[F('guest ag sw r1','La subinterfaz evalúa tráfico entrante.','ip access-group INVITADOS_IN in','Asocia la ACL a Gi0/0.50.'),F('admin sw r1','La VTY evalúa el origen de la gestión.','access-class ADMIN_VTY in','La cuenta local sigue siendo necesaria.',{ok:true,proto:'SSH'}),F('guest ag sw r1','Hipótesis: si el filtro de entrada dejara pasar al invitado, VTY lo rechazaría.','access-class ADMIN_VTY in\ndeny any','Segunda barrera ilustrada, no un tercer archivo del laboratorio.',{bad:true,proto:'SSH'})],
layers:[F('k fw','El filtro puede descartar antes de autenticar.','sudo ufw status verbose','Un descarte no genera Failed password en SSH.',{bad:true,proto:'SSH'}),F('ssh log ban','Si SSH registra el fallo, la jaula puede contarlo.',status,'Fail2ban observa la bitácora; no autentica usuarios.',{proto:'SSH'})],
local:[F('guest ag peer','El tráfico local llega a otro cliente sin pasar por R1.','Client Isolation · recomendación','Este trayecto ilustra un límite, no un tercer laboratorio.',{ok:true}),F('peer ag guest','Respuesta local, sin consultar INVITADOS_IN.','Mismo segmento','El aislamiento de clientes se aplica en el punto de acceso.',{ok:true})],
gallery:[F('corp ac sw r1 sw inside','a · Corporativo → interna: permitido.','HTTP/1.1 200 OK','Réplica de la prueba interna.',{ok:true,web:'inside'}),F('guest ag sw r1 outside','b · Invitado → externa: permitido.','HTTP/1.1 200 OK','Réplica de la prueba externa.',{ok:true,web:'outside'}),F('guest ag sw r1','c · Invitado → interna: denegado.','Request Timeout','La regla niega el destino interno.',{bad:true}),F('guest ag sw r1','d · Invitado → SSH: denegado.','Connection timed out','Sin llegar a autenticación en R1.',{bad:true,proto:'SSH'})],
connect:[F('k fw','Red interna · sin DNS ni puerta de enlace.','nmcli con up SC807\nip -br -4 addr\nping -c 3 '+v.ubuntu,'3 enviados, 3 recibidos; el perfil SC807 no es el nombre de la red virtual.'),F('fw http fw k','nginx responde a la solicitud de Kali.',curl+'\nHTTP/1.1 200 OK','La cabecera comprueba HTTP, no solo conectividad IP.',{ok:true}),F('k fw ssh','Comparar la huella ED25519 antes de aceptar.','sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub','Lee la huella en Ubuntu y compara el SHA256 que muestra Kali en la primera conexión.',{proto:'SSH'}),F('ssh fw k','Cuenta propia validada; el servidor devuelve su nombre.',ssh+'\nubuntu-sc807','La respuesta inicial sirve como referencia.',{ok:true,proto:'SSH'})],
ufw:[F('k fw','Ejemplo hipotético: origen distinto a Kali; UFW descarta.',D.ufw[0],'Una conexión rechazada aquí no deja un fallo de contraseña en OpenSSH.',{bad:true,proto:'SSH',alt:true}),F('k fw ssh','Kali sí tiene permiso para TCP/22.',D.ufw[1],'La IP autorizada puede llegar al servicio SSH.',{ok:true,proto:'SSH'}),F('k fw http','La misma IP tiene una excepción para TCP/80.',D.ufw.slice(2).join('\n'),'UFW activo: 22/tcp y 80/tcp ALLOW IN desde Kali.',{ok:true})],
jail:[F('ssh log','El journal recibe sucesos del servicio.',D.jail,'Archivo: /etc/fail2ban/jail.d/sc807.local',{proto:'SSH'}),F('log ban','La configuración se valida y se activa la jaula.','sudo fail2ban-client -t\nsudo systemctl enable --now fail2ban','La validación debe pasar antes de iniciar la prueba.',{proto:'SSH'}),F('ban ban','Estado inicial: ninguna IP bloqueada.',status+'\nCurrently banned: 0','Punto de referencia anterior al fallo.',{proto:'SSH'})],
split:[F('k fw','SSH nuevo · rechazado antes de pedir contraseña.',ssh+'\nConnection refused','Comprueba además Banned IP list: el rechazo del cliente por sí solo es ambiguo.',{bad:true,proto:'SSH'}),F('k fw http','HTTP alcanza nginx desde la misma IP.',curl,'El bloqueo de prueba alcanza el puerto 22.'),F('http fw k','HTTP de regreso · 200 OK.','HTTP/1.1 200 OK\nServer: nginx/1.24.0 (Ubuntu)','SSH rechazado y HTTP disponible en la misma ventana.',{ok:true})],
recover:[F('ban fw','Recuperación manual: restablecer el umbral y retirar el bloqueo.','sudo fail2ban-client set sshd maxretry 3\nsudo fail2ban-client set sshd unbanip '+v.kali,'Procedimiento de recuperación manual; también puede expirar el bantime.'),F('ban ban','Verificar la jaula antes del nuevo intento.',status,'Tras retirar la única IP, se espera Currently banned: 0.'),F('k fw ssh fw k','Prueba posterior confirmada: SSH vuelve a responder.',ssh+'\nubuntu-sc807','La última captura documenta el acceso recuperado.',{ok:true,proto:'SSH'})],
end:[F('guest ag','01 · El cifrado de radio no concede permisos.','WPA2 Personal + AES','La decisión de acceso al servicio ocurre después del AP.'),F('ag r1','02 · ACL y VTY limitan el alcance sin cerrar las webs autorizadas.','INVITADOS_IN / ADMIN_VTY','La política de origen no sustituye una cuenta de aplicación.'),F('r1 outside','03 · UFW y Fail2ban protegen conexiones nuevas.','HTTP 200 durante el bloqueo SSH','Bloquear nuevas conexiones no revoca de forma fiable una sesión existente.',{ok:true})]};
D.makeFail=mode=>{
 const trial=mode==='trial',n=trial?1:v.max,times=trial?[12]:[8,28,52],logs=[];
 let f=[F('ban ban',trial?'Ensayo documentado · umbral temporal 1.':'Modelo normal · umbral 3 dentro de 60 s.',trial?'sudo fail2ban-client set sshd maxretry 1':'maxretry = 3\nfindtime = 60','Los tiempos de esta línea son simulados.',{logs:[],t:0})];
 times.forEach((t,i)=>{logs.push([t,'Failed password',v.kali]);f.push(F('ssh log','Fallo '+(i+1)+' de '+n+' dentro de la ventana.','sudo journalctl -u ssh --since "5 minutes ago" --no-pager','Ventana móvil: ahora se cuentan los eventos de los 60 segundos anteriores.',{logs:[...logs],t,count:i+1,proto:'SSH'}))});
 const t=times.at(-1);logs.push([t,'Ban',v.kali]);f.push(F('log ban fw','Se alcanza el umbral: la IP entra en la lista.',status+'\nCurrently banned: 1\nBanned IP list: '+v.kali,'Durante el bloqueo siguen disponibles los servicios que no abarca la acción.',{bad:true,logs:[...logs],t,bantime:300,proto:'SSH'}));return f
};
D.makePT=(src,dst,on)=>{
 const origin=D.sites[src],target=D.dst[dst],result=D.E.policy(src,dst,on),isSSH=dst==='r1',proto=isSSH?'SSH':'HTTP',start=src==='guest'?'guest ag sw':src==='corp'?'corp ac sw':src+' sw',end=dst==='inside'?'r1 sw inside':'r1 outside';
 const cfg='show ip interface gigabitEthernet0/0.'+origin[2],attach='ip access-group '+origin[3]+' in';
 const msg=!on?'Sin ACL de entrada ni access-class en VTY.':src==='admin'?(isSSH?'VTY admite el origen administrativo.':'Flujo inferido de la configuración; no es una fila medida de la tabla.'):'Coincidencia en '+result.acl+'.';
 const frames=[F(start,'Solicitud '+proto+' · '+origin[1]+' → '+target[1]+':'+target[2],isSSH?'SSH · TCP/22':'HTTP · TCP/80','El cliente inicia una conexión nueva.',{proto}),F('sw r1',msg,!on?cfg:src==='admin'&&isSSH?'access-class ADMIN_VTY in':src==='admin'?cfg:attach,result.line,{bad:!result.ok,match:result,proto})];
 if(result.ok){
 if(!isSSH)frames.push(F(end,'La solicitud alcanza '+target[0]+'.','GET / HTTP/1.1','El servidor prepara su página de prueba.',{proto}));
 const back=(isSSH?'r1':dst==='inside'?'inside sw r1':'outside r1')+' '+start.split(' ').reverse().join(' ');
 frames.push(F(back,isSSH?'SSH disponible: se exige cuenta local.':'La respuesta HTTP regresa al cliente.',isSSH?'transport input ssh\nlogin local':'HTTP/1.1 200 OK',isSSH?'Alcance al servicio y autenticación son verificaciones distintas.':target[3],{ok:true,web:isSSH?null:dst,proto}))
 }return frames
};
})();
