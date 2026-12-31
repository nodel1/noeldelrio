# noeldelrio.pages.dev

Mi web personal: quién soy, en qué ando y qué estoy escuchando ahora mismo. En español e inglés, hecha con HTML, CSS y JavaScript, sin framework.

[Ver la web](https://noeldelrio.pages.dev)

![Noel Del Río, desarrollador full-stack](web-codigo/src/publico/compartir.png)

## Cómo funciona

### Lo que suena en Spotify

No uso la API de Spotify, porque pide claves secretas y un servidor. Discord ya sabe qué escucho, y [Lanyard](https://github.com/Phineas/lanyard) lo comparte por WebSocket. La canción cambia sola, sin recargar la página, y la barra marca el minuto real. Si no suena nada, los cascos se duermen.

Para usarlo con tu cuenta:

1. Conecta Spotify a Discord y activa que se vea en tu estado.
2. Entra en el [servidor de Lanyard](https://discord.gg/lanyard).
3. Copia tu ID de Discord en `discordId`, en `config.js`.

Con esto, Lanyard hace público tu estado de Discord.

### El reloj y el tiempo

La hora es siempre la de mi ciudad, entres desde donde entres. La temperatura y el cielo vienen de [Open-Meteo](https://open-meteo.com), y [SunCalc](https://github.com/mourner/suncalc) calcula si es de día o de noche. Los dibujos son SVG animados con CSS. Para otra ciudad, cambia `ciudad` en `config.js`.

### Ajedrez y GitHub

La puntuación y el número de proyectos salen de las API públicas de Chess.com y GitHub. Si una falla, la página sigue entera y sin errores.

### Privacidad y seguridad

Sin cookies ni claves secretas. El navegador solo puede conectarse a los servicios de la lista `permisos`, en `build.mjs`.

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

Cloudflare Pages genera y publica la web con cada cambio en `main`.

| Ajuste | Valor |
|---|---|
| Build command | `cd web-codigo && npm ci && npm run build` |
| Build output | `web` |

## Créditos y licencia

El código es [MIT](LICENSE). **Las fotos, los textos y el CV no**: son míos, con todos los derechos reservados, y no se pueden reutilizar. Está explicado en [LICENCIA-CONTENIDO.md](LICENCIA-CONTENIDO.md).

Las librerías, los servicios y los agentes con los que revisé el código están en [CREDITOS.md](CREDITOS.md), cada uno con su licencia.
