import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El lugar del pronombre'),
  subtitle: T('não me deixes, guia-me, levantar-me-ei'),
  section: T('El régimen, la crasis y los pronombres'),
  bibleRef: ['MAT.6.11-13', 'LUK.15.18'],
  body: C(`Los pronombres {me}, {te}, {se}, {o}, {lhe}, {nos} y {vos} no tienen acento propio y se apoyan en el verbo. Pueden ocupar tres lugares.

## Próclisis: antes del verbo

Ciertas palabras atraen el pronombre antes del verbo. Son las negaciones, {não me deixes} «no me dejes»; muchos adverbios, {hoje te vi} «hoy te vi»; los relativos, {o Deus que me guia} «el Dios que me guía»; las conjunciones como {quando} «cuando» y {porque} «porque»; y pronombres como {ninguém} «nadie» y {quem} «quien»: {ninguém o viu} «nadie lo vio».

## Énclisis: después del verbo

En la escritura formal, el período no empieza con ese pronombre. Por eso, {guia-me} «me guía», {dá-nos} «danos». En español «me guía» es normal al comienzo; en portugués escrito, no. En Brasil, el habla empieza libremente con él: {me dá um pão} «dame un pan».

## Mesóclisis: dentro del verbo

Solo ocurre en el futuro y en el condicional, cuando nada atrae el pronombre: {levantar-me-ei} «me levantaré», {dar-lhe-ia} «le daría». Es rara hoy, pero común en la Biblia de Almeida. En esos tiempos no se usa la énclisis.`),
  vocab: [
    V('próclise', 'próclise', 'próclisis'),
    V('ênclise', 'ênclise', 'énclisis'),
    V('mesóclise', 'mesóclise', 'mesóclisis'),
    V('deixes', 'deixar', 'dejes'),
    V('induzas', 'induzir', 'induzcas'),
    V('levantar', 'levantar', 'levantar'),
    V('pão', 'pão', 'pan'),
    V('livra', 'livrar', 'libra'),
  ],
  rules: [
    { n: '1', text: T('Negación, relativo, conjunción subordinante e indefinido atraen el pronombre antes del verbo.') },
    { n: '2', text: T('En la escritura formal, no empieces el período con {me}, {te}, {se}, {o}, {lhe}.') },
    { n: '3', text: T('La mesóclisis solo existe en el futuro y en el condicional.') },
  ],
  notes: [
    { label: T('No es mesóclisis'), text: T('{falar-me} «hablarme» tiene el pronombre después del infinitivo: es énclisis. {ele me deu} «él me dio» lo tiene antes: es próclisis. En la mesóclisis hay siempre un trozo del verbo a cada lado: {falar-me-á} «me hablará».') },
  ],
  examples: [
    { text: 'O pão nosso de cada dia dá-nos hoje', gloss: T('Danos hoy nuestro pan de cada día. Énclisis: «nos» va después de «dá».') },
    { text: 'não nos induzas à tentação', gloss: T('No nos induzcas a la tentación. Próclisis: la negación «não» atrae «nos» antes del verbo.') },
    { text: 'Levantar-me-ei, e irei ter com meu pai', gloss: T('Me levantaré e iré a mi padre. Mesóclisis: «me» queda entre «levantar» y «ei».') },
  ],
  tables: [
    { caption: T('Las tres posiciones'), head: [T('Posición'), T('Lugar'), T('Ejemplo')], rows: [[T('próclisis'), T('antes'), 'Ninguém o viu.'], [T('mesóclisis'), T('en medio'), 'Dar-lhe-ei a coroa.'], [T('énclisis'), T('después'), 'Guia-me.']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase sigue la norma escrita?'), options: [T('Não deixes-me.'), T('Não me deixes.'), T('Me não deixes.')], answer: 1, explanation: T('{não} atrae el pronombre antes del verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el pronombre que corresponde a {nós} «nosotros»: «Livra-___ do mal» («Líbranos del mal»).'), answer: 'nos', hint: T('Se escribe sin acento.'), explanation: T('{nós} es forma de sujeto. El complemento es {nos}, sin acento.') },
    { kind: 'choose', prompt: T('Al comienzo del período, con el futuro, la escritura formal pide:'), options: [T('Te direi a verdade.'), T('Dir-te-ei a verdade.'), T('Direi-te a verdade.')], answer: 1, explanation: T('El pronombre no abre el período ni va después del futuro: queda en medio.') },
    { kind: 'match', prompt: T('Une el ejemplo con la posición del pronombre.'), pairs: [{ a: 'Guia-me.', b: T('énclisis') }, { a: 'Ninguém me viu.', b: T('próclisis') }, { a: 'Levantar-me-ei.', b: T('mesóclisis') }], answer: [0, 1, 2], explanation: T('Mira si el pronombre está después, antes o en medio del verbo.') },
  ],
};
