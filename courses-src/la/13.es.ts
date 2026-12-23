import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('La cuarta y la quinta declinación'),
  subtitle: T('fructus, manus, cornu; dies, fides'),
  section: T('Declinaciones y el verbo sum'),
  bibleRef: ['LUK.23.46', 'PSA.117.24', '1CO.13.13'],
  body: C(`Estas dos declinaciones tienen pocos nombres, pero muy usados.

## La cuarta: fructus

El nominativo y el genitivo se escriben {fructus} «fruto». Casi todos los casos tienen {u}: {fructum}, {fructui}, {fructuum}. La mayoría es masculina: {spiritus} «espíritu», {vultus} «rostro». {manus} «mano» es femenino: {manus mea}.

## Neutros de la cuarta

Son raros: {cornu} «cuerno», {genu} «rodilla». El plural termina en {-ua}: {cornua}.

## La quinta: dies

{dies} «día», genitivo {diei}. La {e} aparece en todos los casos. {res} «cosa», {fides} «fe» y {spes} «esperanza» son femeninos.

## El género de dies

{dies} suele ser masculino. En singular puede ser también femenino, sobre todo para un día señalado: {in illa die} «en aquel día».

## Domus

{domus} «casa» es femenino y mezcla la cuarta y la segunda: acusativo {domum}, ablativo {domo}, genitivo {domus}.`),
  vocab: [
    V('fructus', 'fructus', 'fruto (m., gen. fructus)'),
    V('manus', 'manus', 'mano (f., gen. manus)'),
    V('spiritus', 'spiritus', 'espíritu, soplo (m., gen. spiritus)'),
    V('cornu', 'cornu', 'cuerno (n., gen. cornus)'),
    V('domus', 'domus', 'casa (f., gen. domus)'),
    V('dies', 'dies', 'día (m. o f., gen. diei)'),
    V('res', 'res', 'cosa (f., gen. rei)'),
    V('fides', 'fides', 'fe (f., gen. fidei)'),
    V('spes', 'spes', 'esperanza (f., gen. spei)'),
    V('caritas', 'caritas', 'amor, caridad (f., gen. caritatis)'),
  ],
  rules: [
    { n: '1', text: T('Cuarta: genitivo {-us}, acusativo {-um}, ablativo {-u}.') },
    { n: '2', text: T('Quinta: genitivo {-ei}, acusativo {-em}, ablativo {-e}.') },
    { n: '3', text: T('{manus} y {domus} son femeninos, a pesar del final {-us}.') },
  ],
  notes: [
    { label: T('Un -us, tres declinaciones'), text: T('{servus} es de la segunda, {fructus} de la cuarta y {corpus} de la tercera. El genitivo los separa: {servi}, {fructus}, {corporis}.') },
  ],
  examples: [
    { text: 'Pater, in manus tuas commendo spiritum meum.', gloss: T('Padre, en tus manos encomiendo mi espíritu.') },
    { text: 'Hæc est dies quam fecit Dominus', gloss: T('Este es el día que hizo el Señor.') },
    { text: 'Nunc autem manent fides, spes, caritas', gloss: T('Ahora, pues, permanecen la fe, la esperanza y el amor.') },
  ],
  tables: [
    { caption: T('Cuarta y quinta declinación'), head: [T('Caso'), 'Sing.', 'Plur.', 'Sing. n.', 'Plur. n.', 'Sing.', 'Plur.'], rows: [[T('Nominativo'), 'fructus', 'fructus', 'cornu', 'cornua', 'dies', 'dies'], [T('Genitivo'), 'fructus', 'fructuum', 'cornus', 'cornuum', 'diei', 'dierum'], [T('Dativo'), 'fructui', 'fructibus', 'cornu', 'cornibus', 'diei', 'diebus'], [T('Acusativo'), 'fructum', 'fructus', 'cornu', 'cornua', 'diem', 'dies'], [T('Ablativo'), 'fructu', 'fructibus', 'cornu', 'cornibus', 'die', 'diebus']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Mi mano» es:'), options: [T('manus meus'), T('manus mea'), T('manus meum')], answer: 1, explanation: T('{manus} es femenino, y el adjetivo concuerda con el género, no con el sonido.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Servus in ___ est» («el siervo está en la casa»; usa {domus}).'), answer: 'domo', hint: T('Este caso sigue la segunda declinación.'), explanation: T('{in} de lugar pide ablativo, y el de {domus} es {domo}.') },
    { kind: 'choose', prompt: T('¿Cuál es el genitivo singular de {fides}?'), options: [T('fidem'), T('fidei'), T('fidis')], answer: 1, explanation: T('{fides} es de la quinta declinación, que hace el genitivo singular en {-ei}.') },
    { kind: 'match', prompt: T('Une la forma de {fructus} con su sentido.'), pairs: [{ a: 'fructum', b: T('el fruto (objeto directo)') }, { a: 'fructui', b: T('al fruto') }, { a: 'fructuum', b: T('de los frutos') }, { a: 'fructibus', b: T('a los frutos') }], answer: [0, 1, 2, 3], explanation: T('{-um} es acusativo singular, y {-uum}, con dos {u}, es genitivo plural.') },
  ],
};
