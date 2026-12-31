// Español e inglés. Los dos textos están en la página y estilos.css esconde el
// que no toca. El idioma inicial lo pone el script de la cabecera de index.html.

const raiz = document.documentElement;
const ATRIBUTOS = ['alt', 'aria-label'];

export const enIngles = () => raiz.lang === 'en';

// Solo para textos fijos: lo que viene de fuera no puede ir como HTML.
export const dos = (es, en) => `<span class="es">${es}</span><span class="en">${en}</span>`;

// Los atributos no se pueden esconder: se cambian por su data-en-...
function atributos() {
  for (const a of ATRIBUTOS) {
    for (const e of document.querySelectorAll(`[data-en-${a}]`)) {
      if (!e.hasAttribute(`data-es-${a}`)) e.setAttribute(`data-es-${a}`, e.getAttribute(a));
      e.setAttribute(a, e.getAttribute(`data-${raiz.lang}-${a}`));
    }
  }
}

function pon(idioma) {
  if (idioma === raiz.lang) return;
  raiz.lang = idioma;
  atributos();
  dispatchEvent(new Event('idioma'));
}

export function iniciaIdioma(boton) {
  atributos();
  boton.addEventListener('click', () => {
    pon(enIngles() ? 'es' : 'en');
    try { localStorage.setItem('idioma', raiz.lang); } catch { /* sin permiso: no se recuerda */ }
  });
  // Si se cambia en otra pestaña, o en otra página antes de volver atrás, aquí también.
  addEventListener('storage', (e) => { if (e.key === 'idioma') pon(e.newValue === 'en' ? 'en' : 'es'); });
}
