import { iniciaIdioma } from './idioma.js';
import { iniciaTema } from './tema.js';
import { iniciaMusica } from './musica.js';
import { iniciaGadget } from './gadget.js';
import { iniciaFotos } from './fotos.js';
import { iniciaAjedrez } from './ajedrez.js';
import { iniciaGithub } from './github.js';
import { iniciaCorreo } from './correo.js';

const $ = (s) => document.querySelector(s);

iniciaIdioma($('.idioma'));
iniciaTema($('.tema'));
iniciaMusica($('.musica'));
iniciaGadget($('.gadget'));
iniciaFotos($('.fotos:not([hidden])'), $('.visor'));
iniciaAjedrez($('[data-usuario]'));
iniciaGithub($('[data-github]'));
iniciaCorreo($('[data-correo]'));
