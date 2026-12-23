import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Prefijos que cambian el sentido'),
  subtitle: T('писать: описать, подписать, переписать'),
  section: T('El verbo: prefijos y formas derivadas'),
  bibleRef: ['JHN.19.22', 'JHN.5.24', 'MAT.13.3'],
  body: C(`Un prefijo puede dar simplemente el par perfectivo, como en {написать}. Muchas veces hace más: crea un verbo de sentido nuevo.

## La familia de {писать}

{описать} es «describir», {подписать} es «firmar», {записать} es «anotar», {переписать} es «copiar, reescribir». Todos son perfectivos.

## El nuevo imperfectivo

Un verbo de sentido nuevo necesita su propio par. Suele venir de un sufijo, como {-ыва-}: {описать}, {описывать}; {подписать}, {подписывать}; {переписать}, {переписывать}.

## Lo que sugieren los prefijos

{вы-} hacia fuera: {выйти} «salir». {в-} hacia dentro: {войти} «entrar». {пере-} hacia el otro lado, o de nuevo: {перейти} «cruzar, pasar». {до-} hasta el final: {дойти} «llegar hasta». {от-} hacia lejos: {отойти} «apartarse». {воз-} o {вос-} hacia arriba: {воскреснуть} «resucitar».

Son pistas, no reglas fijas: el sentido exacto se confirma en el diccionario. Aun así, ayudan a adivinar un verbo nuevo en la lectura.`),
  vocab: [
    V('описать', 'описать', 'describir'),
    V('подписать', 'подписать', 'firmar'),
    V('записать', 'записать', 'anotar'),
    V('переписать', 'переписать', 'copiar, reescribir'),
    V('перейти', 'перейти', 'cruzar, pasar'),
    V('дойти', 'дойти', 'llegar hasta'),
    V('отойти', 'отойти', 'apartarse'),
    V('сеятель', 'сеятель', 'sembrador'),
    V('сеять', 'сеять', 'sembrar'),
  ],
  rules: [
    { n: '1', text: T('Prefijo en un verbo simple: por lo general, verbo perfectivo.') },
    { n: '2', text: T('Sentido nuevo, par nuevo: {описать}, {описывать}.') },
    { n: '3', text: T('{в-} dentro, {вы-} fuera, {пере-} a través, {от-} lejos.') },
  ],
  notes: [
    { label: T('La familia de {идти}'), text: T('Aquí el par imperfectivo no usa {-ыва-}, sino {-ходить}: {войти}, {входить}; {перейти}, {переходить}.') },
  ],
  examples: [
    { text: 'что я написал, то написал', translit: 'chto ya napisal, to napisal', gloss: T('Lo que he escrito, he escrito.') },
    { text: 'перешел от смерти в жизнь', translit: 'pereshel ot smerti v zhizn’', gloss: T('Ha pasado de la muerte a la vida.') },
    { text: 'вот, вышел сеятель сеять', translit: 'vot, vɨshel seyatel’ seyat’', gloss: T('He aquí, el sembrador salió a sembrar.') },
  ],
  tables: [
    { caption: T('La familia de писать'), head: [T('Perfectivo'), T('Imperfectivo'), T('Sentido')], rows: [['написать', 'писать', T('escribir')], ['описать', 'описывать', T('describir')], ['подписать', 'подписывать', T('firmar')], ['записать', 'записывать', T('anotar')], ['переписать', 'переписывать', T('copiar, reescribir')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{описывать} es:'), options: [T('el perfectivo de {писать}'), T('el pasado de {описать}'), T('el imperfectivo de {описать}')], answer: 2, explanation: T('El sufijo {-ыва-} forma el par imperfectivo de un verbo con prefijo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el perfectivo «firmar»: «Он хочет ___ письмо» («Él quiere firmar la carta»).'), answer: 'подписать', hint: T('Infinitivo de la familia de {писать}.'), explanation: T('{под-} es «debajo»: quien firma escribe abajo.') },
    { kind: 'choose', prompt: T('En {перейти}, el prefijo sugiere:'), options: [T('salir de dentro'), T('subir'), T('pasar al otro lado')], answer: 2, explanation: T('{пере-} indica travesía. La salida es {вы-}.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'описать', b: T('describir') }, { a: 'записать', b: T('anotar') }, { a: 'переписать', b: T('copiar') }, { a: 'подписать', b: T('firmar') }], answer: [0, 1, 2, 3], explanation: T('La raíz es la misma; el prefijo trae el sentido nuevo.') },
  ],
};
