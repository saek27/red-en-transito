// Talleres interactivos de Packet Tracer. No envían tráfico.
(() => {
const D=TRAZA,E=D.E,H=E.esc;
function wild(root){
 root.innerHTML='<h2>Microscopio de wildcard</h2><div class="flex"><label>IPv4 base <input class="ip" size="14" value="10.0.40.0"></label><label>Wildcard <input class="wc" size="14" value="0.0.0.255"></label></div><div class="flex presets"><button>Red /24</button><button>Bloque /8</button><button>any</button></div><div class="bits"></div><div class="micro out" aria-live="polite"></div>';
 const $=s=>root.querySelector(s);function show(){try{const ip=E.ip($('.ip').value),wc=E.ip($('.wc').value),a=ip.toString(2).padStart(32,'0'),m=wc.toString(2).padStart(32,'0');$('.bits').innerHTML=[0,1,2,3].map(o=>'<div class="octet">'+Array.from({length:8},(_,j)=>{let i=o*8+j;return '<b class="bit '+(m[i]==='1'?'free':'')+'" title="Bit '+(i+1)+' · wildcard '+m[i]+'">'+a[i]+'</b>'}).join('')+'</div>').join('');const mask=[24,16,8,0].map(j=>(~wc>>>j)&255).join('.');$('.out').textContent='Cian: comparar ('+m.replace(/1/g,'').length+' bits). Ámbar: libre ('+m.replace(/0/g,'').length+' bits). Máscara inversa: '+mask+'.';}catch(e){$('.bits').textContent='';$('.out').textContent=e.message}}
 root.oninput=show;root.querySelectorAll('.presets button').forEach((b,i)=>b.onclick=()=>{[$('.ip').value,$('.wc').value]=[['10.0.40.0','0.0.0.255'],['10.0.0.0','0.255.255.255'],['0.0.0.0','255.255.255.255']][i];show()});show()
}
function order(root,changed){
 let rules=[...D.rules.corp];
 function paint(focus){let r=E.evaluate(rules,D.sites.corp[1],D.dst.inside[1],'tcp',80);
 root.innerHTML='<h2>Mesa de reglas · CORP_IN</h2><div class="micro">Solicitud fija: '+D.sites.corp[1]+' → '+D.dst.inside[1]+':80</div><div class="sequence">'+rules.map((l,i)=>'<div class="'+(i===r.i?'hit':'')+'"><code>'+H(l)+'</code><button aria-label="Subir regla '+(i+1)+'" data-i="'+i+'" data-d="-1" '+(!i?'disabled':'')+'>↑</button><button aria-label="Bajar regla '+(i+1)+'" data-i="'+i+'" data-d="1" '+(i===rules.length-1?'disabled':'')+'>↓</button></div>').join('')+'</div><strong aria-live="polite" class="'+(r.ok?'good':'bad')+'">'+(r.ok?'PERMITIDO':'DENEGADO')+' · coincide la línea '+(r.i+1)+'</strong>';
 root.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,j=i+(+b.dataset.d);[rules[i],rules[j]]=[rules[j],rules[i]];paint(j);changed(rules)});if(focus!==undefined)root.querySelectorAll('.sequence div')[focus].querySelector('button:not(:disabled)').focus()}
 paint()
}
D.labs={wild,order};
})();
