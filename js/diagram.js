// Geometría de la topología. Cada evento usa nodos de esta misma escena.
(() => {
const D=window.TRAZA, esc=D.E.esc;
const icons={
 laptop:'<rect x="-15" y="-12" width="30" height="21" rx="2"/><path d="M-20 13h40l-4 3h-32z"/>',
 pc:'<rect x="-17" y="-13" width="34" height="23" rx="2"/><path d="M0 10v5m-9 1H9"/>',
 ap:'<path d="M-15 8h30l3 6h-36zM0 7V-4m-5-1a7 7 0 0 1 10 0M-10-9a14 14 0 0 1 20 0M-15-14a21 21 0 0 1 30 0"/>',
 router:'<ellipse cy="-7" rx="17" ry="7"/><path d="M-17-7V6c0 9 34 9 34 0V-7m-22 1h10m-6-3 3 3-3 3"/>',
 switch:'<rect x="-18" y="-9" width="36" height="18" rx="3"/><path d="M-13 0h4m3 0h4m3 0h4m3 0h4"/>',
 server:'<rect x="-13" y="-16" width="26" height="32" rx="3"/><path d="M-12-6h24m-24 10h24m-20-15h3m-3 10h3m-3 10h3"/>',
 firewall:'<path d="M-15-11h30v12c-1 7-8 13-15 16C-7 14-14 8-15 1zM-14-3h28M-11 4h22M-4-10v7m8 0v7m-8 0v7"/>',
 lock:'<rect x="-12" y="-1" width="24" height="18" rx="3"/><path d="M-8-1v-7a8 8 0 0 1 16 0v7m-8 6v6"/>',
 log:'<path d="M-13-15h18l8 8v22h-26zM4-15v8h9M-8-2H8M-8 4H8M-8 10H4"/>'
};
const N=(x,y,icon,l,s='')=>({x,y,icon,l,s});
const A=D.sites,B=D.dst,V=D.vm;
const net={
 guest:N(70,205,'laptop','Invitado',A.guest[1]),corp:N(70,76,'laptop','Corporativo',A.corp[1]),ag:N(205,205,'ap','AP Guest','Canal 6'),ac:N(205,76,'ap','AP Corp','Canal 1'),
 sw:N(350,145,'switch','SW1','Acceso'),r1:N(495,145,'router','R1',B.r1[1]),inside:N(665,78,'server','Web interna',B.inside[1]),outside:N(665,218,'server','Web externa',B.outside[1]),admin:N(255,302,'pc','Administración',A.admin[1]),user:N(425,302,'pc','Cableado',A.user[1])};
const vm={k:N(80,148,'laptop','Kali',V.kali),fw:N(265,148,'firewall','UFW','Filtro de entrada'),ssh:N(480,72,'lock','OpenSSH','TCP :22'),http:N(480,220,'server','nginx','TCP :80'),log:N(650,72,'log','Journal','Eventos SSH'),ban:N(650,220,'firewall','Fail2ban','Jaula sshd')};
const intro={guest:N(90,155,'laptop','Invitado',A.guest[1]),ag:N(270,155,'ap','AP Guest',D.radio.guest[0]),r1:N(460,155,'router','R1','Decisión de acceso'),inside:N(645,77,'server','Web interna',B.inside[1]),outside:N(645,229,'server','Web externa',B.outside[1])};
const local={guest:N(100,172,'laptop','Invitado A'),ag:N(315,110,'ap','AP Guest'),peer:N(535,170,'laptop','Invitado B'),r1:N(635,58,'router','R1','Sin tránsito local')};
const layouts={net:[net,'guest-ag ag-sw corp-ac ac-sw admin-sw user-sw sw-r1 sw-inside r1-outside'],vm:[vm,'k-fw fw-ssh fw-http ssh-log log-ban ban-fw'],intro:[intro,'guest-ag ag-r1 r1-inside r1-outside'],local:[local,'guest-ag ag-peer ag-r1']};
function geom(kind,a,b,t){
 const n=layouts[kind][0],p=n[a],q=n[b];if(!p||!q)return [0,0];
 if(kind==='net'&&[a,b].includes('sw')&&[a,b].includes('inside')){
  const u=a==='sw'?t:1-t;return [(1-u)**2*n.sw.x+2*(1-u)*u*472+u*u*n.inside.x,(1-u)**2*n.sw.y+2*(1-u)*u*18+u*u*n.inside.y]
 }return [p.x+(q.x-p.x)*t,p.y+(q.y-p.y)*t]
}
function draw(kind){
 const [nodes,edges]=layouts[kind],h=kind==='net'?365:292;
 let s='<svg class="net" role="img" aria-label="'+({net:'Topología empresarial con dos puntos de acceso, SW1, R1 y dos servidores',vm:'Red interna de Kali a los servicios de Ubuntu, con bitácora y Fail2ban',intro:'Laptop invitada, punto de acceso, router y servidores',local:'Tráfico local entre clientes del mismo punto de acceso'}[kind])+'" viewBox="0 0 750 '+h+'"><defs><radialGradient id="halo"><stop stop-color="#4e9cab" stop-opacity=".26"/><stop offset="1" stop-color="#4e9cab" stop-opacity="0"/></radialGradient></defs>';
 const fx=kind==='vm'?265:kind==='local'?315:kind==='intro'?460:495,fy=kind==='local'?110:kind==='intro'?155:145;
 s+='<circle cx="'+fx+'" cy="'+fy+'" r="106" fill="url(#halo)"/>';
 for(let r of [48,69,91])s+='<circle cx="'+fx+'" cy="'+fy+'" r="'+r+'" fill="none" stroke="#4c8995" opacity=".22" stroke-dasharray="'+(r===69?'3 7':'1 0')+'"/>';
 s+='<text class="zone" x="20" y="24">'+({net:'FIG. 02   /   PLANO EMPRESARIAL',vm:'FIG. 03   /   LAB_SC807',intro:'FIG. 01   /   TRÁNSITO WI-FI',local:'DETALLE   /   SEGMENTO INVITADOS'}[kind])+'</text>';
 edges.split(' ').forEach(edge=>{let [a,b]=edge.split('-');let pts=Array.from({length:21},(_,i)=>geom(kind,a,b,i/20).join(',')).join(' ');s+='<polyline points="'+pts+'" class="edge '+(['guest-ag','corp-ac','ag-peer','log-ban','ban-fw'].includes(edge)?'radio':'')+'"/>'});
 for(let [key,n] of Object.entries(nodes)){s+='<g class="device" data-node="'+key+'" transform="translate('+n.x+' '+n.y+')"><rect class="plate" x="-26" y="-23" width="52" height="46" rx="10"/><g fill="none" stroke="#d1edff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[n.icon]+'</g><text class="nlabel" y="41" text-anchor="middle">'+esc(n.l)+'</text><text class="sub" y="56" text-anchor="middle">'+esc(n.s)+'</text></g>'}
 s+='<polyline id="trail" points="" fill="none" stroke-width="3" opacity=".8" stroke-linecap="round"/><g id="signal" visibility="hidden"><circle r="14" fill="currentColor" opacity=".16"/><rect x="-8" y="-5.5" width="16" height="11" rx="2" fill="currentColor"/><path d="M-7-4l7 5 7-5" fill="none" stroke="#15253e" stroke-width="1.5"/></g><g id="burst" visibility="hidden" stroke="#ff998e" stroke-width="3">'+Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+')" d="M11 0h9"/>').join('')+'</g></svg>';return s
}
D.map={draw,geom};
})();
