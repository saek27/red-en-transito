(() => {
'use strict';
const D=window.TRAZA,H=D.E.esc,$=s=>document.querySelector(s),sc=D.scenes;
let i=0,revealed=1,fi=-1,frames=[],kind='intro',sel=[],mode='trial',playing=false,raf=0,last=0,pos=0,speed=1,hit={},seen=new Set(),orderRules=[],clockStart=0,lastEvidence='',lastMessage='';
const motion=matchMedia('(prefers-reduced-motion: reduce)'), ftime=s=>Math.floor(Math.abs(s)/60).toString().padStart(2,'0')+':'+Math.floor(Math.abs(s)%60).toString().padStart(2,'0');
const quiz=[['¿Puede la PSK identificar a una persona?','Sí, siempre.','No: varios equipos pueden conocer la misma clave.',1],['¿Un ping fallido demuestra que HTTP está bloqueado?','Sí, ambos usan TCP.','No: hay que probar HTTP en su puerto.',1],['Si SSH nuevo falla pero nginx responde, ¿está caída la VM?','No: hay evidencia de disponibilidad web.','Sí: SSH mide toda la máquina.',0]];
function pause(){cancelAnimationFrame(raf);playing=false;last=0;if($('#play'))$('#play').textContent='Reproducir'}
function reset(){if(sc[i].cards){revealed=1;reveal();return}pause();clockStart=0;fi=-1;pos=0;seen.clear();renderFrame();if(sc[i].key==='order'){orderRules=[...D.rules.corp];more();setFrames()}}
function setFrames(){let k=sc[i].key;frames=k==='pt'?D.makePT(...sel):k==='fail'?D.makeFail(mode):D.frames[k];if(k==='order'){const r=D.E.evaluate(orderRules,D.sites.corp[1],D.dst.inside[1],'tcp',80);frames=[...D.frames.order,D.frame(r.ok?'r1 sw inside':'r1',r.ok?'Llega a la web interna.':'El rechazo general coincide primero.',r.line,'Decide la primera coincidencia.',r.ok?{ok:true}:{bad:true})]}}
function renderFrame(){
 const f=frames[fi],s=sc[i],end=pos>=1,proto=f?.proto||'HTTP';
 let message=f?'<strong>'+String(fi+1).padStart(2,'0')+' / '+String(frames.length).padStart(2,'0')+'</strong> · '+H(f.msg):'<strong>EN ESPERA</strong> · Reproduce el recorrido o avanza un paso.';if(message!==lastMessage){$('#readout').innerHTML=message;lastMessage=message}
 $('#diagram').querySelectorAll('.device').forEach(el=>el.setAttribute('class','device'));
 let sig=$('#signal'),burst=$('#burst');if(!sig)return;
 sig.setAttribute('visibility',f?'visible':'hidden');burst.setAttribute('visibility','hidden');
 $('#trail').setAttribute('points','');
 const alt=$('[data-node="k"] .nlabel'),altSub=$('[data-node="k"] .sub');if(alt){alt.textContent=f?.alt?'Otro origen':'Kali';altSub.textContent=f?.alt?'Ejemplo hipotético':D.vm.kali}
 if(f){const r=f.route,n=r.length-1,t=pos*n,j=Math.min(Math.max(n-1,0),Math.floor(t)),a=r[j],b=r[j+1]||a;
 const [x,y]=D.map.geom(kind,a,b,Math.min(1,t-j));sig.setAttribute('transform','translate('+x+' '+y+')');sig.style.color=end&&f.bad?'#ff998e':proto==='SSH'?'#c5a1ff':'#74e7ee';
 const trace=[];for(let k=0;k<r.length-1&&k<=j;k++){let stop=k<j?1:Math.min(1,t-j);for(let h=0;h<=8;h++)trace.push(D.map.geom(kind,r[k],r[k+1],h*stop/8).join(','))}$('#trail').setAttribute('points',trace.join(' '));$('#trail').setAttribute('stroke',sig.style.color);
 let node=$('[data-node="'+(end?r.at(-1):a)+'"]');if(node)node.classList.add(end&&f.bad?'block':end&&f.ok?'pass':'active');
 if(end&&f.bad){burst.setAttribute('transform','translate('+x+' '+y+')');burst.setAttribute('visibility','visible')}
 if(end&&f.match&&f.match.i>=0&&!seen.has(fi)){let key=f.match.acl+'|'+f.match.i;hit[key]=(hit[key]||0)+1;seen.add(fi)}
 }
 updateEvidence(f,end);$('#step').disabled=fi===frames.length-1&&end;
}
function updateEvidence(f,end){
 let html='<div class="tag">Terminal sincronizada</div>';
 if(f){const raw=f.cmd||'—';let typed=playing&&!motion.matches?raw.slice(0,Math.max(1,Math.ceil(raw.length*Math.min(1,pos*3)))):raw;html+='<pre>'+H(typed)+'</pre><div class="micro">'+H(f.why||'')+'</div>';
 if(f.web&&end){const d=D.dst[f.web];html+='<div class="web"><small>http://'+d[1]+' · réplica</small><strong>'+H(d[3])+'</strong><span>'+H(d[4])+'</span></div>'}}
 else html+='<p class="micro">Al iniciar, aquí aparece el comando u observación del paso.</p>';
 if(sc[i].key==='pt'){
 let [src,dst,on]=sel,r=D.E.policy(src,dst,on),lines=on?(src==='admin'&&dst!=='r1'?[]:D.rules[src]):[];
 html+='<div class="tag" style="margin-top:14px">'+H(r.acl)+'</div>'+lines.map((l,j)=>'<span class="rule '+(fi>=1&&seen.has(1)&&r.i===j?'match':'')+'">'+H(l)+' <b>['+(hit[r.acl+'|'+j]||0)+']</b></span>').join('')+'<div class="micro">Contadores didácticos por solicitud, no paquetes TCP reales.</div>';
 }
 if(sc[i].key==='fail'){const logs=f?.logs||[];html+='<div class="tag" style="margin-top:12px">Bitácora · reloj simulado</div><ul class="log">'+(logs.length?logs.map(([t,m,ip])=>'<li>'+ftime(t)+' · '+H(m)+' · '+ip+'</li>').join(''):'<li>Sin eventos</li>')+'</ul>';if(f?.bantime)html+='<div class="warm">Bloqueo restante: <b id="banclock"></b></div>'}
 if(lastEvidence!==html){$('#evidence').innerHTML=html;lastEvidence=html}updateBan()
}
function updateBan(){const b=$('#banclock');if(b){if(!clockStart)clockStart=performance.now();b.textContent=ftime(Math.max(0,D.vm.ban-(performance.now()-clockStart)/1000))}}
function step(){pause();if(pos<1&&fi>=0)pos=1;else if(fi<frames.length-1){fi++;pos=1}renderFrame()}
function play(){if(playing){pause();renderFrame();return}if(fi<0||(fi===frames.length-1&&pos>=1)){fi=0;pos=0;seen.clear();clockStart=0}else if(pos>=1){fi++;pos=0}playing=true;$('#play').textContent='Pausa';last=0;raf=requestAnimationFrame(tick)}
function tick(now){if(!playing)return;if(!last)last=now;let delta=now-last;last=now;const len=frames[fi].route.length;pos+=delta*speed/Math.max(1500,len*560);if(pos>=1.30){pos=1;renderFrame();if(fi===frames.length-1){pause();return}fi++;pos=0}let truePos=pos;pos=motion.matches?(pos>=1?1:0):Math.min(1,pos);renderFrame();pos=truePos;raf=requestAnimationFrame(tick)}
function chooser(){
 const k=sc[i].key,p=$('#pick');p.innerHTML='';
 if(k==='pt'){const options=(o,chosen)=>Object.entries(o).map(([key,v])=>'<option value="'+key+'" '+(key===chosen?'selected':'')+'>'+H(v[0])+'</option>').join('');
 p.innerHTML='<div class="chooser"><label>Origen <select id="src">'+options(D.sites,sel[0])+'</select></label><label>Destino <select id="dst">'+options(D.dst,sel[1])+'</select></label><button id="filter" aria-pressed="'+sel[2]+'">ACL: '+(sel[2]?'CON FILTROS':'SIN FILTROS')+'</button><button id="send">Enviar →</button></div>';
 function refresh(){setFrames();reset();chooser();more()}$('#src').onchange=e=>{sel[0]=e.target.value;refresh()};$('#dst').onchange=e=>{sel[1]=e.target.value;refresh()};$('#filter').onclick=()=>{sel[2]=!sel[2];refresh()};$('#send').onclick=()=>{reset();play()}
 }else if(k==='fail'){p.innerHTML='<div class="chooser"><label>Umbral <select id="mode"><option value="trial">Ensayo real · 1 fallo</option><option value="base">Modelo · 3 en 60 s</option></select></label></div>';$('#mode').value=mode;$('#mode').onchange=e=>{mode=e.target.value;clockStart=0;setFrames();reset()}}
}
function more(){
 const s=sc[i],el=$('#extra');el.innerHTML='';
 function box(){let a=document.createElement('section');a.className='aux';el.append(a);return a}
 if(s.key==='open'){let a=box();a.innerHTML='<div class="flex"><b>Voto del aula · Con la política final, ¿qué web debería abrir el invitado?</b> <button>Solo interna</button><button>Solo externa</button><button>Ambas</button></div><div role="status" class="micro"></div>';a.querySelectorAll('button').forEach((btn,j)=>btn.onclick=()=>{a.querySelector('[role=status]').textContent=j===1?'Predicción correcta: compruébala al comparar los dos archivos en Packet Tracer.':'Guarda esta hipótesis; observa en qué interfaz se decide el acceso.'})}
 if(s.key==='order')D.labs.order(box(),r=>{orderRules=[...r];pause();setFrames();fi=frames.length-1;pos=1;renderFrame()});
 if(s.key==='wild')D.labs.wild(box());
 if(s.key==='manage'||s.key==='pt'){const d=document.createElement('details');d.className='aux';d.innerHTML='<summary>Consola de R1 · comandos y lectura</summary>';const src=s.key==='pt'?sel[0]:'guest',isVTY=src==='admin'||s.key==='manage',commands=isVTY?D.vty:['ip access-list extended '+D.sites[src][3],...D.rules[src],'interface gigabitEthernet0/0.'+D.sites[src][2],'ip access-group '+D.sites[src][3]+' in'];let desc=isVTY?D.vtyMeaning:['Define la lista extendida.',...D.rules[src].map(l=>l==='deny ip any any'?'Descarta todo lo restante.':l.startsWith('deny')?'Rechaza destinos internos del bloque 10/8.':'Admite solo la pareja destino y puerto indicados.'),'Selecciona la subinterfaz del origen.','Aplica el filtro antes de enrutar.'];[...commands,'show access-lists','show ip interface gigabitEthernet0/0.'+D.sites[src][2]].forEach((c,j)=>d.innerHTML+='<div><code>'+H(c)+'</code><span class="micro"> · '+H(desc[j]|| (j===commands.length?'Consulta reglas y coincidencias.':'Comprueba Inbound access list.'))+'</span></div>');el.append(d)}
 if(s.key==='gallery'){let a=box();a.innerHTML='<div class="tag">Réplicas del escenario fortalecido</div><div class="flex">'+['a · Corp / interna','b · Guest / externa','c · Guest / interna','d · Guest / SSH'].map((x,j)=>'<button data-j="'+j+'">'+x+'</button>').join('')+'</div>';a.querySelectorAll('button').forEach(b=>b.onclick=()=>{pause();fi=+b.dataset.j;pos=1;renderFrame()})}
 if(s.key==='recover'){box().innerHTML='<div class="tag">Bitácora ilustrativa · alternativa por expiración</div><ul class="log"><li>00:12 · Failed password · '+D.vm.kali+'</li><li>00:12 · Ban · '+D.vm.kali+'</li><li>05:12 · Unban · '+D.vm.kali+'</li></ul><span class="micro">Horas simuladas, no transcripción de la captura. Antes: SSH responde. Durante: IP bloqueada + HTTP 200. Después: SSH responde.</span>'}
 if(['identity','gallery','end'].includes(s.key)){const a=box(),q=quiz[['identity','gallery','end'].indexOf(s.key)];a.innerHTML='<details><summary>Prueba tú · '+H(q[0])+'</summary><div class="flex"><button>'+H(q[1])+'</button><button>'+H(q[2])+'</button></div><p role="status"></p></details>';a.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>a.querySelector('p').textContent=(j===q[3]?'Correcto. ':'Revisa la evidencia. ')+q[q[3]+1])}
 if(s.key==='end'){let a=box();a.innerHTML='<button id="refs">Fuentes y créditos</button> <button id="pdf">Imprimir / PDF</button>';$('#refs').onclick=refs;$('#pdf').onclick=()=>window.print()}
}
function inline(s){return s.split(/(`[^`]+`)/).map(part=>part.startsWith('`')?'<code>'+H(part.slice(1,-1))+'</code>':H(part)).join('')}
function cardMarkup([title,definition,example,table]){
 const rows=table?'<div class="concept-table"><table aria-label="'+H(title)+'"><thead><tr>'+table[0].map(c=>'<th scope="col">'+H(c)+'</th>').join('')+'</tr></thead><tbody>'+table.slice(1).map(([name,...cells])=>'<tr><th scope="row"><code>'+H(name)+'</code></th>'+cells.map(c=>'<td>'+H(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'';
 return '<h2>'+H(title)+'</h2><p>'+inline(definition)+'</p>'+(example?'<p class="micro">'+inline(example)+'</p>':'')+rows
}
function theory(s,fromEnd){
 revealed=fromEnd?s.cards.length:1;
 $('#stage').innerHTML='<div class="concept-grid">'+s.cards.map((c,j)=>'<article class="panel concept'+(c[3]?' concept-wide':'')+'"><div class="cap"><b>Concepto '+String(j+1).padStart(2,'0')+'</b></div><div class="copy">'+cardMarkup(c)+'</div></article>').join('')+'</div><div class="concept-foot"><span id="cardcount" class="micro" role="status"></span><span id="practice-link" class="pill" hidden>Lo veremos en: '+H(s.practice)+'</span></div>';
 reveal()
}
function reveal(){
 const s=sc[i],complete=revealed===s.cards.length;
 $('#stage').querySelectorAll('.concept').forEach((c,j)=>{c.hidden=j>=revealed});
 $('#cardcount').textContent='Tarjeta '+revealed+' de '+s.cards.length;
 $('#practice-link').hidden=!complete;
 $('#prev').disabled=i===0&&revealed===1;
 $('#next').textContent=!complete?'Revelar tarjeta →':s.key==='defensa'?'Ir a Packet Tracer →':'Siguiente →';
 $('#progress').style.width=(100*(i+revealed/s.cards.length)/sc.length)+'%';
}
function practice(s,auto){
 if(!$('#diagram')){
  $('#stage').replaceChildren($('#practice-template').content.cloneNode(true));
  $('#play').onclick=play;$('#step').onclick=step;$('#reset').onclick=reset;$('#speed').value=String(speed);$('#speed').onchange=e=>speed=+e.target.value;
  lastEvidence='';lastMessage='';
 }
 $('#refno').textContent='FICHA '+String(i+1).padStart(2,'0');$('#brief').innerHTML='<div class="tag">'+(s.b===1?'Política de red':'Defensa del servidor')+'</div><h2>'+H(s.heading)+'</h2><p>'+H(s.body)+'</p><div class="legend"><span><i></i>HTTP</span><span><i class="violet"></i>SSH</span></div>';
 kind=s.key==='local'?'local':s.b===2&&s.key!=='end'?'vm':['open','radio','identity','end'].includes(s.key)?'intro':'net';
 $('#mapTitle').textContent=kind==='vm'?'Laboratorio aislado · cuentas propias':kind==='intro'?'Atlas de señales · Empresa XYZ':kind==='local'?'Detalle · mismo punto de acceso':'Topología · Empresa XYZ';$('#diagram').innerHTML=D.map.draw(kind);
 sel=s.q?[...s.q]:[];mode='trial';orderRules=[...D.rules.corp];fi=-1;pos=0;seen.clear();setFrames();chooser();more();renderFrame();
 if(auto){if(motion.matches)step();else play()}
}
function scene(j,auto=false,fromEnd=false){
 pause();i=Math.max(0,Math.min(sc.length-1,j));const s=sc[i],b=D.blocks[s.b];
 clockStart=0;
 if(location.hash!=='#'+b[0])history.replaceState(null,'','#'+b[0]);
 document.querySelectorAll('nav a').forEach((a,k)=>{if(k===s.b)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
 $('#progress').style.width=(100*(i+1)/sc.length)+'%';$('#kicker').textContent='Seguridad en redes Wi-Fi empresariales   /   '+b[1]+'   /   Bloque 0'+(s.b+1);$('#count').textContent=(s.cards?'Pantalla '+(i+1)+' / 7':'Escena '+String(i+1).padStart(2,'0')+' / '+sc.length);$('#title').textContent=s.title;$('#dek').textContent=s.dek;
 $('#prev').disabled=i===0;$('#next').textContent=i===sc.length-1?'Fuentes →':'Siguiente →';
 if(s.cards)theory(s,fromEnd);else practice(s,auto);
 window.scrollTo(0,0)
}
function refs(){
 pause();
 $('#creditsBody').innerHTML='<h2>Grupo 6</h2><p>SC 807 Seguridad Informática, Universidad Fidélitas</p><ul>'+D.team.map(x=>'<li>'+H(x)+'</li>').join('')+'</ul><h2>Referencias bibliográficas · APA 7</h2>'+D.refs.map(x=>'<p class="micro">'+H(x)+'</p>').join('');
 if(!$('#credits').open)$('#credits').showModal()
}
function next(){if(sc[i].cards&&revealed<sc[i].cards.length){revealed++;reveal()}else if(i<sc.length-1)scene(i+1,true);else refs()}
function previous(){if(sc[i].cards&&revealed>1){revealed--;reveal()}else if(i>0)scene(i-1,true,true)}
function jump(b){scene(sc.findIndex(s=>s.b===b),true)}
$('#next').onclick=next;$('#prev').onclick=previous;$('#close').onclick=()=>$('#credits').close();
document.querySelectorAll('nav a').forEach((a,j)=>a.onclick=e=>{e.preventDefault();jump(j)});
window.onhashchange=()=>{let b=D.blocks.findIndex(x=>'#'+x[0]===location.hash);if(b>=0)jump(b)};
document.addEventListener('keydown',e=>{if($('#credits').open||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,select,textarea,summary')||e.key===' '&&e.target.matches('button,a'))return;let k=e.key.toLowerCase();if(['arrowright','arrowleft',' ','1','2','3','r','f'].includes(k))e.preventDefault();else return;
 if(k==='arrowright'||k===' ')next();else if(k==='arrowleft')previous();else if('123'.includes(k))jump(+k-1);else if(k==='r')reset();else if(k==='f'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}});
 $('#print').innerHTML='<h1>Traza 807 · Seguridad en redes Wi-Fi empresariales</h1><p>Universidad Fidélitas · Grupo 6</p>'+sc.map(s=>'<article><small>'+H(D.blocks[s.b][1])+'</small><h2>'+H(s.title)+'</h2>'+(s.cards?s.cards.map(cardMarkup).join(''):'<p>'+H(s.body)+'</p>')+'</article>').join('')+'<h2>Reglas del laboratorio</h2>'+Object.entries(D.rules).map(([k,l])=>'<pre>'+H(D.sites[k][3]+'\n'+l.join('\n'))+'</pre>').join('')+'<h2>Ubuntu</h2><pre>'+H(D.ufw.join('\n')+'\n'+D.jail)+'</pre><h2>Referencias</h2>'+D.refs.map(x=>'<p>'+H(x)+'</p>').join('');
 const hash=D.blocks.findIndex(x=>'#'+x[0]===location.hash);scene(sc.findIndex(s=>s.b===Math.max(0,hash)));setInterval(updateBan,500);
})();
