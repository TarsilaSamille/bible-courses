import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Los otros términos de la oración'),
  subtitle: T('Deus amou o mundo. Eu sou a luz.'),
  section: T('La oración y sus términos'),
  bibleRef: ['JHN.3.16', 'JHN.8.12', 'JHN.1.3'],
  body: C(`Dentro del sujeto y del predicado hay términos menores. Unos completan un sentido que quedaría abierto; otros solo añaden información.

## Lo que completa el verbo

El objeto directo se une al verbo sin preposición: {Deus amou o mundo} «Dios amó al mundo». El objeto indirecto se une con preposición: {creio em Deus} «creo en Dios». En portugués, el objeto directo de persona suele ir sin la preposición «a».

## Después del verbo copulativo

{ser}, {estar}, {parecer} «parecer» y {ficar} «quedar» pueden unir el sujeto a una característica. Esa característica se llama {predicativo do sujeito}, el atributo de la gramática española: {Deus é amor} «Dios es amor».

## Otros complementos

El complemento nominal completa un nombre: {o amor a Deus} «el amor a Dios». El agente de la pasiva dice quién hace la acción cuando el sujeto la recibe: {o mundo foi feito por ele} «el mundo fue hecho por él».

## Los accesorios

El {adjunto adnominal} acompaña a un sustantivo: {o bom Pastor} «el buen Pastor». El adjunto adverbial, o complemento circunstancial, da la circunstancia: {ele voltou cedo} «volvió temprano». La aposición explica un nombre: {Davi, o rei, cantou} «David, el rey, cantó».

## El vocativo

Llama a alguien y queda fuera del sujeto y del predicado: {Pai, pequei} «Padre, pequé».`),
  vocab: [
    V('objeto', 'objeto', 'objeto'),
    V('complemento', 'complemento', 'complemento'),
    V('predicativo', 'predicativo', 'predicativo, atributo'),
    V('adjunto', 'adjunto', 'adjunto'),
    V('aposto', 'aposto', 'aposición'),
    V('vocativo', 'vocativo', 'vocativo'),
    V('amou', 'amar', 'amó'),
    V('mundo', 'mundo', 'mundo'),
    V('cedo', 'cedo', 'temprano'),
  ],
  rules: [
    { n: '1', text: T('Sin preposición: objeto directo. Con preposición pedida por el verbo: objeto indirecto.') },
    { n: '2', text: T('Después del verbo copulativo va el predicativo, no el objeto.') },
    { n: '3', text: T('Los integrantes completan; los accesorios añaden. El vocativo queda aparte.') },
  ],
  notes: [
    { label: T('{estar} no siempre une'), text: T('En {o espírito está pronto} «el espíritu está pronto», {estar} es verbo copulativo y {pronto} es predicativo. En {o livro está na mesa} «el libro está en la mesa», {na mesa} indica lugar: es adjunto adverbial.') },
  ],
  examples: [
    { text: 'Deus amou o mundo', gloss: T('Dios amó al mundo. «O mundo» completa «amou» sin preposición: objeto directo.') },
    { text: 'Eu sou a luz do mundo', gloss: T('Yo soy la luz del mundo. «A luz do mundo» va después de un verbo copulativo: predicativo del sujeto.') },
    { text: 'Todas as coisas foram feitas por ele', gloss: T('Todas las cosas fueron hechas por él. El sujeto «todas as coisas» recibe la acción; «por ele» es el agente de la pasiva.') },
  ],
  tables: [
    { caption: T('Los términos en un ejemplo'), head: [T('Término'), T('Ejemplo'), T('Palabras')], rows: [[T('objeto directo'), 'Deus amou o mundo.', 'o mundo'], [T('objeto indirecto'), 'Creio em Deus.', 'em Deus'], [T('predicativo del sujeto'), 'Deus é amor.', 'amor'], [T('complemento nominal'), 'o amor a Deus', 'a Deus'], [T('agente de la pasiva'), 'O mundo foi feito por ele.', 'por ele'], [T('adjunto adnominal'), 'o bom Pastor', 'o, bom'], [T('adjunto adverbial'), 'Ele voltou cedo.', 'cedo'], [T('aposición'), 'Davi, o rei, cantou.', 'o rei']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {creio em Deus}, {em Deus} es:'), options: [T('objeto directo'), T('objeto indirecto'), T('sujeto')], answer: 1, explanation: T('Completa el verbo con la preposición {em}. El sujeto es {eu}, oculto.') },
  exercises: [
    { kind: 'fill', prompt: T('Cambia {a luz} por un pronombre: {Deus criou a luz} «Dios creó la luz», «Deus ___ criou».'), answer: 'a', hint: T('Objeto directo, femenino, singular.'), explanation: T('El objeto directo femenino singular se retoma con el pronombre {a}.') },
    { kind: 'choose', prompt: T('En {Deus é amor}, {amor} es:'), options: [T('objeto directo'), T('predicativo del sujeto'), T('adjunto adverbial')], answer: 1, explanation: T('{é} es verbo copulativo: une {Deus} con lo que se dice de él.') },
    { kind: 'match', prompt: T('¿Qué término está entre paréntesis?'), pairs: [{ a: '(Pai), pequei.', b: T('vocativo') }, { a: 'Davi, (o rei), cantou.', b: T('aposición') }, { a: 'A luz foi feita (por Deus).', b: T('agente de la pasiva') }, { a: 'Ele voltou (cedo).', b: T('adjunto adverbial') }], answer: [0, 1, 2, 3], explanation: T('El vocativo llama; la aposición explica; el agente hace la acción; el adjunto da la circunstancia.') },
  ],
};
