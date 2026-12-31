# Mi web

Mi web personal, en [noeldelrio.pages.dev](https://noeldelrio.pages.dev): una página minimalista, en español e inglés, con la canción que estoy escuchando, la hora y el tiempo de Logroño, mis proyectos y algunas fotos.

![Noel Del Río, desarrollador full-stack](web-codigo/src/publico/compartir.png)

## Qué tiene

- Modo beige y oscuro, con una transición en círculo.
- Lo que suena en mi Spotify, en directo a través de Discord y Lanyard.
- Reloj de agujas y dibujos animados del tiempo, con datos de Open-Meteo.
- Mi puntuación de Chess.com y mis proyectos de GitHub, desde sus API públicas.
- Fotos en dos tandas que se alternan en cada visita.

HTML, CSS y JavaScript, sin framework. No usa claves secretas ni cookies. Guarda en el navegador el tema, el idioma y la tanda de fotos.

## Verla en tu ordenador

Hace falta Node 22 o superior.

```
cd web-codigo
npm install
npm run build
npm run ver
```

Después, abre http://127.0.0.1:4173.

## Carpetas

| Ruta | Qué es |
|---|---|
| `web-codigo/src/config.js` | Los textos, enlaces y fotos, en un solo sitio |
| `web-codigo/src/` | Páginas, estilos y código |
| `web-codigo/build.mjs` | Genera la carpeta `web/` |
| `cv/` | El CV en español e inglés |
| `fotos/` | Las fotos que salen, sin ubicación |
| `web/` | El resultado, lo que se publica. No está en el repo |

## Publicarla

En Cloudflare Pages, conectado a este repo: cada cambio en `main` se publica solo. El archivo `_headers` lleva las cabeceras de seguridad. Si se añade otro servicio, hay que permitirlo en `build.mjs`.

## Agentes y skills

El código se revisó con los agentes y skills de `.claude/`, uno por cada parte: estructura, HTML y CSS, JavaScript, calidad, seguridad, Cloudflare y revisión general. No son míos: cada uno lleva su autor, licencia y versión en [CREDITOS.md](CREDITOS.md).

`CLAUDE.md` tiene las reglas del proyecto para trabajar con Claude Code.

## Créditos

De dónde sale cada cosa, en [CREDITOS.md](CREDITOS.md). Las licencias de las librerías, en [LICENCIAS.txt](LICENCIAS.txt).

## Licencia

El código es [MIT](LICENSE). Las fotos, los textos y el CV no: son míos y no se pueden reutilizar. Lo de `.claude/skills/` y `.claude/agents/` tiene la licencia de cada autor.
