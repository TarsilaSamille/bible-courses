import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('El dativo'),
  subtitle: T('mir, dem Kind, mit, von, zu'),
  section: T('Los casos'),
  bibleRef: ['PSA.23.4', 'JHN.10.27-28', 'MAT.6.24'],
  body: C(`El dativo marca a la persona a quien algo se dirige: {Ich gebe dem Kind das Brot} «doy el pan al niño». Los artículos son {dem} para masculino y neutro, {der} para femenino, {den} para el plural, y el nombre en plural gana {-n}: {den Kindern}.

## Los pronombres

{mir} «a mí», {dir} «a ti», {ihm} «a él», {ihr} «a ella», {uns} «a nosotros», {euch} «a vosotros», {ihnen} «a ellos, a ellas».

## Preposiciones de dativo

{aus} «de dentro de», {bei} «junto a», {mit} «con», {nach} «después de», {seit} «desde», {von} «de», {zu} «a, hacia». Ejemplos: {mit dem Vater} «con el padre», {bei mir} «conmigo».

## Verbos que piden dativo

{helfen} «ayudar», {danken} «agradecer», {folgen} «seguir», {dienen} «servir», {gehören} «pertenecer». Aquí el alemán sorprende: se dice {Ich helfe ihm} «yo lo ayudo» y {Sie folgen mir} «ellas me siguen», con dativo.

## El orden

Con dos nombres, la persona suele ir antes que la cosa: {dem Kind das Brot}. Si la cosa es un pronombre, pasa delante: {Ich gebe es dem Kind}.`),
  vocab: [
    V('helfen', 'helfen', 'ayudar'),
    V('danken', 'danken', 'agradecer'),
    V('folgen', 'folgen', 'seguir'),
    V('dienen', 'dienen', 'servir'),
    V('gehören', 'gehören', 'pertenecer'),
    V('aus', 'aus', 'de dentro de'),
    V('nach', 'nach', 'después de; a (ciudad, país)'),
    V('seit', 'seit', 'desde'),
    V('von', 'von', 'de'),
    V('zu', 'zu', 'a, hacia'),
    V('ewig', 'ewig', 'eterno'),
  ],
  rules: [
    { n: '1', text: T('{aus}, {bei}, {mit}, {nach}, {seit}, {von}, {zu} piden dativo.') },
    { n: '2', text: T('{helfen}, {danken}, {folgen}, {dienen}, {gehören}: la persona va en dativo.') },
    { n: '3', text: T('En plural: {den} + nombre con {-n}.') },
  ],
  notes: [
    { label: T('uns y euch'), text: T('{uns} y {euch} sirven al acusativo y al dativo. En las otras personas hay dos formas: {mich} y {mir}, {dich} y {dir}, {ihn} y {ihm}.') },
  ],
  examples: [
    { text: 'denn du bist bei mir', gloss: T('Porque tú estás conmigo.') },
    { text: 'und ich gebe ihnen das ewige Leben', gloss: T('Y yo les doy la vida eterna.') },
    { text: 'Niemand kann zwei Herren dienen', gloss: T('Nadie puede servir a dos señores.') },
    { text: 'Ich danke dir und helfe den Kindern.', gloss: T('Te doy las gracias y ayudo a los niños.') },
  ],
  tables: [
    { caption: T('Acusativo y dativo de los pronombres'), head: [T('Sujeto'), T('Acusativo'), T('Dativo')], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], [T('sie (ella)'), 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], [T('sie (ellos)'), 'sie', 'ihnen']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Yo lo ayudo» es:'), options: [T('Ich helfe ihm.'), T('Ich helfe ihn.'), T('Ich helfe er.')], answer: 0, explanation: T('{helfen} pide dativo: {ihm}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el artículo: «Sie kommt mit ___ Vater» («Ella viene con el padre»).'), answer: 'dem', hint: T('{mit} pide dativo; {Vater} es masculino.'), explanation: T('El dativo masculino del artículo es {dem}.') },
    { kind: 'choose', prompt: T('¿Qué preposición pide dativo?'), options: [T('von'), T('für'), T('ohne')], answer: 0, explanation: T('{für} y {ohne} piden acusativo.') },
    { kind: 'match', prompt: T('Une el sujeto con su pronombre en dativo.'), pairs: [{ a: 'ich', b: 'mir' }, { a: 'du', b: 'dir' }, { a: 'er', b: 'ihm' }, { a: 'wir', b: 'uns' }], answer: [0, 1, 2, 3], explanation: T('{ihm} tiene la {m} del artículo {dem}.') },
  ],
};
