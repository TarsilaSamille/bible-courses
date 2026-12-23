import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Palabras de tiempo'),
  subtitle: T('aujourd’hui, toujours, jamais, depuis'),
  section: T('Adjetivos y adverbios'),
  bibleRef: ['JHN.8.35', 'MAT.6.11', 'LUK.15.20', '1CO.13.8'],
  body: C(`Estas palabras sitúan la acción: qué día, con qué frecuencia, desde cuándo.

## El día

{hier} «ayer», {aujourd’hui} «hoy», {demain} «mañana», {maintenant} «ahora», {bientôt} «pronto». {aujourd’hui} lleva apóstrofo en medio y es una sola palabra.

## La frecuencia

{toujours} «siempre», {souvent} «a menudo», {parfois} «a veces». Van en general después del verbo: {il prie souvent} «él ora a menudo». {toujours} también puede ser «todavía».

## Nunca y ya no

{ne} … {jamais} es «nunca»; {ne} … {plus} es «ya no». Las dos partes rodean el verbo: {il ne dort jamais} «él nunca duerme», {il n’est plus ici} «él ya no está aquí».

{déjà} es «ya»; {encore} es «todavía» o «de nuevo».

## Desde cuándo

{depuis} + presente dice que la acción continúa: {j’habite ici depuis deux ans} «vivo aquí desde hace dos años». {il y a} marca un momento terminado: {il y a deux ans} «hace dos años».`),
  vocab: [
    V('aujourd’hui', 'aujourd’hui', 'hoy'),
    V('hier', 'hier', 'ayer'),
    V('demain', 'demain', 'mañana'),
    V('maintenant', 'maintenant', 'ahora'),
    V('toujours', 'toujours', 'siempre; todavía'),
    V('souvent', 'souvent', 'a menudo'),
    V('jamais', 'jamais', 'nunca, jamás'),
    V('déjà', 'déjà', 'ya'),
    V('encore', 'encore', 'todavía; de nuevo'),
    V('depuis', 'depuis', 'desde, desde hace'),
    V('an', 'an', 'año'),
  ],
  rules: [
    { n: '1', text: T('{ne} … {jamais} y {ne} … {plus} rodean el verbo conjugado.') },
    { n: '2', text: T('Acción que continúa: presente + {depuis}.') },
    { n: '3', text: T('Momento terminado: {il y a} + tiempo.') },
  ],
  notes: [
    { label: T('Los dos plus'), text: T('{plus} es «más» en una comparación y «ya no» con {ne}: {il est plus sage} «él es más sabio», {il n’est plus sage} «él ya no es sabio». Busca el {ne}.') },
  ],
  examples: [
    { text: 'le fils y demeure toujours', gloss: T('El hijo permanece allí siempre.') },
    { text: 'Donne-nous aujourd’hui notre pain quotidien', gloss: T('Danos hoy nuestro pan de cada día.') },
    { text: 'Comme il était encore loin', gloss: T('Cuando él todavía estaba lejos.') },
    { text: 'La charité ne périt jamais', gloss: T('El amor nunca perece.') },
  ],
  tables: [
    { caption: T('Frecuencia'), head: [T('Palabra'), T('Sentido'), T('Ejemplo')], rows: [['toujours', T('siempre'), 'il prie toujours'], ['souvent', T('a menudo'), 'il prie souvent'], ['parfois', T('a veces'), 'il prie parfois'], ['ne … plus', T('ya no'), 'il ne prie plus'], ['ne … jamais', T('nunca'), 'il ne prie jamais']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Vivo aquí desde hace dos años» es:'), options: [T('J’habite ici il y a deux ans'), T('J’habite ici encore deux ans'), T('J’habite ici depuis deux ans')], answer: 2, explanation: T('La persona todavía vive allí: presente + {depuis}. {il y a} habla de algo terminado.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Il ne dort ___» («él nunca duerme»).'), answer: 'jamais', hint: T('Lo contrario de {toujours}.'), explanation: T('{ne} va antes del verbo y {jamais} después.') },
    { kind: 'choose', prompt: T('{Il n’est plus ici} quiere decir:'), options: [T('él todavía está aquí'), T('él nunca estuvo aquí'), T('él ya no está aquí')], answer: 2, explanation: T('Con {ne}, {plus} es «ya no»: antes estaba, ahora no.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'hier', b: T('ayer') }, { a: 'demain', b: T('mañana') }, { a: 'maintenant', b: T('ahora') }, { a: 'souvent', b: T('a menudo') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras dicen cuándo; {souvent} dice con qué frecuencia.') },
  ],
};
