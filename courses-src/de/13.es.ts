import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('El genitivo'),
  subtitle: T('das Haus des Vaters, Gottes Kinder'),
  section: T('Los casos'),
  bibleRef: ['JHN.1.4', 'MAT.5.9', 'LUK.2.9'],
  body: C(`El genitivo responde a {wessen?} «¿de quién?»: {das Haus des Vaters} «la casa del padre».

## Las formas

Masculino y neutro: {des}, y el nombre gana {-s} o {-es}: {des Vaters}, {des Kindes}. Los nombres cortos prefieren {-es}; los que terminan en {-s}, {-ß} o {-z} lo necesitan: {des Hauses}. Femenino y plural: {der}, y el nombre no cambia: {die Stimme der Mutter} «la voz de la madre», {das Licht der Menschen} «la luz de los hombres».

Los masculinos de {-n} mantienen esa terminación: {des Menschen}, {des Herrn}. Algunos añaden además una {-s}: {des Namens}, {des Friedens}.

## Nombres propios

Ganan {-s} y suelen ir delante: {Gottes Wort} «la palabra de Dios», {Davids Sohn} «el hijo de David». El nombre que sigue pierde el artículo.

## Preposiciones

{wegen} «a causa de», {während} «durante» y {trotz} «a pesar de» piden genitivo en la escritura cuidada: {während der Nacht} «durante la noche».

## En la conversación

Mucha gente usa {von} con dativo: {das Haus von meinem Vater}. En la escritura, el genitivo sigue siendo normal.`),
  vocab: [
    V('der Gott', 'Gott', 'Dios, dios'),
    V('das Reich', 'Reich', 'reino'),
    V('der Friede', 'Friede', 'paz'),
    V('wegen', 'wegen', 'a causa de'),
    V('während', 'während', 'durante'),
    V('trotz', 'trotz', 'a pesar de'),
    V('treten', 'treten', 'pisar, acercarse'),
    V('das Herz', 'Herz', 'corazón'),
    V('die Gnade', 'Gnade', 'gracia'),
    V('der Kaiser', 'Kaiser', 'emperador, César'),
  ],
  rules: [
    { n: '1', text: T('Masculino y neutro: {des} + nombre con {-s} o {-es}.') },
    { n: '2', text: T('Femenino y plural: {der} + nombre sin cambio.') },
    { n: '3', text: T('Nombre propio + {-s} antes del otro nombre: {Gottes Wort}.') },
  ],
  notes: [
    { label: T('Genitivo delante'), text: T('La Biblia de Lutero pone delante genitivos que hoy irían detrás: {des HERRN Engel} es el actual {der Engel des Herrn} «el ángel del Señor». Fíjate en que {Engel} va sin artículo. Así también {in meines Vaters Hause}, con una {-e} antigua de dativo; hoy, {im Haus meines Vaters}.') },
  ],
  examples: [
    { text: 'und das Leben war das Licht der Menschen', gloss: T('Y la vida era la luz de los hombres.') },
    { text: 'denn sie werden Gottes Kinder heißen', gloss: T('Porque serán llamados hijos de Dios.') },
    { text: 'des HERRN Engel trat zu ihnen', gloss: T('El ángel del Señor se acercó a ellos.') },
    { text: 'Die Stimme des Kindes ist schön.', gloss: T('La voz del niño es bonita.') },
  ],
  tables: [
    { caption: T('El genitivo'), head: [T('Género'), T('Artículo'), T('Nombre'), T('Ejemplo')], rows: [[T('masculino'), 'des', '+ -s, -es', 'des Vaters'], [T('neutro'), 'des', '+ -s, -es', 'des Hauses'], [T('femenino'), 'der', T('no cambia'), 'der Mutter'], ['plural', 'der', T('no cambia'), 'der Kinder']] },
  ],
  exercise: { kind: 'choose', prompt: T('«La casa del padre» es:'), options: [T('das Haus dem Vater'), T('das Haus des Vaters'), T('das Haus der Vaters')], answer: 1, explanation: T('{Vater} es masculino: {des}, y el nombre gana {-s}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el artículo: «die Stimme ___ Mutter» («la voz de la madre»).'), answer: 'der', hint: T('Genitivo femenino.'), explanation: T('En femenino, el genitivo del artículo es {der} y el nombre no cambia.') },
    { kind: 'choose', prompt: T('«La palabra de Dios» se dice:'), options: [T('Gott Wort'), T('Gottes Wort'), T('Gottes das Wort')], answer: 1, explanation: T('{Gott} gana {-es}, va delante, y {Wort} pierde el artículo.') },
    { kind: 'match', prompt: T('Une el nombre con su genitivo.'), pairs: [{ a: 'das Haus', b: 'des Hauses' }, { a: 'der Mensch', b: 'des Menschen' }, { a: 'die Gnade', b: 'der Gnade' }, { a: 'der Vater', b: 'des Vaters' }], answer: [0, 1, 2, 3], explanation: T('{Mensch} es uno de los masculinos con {-en}; {Haus} termina en {-s} y necesita {-es}.') },
  ],
};
