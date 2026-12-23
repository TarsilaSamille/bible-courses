import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Los verbos fuertes'),
  subtitle: T('geben, gab, gegeben'),
  section: T('Los verbos'),
  bibleRef: ['GEN.1.1', 'JHN.1.14', 'JHN.3.16'],
  body: C(`Todo verbo alemán tiene tres formas de base: el infinitivo, el pasado y el participio. Con ellas se arma el resto.

## Verbos débiles: regulares

Se pone {-te} en el pasado y {ge- … -t} en el participio: {sagen}, {sagte}, {gesagt} «decir, dijo, dicho».

## Verbos fuertes: la vocal cambia

El pasado no tiene terminación con {ich} y {er}, y el participio termina en {-en}: {geben}, {gab}, {gegeben} «dar, dio, dado». Es como «hacer, hizo, hecho»: el cambio está dentro de la palabra.

## Familias

Muchos verbos fuertes cambian en grupo. {i}, {a}, {u}: {finden}, {fand}, {gefunden}; {trinken}, {trank}, {getrunken}. {ei}, {ie}, {ie}: {bleiben} «quedarse», {blieb}, {geblieben}; {schreiben} «escribir», {schrieb}, {geschrieben}. {e}, {a}, {o}: {sprechen}, {sprach}, {gesprochen}.

## Mixtos

Algunos cambian la vocal y llevan {-te}: {bringen} «traer», {brachte}, {gebracht}; {kennen}, {kannte}, {gekannt}; {wissen}, {wusste}, {gewusst}.

Aprende las tres formas en voz alta, como una sola frase.`),
  vocab: [
    V('bleiben', 'bleiben', 'quedarse, permanecer'),
    V('schreiben', 'schreiben', 'escribir'),
    V('bringen', 'bringen', 'traer'),
    V('denken', 'denken', 'pensar'),
    V('nehmen', 'nehmen', 'tomar'),
    V('rufen', 'rufen', 'llamar'),
    V('werfen', 'werfen', 'lanzar'),
    V('die Herrlichkeit', 'Herrlichkeit', 'gloria'),
    V('eingeboren', 'eingeboren', 'unigénito'),
  ],
  rules: [
    { n: '1', text: T('Débil: {-te} y {ge- … -t}: {sagte}, {gesagt}.') },
    { n: '2', text: T('Fuerte: la vocal cambia en el pasado, y el participio termina en {-en}: {gab}, {gegeben}.') },
    { n: '3', text: T('Mixto: vocal nueva y {-te}: {brachte}, {gebracht}.') },
  ],
  notes: [
    { label: T('Dos verbos schaffen'), text: T('{schaffen}, {schuf}, {geschaffen} es «crear». El mismo infinitivo con formas débiles, {schaffte}, {geschafft}, es «lograr». Las formas del pasado separan los dos.') },
  ],
  examples: [
    { text: 'Am Anfang schuf Gott Himmel und Erde.', gloss: T('En el principio Dios creó cielo y tierra.') },
    { text: 'und wir sahen seine Herrlichkeit', gloss: T('Y vimos su gloria.') },
    { text: 'daß er seinen eingeborenen Sohn gab', gloss: T('Que él dio a su Hijo unigénito.') },
    { text: 'Er schrieb ein Buch.', gloss: T('Él escribió un libro.') },
  ],
  tables: [
    { caption: T('Las tres formas'), head: [T('Infinitivo'), T('Pasado'), T('Participio'), T('Sentido')], rows: [['geben', 'gab', 'gegeben', T('dar')], ['sehen', 'sah', 'gesehen', T('ver')], ['nehmen', 'nahm', 'genommen', T('tomar')], ['sprechen', 'sprach', 'gesprochen', T('hablar')], ['finden', 'fand', 'gefunden', T('encontrar')], ['bleiben', 'blieb', 'geblieben', T('quedarse')], ['kommen', 'kam', 'gekommen', T('venir')], ['gehen', 'ging', 'gegangen', T('ir')], ['stehen', 'stand', 'gestanden', T('estar de pie')], ['tun', 'tat', 'getan', T('hacer')], ['bringen', 'brachte', 'gebracht', T('traer')], ['denken', 'dachte', 'gedacht', T('pensar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el pasado de {geben} con {er}?'), options: [T('er gebte'), T('er gabt'), T('er gab')], answer: 2, explanation: T('{geben} es fuerte: cambia la vocal y queda sin terminación con {er}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el participio de {finden}: {finden}, {fand}, ___.'), answer: 'gefunden', hint: T('Sigue la familia de {trinken}, {trank}, {getrunken}.'), explanation: T('En la familia {i}, {a}, {u}, el participio tiene {u} y termina en {-en}.') },
    { kind: 'choose', prompt: T('¿Cuál de estos verbos es débil?'), options: [T('sprechen'), T('bleiben'), T('sagen')], answer: 2, explanation: T('{sagte}, {gesagt} no cambian la vocal. Los otros dan {sprach} y {blieb}.') },
    { kind: 'match', prompt: T('Une el infinitivo con el pasado.'), pairs: [{ a: 'trinken', b: 'trank' }, { a: 'kommen', b: 'kam' }, { a: 'gehen', b: 'ging' }, { a: 'bringen', b: 'brachte' }], answer: [0, 1, 2, 3], explanation: T('{brachte} tiene vocal nueva y también {-te}: es un verbo mixto.') },
  ],
};
