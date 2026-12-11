// Crea un enlace invisible sobre la imagen.
// Medidas en píxeles de tu diseño de 1080 x 1920: [izquierda, arriba, ancho, alto]
function zona([x, y, w, h], url, nombre, externo) {
  const a = document.createElement('a');
  a.className = 'zona';
  a.href = url;
  a.setAttribute('aria-label', nombre);
  if (externo) { a.target = '_blank'; a.rel = 'noopener'; }
  a.style.cssText = `left:${x / 10.8}%; top:${y / 19.2}%; width:${w / 10.8}%; height:${h / 19.2}%;`;
  document.getElementById('hoja').appendChild(a);
}
