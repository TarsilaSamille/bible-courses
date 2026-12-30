import { C, T, V } from '../shared.mts';

export default {
  id: 34,
  title: T('Lectura: el Padrenuestro'),
  subtitle: T('Mt 6.9-13'),
  section: T('Lecturas'),
  bibleRef: ['MAT.6.9-13'],
  body: C(`El Padrenuestro reúne el imperativo, el subjuntivo de deseo y los pronombres. Lee el texto en voz alta antes de seguir.

## La invocación (v. 9)

{Notre Père qui es aux cieux!} {es} está en segunda persona, porque {qui} representa a aquel a quien se habla. {aux} es {à} + {les}, con {cieux} en plural.

## Tres deseos (v. 9-10)

{Que ton nom soit sanctifié}, {que ton règne vienne}, {que ta volonté soit faite}. Son tres subjuntivos con {que}. El primero y el tercero son pasivos: {soit} + participio. {faite} lleva {-e} por {volonté}, femenino.

## Las peticiones (v. 11-13)

{Donne-nous}, {pardonne-nous}, {délivre-nous}: imperativos de {tu}, con el pronombre detrás. {ne nous induis pas en tentation} es prohibición, y el pronombre va antes del verbo.

{pardonner} lleva {à} + persona: {à ceux qui nous ont offensés}. El participio {offensés} está en plural por {nous}, objeto directo que va antes.

## El final (v. 13)

{c’est à toi qu’appartiennent} destaca {à toi}. El verbo está en plural porque concuerda con el sujeto, que viene detrás: {le règne, la puissance et la gloire}.`),
  vocab: [
    V('sanctifier', 'sanctifier', 'santificar'),
    V('quotidien', 'quotidien', 'de cada día'),
    V('pardonner', 'pardonner', 'perdonar'),
    V('offense', 'offense', 'ofensa'),
    V('offenser', 'offenser', 'ofender'),
    V('induire', 'induire', 'inducir'),
    V('tentation', 'tentation', 'tentación'),
    V('délivrer', 'délivrer', 'librar'),
    V('malin', 'malin', 'maligno'),
    V('appartenir', 'appartenir', 'pertenecer'),
    V('puissance', 'puissance', 'poder'),
    V('gloire', 'gloire', 'gloria'),
  ],
  rules: [
    { n: '1', text: T('{que} + subjuntivo al comienzo de la frase: un deseo.') },
    { n: '2', text: T('Petición: {donne-nous}. Petición negativa: {ne nous induis pas}.') },
    { n: '3', text: T('{c’est} … {qui} o {que} destaca una parte de la frase.') },
  ],
  notes: [
    { label: T('malin'), text: T('{du malin} es {de} + {le malin}. Aquí {malin} es un nombre, «el maligno». En el francés de hoy, el adjetivo {malin} suele significar «listo, astuto».') },
  ],
  examples: [
    { text: 'que ta volonté soit faite sur la terre comme au ciel', gloss: T('Hágase tu voluntad en la tierra como en el cielo.') },
    { text: 'pardonne-nous nos offenses', gloss: T('Perdónanos nuestras ofensas.') },
    { text: 'comme nous aussi nous pardonnons à ceux qui nous ont offensés', gloss: T('Como también nosotros perdonamos a los que nos ofendieron.') },
    { text: 'ne nous induis pas en tentation, mais délivre-nous du malin', gloss: T('No nos lleves a la tentación, mas líbranos del maligno.') },
  ],
  tables: [
    { caption: T('Los verbos de la oración'), head: [T('Forma'), T('Infinitivo'), T('Modo')], rows: [['soit sanctifié', 'sanctifier', T('subjuntivo pasivo')], ['vienne', 'venir', T('subjuntivo')], ['soit faite', 'faire', T('subjuntivo pasivo')], ['donne', 'donner', T('imperativo')], ['pardonne', 'pardonner', T('imperativo')], ['délivre', 'délivrer', T('imperativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {faite} termina en {-e} en {que ta volonté soit faite}?'), options: [T('porque es imperativo'), T('porque {volonté} es femenino'), T('porque {ta} es plural')], answer: 1, explanation: T('En la pasiva, el participio concuerda con el sujeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «que ton ___ vienne» («venga tu reino»).'), answer: 'règne', hint: T('Es de la misma familia que {régner}.'), explanation: T('El texto de la Segond usa {règne}, masculino, por eso {ton}.') },
    { kind: 'choose', prompt: T('¿Cuál es el sujeto de {appartiennent}?'), options: [T('à toi'), T('le règne, la puissance et la gloire'), T('tous les siècles')], answer: 1, explanation: T('El sujeto viene después del verbo y tiene tres partes: de ahí el plural.') },
    { kind: 'match', prompt: T('Une la petición con lo que se pide.'), pairs: [{ a: 'donne-nous', b: 'notre pain quotidien' }, { a: 'pardonne-nous', b: 'nos offenses' }, { a: 'délivre-nous', b: 'du malin' }], answer: [0, 1, 2], explanation: T('{donner} y {pardonner} llevan objeto directo; {délivrer} enlaza con {de}.') },
  ],
};
