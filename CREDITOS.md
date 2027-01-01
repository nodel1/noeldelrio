# De dónde sale cada cosa

Lista de lo que usamos de otros, para tenerlo controlado y darles crédito en la web. Actualizada el 31 de diciembre de 2026.

## Repos que usamos

| Pieza | Repo | Autor | Licencia | Dónde se usa |
|---|---|---|---|---|
| SunCalc | https://github.com/mourner/suncalc | Volodymyr Agafonkin | BSD de 2 cláusulas | Cuándo es de día y de noche |
| Schibsted Grotesk | https://fontsource.org/fonts/schibsted-grotesk | Schibsted | SIL OFL 1.1 | Letra de la web |
| Feather | https://github.com/feathericons/feather | Cole Bemis | MIT | Sol y luna del botón de tema |
| esbuild | https://github.com/evanw/esbuild | Evan Wallace | MIT | Prepara los archivos de la web; no va dentro |
| sharp | https://github.com/lovell/sharp | Lovell Fuller | Apache-2.0 | Hace las miniaturas de las fotos; no va dentro |

## Servicios que dan los datos

| Servicio | Enlace | Para qué | Crédito |
|---|---|---|---|
| Open-Meteo | https://open-meteo.com | Temperatura y tiempo que hace | **Obligatorio** (licencia CC BY 4.0) |
| Lanyard | https://github.com/Phineas/lanyard | Canción de Spotify a través de Discord | No lo pide, pero queda bien |
| Chess.com | https://www.chess.com | Mi puntuación de ajedrez, con su API pública | No lo pide, pero queda bien |
| GitHub | https://docs.github.com/rest | Cuántos proyectos públicos tengo, con su API pública | No lo pide |
| Cloudflare Web Analytics | https://developers.cloudflare.com/web-analytics/ | Contar las visitas | No lo pide |

## Inspiración, sin copiar código

| Web | Repo | Autor | Licencia | Qué nos inspira |
|---|---|---|---|---|
| https://rodrigotome.es | https://github.com/RodrigoTomeES/rodrigotome.es | Rodrigo Tomé | GPL-3.0 | Estilo minimalista, seis fotos en cuadrícula, botón de modo oscuro y lista de proyectos. No sale en la página de créditos: Noel prefiere citar el original |
| https://midu.dev | https://github.com/midudev/minimalist-portfolio-json | midudev, basado en el CV de Bartosz Jarocki | MIT | Estilo minimalista: es el original del CV de Rodrigo |
| VitePress | https://github.com/vuejs/vitepress/pull/2347 | HooRay | MIT | Círculo al cambiar de tema: misma técnica y mismo cálculo |
| Reloj | https://github.com/prantlf/web-clocks | Ferdinand Prantl | MIT | Inspiración del reloj de agujas |
| Meteocons | https://github.com/basmilius/meteocons | Bas Milius | MIT | Inspiración de los dibujos del tiempo |

## Agentes y skills con los que se revisó el código

Son de sus autores y están en `.claude/`, sin cambios y con sus licencias. No van en la web publicada.

| Skill o agente | Repo | Licencia | Versión |
|---|---|---|---|
| web-design-guidelines | https://github.com/vercel-labs/agent-skills | MIT | `18e8440` |
| modern-web-guidance | https://github.com/GoogleChrome/modern-web-guidance | Apache-2.0 | `f86bda7` |
| web-quality-audit, accessibility, best-practices, core-web-vitals, performance y seo | https://github.com/addyosmani/web-quality-skills | MIT | `afa8da9` |
| security-review | https://github.com/getsentry/skills | La suya, dentro de la skill | `6bc9c0e` |
| code-simplification y code-reviewer | https://github.com/addyosmani/agent-skills | MIT | `abeb209` |
| cloudflare | https://github.com/cloudflare/skills | Apache-2.0 | `632f781` |

## Hecho para esta web, sin copiar de ningún repo

- El reloj de agujas y los dibujos animados del tiempo
- Los iconos de los enlaces, el gato y el caballo de ajedrez
- Las flechas y la X de las fotos en grande
- Los auriculares dormidos de cuando no suena nada, y la nota de cuando falta la portada

## Al publicar

- `LICENCIAS.txt` va junto a la web. Lo copia `npm run build`.
- El enlace a Open-Meteo es obligatorio. Está en la página de créditos.
