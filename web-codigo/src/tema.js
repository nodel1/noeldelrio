// Tema beige y oscuro. El tema inicial lo pone el script de la cabecera de
// index.html, antes de pintar la página.

import { enIngles } from './idioma.js';

const raiz = document.documentElement;
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
const barra = document.querySelector('meta[name="theme-color"]');
const dispositivoOscuro = matchMedia('(prefers-color-scheme: dark)');

function haElegido() {
  try { return localStorage.getItem('tema') !== null; } catch { return false; }
}

const delDispositivo = () => dispositivoOscuro.matches ? 'oscuro' : 'beige';

// Si se elige lo mismo que tiene el dispositivo, se olvida y vuelve a seguirlo.
function recuerda(tema) {
  try {
    if (tema === delDispositivo()) localStorage.removeItem('tema');
    else localStorage.setItem('tema', tema);
  } catch { /* sin permiso: no se recuerda */ }
}

export function iniciaTema(boton) {
  // Se guarda aparte del HTML porque la transición lo aplica un poco después:
  // así, al pulsar varias veces seguidas, cada pulsación cuenta.
  let tema = raiz.dataset.tema;
  let elegido = haElegido();
  let transicion;

  function aplica() {
    raiz.dataset.tema = tema;
    barra.content = tema === 'oscuro' ? '#1C1A17' : '#F1E7D6'; // como --fondo
    etiqueta();
  }

  function etiqueta() {
    boton.setAttribute('aria-label', enIngles()
      ? (tema === 'oscuro' ? 'Switch to beige mode' : 'Switch to dark mode')
      : (tema === 'oscuro' ? 'Cambiar a modo beige' : 'Cambiar a modo oscuro'));
  }

  function abreCirculo() {
    const { left, top, width, height } = boton.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radio = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    return raiz.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radio}px at ${x}px ${y}px)`] },
      { duration: 500, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  }

  function cambia() {
    tema = tema === 'oscuro' ? 'beige' : 'oscuro';
    elegido = tema !== delDispositivo();
    recuerda(tema);

    if (!document.startViewTransition || menosMovimiento.matches) {
      aplica();
      return;
    }
    transicion?.skipTransition();
    const esta = transicion = document.startViewTransition(aplica);
    // "ready" falla si otra pulsación la interrumpe: el tema se aplica igual.
    esta.ready.then(() => {
      const circulo = abreCirculo();
      esta.finished.then(() => circulo.cancel());
    }, () => {});
  }

  boton.addEventListener('click', cambia);
  addEventListener('idioma', etiqueta);

  // Mientras se abre el círculo, el navegador manda los clics al documento en
  // vez de al botón. Sin esto, se perderían.
  raiz.addEventListener('click', (e) => {
    if (e.target !== raiz) return;
    const { left, right, top, bottom } = boton.getBoundingClientRect();
    if (e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom) cambia();
  });

  // Mientras no se haya elegido, sigue al dispositivo.
  dispositivoOscuro.addEventListener('change', () => {
    if (elegido) return;
    tema = delDispositivo();
    aplica();
  });

  // Si se cambia en otra pestaña, aquí también.
  addEventListener('storage', (e) => {
    if (e.key !== 'tema') return;
    elegido = e.newValue !== null;
    tema = e.newValue ?? delDispositivo();
    aplica();
  });

  if (!document.startViewTransition) raiz.classList.add('sin-circulo');
  aplica();
}
