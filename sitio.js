const b=document.querySelector('.abrir'),m=document.getElementById('menu'),h=document.querySelector('.barra');
const poner=v=>{m.classList.toggle('abierto',v);b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú')};
b.onclick=()=>poner(!m.classList.contains('abierto'));
m.onclick=e=>{if(e.target.closest('a'))poner(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')poner(false)});
const s=()=>h.classList.toggle('movida',scrollY>8);addEventListener('scroll',s,{passive:true});s();

const f=document.getElementById('formulario');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById('f-'+id).value.trim();
  const lineas=['Hola, soy '+v('nombre')+'.','Teléfono: '+v('telefono')];
  if(v('correo'))lineas.push('Correo: '+v('correo'));
  lineas.push('Tipo de cliente: '+v('tipo'),'Servicio de interés: '+v('servicio'));
  if(v('mensaje'))lineas.push('Mensaje: '+v('mensaje'));
  window.open('https://wa.me/50684491446?text='+encodeURIComponent(lineas.join('\n')),'_blank','noopener');
});
