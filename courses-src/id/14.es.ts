import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('El prefijo ter-'),
  subtitle: T('tertulis, terbuka, terbesar'),
  section: T('Prefijos y sufijos'),
  bibleRef: ['ROM.8.28', '1CO.13.13'],
  body: C(`{ter-} tiene tres usos principales, más uno con {tidak}; el contexto los distingue.

## El estado que quedó

{tertulis} «está escrito», {terbuka} «está abierto», {terkenal} «conocido». Aquí no importa quién lo hizo, solo el resultado. Compara: {pintu dibuka} «la puerta fue abierta (por alguien)», {pintu terbuka} «la puerta está abierta».

## Sin querer

{tertidur} «quedarse dormido», {terjatuh} «caerse sin querer». La acción ocurrió sin intención.

## El más

Con un adjetivo, {ter-} es el superlativo: {besar} «grande», {terbesar} «el más grande»; {baik} «bueno», {terbaik} «el mejor». También se dice {paling besar}, con el mismo sentido.

## No se puede

{tidak ter-} indica lo que no se puede hacer: {tidak terhitung} «incontable», {tidak terlihat} «invisible».`),
  vocab: [
    V('tertulis', 'tulis', 'está escrito'),
    V('terbuka', 'buka', 'abierto'),
    V('tertidur', 'tidur', 'quedarse dormido'),
    V('terbesar', 'besar', 'el más grande'),
    V('terbaik', 'baik', 'el mejor'),
    V('terpanggil', 'panggil', 'llamado'),
    V('paling', 'paling', 'el más'),
    V('terjadi', 'jadi', 'suceder'),
  ],
  rules: [
    { n: '1', text: T('{di-} cuenta la acción; {ter-} muestra el resultado.') },
    { n: '2', text: T('{ter-} + adjetivo = «el más», igual que {paling}.') },
    { n: '3', text: T('{tidak ter-} = lo que no se puede hacer.') },
  ],
  notes: [
    { label: T('Terjadi'), text: T('{terjadi} «suceder» se aprende como palabra hecha, sin idea de casualidad.') },
  ],
  examples: [
    { text: 'bagi mereka yang terpanggil', gloss: T('para los que son llamados') },
    { text: 'yang paling besar di antaranya ialah kasih', gloss: T('El mayor de ellos es el amor.') },
    { text: 'Pintu itu terbuka.', gloss: T('La puerta está abierta.') },
  ],
  tables: [
    { caption: T('Los usos de ter-'), head: [T('Uso'), T('Ejemplo'), T('Sentido')], rows: [[T('estado'), 'tertulis', T('está escrito')], [T('sin querer'), 'terjatuh', T('caerse sin querer')], [T('superlativo'), 'terbaik', T('el mejor')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Está escrito», hablando del texto ya hecho, es:'), options: [T('menulis'), T('ditulis oleh'), T('tertulis')], answer: 2, explanation: T('{ter-} muestra el estado final, sin pensar en quién escribió.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma «el más grande» con {ter-} y {besar}: ___'), answer: 'terbesar', hint: T('Une las dos partes.'), explanation: T('Con un adjetivo, {ter-} hace el superlativo.') },
    { kind: 'choose', prompt: T('{tertidur} indica que la persona:'), options: [T('se acostó temprano'), T('es la que más duerme'), T('se durmió sin querer')], answer: 2, explanation: T('Con un verbo de acción, {ter-} quita la intención.') },
    { kind: 'match', prompt: T('Une las formas con su sentido.'), pairs: [{ a: 'dibuka', b: T('fue abierto') }, { a: 'terbuka', b: T('está abierto') }, { a: 'membuka', b: T('abrir') }], answer: [0, 1, 2], explanation: T('La raíz {buka} es una sola; el prefijo cambia el punto de vista.') },
  ],
};
