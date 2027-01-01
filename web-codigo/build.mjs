// Genera la carpeta web/, que es la que se sube. Se borra y se rehace entera
// cada vez: no guardes nada dentro.
import { build } from 'esbuild';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import config from './src/config.js';

if (config.email.includes('@')) throw new Error('El correo de config.js va en base64: mira el comentario de al lado.');

const aqui = import.meta.dirname;
const raiz = path.join(aqui, '..');
const salida = path.join(raiz, 'web');

const texto = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Un texto en los dos idiomas. Si es igual en ambos, basta con ponerlo sin { es, en }.
const es = (v) => texto(v?.es ?? v);
const en = (v) => texto(v?.en ?? v);
const juntos = (a, b) => a === b ? a : `<span class="es">${a}</span><span class="en">${b}</span>`;
const dos = (v) => juntos(es(v), en(v));

// Iconos propios, del mismo trazo que los demás dibujos.
const ICONOS = {
  CV: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  GitHub: '<path transform="translate(-2.6 -2) scale(1.22)" d="M6 9.4 5.7 4.900l3.5 1.900a12 12 0 0 1 5.6 0l3.5-1.9-.3 4.500a6 6 0 0 1 1.2 3.600c0 4-3.2 6-7.2 6s-7.2-2-7.2-6A6 6 0 0 1 6 9.400zM9.3 12.400v1.400M14.7 12.400v1.4"/>',
  LinkedIn: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 11v5.500M8 7.700v.100M12 16.500V11M12 13.500c0-3.4 4.5-3.4 4.5 0v3"/>',
  Instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M16.7 7.200v.1"/>',
  'Escríbeme': '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5 12 13l8.5-6.5"/>',
};
const CABALLO = '<path d="M7 20h11M8 17.5h9M8.5 17.5c0-4 3.5-5 3.5-8L8.5 12 6 10.5 9 6l.5-2.5L12 5c4 .5 5.5 4 5.5 7.5 0 2-.5 3.5-1 5M11 7.5v.1"/>';
// Sin dirección, no sale.
const enlace = (nombre, href, enIngles) => href
  ? `<li><a href="${texto(href)}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS[nombre]}</svg>${enIngles ? dos({ es: nombre, en: enIngles }) : nombre}</a></li>`
  : '';

// Una línea de Trabajo o de Estudios.
const puesto = (t) =>
  `<li><span>${dos(t.puesto)} <span class="sitio">${dos({ es: 'en', en: 'at' })} ${dos(t.sitio)}</span></span><span class="fechas">${dos(t.fechas)}</span></li>`;


const trozo = (nombre) => fs.readFileSync(path.join(aqui, 'src', nombre), 'utf8');

// Para WhatsApp, LinkedIn y demás. La imagen necesita la dirección completa.
const compartir = [
  `<meta name="description" content="${texto(config.buscadores.texto)}">`,
  '<meta property="og:type" content="website">',
  `<meta property="og:site_name" content="${texto(config.nombre)}">`,
  '<meta property="og:locale" content="es_ES">',
  `<meta property="og:title" content="${texto(config.compartir.titulo)}">`,
  `<meta property="og:description" content="${texto(config.compartir.texto)}">`,
  ...(config.direccion ? [
    `<link rel="canonical" href="${texto(config.direccion)}/">`,
    `<meta property="og:url" content="${texto(config.direccion)}/">`,
    `<meta property="og:image" content="${texto(config.direccion)}/compartir.png">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${texto(config.compartir.titulo)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ] : []),
].join('\n');

// El nombre del sitio que enseña Google encima del resultado. Sin esto ponía "Cloudflare".
const sitio = {
  '@type': 'WebSite',
  name: config.nombre,
  alternateName: config.buscadores.nombre,
  ...(config.direccion && {
    alternateName: [config.buscadores.nombre, new URL(config.direccion).hostname],
    url: `${config.direccion}/`,
  }),
};

// Le dice a Google que esta web y mis perfiles son de la misma persona.
const quienSoy = {
  '@type': 'Person',
  name: config.buscadores.nombre,
  alternateName: config.nombre,
  jobTitle: config.buscadores.trabajo,
  ...(config.direccion && {
    url: `${config.direccion}/`,
    ...(config.fotoPrincipal && { image: `${config.direccion}/fotos/${config.fotoPrincipal}` }),
  }),
  sameAs: [config.github, config.linkedin, config.instagram].filter(Boolean),
};
// Son datos, no código: la política de seguridad no los bloquea.
const persona = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [sitio, quienSoy],
}).replaceAll('<', '\\u003c')}</script>`;

// La foto entera solo se baja al abrirla: en la cuadrícula va una miniatura
// cuadrada, recortada por donde diga su encuadre (como object-position).
const LADO = 440; // el doble de lo que ocupa, para pantallas buenas
async function miniatura(foto) {
  const { width, height } = await sharp(path.join(raiz, 'fotos', foto.archivo)).metadata();
  const lado = Math.min(width, height);
  const [x, y] = (foto.encuadre ?? '50% 50%').split(' ').map((n) => parseFloat(n) / 100);
  await sharp(path.join(raiz, 'fotos', foto.archivo))
    .extract({ left: Math.round((width - lado) * x), top: Math.round((height - lado) * y), width: lado, height: lado })
    .resize(LADO)
    .webp({ quality: 80 })
    .toFile(path.join(salida, 'fotos/mini', foto.archivo));
  return { ...foto, width, height };
}

fs.rmSync(salida, { recursive: true, force: true });
fs.mkdirSync(path.join(salida, 'fotos/mini'), { recursive: true });
const tandas = await Promise.all(config.tandas.map((tanda) => Promise.all(tanda.map(miniatura))));

const partes = {
  compartir,
  persona,
  titulo: texto(config.buscadores.titulo),
  inicio: trozo('trozo-inicio.html'),
  botones: trozo('trozo-botones.html'),
  ciudad: texto(config.ciudad.nombre),
  nombre: texto(config.nombre),
  nombreCompleto: texto(config.buscadores.nombre),
  frase: dos(config.frase),
  ahora: dos(config.ahora).replaceAll(/\*([^*]+)\*/g, '<cite>$1</cite>'),
  reto: config.ajedrez?.usuario
    ? `<a class="reto" href="https://www.chess.com/play/online/new?opponent=${encodeURIComponent(config.ajedrez.usuario)}"><svg viewBox="0 0 24 24" aria-hidden="true">${CABALLO}</svg><span>${dos(config.ajedrez.texto)}<small data-usuario="${encodeURIComponent(config.ajedrez.usuario)}">${dos({ es: 'En Chess.com', en: 'On Chess.com' })}</small></span></a>`
    : '',
  fotoPrincipal: config.fotoPrincipal
    ? `<img class="foto" src="fotos/${texto(config.fotoPrincipal)}" width="96" height="96" alt="${texto(config.buscadores.nombre)}">`
    : '<div class="foto">[Tu foto]</div>',
  enlaces: [
    // Uno por idioma: estilos.css esconde el que no toca
    ...Object.entries(config.cv ?? {}).map(([idioma, archivo]) =>
      `<li class="${idioma}"><a href="${texto(archivo)}" download><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS.CV}</svg>CV</a></li>`),
    enlace('GitHub', config.github),
    enlace('LinkedIn', config.linkedin),
    enlace('Instagram', config.instagram),
    config.email
      ? enlace('Escríbeme', '#correo', 'Email me').replace('<a ', `<a data-correo="${texto(config.email)}" `)
      : `<li><a role="link" aria-disabled="true"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS['Escríbeme']}</svg>${dos({ es: 'Escríbeme', en: 'Email me' })}</a></li>`,
  ].join(''),
  trabajo: config.trabajo.map(puesto).join(''),
  estudios: config.estudios.map(puesto).join(''),
  proyectos: config.proyectos.map((p) =>
    `<li><a href="${texto(config.github)}/${texto(p.repo)}">${dos(p.nombre)}</a><p>${dos(p.texto)}</p><ul class="usa">${p.usa.map((u) => `<li>${texto(u)}</li>`).join('')}</ul></li>`).join(''),
  github: `<a class="reto gato" href="${texto(config.github)}?tab=repositories"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONOS.GitHub}</svg><span data-github="${texto(config.github.split('/').pop())}">${dos({ es: 'Ver todos en GitHub', en: 'See all on GitHub' })}</span></a>`,
  // Todas menos la primera van ocultas; así tampoco se descargan.
  fotos: tandas.map((tanda, n) => `<ul class="fotos"${n ? ' hidden' : ''}>${tanda.map((f) =>
    `<li><button type="button" aria-haspopup="dialog"><img src="fotos/mini/${texto(f.archivo)}" width="${LADO}" height="${LADO}" loading="lazy" data-grande="fotos/${texto(f.archivo)}" data-ancho="${f.width}" data-alto="${f.height}" alt="${es(f.texto)}" data-en-alt="${en(f.texto)}">${f.pie ? `<span class="pie">${dos(f.pie)}</span>` : ''}</button></li>`).join('')}</ul>`).join(''),
};

await build({
  absWorkingDir: aqui,
  entryPoints: ['src/app.js', 'src/creditos.js', 'src/estilos.css'],
  outdir: salida,
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2022',
  loader: { '.woff2': 'file' },
  // Al navegador solo va esto de config.js, no el archivo entero.
  define: {
    DISCORD_ID: JSON.stringify(config.discordId),
    CIUDAD: JSON.stringify(config.ciudad),
  },
  assetNames: '[name]',
});

const huellas = new Set(); // de los <script> que van dentro de las páginas
for (const pagina of ['index.html', 'creditos.html', '404.html']) {
  const html = fs.readFileSync(path.join(aqui, 'src', pagina), 'utf8')
    .replace(/\{\{(\w+)\}\}/g, (_, clave) => {
      if (!(clave in partes)) throw new Error(`${pagina} pide {{${clave}}} y no existe`);
      return partes[clave];
    });
  fs.writeFileSync(path.join(salida, pagina), html);
  for (const [, codigo] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
    huellas.add(`'sha256-${createHash('sha256').update(codigo.replaceAll('\r\n', '\n')).digest('base64')}'`);
  }
}

// Cabeceras para Cloudflare Pages. El navegador solo deja cargar lo de esta
// lista: si algún día se usa otro servicio, hay que añadirlo aquí.
// Los dos de cloudflareinsights son el contador de visitas, que añade Cloudflare al publicar.
const permisos = [
  "default-src 'none'",
  `script-src 'self' https://static.cloudflareinsights.com ${[...huellas].join(' ')}`,
  "style-src 'self'",
  "font-src 'self'",
  "img-src 'self' https://i.scdn.co",
  "connect-src 'self' wss://api.lanyard.rest https://api.open-meteo.com https://api.chess.com https://api.github.com https://cloudflareinsights.com",
  "base-uri 'self'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');
fs.writeFileSync(path.join(salida, '_headers'), `/*
  Content-Security-Policy: ${permisos}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/*.woff2
  Cache-Control: public, max-age=31536000, immutable
`);

// Para que los buscadores encuentren las páginas. Cloudflare les quita el .html.
if (config.direccion) {
  const paginas = ['/', '/creditos'].map((p) => `<url><loc>${texto(config.direccion + p)}</loc></url>`).join('');
  fs.writeFileSync(path.join(salida, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paginas}</urlset>\n`);
  fs.writeFileSync(path.join(salida, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.direccion}/sitemap.xml\n`);
}

// El icono, la imagen para compartir y el archivo con el que Google sabe que la web es mía.
fs.cpSync(path.join(aqui, 'src/publico'), salida, { recursive: true });

// Solo se copian las fotos que salen en la web.
for (const foto of [config.fotoPrincipal, ...config.tandas.flat().map((f) => f.archivo)].filter(Boolean)) {
  fs.copyFileSync(path.join(raiz, 'fotos', foto), path.join(salida, 'fotos', foto));
}

fs.copyFileSync(path.join(raiz, 'LICENCIAS.txt'), path.join(salida, 'LICENCIAS.txt'));
for (const archivo of Object.values(config.cv ?? {})) fs.copyFileSync(path.join(raiz, 'cv', archivo), path.join(salida, archivo));

if (!config.direccion) console.log('Ojo: falta la dirección de la web en config.js. Sin ella no sale la imagen al compartir.');
if (!config.email) console.log('Ojo: falta el correo de "Escríbeme" en config.js. Sale apagado.');
console.log('Listo: carpeta web/');
