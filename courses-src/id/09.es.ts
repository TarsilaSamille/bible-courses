import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Registro y tratamiento'),
  subtitle: T('engkau, Anda, Bapak, Ibu, beliau'),
  section: T('Sonidos y pronombres'),
  bibleRef: ['JHN.21.15', 'MAT.6.13'],
  body: C(`Elegir el «tú» correcto es parte de la gramática, porque muestra respeto.

## En la calle

Con adultos lo más seguro es no usar pronombre, sino {Bapak} «señor, padre» o {Ibu} «señora, madre»: {Ibu mau minum?} «¿quiere beber, señora?». Para llamar a la persona se usa la forma corta: {Pak}, {Bu}. {Anda} es formal y algo frío: aparece en anuncios y formularios. {kamu} es para amigos y niños.

## En la Biblia

La Terjemahan Baru usa {engkau} para «tú», también al hablar con Dios, y {kamu} para «vosotros». {Engkau} y {Aku} con mayúscula indican a Dios o a Jesús.

## Hablar de alguien con respeto

{beliau} es el «él, ella» de respeto, para un pastor, un profesor o una autoridad. Para Dios la Biblia usa {Ia} y {Dia}, no {beliau}.

## Hermanos

{saudara} es «hermano, hermana» y sirve de tratamiento en la iglesia: {saudara-saudara} «hermanos».`),
  vocab: [
    V('engkau', 'engkau', 'tú (bíblico, íntimo)'),
    V('Bapak', 'bapak', 'señor, padre'),
    V('Ibu', 'ibu', 'señora, madre'),
    V('beliau', 'beliau', 'él, ella (respeto)'),
    V('saudara', 'saudara', 'hermano, hermana'),
    V('guru', 'guru', 'maestro'),
    V('apakah', 'apakah', '¿acaso? (abre pregunta)'),
    V('mengasihi', 'kasih', 'amar'),
  ],
  rules: [
    { n: '1', text: T('Con adultos, prefiere {Bapak} o {Ibu} al pronombre.') },
    { n: '2', text: T('En la TB, {engkau} es singular y {kamu} es plural.') },
    { n: '3', text: T('{beliau} es para personas respetadas; para Dios, {Ia} o {Dia}.') },
  ],
  notes: [
    { label: T('Preguntar con apakah'), text: T('{apakah} al comienzo hace una pregunta de sí o no; el orden de la frase no cambia.') },
  ],
  examples: [
    { text: 'apakah engkau mengasihi Aku', gloss: T('¿Me amas?') },
    { text: 'Engkau tahu, bahwa aku mengasihi Engkau', gloss: T('Tú sabes que te amo.') },
    { text: 'Selamat pagi, Pak.', gloss: T('Buenos días, señor.') },
  ],
  tables: [
    { caption: T('Qué «tú» usar'), head: [T('Forma'), T('Con quién')], rows: [['kamu', T('amigos, niños; «vosotros» en la Biblia')], ['Anda', T('texto formal, anuncios')], ['Bapak, Ibu', T('adultos, autoridades')], ['engkau', T('Dios, poesía, Biblia')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Hablas con una señora desconocida. Lo mejor es:'), options: [T('Ibu'), T('kamu'), T('engkau')], answer: 0, explanation: T('{Ibu} muestra respeto. {kamu} sonaría demasiado íntimo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa la pregunta de Jesús: «Apakah ___ mengasihi Aku?»'), answer: 'engkau', hint: T('El «tú» de la Biblia.'), explanation: T('Jesús habla solo con Pedro, y el singular de la TB es {engkau}.') },
    { kind: 'choose', prompt: T('Para hablar de un pastor con respeto se usa:'), options: [T('beliau'), T('kamu'), T('mereka')], answer: 0, explanation: T('{beliau} es la tercera persona de respeto, en singular.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'guru', b: T('maestro') }, { a: 'saudara', b: T('hermano') }, { a: 'Bapak', b: T('señor') }, { a: 'Ibu', b: T('señora') }], answer: [0, 1, 2, 3], explanation: T('Las cuatro sirven también para llamar a la persona.') },
  ],
};
