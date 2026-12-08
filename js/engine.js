// Motor IPv4 local: la primera coincidencia decide. No envía tráfico.
(() => {
const D=window.TRAZA;
const ip=s=>{let a=String(s).trim().split('.');if(a.length!==4||!a.every(x=>/^\d{1,3}$/.test(x)&&+x<=255))throw Error('Escribe cuatro octetos entre 0 y 255.');return a.reduce((n,x)=>(n*256+Number(x))>>>0,0)};
function addr(w){let a=w.shift();if(a==='any')return [0,0xffffffff];if(a==='host')return [ip(w.shift()),0];return [ip(a),ip(w.shift())]}
const matches=(n,p)=>((n^p[0])&~p[1])===0;
function parse(line){
 const w=line.trim().toLowerCase().split(/\s+/);if(/^\d+$/.test(w[0]))w.shift();
 const action=w.shift(),proto=w.shift();if(!['permit','deny'].includes(action)||!['tcp','udp','icmp','ip'].includes(proto))throw Error('Usa líneas permit/deny IPv4 extendidas (ip, tcp, udp o icmp).');
 const a=addr(w),b=addr(w);let port=null;if(w.length){if(w.shift()!=='eq'||!['tcp','udp'].includes(proto))throw Error('Solo se admite eq en el puerto de destino.');let raw=w.shift();if(!/^\d+$/.test(raw)||+raw>65535)throw Error('Puerto inválido.');port=Number(raw)}
 if(w.length)throw Error('Hay términos adicionales en una regla.');return {action,proto,a,b,port}
}
function evaluate(lines,src,dst,proto,port){
 const source=ip(src),dest=ip(dst),rules=lines.map(parse);
 const i=rules.findIndex(r=>(r.proto==='ip'||r.proto===proto)&&matches(source,r.a)&&matches(dest,r.b)&&(r.port===null||r.port===port));
 return {ok:i>=0&&rules[i].action==='permit',i,line:i<0?'deny ip any any (implícito)':lines[i]}
}
function policy(src,dst,on){
 const [,s,,acl]=D.sites[src],[,d,port]=D.dst[dst];
 if(!on)return {ok:true,acl:'Sin filtros',line:'Sin ACL aplicada',i:-1};
 if(src==='admin')return dst==='r1'?{ok:true,i:0,line:D.rules.admin[0],acl}:{ok:true,i:-1,line:'Sin ACL de entrada en Administración',acl:'Tráfico enrutado · inferido'};
 return {...evaluate(D.rules[src],s,d,'tcp',port),acl};
}
D.E={ip,evaluate,policy,esc:x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
})();
