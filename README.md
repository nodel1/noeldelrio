# noeldelrio.pages.dev

Web personal de Noel Del Río ([noeldelrio.pages.dev](https://noeldelrio.pages.dev)): una web estática en español e inglés, publicada en Cloudflare Pages, que se conecta a Lanyard (Spotify), Open-Meteo, Chess.com y GitHub. Enseña lo que estoy escuchando en directo, la hora y el tiempo de mi ciudad, mis proyectos y dos tandas de fotos que se alternan en cada visita.

![Noel Del Río, desarrollador full-stack](web-codigo/src/publico/compartir.png)

## Comandos

Dentro de `web-codigo/`:

- **Instalar:** `npm ci`
- **Generar la web:** `npm run build` (deja el resultado en `web/`)
- **Verla en local:** `npm run ver` (http://127.0.0.1:4173)

El gestor de paquetes es **npm** (`package-lock.json`). Hace falta Node >= 22.

## Arquitectura

- **Base:** HTML, CSS y JavaScript en módulos, sin framework
- **Generador:** `web-codigo/build.mjs` rellena las plantillas con los datos de `config.js`, empaqueta con esbuild y recorta las miniaturas con sharp. También crea `_headers`, `sitemap.xml` y `robots.txt`
- **Páginas:** `index.html`, `creditos.html` y `404.html`, en `web-codigo/src/`. Lo que comparten está en `trozo-*.html`
- **Módulos:** uno por función, en `web-codigo/src/`: `musica.js`, `gadget.js`, `ajedrez.js`, `github.js`, `fotos.js`, `tema.js`, `idioma.js` y `correo.js`. `app.js` los arranca
- **Contenido:** `fotos/` (WebP) y `cv/` (un PDF por idioma)
- **Salida:** `web/`, que se borra y se rehace en cada build. No está en el repo

## Servicios

| Servicio | Para qué | Módulo |
|---|---|---|
| [Lanyard](https://github.com/Phineas/lanyard) | La canción de Spotify en directo, a través de Discord y por WebSocket | `musica.js` |
| [Open-Meteo](https://open-meteo.com) | La temperatura y el estado del cielo | `gadget.js` |
| [Chess.com](https://www.chess.com/news/view/published-data-api) | Mi puntuación de ajedrez | `ajedrez.js` |
| [GitHub](https://docs.github.com/rest) | El número de proyectos públicos | `github.js` |

[SunCalc](https://github.com/mourner/suncalc) calcula en el navegador si es de día o de noche. Si un servicio falla, el resto de la página sigue igual.

## Configuración

Todo está en `web-codigo/src/config.js`:

- **Textos:** `nombre`, `frase`, `ahora`, `trabajo`, `proyectos`, `estudios`
- **Enlaces:** `github`, `linkedin`, `instagram`, `email` (en base64), `cv`
- **Fotos:** `fotoPrincipal`, `tandas`
- **Servicios:** `discordId`, `ciudad`, `ajedrez`
- **Buscadores y enlaces compartidos:** `direccion`, `buscadores`, `compartir`

Para que salga tu música, conecta Spotify a Discord, entra en el [servidor de Lanyard](https://discord.gg/lanyard) y pon tu ID en `discordId`. Lanyard hace público tu estado de Discord.

## Convenciones

- **Idiomas:** cada texto va en español e inglés, con `{ es, en }` en `config.js` o `<span class="es">` y `<span class="en">` en el HTML
- **HTML:** sin `style="..."` ni `onclick="..."`
- **Datos de fuera:** el texto se escribe con `textContent`, nunca con `innerHTML`, y los números se validan antes de usarlos
- **Animaciones:** respetan `prefers-reduced-motion`
- **Commits:** en español

## Publicación

Cada `push` a `main` se publica solo en Cloudflare Pages:

- **Build command:** `cd web-codigo && npm ci && npm run build`
- **Build output:** `web`

## Créditos y licencia

- **Código:** [MIT](LICENSE)
- **Fotos, textos y CV:** todos los derechos reservados, no se pueden reutilizar ([LICENCIA-CONTENIDO.md](LICENCIA-CONTENIDO.md))
- **Librerías, servicios y agentes:** en [CREDITOS.md](CREDITOS.md), cada uno con su licencia
