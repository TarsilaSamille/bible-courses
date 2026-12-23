import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Verbos en -ся'),
  subtitle: T('молиться, бояться, родиться'),
  section: T('El verbo: prefijos y formas derivadas'),
  bibleRef: ['1TH.5.16-17', 'LUK.2.11', 'MAT.6.9'],
  body: C(`Muchos verbos rusos llevan al final la partícula {-ся}. Nació de una forma antigua de «a sí mismo».

## La forma

{-ся} va después de todos los demás finales. Tras consonante es {-ся}; tras vocal es {-сь}: {он молится} «él ora», {я молюсь} «yo oro», {он родился} «él nació», {она родилась} «ella nació».

## Los sentidos

Acción sobre uno mismo: {мыться} «lavarse». Acción recíproca: {встречаться} «encontrarse». Cambio que ocurre o acción sufrida: {открыть} «abrir», {открыться} «abrirse, ser abierto».

Algunos verbos solo existen con {-ся}: {бояться} «temer», {надеяться} «tener esperanza», {смеяться} «reír».

## Sin objeto directo

Un verbo en {-ся} en general no tiene objeto en acusativo. El complemento va en otro caso o con preposición: {бояться зла}, con genitivo; {молиться Богу} «orar a Dios», con dativo; {надеяться на Бога} «confiar en Dios», donde {на} pide acusativo.`),
  vocab: [
    V('молиться', 'молиться', 'orar'),
    V('радоваться', 'радоваться', 'alegrarse'),
    V('родиться', 'родиться', 'nacer'),
    V('надеяться', 'надеяться', 'tener esperanza, confiar'),
    V('открыться', 'открыться', 'abrirse'),
    V('святиться', 'святиться', 'ser santificado'),
    V('спаситель', 'спаситель', 'salvador'),
    V('город', 'город', 'ciudad'),
    V('ныне', 'ныне', 'hoy, ahora (antiguo)'),
    V('всегда', 'всегда', 'siempre'),
  ],
  rules: [
    { n: '1', text: T('{-ся} tras consonante, {-сь} tras vocal; los participios conservan {-ся} en todas las formas.') },
    { n: '2', text: T('Los finales del verbo quedan antes de {-ся}.') },
    { n: '3', text: T('{молиться} pide dativo, {бояться} pide genitivo.') },
  ],
  notes: [
    { label: T('El sonido de {-тся}'), text: T('{молится} «él ora» y {молиться} «orar» difieren solo en la {ь} y en el acento: {мо́лится}, {моли́ться}. En los dos el final suena «tsa», con ts larga.') },
  ],
  examples: [
    { text: 'Всегда радуйтесь. Непрестанно молитесь.', translit: 'Vsegda raduytes’. Neprestanno molites’.', gloss: T('Estad siempre alegres. Orad sin cesar.') },
    { text: 'ныне родился вам в городе Давидовом Спаситель', translit: 'nɨne rodilsya vam v gorode Davidovom Spasitel’', gloss: T('Hoy os ha nacido en la ciudad de David un Salvador.') },
    { text: 'да святится имя Твое', translit: 'da svyatitsya imya Tvoye', gloss: T('Santificado sea tu nombre.') },
  ],
  tables: [
    { caption: T('молиться y бояться en presente'), head: [T('Persona'), 'молиться', 'бояться'], rows: [['я', 'молюсь', 'боюсь'], ['ты', 'молишься', 'боишься'], ['он, она', 'молится', 'боится'], ['мы', 'молимся', 'боимся'], ['вы', 'молитесь', 'боитесь'], ['они', 'молятся', 'боятся']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Yo oro» es:'), options: [T('я молюся'), T('я молюсь'), T('я молится')], answer: 1, explanation: T('{молю} termina en vocal, por eso {-сь}. {молится} es «él ora».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {родиться} en pasado: «Она ___ в городе» («Ella nació en la ciudad»).'), answer: 'родилась', hint: T('Femenino, y el final es una vocal.'), explanation: T('Pasado femenino {-ла} más {-сь} tras vocal.') },
    { kind: 'choose', prompt: T('¿Qué complemento es correcto?'), options: [T('молиться Бога'), T('молиться Богу'), T('молиться Богом')], answer: 1, explanation: T('{молиться} pide el dativo, aquel a quien se ora.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'бояться', b: T('temer') }, { a: 'радоваться', b: T('alegrarse') }, { a: 'надеяться', b: T('tener esperanza') }, { a: 'родиться', b: T('nacer') }], answer: [0, 1, 2, 3], explanation: T('Todos llevan {-ся}, aunque la traducción no tenga «se».') },
  ],
};
