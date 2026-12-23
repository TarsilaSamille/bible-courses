import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Oraciones adverbiales: lectura de Juan 3.16'),
  subtitle: T('de tal maneira que deu, para que tenha'),
  section: T('El sentido y las oraciones subordinadas'),
  bibleRef: ['JHN.3.16', 'PSA.23.4', 'MAT.6.6'],
  body: C(`La oración adverbial hace el papel de un adjunto adverbial: da la circunstancia en que ocurre lo que dice la principal.

## El conector muestra el valor

{porque} «porque» indica causa; {se} «si», condición; {quando} «cuando», tiempo; {para que} «para que», finalidad; {ainda que} «aunque», concesión, es decir, un obstáculo que no impide. {tal… que} «tal… que» y {tanto… que} «tanto… que» indican consecuencia.

## Juan 3.16

La oración principal es {Deus amou o mundo de tal maneira} «Dios amó al mundo de tal manera». El {porque} del comienzo la une con lo anterior.

{que deu o seu Filho unigênito} «que dio a su Hijo unigénito» es consecutiva: {de tal maneira} anuncia el resultado.

{para que todo aquele … não pereça} «para que todo aquel … no perezca» es final: dice con qué propósito.

{que nele crê} «que en él cree» queda dentro de la anterior. Es adjetiva restrictiva y se refiere a {todo aquele}.

{mas tenha a vida eterna} «sino que tenga la vida eterna» se coordina con {não pereça} y tiene el mismo valor final. Por eso los dos verbos están en subjuntivo.`),
  vocab: [
    V('causa', 'causa', 'causa'),
    V('condição', 'condição', 'condición'),
    V('finalidade', 'finalidade', 'finalidad'),
    V('concessão', 'concessão', 'concesión'),
    V('maneira', 'maneira', 'manera'),
    V('unigênito', 'unigênito', 'unigénito'),
    V('pereça', 'perecer', 'perezca'),
    V('eterna', 'eterno', 'eterna'),
    V('aposento', 'aposento', 'aposento'),
  ],
  rules: [
    { n: '1', text: T('Pregunta qué circunstancia da la oración a la principal; luego comprueba el conector.') },
    { n: '2', text: T('{para que} y {ainda que} piden subjuntivo.') },
    { n: '3', text: T('{tal} o {tanto} en la principal anuncia una consecutiva con {que}.') },
  ],
  notes: [
    { label: T('{porque}: ¿causa o explicación?'), text: T('Si dice el motivo del hecho, es causal: {chorou porque perdeu o filho} «lloró porque perdió a su hijo». Si justifica una orden o una opinión, es explicativa, coordinada: {vem, porque te chamam} «ven, porque te llaman». Hay casos en que las dos lecturas son posibles.') },
  ],
  examples: [
    { text: 'Deus amou o mundo de tal maneira que deu o seu Filho unigênito', gloss: T('Dios amó al mundo de tal manera que dio a su Hijo unigénito. Oración principal y consecutiva: «de tal maneira… que».') },
    { text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria', gloss: T('Aunque anduviera por el valle de la sombra de la muerte, no temería. Concesiva: el valle existe, pero no trae miedo.') },
    { text: 'quando orares, entra no teu aposento', gloss: T('Cuando ores, entra en tu aposento. Temporal, con futuro de subjuntivo.') },
  ],
  tables: [
    { caption: T('Las nueve adverbiales'), head: [T('Tipo'), T('Conector'), T('Ejemplo')], rows: [[T('causal'), 'porque', 'Chorou porque o filho partiu.'], [T('condicional'), 'se', 'Se pedires, receberás.'], [T('temporal'), 'quando', 'Quando chegou, dormiam.'], [T('final'), 'para que', 'Fala para que ouçam.'], [T('concesiva'), 'ainda que', 'Ainda que chova, irei.'], [T('consecutiva'), 'tanto… que', 'Chorou tanto que adoeceu.'], [T('comparativa'), 'como', 'Brilhou como brilha o sol.'], [T('conformativa'), 'conforme', 'Fez conforme prometeu.'], [T('proporcional'), 'à medida que', 'Crescia à medida que ouvia.']] },
  ],
  exercise: { kind: 'choose', prompt: T('En Juan 3.16, {que deu o seu Filho unigênito} es:'), options: [T('consecutiva'), T('final'), T('adjetiva')], answer: 0, explanation: T('{de tal maneira}, en la principal, anuncia el resultado que introduce {que}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la conjunción de condición: «___ me amardes, guardareis os meus mandamentos» («Si me amáis, guardaréis mis mandamientos»).'), answer: 'Se', hint: T('Dos letras; pide aquí el futuro de subjuntivo.'), explanation: T('Guardar los mandamientos depende de amar: es una condición.') },
    { kind: 'choose', prompt: T('En {para que todo aquele que nele crê não pereça}, {para que} indica:'), options: [T('finalidad'), T('causa'), T('tiempo')], answer: 0, explanation: T('Dice con qué propósito fue dado el Hijo, y pide subjuntivo.') },
    { kind: 'match', prompt: T('Une el conector con su valor.'), pairs: [{ a: 'quando', b: T('tiempo') }, { a: 'ainda que', b: T('concesión') }, { a: 'para que', b: T('finalidad') }, { a: 'se', b: T('condición') }], answer: [0, 1, 2, 3], explanation: T('Cada conector abre una circunstancia para la oración principal.') },
  ],
};
