import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Plurales irregulares y el ’s'),
  subtitle: T('man, men; child, children; the man\'s son'),
  section: T('El nombre y el artículo'),
  bibleRef: ['MRK.10.14', 'PSA.119.105', 'JHN.21.16'],
  body: C(`Algunos nombres muy antiguos no forman el plural con {-s}.

## Cambia la vocal

{man}, {men} «hombres»; {woman}, {women} «mujeres»; {foot}, {feet} «pies»; {tooth}, {teeth} «dientes». El resto de la palabra queda igual. En {women}, la primera vocal suena como «i» breve.

## Final -en

{child}, {children} «hijos, niños»; {ox}, {oxen} «bueyes».

## No cambia

{sheep} «oveja, ovejas», {fish} «pez, peces», {series} «serie, series». El verbo muestra el número: {the sheep is here}, {the sheep are here}.

## De f a ves

{loaf}, {loaves}; {life}, {lives} «vidas»; {wife}, {wives} «esposas»; {leaf}, {leaves} «hojas». No todos cambian: {belief}, {beliefs} «creencias».

## La posesión con ’s

Para decir de quién es algo, se pone {'s} después del dueño: {the man's son} «el hijo del hombre». El dueño va antes, y la cosa pierde el {the}.

Si el plural ya termina en {s}, basta el apóstrofo: {the brothers' house} «la casa de los hermanos». Si no termina en {s}, vuelve {'s}: {the children's bread} «el pan de los hijos».`),
  vocab: [
    V('men', 'man', 'hombres'),
    V('women', 'woman', 'mujeres'),
    V('children', 'child', 'niños, hijos'),
    V('feet', 'foot', 'pies'),
    V('teeth', 'tooth', 'dientes'),
    V('sheep', 'sheep', 'oveja, ovejas'),
    V('fish', 'fish', 'pez, peces'),
    V('wife', 'wife', 'esposa'),
    V('leaf', 'leaf', 'hoja'),
    V('lamp', 'lamp', 'lámpara'),
    V('feed', 'feed', 'alimentar, apacentar'),
  ],
  rules: [
    { n: '1', text: T('{man, men}; {foot, feet}; {tooth, teeth}: cambia la vocal.') },
    { n: '2', text: T('{child, children}; {sheep, sheep}; {wife, wives}: aprende el par.') },
    { n: '3', text: T('Dueño + {\'s} + cosa; plural en {s}, solo el apóstrofo.') },
  ],
  notes: [
    { label: T('fishes y brethren'), text: T('La KJV trae {two fishes}; hoy, al contar peces, lo común es {two fish}. {brethren} es un plural antiguo de {brother}: hoy {brothers} «hermanos».') },
  ],
  examples: [
    { text: 'Suffer the little children to come unto me', gloss: T('Dejad que los niños vengan a mí.') },
    { text: 'Thy word is a lamp unto my feet, and a light unto my path', gloss: T('Tu palabra es lámpara para mis pies y luz para mi camino.') },
    { text: 'Feed my sheep', gloss: T('Apacienta mis ovejas.') },
    { text: 'The woman\'s sons are here.', gloss: T('Los hijos de la mujer están aquí.') },
  ],
  tables: [
    { caption: T('Plurales irregulares'), head: ['Singular', 'Plural', T('Sentido')], rows: [['man', 'men', T('hombre')], ['woman', 'women', T('mujer')], ['foot', 'feet', T('pie')], ['child', 'children', T('niño')], ['wife', 'wives', T('esposa')], ['sheep', 'sheep', T('oveja')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué plural es correcto?'), options: [T('two children'), T('two childs'), T('two childrens')], answer: 0, explanation: T('{children} ya es plural y no recibe otra {-s}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {foot} en plural: «He washed their ___» («Él les lavó los pies»).'), answer: 'feet', hint: T('Cambia la vocal, sin -s.'), explanation: T('En {foot} el plural cambia {oo} por {ee}, como en {tooth}, {teeth}.') },
    { kind: 'choose', prompt: T('«La casa de los hermanos» (varios) es:'), options: [T('the brothers\' house'), T('the brother\'s house'), T('the house\'s brothers')], answer: 0, explanation: T('El plural {brothers} ya termina en {s} y recibe solo el apóstrofo. Con {\'s} sería un solo hermano.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'woman', b: 'women' }, { a: 'life', b: 'lives' }, { a: 'tooth', b: 'teeth' }, { a: 'ox', b: 'oxen' }], answer: [0, 1, 2, 3], explanation: T('Cada uno sigue un grupo: vocal que cambia, {f} que pasa a {v}, y final {-en}.') },
  ],
};
