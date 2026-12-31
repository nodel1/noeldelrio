// La canción que suena, en directo desde Discord con Lanyard.
/* global DISCORD_ID -- lo pone build.mjs a partir de config.js */

import { dos } from './idioma.js';

const SILENCIO = [dos('Los cascos están durmiendo', 'My headphones are asleep'), dos('Ahora mismo no suena nada', 'Nothing playing right now')];
const CASCOS = `<svg class="cascos" viewBox="-2 4 72 72"><g><path d="M14 46v-6a20 20 0 0 1 40 0v6"/><rect x="9" y="42" width="11" height="18" rx="5"/><rect x="48" y="42" width="11" height="18" rx="5"/><path d="M26 47q3 3 6 0M37 47q3 3 6 0"/></g></svg>`;
const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');

const minutos = (ms) => {
  const s = Math.floor(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function iniciaMusica(caja) {
  let actual; // qué se está enseñando; sin valor hasta saber algo
  let ultimo = null; // lo último que ha dicho Lanyard
  let espera = 5000;

  caja.innerHTML = `<div class="caratula" aria-hidden="true">${CASCOS}<svg class="nota" viewBox="0 0 24 24"><path d="M10 17V6.5l8-1.5V15"/><circle cx="7.5" cy="17" r="2.5"/><circle cx="15.5" cy="15" r="2.5"/></svg><img alt="" hidden></div>
    <div class="cancion"><div class="titulo"></div><div class="artista"></div>
      <div class="avance" aria-hidden="true"><div class="barra"><i></i></div><span class="va"></span><span class="total"></span></div></div>`;
  const $ = (s) => caja.querySelector(s);
  const img = $('img');

  // Da la dirección de la portada cuando ya está descargada, o nada si no vale.
  // Si tarda, se sigue sin ella y se pone al llegar.
  function descarga(sp, clave) {
    if (!/^https:\/\/i\.scdn\.co\//.test(sp?.album_art_url ?? '')) return null;
    return new Promise((sigue) => {
      const prueba = new Image();
      prueba.onload = () => {
        sigue(prueba.src);
        if (caja.dataset.clave === clave && clave === actual) ponPortada(prueba.src);
      };
      prueba.onerror = () => sigue(null);
      prueba.src = sp.album_art_url;
      setTimeout(sigue, 2000, null); // no se espera para siempre
    });
  }

  function ponPortada(portada) {
    img.hidden = !portada;
    if (portada) img.src = portada; else img.removeAttribute('src');
  }

  // El título y el artista vienen de fuera: siempre con textContent.
  function escribe(sp, portada) {
    const conEnlace = /^[A-Za-z0-9]+$/.test(sp?.track_id ?? '');
    const titulo = document.createElement(conEnlace ? 'a' : 'span');
    if (conEnlace) titulo.href = `https://open.spotify.com/track/${sp.track_id}`;
    if (sp) titulo.textContent = titulo.title = sp.song;
    else titulo.innerHTML = SILENCIO[0];
    $('.titulo').replaceChildren(titulo);
    // Lanyard separa los artistas con punto y coma
    if (sp) $('.artista').textContent = sp.artist?.replaceAll('; ', ', ') ?? '';
    else $('.artista').innerHTML = SILENCIO[1];
    ponPortada(portada);
    caja.classList.toggle('suena', !!sp);
    avanza();
  }

  function avanza() {
    const { start, end } = ultimo?.timestamps ?? {};
    const hay = end > start;
    $('.avance').hidden = !hay;
    if (!hay) return;
    const va = Math.min(Math.max(Date.now() - start, 0), end - start);
    $('.barra i').style.transform = `scaleX(${va / (end - start)})`;
    $('.va').textContent = minutos(va);
    $('.total').textContent = minutos(end - start);
  }

  async function muestra(sp) {
    ultimo = sp ?? null;
    const clave = sp ? JSON.stringify([sp.track_id, sp.song, sp.artist]) : '';
    if (clave === actual) { // la misma canción: puede haber saltado a otro minuto
      if (caja.dataset.clave === clave) avanza();
      return;
    }
    const primera = actual === undefined;
    actual = clave;

    const portada = await descarga(sp, clave);
    if (clave !== actual) return;

    const anima = !menosMovimiento.matches;
    // Se espera con un reloj y no con el fundido, que se para si la pestaña no se ve.
    const funde = (de, a) => {
      for (const e of [$('.cancion'), $('.caratula')]) e.animate({ opacity: [de, a] }, { duration: 150, easing: 'ease' });
      return new Promise((sigue) => setTimeout(sigue, 140));
    };
    if (!primera && anima) {
      await funde(1, 0);
      if (clave !== actual) return;
    }
    caja.dataset.clave = clave;
    escribe(sp, portada);
    if (anima) funde(0, 1);
  }

  setInterval(() => { if (caja.dataset.clave && caja.dataset.clave === actual) avanza(); }, 1000);

  function conecta() {
    const ws = new WebSocket('wss://api.lanyard.rest/socket');
    let latido;
    const corta = () => ws.close();
    addEventListener('offline', corta);

    ws.onmessage = (e) => {
      const { op, d } = JSON.parse(e.data);
      if (op === 1) {
        ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }));
        clearInterval(latido);
        latido = setInterval(() => {
          if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
        }, d.heartbeat_interval);
      } else if (op === 0) {
        espera = 5000;
        muestra(d?.spotify);
      }
    };
    ws.onclose = () => {
      clearInterval(latido);
      removeEventListener('offline', corta);
      muestra(null);
      setTimeout(conecta, espera);
      espera = Math.min(espera * 2, 60000);
    };
  }

  conecta();
  // Si Lanyard tarda en contestar, no se deja el hueco en blanco.
  setTimeout(() => { if (actual === undefined) muestra(null); }, 4000);
}
