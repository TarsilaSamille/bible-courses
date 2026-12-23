import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Cuándo: los adverbios de tiempo'),
  subtitle: T('gestern, heute, morgen, immer, nie'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['LUK.2.11', 'MAT.6.11', '1CO.13.12'],
  body: C(`Estas palabras sitúan la acción en el tiempo. Como los otros adverbios, no cambian.

## Los tres días

{gestern} «ayer», {heute} «hoy», {morgen} «mañana». Para la parte del día se añade el nombre: {heute Abend} «esta noche», {gestern Morgen} «ayer por la mañana».

## morgen, der Morgen, morgens

{morgen} en minúscula es «mañana», el día siguiente. {der Morgen} es «la mañana». {morgens}, con {-s}, es «por la mañana, cada mañana». Así también {abends} «por la noche» y {sonntags} «los domingos».

## Con qué frecuencia

{immer} «siempre», {oft} «a menudo», {manchmal} «a veces», {nie} «nunca». {nie} ya niega solo y no necesita {nicht}.

## Ahora, pronto, todavía, ya

{jetzt} «ahora», {dann} «entonces, después», {bald} «pronto», {noch} «todavía», {schon} «ya».

## Tiempo antes de lugar

El tiempo suele ir antes del lugar: {Er kommt heute nach Berlin} «él viene hoy a Berlín». Al comienzo de la frase, el verbo sigue enseguida: {Heute kommt er} «hoy viene».

## seit con presente

{Ich wohne seit einem Jahr hier}: «vivo aquí desde hace un año». El verbo va en presente, porque la acción continúa.`),
  vocab: [
    V('gestern', 'gestern', 'ayer'),
    V('heute', 'heute', 'hoy'),
    V('morgen', 'morgen', 'mañana (el día siguiente)'),
    V('jetzt', 'jetzt', 'ahora'),
    V('dann', 'dann', 'entonces, después'),
    V('bald', 'bald', 'pronto'),
    V('immer', 'immer', 'siempre'),
    V('oft', 'oft', 'a menudo'),
    V('manchmal', 'manchmal', 'a veces'),
    V('nie', 'nie', 'nunca'),
    V('schon', 'schon', 'ya'),
    V('noch', 'noch', 'todavía'),
  ],
  rules: [
    { n: '1', text: T('{morgen} es «mañana» (el día siguiente); {der Morgen}, «la mañana»; {morgens}, «cada mañana».') },
    { n: '2', text: T('El tiempo suele ir antes del lugar.') },
    { n: '3', text: T('{seit} + dativo con verbo en presente: acción que continúa.') },
  ],
  notes: [
    { label: T('Para decir hace cuánto'), text: T('Para algo que ya terminó se usa {vor} con dativo: {vor einem Jahr} «hace un año». {seit einem Jahr} es «desde hace un año», y continúa.') },
  ],
  examples: [
    { text: 'denn euch ist heute der Heiland geboren', gloss: T('Porque hoy os ha nacido el Salvador.') },
    { text: 'Unser täglich Brot gib uns heute.', gloss: T('Danos hoy nuestro pan de cada día.') },
    { text: 'Wir sehen jetzt durch einen Spiegel', gloss: T('Ahora vemos por un espejo.') },
    { text: 'Morgens lese ich oft die Bibel.', gloss: T('Por la mañana leo a menudo la Biblia.') },
  ],
  tables: [
    { caption: T('Del nunca al siempre'), head: [T('Alemán'), T('Sentido'), T('Ejemplo')], rows: [['nie', T('nunca'), 'Er singt nie.'], ['manchmal', T('a veces'), 'Er singt manchmal.'], ['oft', T('a menudo'), 'Er singt oft.'], ['immer', T('siempre'), 'Er singt immer.']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Mañana viene él» es:'), options: [T('Morgen er kommt.'), T('Er morgen kommt.'), T('Morgen kommt er.')], answer: 2, explanation: T('El verbo ocupa el segundo lugar, y el sujeto va después.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Unser täglich Brot gib uns ___» («Danos hoy nuestro pan de cada día»).'), answer: 'heute', hint: T('El día entre {gestern} y {morgen}.'), explanation: T('{heute} es «hoy» y no cambia de forma. El {täglich} sin terminación es antiguo; hoy se dice {unser tägliches Brot}.') },
    { kind: 'choose', prompt: T('¿Qué significa {morgens}?'), options: [T('el día siguiente'), T('la mañana de cierto día'), T('por la mañana, habitualmente')], answer: 2, explanation: T('La {-s} final indica hábito, como en {abends} y {sonntags}.') },
    { kind: 'match', prompt: T('Une el adverbio con su sentido.'), pairs: [{ a: 'gestern', b: T('ayer') }, { a: 'jetzt', b: T('ahora') }, { a: 'bald', b: T('pronto') }, { a: 'noch', b: T('todavía') }], answer: [0, 1, 2, 3], explanation: T('{noch} dice que algo continúa; {schon}, que ya ocurrió o empezó.') },
  ],
};
