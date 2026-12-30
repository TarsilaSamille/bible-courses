import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El pronombre antes y después del verbo'),
  subtitle: T('me viu, viu-me, para vê-lo'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.1.11', 'JHN.14.6', 'JHN.14.2', 'LUK.15.20', 'LUK.15.22'],
  body: C(`Los pronombres pequeños acompañan al verbo: {me}, {te}, {se}, {o} «lo», {a} «la», {lhe} «le», {nos}, {vos} «os», {os} «los», {as} «las», {lhes} «les».

## o o lhe

{o} y {a} reciben la acción directa: {viu-o} «lo vio». {lhe} es «a él, a ella»: {disse-lhe} «le dijo». {me}, {te}, {nos}, {vos} sirven para los dos usos.

## Después del verbo

En la escritura formal el pronombre no abre la frase: {Disse-lhe Jesus} «le dijo Jesús». El guion lo une al verbo. El español hace lo contrario y dice «le dijo».

## Antes del verbo

{não}, {nunca}, {que}, {quem}, {quando} y {se} atraen el pronombre hacia delante: {não o receberam} «no lo recibieron», {quem me segue} «quien me sigue». En Brasil, el pronombre delante es lo más natural aun sin esas palabras, y el habla hasta empieza con él: {Me dá um pão} «dame un pan».

## lo y no

Tras {-r}, {-s} y {-z}, esa letra cae y {o} pasa a {lo}: {amar} + {o} da {amá-lo} «amarlo». Tras sonido nasal, pasa a {no}: {levaram-no} «lo llevaron». Este {no} no es negación.

## Dos pronombres juntos

La Biblia antigua funde dos: {vo-lo} es {vos} + {o}, «os lo»; {lho} es {lhe} + {o}, «se lo».`),
  vocab: [
    V('o', 'o', 'lo'),
    V('lhes', 'lhe', 'les'),
    V('comigo', 'comigo', 'conmigo'),
    V('contigo', 'contigo', 'contigo'),
    V('consigo', 'consigo', 'consigo'),
    V('conosco', 'conosco', 'con nosotros'),
    V('beijou', 'beijar', 'besó'),
    V('ninguém', 'ninguém', 'nadie'),
    V('nunca', 'nunca', 'nunca'),
    V('levar', 'levar', 'llevar'),
  ],
  rules: [
    { n: '1', text: T('{o}, {a} para el objeto directo; {lhe} para «a él, a ella».') },
    { n: '2', text: T('En la escritura formal, la frase no empieza con pronombre pequeño.') },
    { n: '3', text: T('Palabra negativa, {que}, {quem}, {quando}, {se}: pronombre antes.') },
  ],
  notes: [
    { label: T('Vesti-lho'), text: T('En Lucas 15.22 el padre dice {vesti-lho}: {vesti} es orden a {vós}, y {lho} es «se lo». En portugués actual: {vistam nele} «pónganselo».') },
  ],
  examples: [
    { text: 'os seus não o receberam', gloss: T('Los suyos no lo recibieron.') },
    { text: 'Disse-lhe Jesus: Eu sou o caminho', gloss: T('Le dijo Jesús: Yo soy el camino.') },
    { text: 'eu vo-lo teria dito', gloss: T('Yo os lo habría dicho.') },
    { text: 'e, correndo, lançou-se-lhe ao pescoço, e o beijou', gloss: T('Y, corriendo, se echó a su cuello y lo besó.') },
  ],
  tables: [
    { caption: T('Los pronombres pequeños'), head: [T('Persona'), T('Objeto directo'), T('«A alguien»'), T('Con «con»')], rows: [['eu', 'me', 'me', 'comigo'], ['tu', 'te', 'te', 'contigo'], ['ele, ela', 'o, a', 'lhe', 'com ele, com ela'], ['nós', 'nos', 'nos', 'conosco'], ['vós', 'vos', 'vos', 'convosco'], ['eles, elas', 'os, as', 'lhes', 'com eles, com elas']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase sigue la escritura formal?'), options: [T('Ele não viu-o.'), T('Ele não o viu.'), T('O viu ele não.')], answer: 1, explanation: T('{não} atrae el pronombre delante del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {a Pedro} por un pronombre: «Jesus disse a Pedro» pasa a «Jesus ___ disse».'), answer: 'lhe', hint: T('Es «a él».'), explanation: T('{a Pedro} responde a «¿a quién?», y por eso es {lhe}.') },
    { kind: 'choose', prompt: T('{amar} + {o} da:'), options: [T('amar-o'), T('amá-lo'), T('amá-no')], answer: 1, explanation: T('La {-r} cae y {o} pasa a {lo}. El acento guarda la fuerza de la vocal.') },
    { kind: 'match', prompt: T('Une el pronombre con su sentido.'), pairs: [{ a: 'conosco', b: T('con nosotros') }, { a: 'lhes', b: T('a ellos') }, { a: 'vo-lo', b: T('eso a vosotros') }, { a: 'lho', b: T('eso a él') }], answer: [0, 1, 2, 3], explanation: T('Los dos últimos juntan dos pronombres en una palabra.') },
  ],
};
