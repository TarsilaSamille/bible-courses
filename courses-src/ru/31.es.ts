import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: el salmo del pastor'),
  subtitle: T('Господь — Пастырь мой'),
  section: T('Lecturas'),
  bibleRef: ['PSA.22.1-6'],
  body: C(`«El Señor es mi pastor» es el Salmo 23 en muchas Biblias. En la Sinodal, que sigue la numeración griega, es el Salmo 22.

## Versículo 1

{Господь — Пастырь мой} no tiene verbo: la raya ocupa el lugar de «es». {не буду нуждаться} es futuro imperfectivo, y {ни в чем} es «en nada», con la preposición en medio.

## Versículos 2 y 3

{покоит}, {водит}, {подкрепляет}, {направляет} están en presente imperfectivo: lo que el pastor hace habitualmente. {водит} es el verbo de muchas idas, y no {ведёт}. {к водам тихим} es dativo plural.

## Versículo 4

{Если я пойду} es futuro perfectivo, «si voy». {долиною} es instrumental antiguo e indica por dónde se pasa. {не убоюсь зла}: el verbo de temer pide genitivo. La razón viene con {потому что Ты со мной}.

## Versículos 5 y 6

El texto pasa al pasado perfectivo: {Ты приготовил} «preparaste», {умастил} «ungiste». {елеем} «con aceite» es instrumental. {да сопровождают} es deseo: «que me acompañen». {я пребуду} «permaneceré» es futuro perfectivo, y {в доме Господнем} es prepositivo.`),
  vocab: [
    V('тихий', 'тихий', 'quieto, tranquilo'),
    V('долина', 'долина', 'valle'),
    V('тень', 'тень', 'sombra'),
    V('убояться', 'убояться', 'temer (perfectivo)'),
    V('посох', 'посох', 'cayado'),
    V('трапеза', 'трапеза', 'mesa, comida'),
    V('чаша', 'чаша', 'copa'),
    V('елей', 'елей', 'aceite (para ungir)'),
    V('благость', 'благость', 'bondad'),
    V('милость', 'милость', 'misericordia'),
    V('сопровождать', 'сопровождать', 'acompañar'),
  ],
  rules: [
    { n: '1', text: T('Presente imperfectivo para el hábito: {водит}, {направляет}.') },
    { n: '2', text: T('Instrumental sin preposición para el camino o el medio: {долиною}, {елеем}.') },
    { n: '3', text: T('{убояться}, como {бояться}, pide genitivo: {зла}.') },
  ],
  notes: [
    { label: T('«Del Señor», en adjetivo'), text: T('{Господнем} viene del adjetivo {Господень} «del Señor», y {Божий} es «de Dios». La Sinodal usa mucho estos adjetivos donde la traducción pone «de».') },
  ],
  examples: [
    { text: 'Господь — Пастырь мой; я ни в чем не буду нуждаться', translit: 'Gospod’ — Pastɨr’ moy; ya ni v chem ne budu nuzhdat’sya', gloss: T('El Señor es mi pastor; de nada tendré necesidad.') },
    { text: 'не убоюсь зла, потому что Ты со мной', translit: 'ne uboyus’ zla, potomu chto Tɨ so mnoy', gloss: T('No temeré el mal, porque tú estás conmigo.') },
    { text: 'Ты приготовил предо мною трапезу', translit: 'Tɨ prigotovil predo mnoyu trapezu', gloss: T('Preparaste una mesa delante de mí.') },
    { text: 'я пребуду в доме Господнем многие дни', translit: 'ya prebudu v dome Gospodnem mnogiye dni', gloss: T('Permaneceré en la casa del Señor muchos días.') },
  ],
  tables: [
    { caption: T('Los verbos del salmo'), head: [T('Texto'), T('Tiempo'), T('Aspecto')], rows: [['не буду нуждаться', T('futuro'), T('imperfectivo')], ['водит', T('presente'), T('imperfectivo')], ['пойду', T('futuro'), T('perfectivo')], ['не убоюсь', T('futuro'), T('perfectivo')], ['приготовил', T('pasado'), T('perfectivo')], ['пребуду', T('futuro'), T('perfectivo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué el versículo 2 dice {водит}, y no {ведёт}?'), options: [T('habla de una acción terminada'), T('habla de lo que hace habitualmente'), T('el sujeto es femenino')], answer: 1, explanation: T('{водить} es el par habitual de {вести}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {зло}: «не убоюсь ___».'), answer: 'зла', hint: T('Los verbos de temer piden el genitivo.'), explanation: T('El genitivo neutro termina en {-а}: {зло}, {зла}.') },
    { kind: 'choose', prompt: T('En {я пойду долиною}, el instrumental indica:'), options: [T('de quién es el valle'), T('por dónde se pasa'), T('hacia quién se va')], answer: 1, explanation: T('El instrumental sin preposición puede decir el camino: «por el valle».') },
    { kind: 'match', prompt: T('Une el fragmento con el caso del nombre.'), pairs: [{ a: 'к водам', b: T('dativo plural') }, { a: 'душу мою', b: T('acusativo singular') }, { a: 'елеем', b: 'instrumental singular' }, { a: 'в доме', b: T('prepositivo singular') }], answer: [0, 1, 2, 3], explanation: T('Preposición y final juntos muestran el caso.') },
  ],
};
