// "Escríbeme". La dirección no va escrita en la página, para que no la recojan
// los programas de spam: se pone al ir a pulsar.
export function iniciaCorreo(enlace) {
  if (!enlace) return;
  const pon = () => { enlace.href = `mailto:${atob(enlace.dataset.correo)}`; };
  for (const e of ['pointerenter', 'focus', 'click']) enlace.addEventListener(e, pon, { once: true });
}
