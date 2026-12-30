import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura: la tempestad en Marcos 4.37-41'),
  subtitle: T('houve grande bonança'),
  section: T('El sentido y las oraciones subordinadas'),
  bibleRef: ['MRK.4.37-41'],
  body: C(`Para analizar un pasaje largo, cuenta los verbos, separa las oraciones y clasifícalas una por una.

## Versículo 37

Hay tres oraciones. {levantou-se grande temporal de vento} «se levantó un gran temporal de viento»: el sujeto va después del verbo. {e subiam as ondas por cima do barco} «y subían las olas por encima de la barca» es coordinada aditiva. {de maneira que já se enchia de água} «de manera que ya se llenaba de agua» es adverbial consecutiva.

## Versículo 38

{estava … dormindo} «estaba durmiendo» es perífrasis verbal: una oración. {dizendo-lhe} «diciéndole» no lleva conector y tiene el verbo en gerundio: es una oración reducida. En {não te importa que pereçamos?} «¿no te importa que perezcamos?», {que pereçamos} es subjetiva.

## Versículo 39

{repreendeu o vento} «reprendió al viento» tiene objeto directo; {disse ao mar} «dijo al mar» tiene objeto indirecto. {Cala-te, aquieta-te} «calla, aquiétate» son dos órdenes coordinadas. {houve grande bonança} «hubo gran bonanza» no tiene sujeto: {haver} significa existir.

## Versículos 40 y 41

{Por que sois tão tímidos?} «¿Por qué sois tan miedosos?»: {tímidos} es predicativo, y el sujeto oculto es {vós}. En {o vento e o mar lhe obedecem} «el viento y el mar le obedecen», el sujeto es compuesto, y {lhe} es objeto indirecto.`),
  vocab: [
    V('temporal', 'temporal', 'temporal'),
    V('vento', 'vento', 'viento'),
    V('ondas', 'onda', 'olas'),
    V('popa', 'popa', 'popa'),
    V('almofada', 'almofada', 'almohada, cojín'),
    V('repreendeu', 'repreender', 'reprendió'),
    V('bonança', 'bonança', 'bonanza'),
    V('tímidos', 'tímido', 'miedosos'),
    V('mar', 'mar', 'mar'),
  ],
  rules: [
    { n: '1', text: T('Primero cuenta los verbos; la perífrasis verbal cuenta como uno.') },
    { n: '2', text: T('Oración reducida: sin conjunción ni pronombre relativo, con infinitivo, gerundio o participio.') },
    { n: '3', text: T('Clasifica cada oración por la relación que tiene con las otras.') },
  ],
  notes: [
    { label: T('Desarrollar la reducida'), text: T('Para hallar el valor de una reducida, pon un conector. {despertando, repreendeu o vento} «despertando, reprendió al viento» pasa a {quando despertou, repreendeu o vento} «cuando despertó, reprendió al viento»: el valor es de tiempo.') },
  ],
  examples: [
    { text: 'de maneira que já se enchia de água', gloss: T('De manera que ya se llenaba de agua. Consecutiva: el resultado de las olas sobre la barca.') },
    { text: 'repreendeu o vento e disse ao mar: Cala-te, aquieta-te', gloss: T('Reprendió al viento y dijo al mar: Calla, aquiétate. Cuatro verbos, cuatro oraciones: «repreendeu», «disse», «cala-te», «aquieta-te».') },
    { text: 'e houve grande bonança', gloss: T('Y hubo gran bonanza. Coordinada aditiva sin sujeto; «grande bonança» es objeto directo.') },
  ],
  tables: [
    { caption: T('Marcos 4 en oraciones'), head: [T('Oración'), T('Clasificación')], rows: [['e subiam as ondas', T('coordinada aditiva')], ['de maneira que já se enchia de água', T('adverbial consecutiva')], ['dizendo-lhe', T('reducida de gerundio')], ['que pereçamos', T('sustantiva subjetiva')], ['e houve grande bonança', T('coordinada aditiva, sin sujeto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el sujeto de {houve grande bonança}?'), options: [T('grande bonança'), T('no hay sujeto'), T('oculto: él')], answer: 1, explanation: T('{houve} significa existió y es impersonal. {grande bonança} es objeto directo.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {o vento} por un pronombre: {repreendeu o vento}, «repreendeu-___» («lo reprendió»).'), answer: 'o', hint: T('Objeto directo, masculino, singular.'), explanation: T('{repreender} es transitivo directo; {lhe} serviría para {disse ao mar}.') },
    { kind: 'choose', prompt: T('¿Cuántas oraciones hay en {repreendeu o vento e disse ao mar}?'), options: [T('una sola'), T('dos, coordinadas'), T('dos, una de ellas adjetiva')], answer: 1, explanation: T('Hay dos verbos, {repreendeu} y {disse}, unidos por {e}.') },
    { kind: 'match', prompt: T('Une la oración con su clasificación.'), pairs: [{ a: 'de maneira que já se enchia de água', b: T('adverbial consecutiva') }, { a: 'que pereçamos', b: T('sustantiva subjetiva') }, { a: 'dizendo-lhe', b: T('reducida de gerundio') }, { a: 'e disse ao mar', b: T('coordinada aditiva') }], answer: [0, 1, 2, 3], explanation: T('Mira el conector; si no lo hay, mira la forma del verbo.') },
  ],
};
