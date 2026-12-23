import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Verbos irregulares de cada día'),
  subtitle: T('voy, tengo, vengo, hago, digo, doy'),
  section: T('Los verbos'),
  bibleRef: ['JHN.14.2', 'MAT.5.6', 'JHN.10.28'],
  body: C(`Los verbos más usados son también los más irregulares. Casi todos se apartan de la regla en la forma de «yo».

## «Yo» en -go

{tengo}, {vengo}, {hago}, {digo}, {pongo}, {salgo}, {oigo}. Vienen de tener, venir, hacer, decir, poner, salir y oír.

## «Yo» en -oy

{soy}, {estoy}, {voy}, {doy}.

## Otros

{sé}, de {saber}; {veo}, de {ver}. Los terminados en {-cer} suelen hacer {-zco}: {conozco}.

## Tener y deber

{tener} indica posesión, edad y sensaciones: {tengo hambre}, {tengo sed}. Con {que} e infinitivo indica obligación: {tengo que orar} quiere decir «debo orar».

## Ir a

{ir} + {a} + infinitivo habla de lo que está a punto de ocurrir: {voy a preparar}. La {a} es obligatoria, aunque en la lengua hablada casi se pierda junto a otra {a}.

## La existencia

Para decir que algo existe se usa {hay}, igual en singular y en plural: {hay luz}, {hay muchas moradas}.`),
  vocab: [
    V('ir', 'ir', 'moverse hacia un lugar'),
    V('tener', 'tener', 'poseer'),
    V('venir', 'venir', 'acercarse a quien habla'),
    V('hacer', 'hacer', 'realizar, producir'),
    V('decir', 'decir', 'expresar con palabras'),
    V('dar', 'dar', 'entregar'),
    V('saber', 'saber', 'tener conocimiento de algo'),
    V('conocer', 'conocer', 'tener trato con alguien o noticia de algo'),
    V('hambre', 'hambre', 'ganas de comer'),
    V('sed', 'sed', 'ganas de beber'),
  ],
  rules: [
    { n: '1', text: T('En «yo»: {tengo}, {vengo}, {hago}, {digo}; {voy}, {doy}.') },
    { n: '2', text: T('{ir a} + infinitivo: lo que está por ocurrir.') },
    { n: '3', text: T('{hay} sirve para el singular y el plural.') },
  ],
  notes: [
    { label: T('saber y conocer'), text: T('{saber} es tener la información: {sé dónde está}. {conocer} es tener trato con alguien o algo: {conozco al pastor}.') },
  ],
  examples: [
    { text: 'voy, pues, a preparar lugar para vosotros', gloss: T('Me marcho y les dejaré listo un sitio.') },
    { text: 'y yo les doy vida eterna', gloss: T('Conmigo vivirán para siempre.') },
    { text: 'los que tienen hambre y sed de justicia', gloss: T('quienes desean con fuerza lo justo') },
  ],
  tables: [
    { caption: T('Presente de cinco irregulares'), head: [T('Persona'), 'ir', 'tener', 'venir', 'hacer', 'decir'], rows: [['yo', 'voy', 'tengo', 'vengo', 'hago', 'digo'], ['tú', 'vas', 'tienes', 'vienes', 'haces', 'dices'], ['él, ella, usted', 'va', 'tiene', 'viene', 'hace', 'dice'], ['nosotros', 'vamos', 'tenemos', 'venimos', 'hacemos', 'decimos'], ['vosotros', 'vais', 'tenéis', 'venís', 'hacéis', 'decís'], ['ellos, ustedes', 'van', 'tienen', 'vienen', 'hacen', 'dicen']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la forma de {yo} de {dar}?'), options: [T('doy'), T('do'), T('dao')], answer: 0, explanation: T('{dar} hace «yo» en {-oy}, como {voy}, {soy} y {estoy}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Yo ___ la verdad» ({decir}, presente).'), answer: 'digo', hint: T('Es uno de los verbos con {-go} en «yo».'), explanation: T('{decir} cambia la vocal y gana {-g-}: {digo}.') },
    { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Voy a orar'), T('Voy orar'), T('Va a oro')], answer: 0, explanation: T('Entre {ir} y el infinitivo entra {a}.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'vengo', b: 'venir' }, { a: 'va', b: 'ir' }, { a: 'hace', b: 'hacer' }, { a: 'sé', b: 'saber' }], answer: [0, 1, 2, 3], explanation: T('{va} no se parece a {ir}, y {sé} pierde casi todo el verbo. Son formas para aprender de memoria.') },
  ],
};
