import { de } from './de.js';
import { en } from './en.js';
import { es } from './es.js';
import { fr } from './fr.js';
import { it } from './it.js';
import { ja } from './ja.js';
import { zh } from './zh.js';

export const TEXTOS = { es, en, de, fr, it, zh, ja };

// Cada uno con su propio nombre. La etiqueta es para fechas, precios y el lang de la página.
export const IDIOMAS = [
    { codigo: 'es', nombre: 'Español', etiqueta: 'es-MX' },
    { codigo: 'en', nombre: 'English', etiqueta: 'en-US' },
    { codigo: 'de', nombre: 'Deutsch', etiqueta: 'de-DE' },
    { codigo: 'fr', nombre: 'Français', etiqueta: 'fr-FR' },
    { codigo: 'it', nombre: 'Italiano', etiqueta: 'it-IT' },
    { codigo: 'zh', nombre: '中文（简体）', etiqueta: 'zh-CN' },
    { codigo: 'ja', nombre: '日本語', etiqueta: 'ja-JP' }
];

export const esIdioma = (valor) => Object.hasOwn(TEXTOS, valor ?? '');
