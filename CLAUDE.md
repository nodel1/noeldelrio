# Mi web

Web personal de Noel, minimalista, en español e inglés. HTML, CSS y JavaScript sin framework. Habla con Noel en español, claro y corto.

## Antes de empezar

- `TAREAS.md`: qué falta. Es la única lista de pendientes; márcala al terminar algo.
- `PLAN.md`: cómo es cada parte y por qué. `NOTAS.md`: decisiones antiguas.
- `GUIA.md`: cómo publicarla, bajarla y mantenerla.
- Estos cuatro solo están en el ordenador de Noel, no en GitHub.

## Reglas

1. No publicar, subir a GitHub ni hacer `push` sin que Noel lo diga. Cada `push` a `main` se publica solo en https://noeldelrio.pages.dev.
2. No copiar código de rodrigotome.es: es GPL-3.0. Solo inspira.
3. No inventar datos suyos. Si falta algo, dejar un hueco evidente.
4. No añadir secciones ni efectos sin proponerlos antes. Tampoco cambiar aspecto o textos sin preguntar.
5. La web y el repo son públicos: nada de teléfono, DNI, dirección ni contraseñas. El correo sale en el CV y en "Escríbeme", pero nunca escrito tal cual en el código: va en base64. En pantalla, solo la canción, no su usuario ni estado de Discord.
6. Todo gratis y sin claves secretas.
7. Cada librería, fuente o icono nuevo se apunta en `CREDITOS.md`. Si va dentro de la web, también en `LICENCIAS.txt`.

## Comandos

Dentro de `web-codigo/`:

- `npm run build`: genera `web/`. Esa carpeta se borra y se rehace: no editarla.
- `npm run ver`: la sirve en http://127.0.0.1:4173. No aplica `_headers`.

## Dónde está cada cosa

- `web-codigo/src/config.js`: textos, enlaces, fotos y ciudad. Casi todo se cambia aquí.
- `web-codigo/build.mjs`: monta las páginas, las miniaturas y `_headers`.
- `src/trozo-*.html`: lo que comparten las tres páginas (`index`, `creditos` y `404`).
- `cv/`: copias del CV sin teléfono; el correo lo deja Noel a propósito. Si Noel cambia el suyo, rehacerlas con `.claude/pruebas/cv-para-web.py`. Nunca copiar el original.
- `fotos/`: a 1200 px, en WebP y sin metadatos. `FOTOS A ELEGIR/` son los originales y no se suben.

## Cuidado con

- **Un servicio nuevo** (API, imagen de fuera) no carga hasta añadirlo a `permisos` en `build.mjs`. En local parece que funciona, porque `npm run ver` no aplica las cabeceras.
- Nada de `style="..."` ni `onclick="..."` en el HTML: la política de seguridad los bloquea.
- Lo que llega de fuera se escribe con `textContent`, nunca con `innerHTML`.
- Los textos van en los dos idiomas: `{ es, en }` en `config.js`, o `<span class="es">` y `<span class="en">` en el HTML.
- Si falla un servicio, no se enseña ningún error ni dato inventado.
- Las animaciones respetan `prefers-reduced-motion`.

## Comprobar un cambio

Generar la web y mirarla a 360 y 1024 px, en beige y oscuro, y en los dos idiomas, sin errores en la consola. En `.claude/pruebas/` hay una prueba completa y su forma de usarla (solo en el ordenador de Noel).

## Git

Mensajes en español. Los commits llevan el correo `noreply` de GitHub, nunca el personal. La rama `antes-de-github` tiene el historial antiguo con las notas: no subirla nunca.
