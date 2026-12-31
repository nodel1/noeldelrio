import { dos } from './idioma.js';

// Mi puntuación de Chess.com. Si falla, se queda el "En Chess.com" de siempre.

export async function iniciaAjedrez(detalle) {
  if (!detalle) return;
  try {
    const r = await fetch(`https://api.chess.com/pub/player/${detalle.dataset.usuario}/stats`, { signal: AbortSignal.timeout(8000) });
    const puntos = (await r.json()).chess_rapid?.last?.rating;
    if (r.ok && Number.isInteger(puntos)) detalle.innerHTML = dos(`${puntos} en rápidas, en Chess.com`, `${puntos} rapid on Chess.com`);
  } catch { /* sin conexión: no se enseña nada raro */ }
}
