import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El nominativo'),
  subtitle: T('Ich bin das Licht der Welt'),
  section: T('Los casos'),
  bibleRef: ['JHN.8.12', 'MAT.5.13-14', 'JHN.1.1'],
  body: C(`El nominativo es la forma del diccionario: {der}, {die}, {das}. Tiene dos usos.

## El sujeto

Es quien actúa o de quien se habla: {Der Hirte sucht das Schaf} «el pastor busca la oveja». El verbo concuerda con él.

## El nombre tras sein

Con {sein} «ser», los dos lados son la misma persona o cosa, y los dos quedan en nominativo: {Er ist der Vater} «él es el padre», nunca {den}. Lo mismo pasa con {werden} «llegar a ser» y {heißen} «llamarse»: {Er wird ein guter König} «él llega a ser un buen rey».

## El presente de sein

{ich bin} «yo soy», {du bist} «tú eres», {er ist} «él es», {wir sind} «nosotros somos», {ihr seid} «vosotros sois», {sie sind} «ellos son». El pronombre es obligatorio, porque el alemán no omite el sujeto como el español. {sein} cubre «ser» y también «estar»: {Du bist bei mir} «tú estás conmigo».

## Hallar el sujeto

No siempre va primero. En {Den Sohn liebt der Vater}, {der Vater} es el sujeto: «el padre ama al hijo».`),
  vocab: [
    V('sein', 'sein', 'ser, estar'),
    V('werden', 'werden', 'llegar a ser'),
    V('heißen', 'heißen', 'llamarse'),
    V('der König', 'König', 'rey'),
    V('das Salz', 'Salz', 'sal'),
    V('die Erde', 'Erde', 'tierra'),
    V('der Jünger', 'Jünger', 'discípulo'),
    V('bei', 'bei', 'junto a, con'),
    V('gut', 'gut', 'bueno'),
  ],
  rules: [
    { n: '1', text: T('El sujeto va en nominativo, en cualquier posición de la frase.') },
    { n: '2', text: T('Tras {sein}, {werden}, {heißen}: nominativo otra vez.') },
    { n: '3', text: T('{sein}: {bin}, {bist}, {ist}, {sind}, {seid}, {sind}.') },
  ],
  notes: [
    { label: T('Juan 1:1'), text: T('En {Gott war das Wort}, los dos nombres están en nominativo por {war} «era». El sujeto es {das Wort}, de quien el versículo viene hablando. La Biblia Schlachter lo dice en orden directo: {das Wort war Gott}.') },
  ],
  examples: [
    { text: 'Ihr seid das Salz der Erde.', gloss: T('Vosotros sois la sal de la tierra.') },
    { text: 'Ihr seid das Licht der Welt.', gloss: T('Vosotros sois la luz del mundo.') },
    { text: 'und Gott war das Wort', gloss: T('Y la Palabra era Dios.') },
    { text: 'Den König sucht der Mann.', gloss: T('El hombre busca al rey.') },
  ],
  tables: [
    { caption: T('El presente de sein'), head: [T('Persona'), T('Forma'), T('Sentido')], rows: [['ich', 'bin', T('soy, estoy')], ['du', 'bist', T('eres, estás')], ['er, sie, es', 'ist', T('es, está')], ['wir', 'sind', T('somos')], ['ihr', 'seid', T('sois')], ['sie', 'sind', T('son')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Er ist ___ guter König» («Él es un buen rey»).'), options: [T('einen'), T('ein'), T('einem')], answer: 1, explanation: T('Tras {sein} va el nominativo, y {einen} sería objeto directo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {sein}: «Ihr ___ das Salz der Erde» («Vosotros sois la sal de la tierra»).'), answer: 'seid', hint: T('La forma de {ihr} es distinta de la de {wir}.'), explanation: T('{ihr seid} es «vosotros sois»; {sind} sirve a {wir} y {sie}.') },
    { kind: 'choose', prompt: T('¿Cuál es el sujeto de «Den Vater liebt der Sohn»?'), options: [T('den Vater'), T('der Sohn'), T('los dos')], answer: 1, explanation: T('{der} es nominativo y marca a quien ama; {den} marca a quien es amado.') },
    { kind: 'match', prompt: T('Une el pronombre con la forma de {sein}.'), pairs: [{ a: 'ich', b: 'bin' }, { a: 'du', b: 'bist' }, { a: 'er', b: 'ist' }, { a: 'wir', b: 'sind' }], answer: [0, 1, 2, 3], explanation: T('No hay regla que una estas formas; se memorizan.') },
  ],
};
