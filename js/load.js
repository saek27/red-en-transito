// Importaciones ES en un servidor. file:// usa los mismos archivos en orden,
// como scripts clásicos: los navegadores bloquean importaciones ESM locales.
(() => {
 const files=['data.js','js/engine.js','js/diagram.js','js/labs.js','js/app.js'];
 if(location.protocol!=='file:'){import('./main.mjs');return}
 function load(i){if(i===files.length)return;const s=document.createElement('script');s.src=files[i];s.onload=()=>load(i+1);document.head.append(s)}
 load(0);
})();
