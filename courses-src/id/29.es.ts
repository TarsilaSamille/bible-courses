import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Lectura: 1 Corintios 13'),
  subtitle: T('Kasih itu sabar'),
  section: T('Lecturas'),
  bibleRef: ['1CO.13.4-7', '1CO.13.13'],
  body: C(`El capítulo del amor practica la frase sin verbo «ser» y la negación.

## Kasih itu sabar

{kasih} es «amor», el amor que se da. {itu} lo presenta como tema: «el amor es paciente». Entre {kasih itu} y {sabar} no entra nada.

## La lista de lo que no es

El versículo 4 sigue con {tidak}, porque después vienen verbos y adjetivos: {tidak cemburu} «no es celoso», {tidak sombong} «no es orgulloso». {memegahkan diri} es «jactarse»; {diri} es «uno mismo».

## Los tres que quedan

El versículo 13 los cuenta: {iman, pengharapan dan kasih}. {iman} es «fe». {pengharapan} es «esperanza», de {harap} «esperar» con {peN-…-an}. Y la comparación final usa {paling besar} «el mayor», con {ialah} «es», primo de {adalah}.

## kasih y cinta

{cinta} es amor en general, también el romántico. {kasih} es el más usado en la Biblia para el amor de Dios y al prójimo.`),
  vocab: [
    V('kasih', 'kasih', 'amor (que se da)'),
    V('sabar', 'sabar', 'paciente'),
    V('cemburu', 'cemburu', 'celoso'),
    V('sombong', 'sombong', 'orgulloso'),
    V('diri', 'diri', 'uno mismo'),
    V('iman', 'iman', 'fe'),
    V('pengharapan', 'harap', 'esperanza'),
    V('ialah', 'ialah', 'es'),
    V('yaitu', 'yaitu', 'es decir'),
  ],
  rules: [
    { n: '1', text: T('Nombre + {itu} + adjetivo: frase completa, sin «es».') },
    { n: '2', text: T('El adjetivo se niega con {tidak}.') },
    { n: '3', text: T('{ialah} une dos nombres, como {adalah}.') },
  ],
  notes: [
    { label: T('Diri'), text: T('{diri} hace el reflexivo: {diri sendiri} «uno mismo», {dirimu} «ti mismo», como en «ama a tu prójimo como a ti mismo».') },
  ],
  examples: [
    { text: 'Kasih itu sabar; kasih itu murah hati', gloss: T('El amor es paciente, es bondadoso.') },
    { text: 'yaitu iman, pengharapan dan kasih', gloss: T('la fe, la esperanza y el amor') },
    { text: 'Allah adalah kasih.', gloss: T('Dios es amor.') },
  ],
  tables: [
    { caption: T('El amor es, el amor no es'), head: [T('Es'), T('No es')], rows: [[T('sabar (paciente)'), T('tidak cemburu (no celoso)')], [T('murah hati (bondadoso)'), T('tidak sombong (no orgulloso)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«El amor es paciente»: ¿cuál es correcta?'), options: [T('Kasih adalah sabar'), T('Kasih bukan sabar'), T('Kasih itu sabar')], answer: 2, explanation: T('Ante un adjetivo no se usa {adalah}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Kasih itu ___ sombong» («el amor no es orgulloso»).'), answer: 'tidak', hint: T('{sombong} es adjetivo.'), explanation: T('Los adjetivos y los verbos se niegan con {tidak}.') },
    { kind: 'choose', prompt: T('{pengharapan} viene de:'), options: [T('harapan'), T('hara'), T('harap')], answer: 2, explanation: T('El molde es {peN-…-an}, y la raíz queda en medio.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'iman', b: T('fe') }, { a: 'pengharapan', b: T('esperanza') }, { a: 'kasih', b: T('amor') }, { a: 'sabar', b: T('paciente') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras son las que permanecen, en el versículo 13.') },
  ],
};
