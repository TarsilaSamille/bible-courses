import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Pronombre, numeral y verbo'),
  subtitle: T('ele, dois filhos, disse'),
  section: T('Las palabras y sus clases'),
  bibleRef: ['LUK.15.11', 'JHN.14.6', 'JHN.1.5'],
  body: C(`El pronombre ocupa el lugar del nombre o lo acompaña, el numeral cuenta y el verbo dice lo que ocurre.

## El pronombre

El personal indica quién habla, con quién se habla y de quién se habla: {eu} «yo», {tu} «tú», {ele} «él». Esas son las formas del sujeto. Las otras completan el verbo: {me} «me», {te} «te», {o} «lo», {lhe} «le». Están además el posesivo, {meu} «mi», {teu} «tu»; el demostrativo, {este} «este», {aquele} «aquel»; el indefinido, {ninguém} «nadie», {tudo} «todo»; el interrogativo, {quem?} «¿quién?»; y el relativo, {que} «que», que retoma un nombre: {o homem que crê} «el hombre que cree».

## El numeral

El cardinal cuenta: {dois filhos} «dos hijos». El ordinal ordena: {o primeiro dia} «el primer día». El multiplicativo multiplica, {o dobro} «el doble», y el fraccionario divide, {a metade} «la mitad».

## El verbo

Indica acción, {correr} «correr», estado, {ser} «ser», o fenómeno de la naturaleza, {chover} «llover». Es la clase que más varía: {digo} «digo», {disseste} «dijiste» y {dirão} «dirán» son formas de {dizer}, con personas y tiempos distintos.`),
  vocab: [
    V('pronome', 'pronome', 'pronombre'),
    V('numeral', 'numeral', 'numeral'),
    V('verbo', 'verbo', 'verbo'),
    V('ninguém', 'ninguém', 'nadie'),
    V('filhos', 'filho', 'hijos'),
    V('resplandece', 'resplandecer', 'resplandece'),
    V('trevas', 'trevas', 'tinieblas'),
    V('dizer', 'dizer', 'decir'),
    V('primeiro', 'primeiro', 'primero'),
  ],
  rules: [
    { n: '1', text: T('El pronombre acompaña al nombre ({meu pai} «mi padre») o lo sustituye ({ele}).') },
    { n: '2', text: T('El cardinal cuenta; el ordinal pone en orden.') },
    { n: '3', text: T('El verbo varía en persona, número, tiempo y modo.') },
  ],
  notes: [
    { label: T('{a}: ¿artículo o pronombre?'), text: T('Cuando acompaña a un sustantivo y concuerda con él, es artículo: {a luz} «la luz». Junto al verbo, en lugar de un nombre, es pronombre: {as trevas não a compreenderam} «las tinieblas no la comprendieron». Lo mismo vale para {o}.') },
  ],
  examples: [
    { text: 'Um certo homem tinha dois filhos', gloss: T('Un cierto hombre tenía dos hijos. «Dois» es numeral cardinal; «tinha» es el verbo.') },
    { text: 'Ninguém vem ao Pai senão por mim', gloss: T('Nadie viene al Padre sino por mí. «Ninguém» es pronombre indefinido; «mim» es pronombre personal.') },
    { text: 'a luz resplandece nas trevas, e as trevas não a compreenderam', gloss: T('La luz resplandece en las tinieblas, y las tinieblas no la comprendieron. El último «a» es pronombre y retoma «a luz».') },
  ],
  tables: [
    { caption: T('Los pronombres personales'), head: [T('Persona'), T('Sujeto'), T('Complemento')], rows: [[T('1.ª singular'), 'eu', 'me, mim'], [T('2.ª singular'), 'tu', 'te, ti'], [T('3.ª singular'), 'ele, ela', 'o, a, lhe'], [T('1.ª plural'), 'nós', 'nos'], [T('2.ª plural'), 'vós', 'vos'], [T('3.ª plural'), 'eles, elas', 'os, as, lhes']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {as trevas não a compreenderam}, {a} es:'), options: [T('artículo'), T('pronombre'), T('numeral')], answer: 1, explanation: T('Está junto al verbo y en lugar de {a luz}.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {o filho} por un pronombre: {o pai beijou o filho} «el padre besó al hijo», «o pai ___ beijou».'), answer: 'o', hint: T('Masculino singular; completa el verbo sin preposición.'), explanation: T('El pronombre {o} retoma {o filho} y completa {beijou}.') },
    { kind: 'choose', prompt: T('En {o primeiro dia}, {primeiro} es un numeral:'), options: [T('cardinal'), T('ordinal'), T('fraccionario')], answer: 1, explanation: T('Indica el lugar en un orden. El cardinal sería {um}.') },
    { kind: 'match', prompt: T('Une el pronombre con su tipo.'), pairs: [{ a: 'ele', b: T('personal') }, { a: 'teu', b: T('posesivo') }, { a: 'este', b: T('demostrativo') }, { a: 'ninguém', b: T('indefinido') }], answer: [0, 1, 2, 3], explanation: T('El posesivo indica posesión, el demostrativo señala y el indefinido deja vaga a la persona.') },
  ],
};
