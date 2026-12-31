// Hora y tiempo de la ciudad. El dibujo está en gadget-agujas.js.
/* global CIUDAD -- lo pone build.mjs a partir de config.js */
import * as SunCalc from 'suncalc';
import { crea } from './gadget-agujas.js';
import { enIngles } from './idioma.js';

const TIEMPO = { clear: 'despejado', partly: 'nubes y claros', cloud: 'nublado', fog: 'niebla', rain: 'lluvia', snow: 'nieve', storm: 'tormenta' };
const WEATHER = { clear: 'clear', partly: 'partly cloudy', cloud: 'cloudy', fog: 'fog', rain: 'rain', snow: 'snow', storm: 'storm' };
const CADA_TIEMPO = 15 * 60000;
const CADUCA = 60 * 60000; // un dato de hace más de una hora ya no se enseña

let dato = null; // { temp, tipo, cuando }

const reloj = new Intl.DateTimeFormat('en-GB', { timeZone: CIUDAD.zona, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
function minutosDe(fecha) {
  const p = Object.fromEntries(reloj.formatToParts(fecha).map((x) => [x.type, +x.value]));
  return p.hour * 60 + p.minute;
}

function foto() {
  const ahora = new Date();
  const min = minutosDe(ahora);
  const { latitud, longitud } = CIUDAD;
  const alt = SunCalc.getPosition(ahora, latitud, longitud).altitude;
  const tiempo = dato && Date.now() - dato.cuando < CADUCA ? dato : null;
  return {
    hora: String(Math.floor(min / 60)).padStart(2, '0'),
    minuto: String(min % 60).padStart(2, '0'),
    min,
    dia: alt > -0.8,
    temp: tiempo?.temp ?? null, // null: no se sabe, y no se enseña
    tipo: tiempo?.tipo ?? 'clear',
  };
}

function etiqueta(s) {
  const hora = `${CIUDAD.nombre}, ${s.hora}:${s.minuto}`;
  if (s.temp !== null && enIngles()) return `${hora}, ${s.temp} ${Math.abs(s.temp) === 1 ? 'degree' : 'degrees'}, ${WEATHER[s.tipo]}`;
  return s.temp === null ? hora : `${hora}, ${s.temp} ${Math.abs(s.temp) === 1 ? 'grado' : 'grados'}, ${TIEMPO[s.tipo]}`;
}

function tipo(c) { // códigos WMO
  if (c <= 1) return 'clear';
  if (c === 2) return 'partly';
  if (c === 3) return 'cloud';
  if (c === 45 || c === 48) return 'fog';
  if (c >= 95) return 'storm';
  if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow';
  return 'rain';
}

export function iniciaGadget(el) {
  el.setAttribute('role', 'img');
  const actualiza = crea(el, CIUDAD.nombre);
  const pinta = () => {
    const s = foto();
    actualiza(s);
    el.classList.toggle('sin-tiempo', s.temp === null);
    el.setAttribute('aria-label', etiqueta(s));
  };

  async function leeTiempo() {
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${CIUDAD.latitud}&longitude=${CIUDAD.longitud}&current=temperature_2m,weather_code`, { signal: AbortSignal.timeout(8000) });
      const { current: c } = await r.json();
      if (!Number.isFinite(c?.temperature_2m) || !Number.isFinite(c.weather_code)) return;
      // El "|| 0" evita el -0
      dato = { temp: Math.round(c.temperature_2m) || 0, tipo: tipo(c.weather_code), cuando: Date.now() };
      pinta();
    } catch { /* sin conexión: se queda la hora, y los grados si son recientes */ }
  }

  pinta();
  leeTiempo();
  setInterval(pinta, 5000);
  setInterval(leeTiempo, CADA_TIEMPO);
  addEventListener('online', leeTiempo);
  addEventListener('idioma', pinta);
  // Al volver a la pestaña puede haber pasado mucho rato.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    pinta();
    if (!dato || Date.now() - dato.cuando > CADA_TIEMPO) leeTiempo();
  });
}
