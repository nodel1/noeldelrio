// Abrir las fotos en grande. Escape y devolver el foco los pone <dialog>.

export function iniciaFotos(lista, visor) {
  const botones = [...lista.querySelectorAll('button')];
  let grande = visor.querySelector('img');
  const pie = visor.querySelector('.pie-grande');
  const voz = visor.querySelector('.solo-voz');
  let i = 0;

  function pon(n) {
    i = (n + botones.length) % botones.length;
    const { alt, dataset } = botones[i].querySelector('img');
    // Una imagen nueva cada vez: si tarda, no se queda la foto anterior.
    const nueva = new Image();
    // La forma se pone antes de bajarla, para que el marco no salte.
    nueva.style.setProperty('--forma', dataset.ancho / dataset.alto);
    nueva.alt = alt;
    nueva.src = dataset.grande;
    grande.replaceWith(nueva);
    grande = nueva;
    voz.textContent = alt;
    pie.innerHTML = botones[i].querySelector('.pie')?.innerHTML ?? '';
  }

  botones.forEach((b, n) => b.addEventListener('click', () => { pon(n); visor.showModal(); }));

  visor.addEventListener('click', (e) => {
    const boton = e.target.closest('button');
    if (boton?.matches('.anterior')) pon(i - 1);
    else if (boton?.matches('.siguiente')) pon(i + 1);
    else if (!e.target.closest('.polaroid')) visor.close(); // la X o fuera de la foto
  });
  visor.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') pon(i - 1);
    else if (e.key === 'ArrowRight') pon(i + 1);
  });
  // El foco vuelve a la última foto vista, no a la primera que se abrió.
  visor.addEventListener('close', () => botones[i].focus());
}
