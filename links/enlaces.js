// El enlace del QR termina en ?o=qr. Así el mensaje de WhatsApp dice de dónde viene cada persona,
// y el dato se conserva al pasar de una página a otra.
if (new URLSearchParams(location.search).get('o') === 'qr') {
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
    a.href = a.href.replace('vengo%20de%20sus%20redes', 'escane%C3%A9%20el%20QR');
  });
  document.querySelectorAll('a[data-interna]').forEach(function (a) { a.search = '?o=qr'; });
}

// Compartir: abre el menú del celular; si el navegador no lo tiene, copia el enlace.
document.querySelector('.compartir').addEventListener('click', async function () {
  const url = location.origin + location.pathname;
  const aviso = document.querySelector('.aviso');
  try {
    if (navigator.share) { await navigator.share({ title: 'Tecnicar', url: url }); return; }
    await navigator.clipboard.writeText(url);
    aviso.textContent = 'Enlace copiado';
  } catch (e) {
    if (e.name === 'AbortError') return;
    aviso.textContent = 'No se pudo copiar el enlace';
  }
  setTimeout(function () { aviso.textContent = ''; }, 2500);
});
