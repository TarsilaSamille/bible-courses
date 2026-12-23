import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('La pregunta dentro de la frase'),
  subtitle: T('nescio quid faciat; interrogavit quid hæc essent'),
  section: T('Pronombres y frases unidas'),
  bibleRef: ['JHN.15.15', 'LUK.15.26', 'JHN.12.35', 'JHN.14.5'],
  body: C(`«¿Quién es él?» es una pregunta directa. «No sé quién es» guarda la misma pregunta dentro de otra frase: es la pregunta indirecta.

## El modo

En el latín clásico, el verbo de la pregunta indirecta va en subjuntivo: {Quis est?} «¿quién es?», pero {nescio quis sit} «no sé quién es». En español el verbo sigue en indicativo.

## Las palabras que preguntan

{quis} «quién», {quid} «qué», {ubi} «dónde», {quo} «adónde», {unde} «de dónde», {quando} «cuándo», {quomodo} «cómo», {quare} «por qué». {num} y {an} pueden ser «si»: {nescio an veniat} «no sé si viene».

## La elección del tiempo

Depende del verbo principal. Con presente o futuro: {scio quid faciat} «sé qué hace», {scio quid fecerit} «sé qué hizo». Con pasado: {sciebam quid faceret} «sabía qué hacía», {sciebam quid fecisset} «sabía qué había hecho».

## La regla en una línea

Mismo tiempo: presente o imperfecto. Antes: perfecto o pluscuamperfecto.`),
  vocab: [
    V('nescio', 'nescio', 'no saber (inf. nescire)'),
    V('interrogo', 'interrogo', 'preguntar (inf. interrogare)'),
    V('quid', 'quis', 'qué'),
    V('quando', 'quando', 'cuándo'),
    V('quomodo', 'quomodo', 'cómo'),
    V('an', 'an', 'si, o'),
    V('qualis', 'qualis', 'de qué clase, cuál'),
    V('ambulo', 'ambulo', 'andar (inf. ambulare)'),
    V('amicus', 'amicus', 'amigo (m.)'),
  ],
  rules: [
    { n: '1', text: T('Pregunta indirecta clásica: verbo en subjuntivo.') },
    { n: '2', text: T('Principal en presente: {faciat}, {fecerit}.') },
    { n: '3', text: T('Principal en pasado: {faceret}, {fecisset}.') },
  ],
  notes: [
    { label: T('La Vulgata alterna'), text: T('En Juan 12:35 está {nescit quo vadat}, con subjuntivo. En Juan 14:5 está {nescimus quo vadis}, con indicativo. Los dos usos aparecen en la Biblia latina, con el mismo sentido.') },
  ],
  examples: [
    { text: 'servus nescit quid faciat dominus ejus', gloss: T('El siervo no sabe qué hace su señor.') },
    { text: 'et interrogavit quid hæc essent', gloss: T('Y preguntó qué era aquello.') },
    { text: 'et qui ambulat in tenebris, nescit quo vadat', gloss: T('Y el que anda en tinieblas no sabe adónde va.') },
    { text: 'Domine, nescimus quo vadis', gloss: T('Señor, no sabemos adónde vas.') },
  ],
  tables: [
    { caption: T('La secuencia de los tiempos'), head: [T('Verbo principal'), T('Mismo tiempo'), T('Antes')], rows: [[T('scio (presente)'), 'quid faciat', 'quid fecerit'], [T('sciam (futuro)'), 'quid faciat', 'quid fecerit'], [T('sciebam (imperfecto)'), 'quid faceret', 'quid fecisset'], [T('interrogavi (perfecto)'), 'quid faceret', 'quid fecisset']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa al modo clásico: {Interrogavit quid Petrus …} («preguntó qué hacía Pedro»).'), options: [T('faciat'), T('fecerit'), T('faceret')], answer: 2, explanation: T('El verbo principal está en pasado y las acciones son simultáneas, lo que pide el imperfecto de subjuntivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa al modo clásico: «Nescio quis ___» («no sé quién es»; usa {sum}).'), answer: 'sit', hint: T('Subjuntivo presente, tercera persona.'), explanation: T('{nescio} es presente y la pregunta habla del mismo momento: subjuntivo presente.') },
    { kind: 'choose', prompt: T('{Scio quid feceris} es:'), options: [T('sé qué haces'), T('sabía qué hacías'), T('sé qué hiciste')], answer: 2, explanation: T('{feceris} es perfecto de subjuntivo: la acción fue anterior a {scio}.') },
    { kind: 'match', prompt: T('Une la palabra que pregunta con su sentido.'), pairs: [{ a: 'quis', b: T('quién') }, { a: 'quando', b: T('cuándo') }, { a: 'quomodo', b: T('cómo') }, { a: 'quare', b: T('por qué') }], answer: [0, 1, 2, 3], explanation: T('Las mismas palabras sirven a la pregunta directa y a la indirecta.') },
  ],
};
