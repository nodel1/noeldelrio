import { dos } from './idioma.js';

// Cuántos proyectos públicos tengo. Si falla, se queda "Ver todos en GitHub".
export async function iniciaGithub(titulo) {
  if (!titulo) return;
  try {
    const r = await fetch(`https://api.github.com/users/${titulo.dataset.github}`, { signal: AbortSignal.timeout(8000) });
    const n = (await r.json()).public_repos;
    if (r.ok && Number.isInteger(n) && n > 1) titulo.innerHTML = dos(`Ver los ${n} en GitHub`, `See all ${n} on GitHub`);
  } catch { /* sin conexión: no se enseña nada raro */ }
}
