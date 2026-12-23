import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Los adverbios'),
  subtitle: T('ciertamente, muy bien, todavía no, ya'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['PSA.23.6', '1CO.13.12', 'LUK.23.43', 'JHN.20.17'],
  body: C(`El adverbio dice cómo, cuánto o cuándo. No cambia de género ni de número.

## Con -mente

Se añade {-mente} al femenino del adjetivo: {clara}, {claramente}; {cierta}, {ciertamente}. Si el adjetivo lleva tilde, la conserva: {fácil}, {fácilmente}.

## bien y mal

{bueno} y {malo} son adjetivos; {bien} y {mal} son adverbios: {el pan es bueno}, {canta bien}.

## muy y mucho

{muy} va ante adjetivo o adverbio: {muy fuerte}, {muy bien}. {mucho} va con el verbo, y concuerda cuando acompaña a un nombre: {ama mucho}, {mucha fe}. Ante {más}, {menos}, {mejor} y {peor} se usa {mucho}: {mucho mejor}.

## Cuándo

{ayer}, {hoy}, {mañana} ordenan los días; {antes}, {ahora}, {después} ordenan los momentos; {siempre} y {nunca} son los dos extremos.

## ya y todavía

{ya} indica que algo ocurrió o empezó, y {ya no}, que terminó. {todavía} indica que algo sigue, igual que {aún}: {todavía no} deja abierta la espera. Para oponer dos ideas se usa otra expresión, {sin embargo}.`),
  vocab: [
    V('bien', 'bien', 'de buena manera'),
    V('mal', 'mal', 'de mala manera'),
    V('muy', 'muy', 'en alto grado'),
    V('mucho', 'mucho', 'en gran cantidad'),
    V('hoy', 'hoy', 'en este día'),
    V('ahora', 'ahora', 'en este momento'),
    V('siempre', 'siempre', 'en todo momento'),
    V('nunca', 'nunca', 'en ningún momento'),
    V('ya', 'ya', 'desde este momento o antes'),
    V('todavía', 'todavía', 'aún, hasta este momento'),
  ],
  rules: [
    { n: '1', text: T('Femenino del adjetivo + {-mente}: {claramente}.') },
    { n: '2', text: T('{muy} + adjetivo o adverbio; {mucho} con verbos y con nombres.') },
    { n: '3', text: T('{todavía no}: no ha ocurrido, pero se espera; {ya no}: ocurría y terminó.') },
  ],
  notes: [
    { label: T('aún y aun'), text: T('Con tilde, {aún} equivale a {todavía}. Sin tilde, {aun} equivale a «incluso»: {aun el viento}.') },
  ],
  examples: [
    { text: 'hoy estarás conmigo en el paraíso', gloss: T('Antes de que acabe el día entrarás allí junto a mí.') },
    { text: 'Ahora vemos por espejo, oscuramente', gloss: T('Por el momento la visión es borrosa, como un reflejo.') },
    { text: 'aún no he subido a mi Padre', gloss: T('Todavía no estoy arriba con mi Padre.') },
  ],
  tables: [
    { caption: T('muy o mucho'), head: [T('Va con'), T('Forma'), T('Ejemplo')], rows: [[T('adjetivo'), 'muy', 'muy fuerte'], [T('adverbio'), 'muy', 'muy bien'], [T('verbo'), 'mucho', 'ama mucho'], [T('nombre'), 'mucho, mucha, muchos, muchas', 'muchas ovejas'], ['más, menos, mejor, peor', 'mucho', 'mucho mejor']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Canta muy bien'), T('Canta mucho bien'), T('Canta muy bueno')], answer: 0, explanation: T('{bien} es adverbio y pide {muy}. {bueno} es adjetivo y no modifica al verbo así.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma el adverbio en {-mente} de {fácil}. «Aprende ___».'), answer: 'fácilmente', hint: T('El adjetivo es igual en masculino y en femenino.'), explanation: T('Se añade {-mente}, y la tilde de {fácil} se conserva.') },
    { kind: 'choose', prompt: T('{Todavía no canta} quiere decir que él:'), options: [T('no canta aún'), T('dejó de cantar'), T('canta desde antes')], answer: 0, explanation: T('{todavía no} deja la puerta abierta: puede ocurrir. {ya no} dice que terminó.') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'ayer', b: T('el día anterior a este') }, { a: 'mañana', b: T('el día posterior a este') }, { a: 'siempre', b: T('en todo momento') }, { a: 'nunca', b: T('en ningún momento') }], answer: [0, 1, 2, 3], explanation: T('Son cuatro marcas de tiempo que no cambian de forma.') },
  ],
};
