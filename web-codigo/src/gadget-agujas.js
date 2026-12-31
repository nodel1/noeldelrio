// Reloj de agujas pequeño, con un dibujo animado del tiempo que hace al lado.

// Los dibujos van en un cuadro de 48 x 48.
const rayos = Array.from({ length: 8 }, (_, i) => `<path d="M24 5v5" transform="rotate(${i * 45} 24 24)"/>`).join('');
const SOL = `<g class="sol-a"><g class="rayos">${rayos}</g><circle class="disco" cx="24" cy="24" r="8.5"/></g>`;
const LUNA = '<path class="luna-a" d="M34 28.5A12.5 12.5 0 1 1 20.5 13a10 10 0 0 0 13.5 15.5z"/>';
const ESTRELLAS = '<g class="estrellas"><circle cx="34" cy="12" r="1.5"/><circle cx="40" cy="20" r="1.1"/><circle cx="29" cy="6.5" r="1"/></g>';
const NUBE = '<path class="nube" d="M14.5 33a7.5 7.5 0 0 1-.8-14.95A10.5 10.5 0 0 1 34 19.5a6.8 6.8 0 0 1-.5 13.5z"/>';
const detras = (dibujo, x, y) => `<g transform="translate(${x} ${y}) scale(.66)">${dibujo}</g>`;
const gotas = (xs) => `<g class="gotas">${xs.map((x) => `<path d="M${x} 36l-1.5 4.5"/>`).join('')}</g>`;
const COPOS = '<g class="copos"><circle cx="16" cy="37" r="1.6"/><circle cx="24" cy="37" r="1.6"/><circle cx="32" cy="37" r="1.6"/></g>';

function dibujo(tipo, dia) {
  switch (tipo) {
    case 'clear': return dia ? SOL : LUNA + ESTRELLAS;
    case 'partly': return (dia ? detras(SOL, 17, -3) : detras(LUNA, 21, -6)) + `<g class="flota">${NUBE}</g>`;
    case 'cloud': return `<g class="flota lenta"><g transform="translate(17 1) scale(.62)">${NUBE}</g></g><g class="flota">${NUBE}</g>`;
    case 'fog': return `<g transform="translate(0 -5)">${NUBE}</g><g class="bruma"><path d="M10 34h24"/><path d="M15 39.5h24"/></g>`;
    case 'rain': return `<g transform="translate(0 -4)">${NUBE}</g>${gotas([16, 24, 32])}`;
    case 'snow': return `<g transform="translate(0 -4)">${NUBE}</g>${COPOS}`;
    case 'storm': return `<path class="rayo" d="M27 24l-6.5 11.5h5.5l-3 7.5"/>${gotas([14, 34])}<g transform="translate(0 -4)">${NUBE}</g>`; // la nube, al final: tapa el arranque del rayo
  }
}

export function crea(el, ciudad) {
  el.innerHTML = `<svg class="esfera" viewBox="0 0 56 56"><circle class="borde" cx="28" cy="28" r="26.5"/>
      <path class="marcas" d="M28 5v3M51 28h-3M28 51v-3M5 28h3"/>
      <path class="horas" d="M28 28V16"/><path class="minutos" d="M28 28V9.5"/><circle class="centro" cx="28" cy="28" r="2"/></svg>
    <svg class="tiempo" viewBox="0 0 48 48"></svg>
    <div class="datos"><div class="lugar"></div><div class="detalle"></div></div>`;
  const $ = (s) => el.querySelector(s);
  $('.lugar').textContent = ciudad;
  let puesto = '';
  return (s) => {
    $('.horas').setAttribute('transform', `rotate(${(s.min % 720) / 2} 28 28)`);
    $('.minutos').setAttribute('transform', `rotate(${(s.min % 60) * 6} 28 28)`);
    const hay = s.temp !== null; // sin dato no se sabe qué tiempo hace: no se dibuja nada
    $('.detalle').textContent = `${s.hora}:${s.minuto}${hay ? ` · ${s.temp}°` : ''}`;
    // Solo se redibuja si cambia, para no cortar la animación.
    const toca = hay ? `${s.tipo} ${s.dia}` : '';
    if (toca === puesto) return;
    puesto = toca;
    $('.tiempo').innerHTML = hay ? dibujo(s.tipo, s.dia) : '';
  };
}
