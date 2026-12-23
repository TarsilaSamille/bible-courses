import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Las preposiciones'),
  subtitle: T('à, de, en, dans, sur, chez, pour'),
  section: T('Las preposiciones'),
  bibleRef: ['JHN.1.14', 'ROM.8.31', 'PSA.23.5', 'LUK.2.11'],
  body: C(`Las preposiciones unen palabras y muestran lugar, tiempo, fin o compañía. {à} y {de} ya las conoces; aquí están las otras más usadas.

## Lugar

{dans} «dentro de, en»: {dans la vallée} «en el valle». {sur} «sobre», {sous} «debajo de», {devant} «delante de», {derrière} «detrás de», {entre} «entre dos», {parmi} «entre varios», {vers} «hacia».

{chez} + persona es «en casa de»: {chez Pierre}, {chez moi} «en mi casa».

## Ciudades y países

Ciudad: {à Jérusalem}. País femenino: {en France}. País masculino: {au Brésil}. La misma palabra vale para «estar en» e «ir a».

## Tiempo

{dans deux jours} es «dentro de dos días». {en deux jours} es el tiempo empleado: «en dos días». {avant} «antes de», {après} «después de», {pendant} «durante».

## Fin, compañía, falta

{pour} «para, por», {avec} «con», {sans} «sin», {contre} «contra». {pour} y {sans} aceptan infinitivo: {pour vivre} «para vivir», {sans parler} «sin hablar».`),
  vocab: [
    V('dans', 'dans', 'en, dentro de'),
    V('sur', 'sur', 'sobre, encima de'),
    V('sous', 'sous', 'debajo de'),
    V('devant', 'devant', 'delante de'),
    V('derrière', 'derrière', 'detrás de'),
    V('parmi', 'parmi', 'entre (varios)'),
    V('chez', 'chez', 'en casa de'),
    V('vers', 'vers', 'hacia'),
    V('pour', 'pour', 'para, por'),
    V('contre', 'contre', 'contra'),
    V('ville', 'ville', 'ciudad'),
    V('vallée', 'vallée', 'valle'),
  ],
  rules: [
    { n: '1', text: T('Ciudad: {à}. País femenino: {en}. País masculino: {au}.') },
    { n: '2', text: T('{chez} va con personas, no con lugares.') },
    { n: '3', text: T('{dans} + tiempo: dentro de. {en} + tiempo: duración.') },
  ],
  notes: [
    { label: T('Países con vocal'), text: T('Un país masculino que empieza con vocal también usa {en}: {en Israël}. Un país en plural usa {aux}: {aux États-Unis} «en Estados Unidos».') },
  ],
  examples: [
    { text: 'elle a habité parmi nous', gloss: T('Ella habitó entre nosotros.') },
    { text: 'Si Dieu est pour nous, qui sera contre nous?', gloss: T('Si Dios está por nosotros, ¿quién estará contra nosotros?') },
    { text: 'Tu dresses devant moi une table', gloss: T('Preparas delante de mí una mesa.') },
    { text: 'dans la ville de David, il vous est né un Sauveur', gloss: T('En la ciudad de David os ha nacido un Salvador.') },
  ],
  tables: [
    { caption: T('Lugar'), head: [T('Preposición'), T('Sentido'), T('Ejemplo')], rows: [['dans', T('dentro de'), 'dans la maison'], ['sur', T('sobre'), 'sur la table'], ['sous', T('debajo de'), 'sous l’arbre'], ['devant', T('delante de'), 'devant la porte'], ['derrière', T('detrás de'), 'derrière la maison'], ['chez', T('en casa de'), 'chez mon père']] },
  ],
  exercise: { kind: 'choose', prompt: T('«En casa de Pedro» es:'), options: [T('dans Pierre'), T('en Pierre'), T('chez Pierre')], answer: 2, explanation: T('{chez} ya contiene la idea de casa y va con el nombre de la persona.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Il va ___ France» («él va a Francia»; {France} es femenino).'), answer: 'en', hint: T('Con {Brésil}, masculino, sería {au}.'), explanation: T('Un país femenino lleva {en}, sin artículo, tanto para ir como para estar.') },
    { kind: 'choose', prompt: T('«Él vendrá dentro de dos días» es:'), options: [T('Il viendra en deux jours'), T('Il viendra pendant deux jours'), T('Il viendra dans deux jours')], answer: 2, explanation: T('{dans} + tiempo apunta al futuro a partir de ahora.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'sur', b: 'sous' }, { a: 'devant', b: 'derrière' }, { a: 'avec', b: 'sans' }, { a: 'pour', b: 'contre' }], answer: [0, 1, 2, 3], explanation: T('{sur} y {sous} oponen arriba y abajo; {devant} y {derrière}, delante y detrás.') },
  ],
};
