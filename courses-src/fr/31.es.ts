import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('y, en y el orden de los pronombres'),
  subtitle: T('j’y suis allé, il m’en donne'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.14.4', '1JN.4.16', 'LUK.15.16', 'JHN.10.29'],
  body: C(`El francés tiene dos palabritas que el español no tiene: {y} y {en}. Van antes del verbo, como los otros pronombres.

## y

Sustituye a un lugar o a {à} + cosa. {je vais à Jérusalem}, {j’y vais} «voy allí». {je pense à ce livre}, {j’y pense} «pienso en él». Para personas, en general, se usa {lui} o {leur}: {je lui parle}. Pero {penser à} pide la forma fuerte: {je pense à lui}, {je pense à elle}.

## en

Sustituye a {de} + cosa: {je parle de ce livre}, {j’en parle} «hablo de él». También a una cantidad: {j’ai du pain}, {j’en ai} «tengo». Con número, {en} se queda: {j’en ai deux} «tengo dos».

## Varios pronombres juntos

El orden antes del verbo es fijo:

primero {me}, {te}, {se}, {nous}, {vous}; luego {le}, {la}, {les}; luego {lui}, {leur}; luego {y}; por último {en}.

{il me le donne} «me lo da», {je le lui donne}, {il m’en donne}.

## En la orden afirmativa

El objeto directo va primero, y todo después del verbo: {donne-le-moi!} «¡dámelo!», {donne-m’en!} «¡dame de eso!».`),
  vocab: [
    V('y', 'y', 'allí; en eso'),
    V('en', 'en', 'de eso, de ello'),
    V('deux', 'deux', 'dos'),
    V('ravir', 'ravir', 'arrebatar'),
    V('pourceau', 'pourceau', 'cerdo'),
    V('quitter', 'quitter', 'dejar'),
    V('lieu', 'lieu', 'lugar'),
    V('chercher', 'chercher', 'buscar'),
    V('donner', 'donner', 'dar'),
    V('trois', 'trois', 'tres'),
  ],
  rules: [
    { n: '1', text: T('{y}: lugar o {à} + cosa. {en}: {de} + cosa o cantidad.') },
    { n: '2', text: T('{me}, {te}, {se}, {nous}, {vous} + {le}, {la}, {les} + {lui}, {leur} + {y} + {en} + verbo.') },
    { n: '3', text: T('Orden afirmativa: verbo-{le}-{moi}.') },
  ],
  notes: [
    { label: T('Dos en'), text: T('{en} también es preposición: {en France}, {en deux jours}. Si va ante un nombre, es preposición; si va ante un verbo conjugado, es pronombre.') },
  ],
  examples: [
    { text: 'vous en savez le chemin', gloss: T('Sabéis el camino hacia allí.') },
    { text: 'nous y avons cru', gloss: T('Hemos creído en él.') },
    { text: 'personne ne lui en donnait', gloss: T('Nadie le daba de ellas.') },
    { text: 'Mon Père, qui me les a données', gloss: T('Mi Padre, que me las dio.') },
  ],
  tables: [
    { caption: T('Orden antes del verbo'), head: ['1', '2', '3', '4', '5'], rows: [['me, te, se', 'le', 'lui', 'y', 'en'], ['nous, vous', 'la, les', 'leur', 'y', 'en']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Voy allí» es:'), options: [T('J’en vais'), T('J’y vais'), T('Je le vais')], answer: 1, explanation: T('El lugar adonde se va es {y}. {en} sería de donde se viene.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Des frères? J’___ ai deux.» («¿Hermanos? Tengo dos.»)'), answer: 'en', hint: T('Sustituye al nombre tras una cantidad.'), explanation: T('Con número, el nombre que se quita deja {en} antes del verbo.') },
    { kind: 'choose', prompt: T('«Él me da el libro», con dos pronombres, es:'), options: [T('Il le me donne'), T('Il me le donne'), T('Il donne me le')], answer: 1, explanation: T('{me} va antes de {le}, y los dos antes del verbo.') },
    { kind: 'match', prompt: T('Une la frase con su forma con pronombre.'), pairs: [{ a: 'Je pense à ce livre', b: 'J’y pense' }, { a: 'Je parle de ce livre', b: 'J’en parle' }, { a: 'Je lis ce livre', b: 'Je le lis' }, { a: 'Je parle à Marie', b: 'Je lui parle' }], answer: [0, 1, 2, 3], explanation: T('{à} + cosa da {y}; {de} + cosa, {en}; objeto directo, {le}; {à} + persona, {lui}.') },
  ],
};
