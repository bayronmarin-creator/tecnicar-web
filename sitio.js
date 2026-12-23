const b=document.querySelector('.abrir'),m=document.getElementById('menu'),h=document.querySelector('.barra');
const poner=v=>{m.classList.toggle('abierto',v);b.setAttribute('aria-expanded',v);b.setAttribute('aria-label',v?'Cerrar menú':'Abrir menú')};
b.onclick=()=>poner(!m.classList.contains('abierto'));
m.onclick=e=>{if(e.target.closest('a'))poner(false)};
addEventListener('keydown',e=>{if(e.key==='Escape')poner(false)});
const s=()=>h.classList.toggle('movida',scrollY>8);addEventListener('scroll',s,{passive:true});s();

const f=document.getElementById('formulario');
// Una flotilla tiene varios vehículos: ahí marca, modelo, año y placa son opcionales.
if(f){
  const tipo=document.getElementById('f-tipo'),ajustar=()=>{
    const flotilla=tipo.selectedIndex===1;
    ['marca','modelo','anio','placa'].forEach(id=>{document.getElementById('f-'+id).required=!flotilla});
    f.querySelectorAll('.opc').forEach(x=>{x.hidden=!flotilla});
  };
  tipo.addEventListener('change',ajustar);ajustar();
}
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>document.getElementById('f-'+id).value.trim();
  const lineas=['Hola, soy '+v('nombre')+'.','Teléfono: '+v('telefono')];
  if(v('correo'))lineas.push('Correo: '+v('correo'));
  const carro=[v('marca'),v('modelo'),v('anio')].filter(Boolean).join(' ');
  if(carro)lineas.push('Vehículo: '+carro);
  if(v('placa'))lineas.push('Placa: '+v('placa').toUpperCase());
  lineas.push('Tipo de cliente: '+v('tipo'),'Servicio de interés: '+v('servicio'));
  if(v('mensaje'))lineas.push('Mensaje: '+v('mensaje'));
  window.open('https://wa.me/50684491446?text='+encodeURIComponent(lineas.join('\n')),'_blank','noopener');
});

/* Opciones rápidas antes de abrir WhatsApp. Sin JavaScript, los enlaces abren el chat normal. */
(()=>{
  const WA='https://wa.me/50684491446',FLOTILLAS='https://wa.me/50686423361';let destino=WA;
  const enlaces=[...document.querySelectorAll('a[href^="'+WA+'"],a[href^="'+FLOTILLAS+'"]')].filter(a=>!a.closest('.central')&&(a.getAttribute('href')===WA||a.href.includes('flotillas')));
  if(!enlaces.length||!window.HTMLDialogElement)return;
  const op=(n,xs,marcado)=>xs.map(x=>`<label><input type="radio" name="${n}" value="${x}"${x===marcado?' checked':''}>${x}</label>`).join('');
  const d=document.createElement('dialog');
  d.className='rapido';d.setAttribute('aria-labelledby','rapido-titulo');
  d.innerHTML=`<form novalidate>
    <div class="rapido-tope"><h2 id="rapido-titulo">¿En qué le ayudamos?</h2><button type="button" class="cerrar" aria-label="Cerrar"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <fieldset aria-describedby="rapido-falta"><legend>Elija lo que necesita</legend><div class="opciones servicio-op">${op('necesita',['Mantenimiento','Falla o ruido','Caja automática','Eléctrico','Flotilla','Otro'])}</div><p class="falta" id="rapido-falta" role="alert"></p></fieldset>
    <fieldset><legend>¿Qué sucursal le queda mejor?</legend><div class="opciones">${op('sucursal',['Alajuela','San José','Me da igual'],'Me da igual')}</div></fieldset>
    <label class="rotulo" for="rapido-carro">Marca, modelo y año (opcional)</label><input type="text" id="rapido-carro" maxlength="80" autocomplete="off" placeholder="Por ejemplo: Toyota RAV4 2018">
    <button class="boton lleno" type="submit"><svg width="22" height="22"><use href="#wa"/></svg>Continuar en WhatsApp</button>
    <div class="rapido-otros"><a href="${WA}" target="_blank" rel="noopener">Escribir directo</a><a href="contacto.html#formulario">Llenar el formulario</a></div>
  </form>`;
  document.body.append(d);
  const form=d.querySelector('form'),falta=d.querySelector('.falta');
  enlaces.forEach(a=>a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();form.reset();falta.textContent='';
    const deFlotilla=a.href.includes('flotillas');
    destino=deFlotilla?FLOTILLAS:WA;d.querySelector('.rapido-otros a').href=destino;
    if(deFlotilla)form.querySelector('[value=Flotilla]').checked=true;
    d.showModal();
  }));
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.cerrar,.rapido-otros a'))d.close()});
  form.addEventListener('change',()=>{falta.textContent=''});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const x=new FormData(form),n=x.get('necesita'),carro=document.getElementById('rapido-carro').value.trim();
    if(!n){falta.textContent='Elija una opción para continuar.';form.querySelector('[name=necesita]').focus();return}
    const l=['Hola, quiero cotizar.','Necesito: '+n,'Sucursal: '+(x.get('sucursal')==='Me da igual'?'cualquiera':x.get('sucursal'))];
    if(carro)l.push('Vehículo: '+carro);
    window.open(destino+'?text='+encodeURIComponent(l.join('\n')),'_blank','noopener');
    d.close();
  });
})();
