import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Las frases con si'),
  subtitle: T('si, nisi; si fuisses hic'),
  section: T('Participios, gerundio y condición'),
  bibleRef: ['ROM.8.31', 'JHN.14.23', 'JHN.14.28', 'JHN.11.21'],
  body: C(`La condición empieza con {si} «si» o con {nisi} «si no, a no ser que». El modo del verbo dice si es real o imaginada.

## Condición real

Usa el indicativo: {Si credis, salvus es} «si crees, estás salvo». Para el futuro, el latín marca bien el orden: {Si credideris, videbis} es «si crees, verás». {credideris} es futuro perfecto, literalmente «si habrás creído».

## Irreal en el presente

La condición no se cumple ahora. Se usa el imperfecto de subjuntivo en las dos partes: {Si venires, gauderem} «si vinieras, me alegraría». Esta forma es el infinitivo con el final de la persona: {venire}, {venirem}; {esse}, {essem}.

## Irreal en el pasado

Se usa el pluscuamperfecto de subjuntivo: {Si venisses, te vidissem} «si hubieras venido, te habría visto». Es el infinitivo perfecto con el final: {venisse}, {venissem}; {fuisse}, {fuissem}.

## Si quis

Después de {si}, «alguien» suele ser {quis}: {si quis venit} «si alguien viene».`),
  vocab: [
    V('si', 'si', 'si'),
    V('nisi', 'nisi', 'si no, a no ser que'),
    V('quis', 'quis', 'alguien (tras si); ¿quién?'),
    V('gaudeo', 'gaudeo', 'alegrarse (inf. gaudere)'),
    V('servo', 'servo', 'guardar (inf. servare)'),
    V('sermo', 'sermo', 'palabra, discurso (m., gen. sermonis)'),
    V('contra', 'contra', 'contra (+ acusativo)'),
    V('pro', 'pro', 'por, a favor de (+ ablativo)'),
    V('salvus', 'salvus', 'salvo'),
    V('fuisses', 'sum', 'hubieras estado'),
  ],
  rules: [
    { n: '1', text: T('Real: indicativo.') },
    { n: '2', text: T('Irreal ahora: imperfecto de subjuntivo, infinitivo + final.') },
    { n: '3', text: T('Irreal en el pasado: pluscuamperfecto de subjuntivo, infinitivo perfecto + final.') },
  ],
  notes: [
    { label: T('La misma forma en las dos partes'), text: T('En español decimos «si vinieras, me alegraría», con dos formas distintas. El latín repite el subjuntivo: {venires}, {gauderem}.') },
  ],
  examples: [
    { text: 'si Deus pro nobis, quis contra nos?', gloss: T('Si Dios está por nosotros, ¿quién estará contra nosotros?') },
    { text: 'Si quis diligit me, sermonem meum servabit', gloss: T('Si alguien me ama, guardará mi palabra.') },
    { text: 'Si diligeretis me, gauderetis', gloss: T('Si me amarais, os alegraríais.') },
    { text: 'Domine, si fuisses hic, frater meus non fuisset mortuus', gloss: T('Señor, si hubieras estado aquí, mi hermano no habría muerto.') },
  ],
  tables: [
    { caption: T('Los subjuntivos de la irrealidad'), head: [T('Persona'), T('Imperfecto de amo'), T('Imperfecto de sum'), T('Pluscuamperfecto de amo'), T('Pluscuamperfecto de sum')], rows: [[T('yo'), 'amarem', 'essem', 'amavissem', 'fuissem'], [T('tú'), 'amares', 'esses', 'amavisses', 'fuisses'], [T('él, ella'), 'amaret', 'esset', 'amavisset', 'fuisset'], [T('nosotros'), 'amaremus', 'essemus', 'amavissemus', 'fuissemus'], [T('vosotros'), 'amaretis', 'essetis', 'amavissetis', 'fuissetis'], [T('ellos, ellas'), 'amarent', 'essent', 'amavissent', 'fuissent']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Si venisses, vidisses} es:'), options: [T('si vienes, ves'), T('si vienes, verás'), T('si hubieras venido, habrías visto')], answer: 2, explanation: T('{-isse-} con el final de la persona es el pluscuamperfecto de subjuntivo, irreal en el pasado.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Si hic ___, gauderem» («si estuvieras aquí, me alegraría»; usa {sum}).'), answer: 'esses', hint: T('Imperfecto de subjuntivo, segunda persona del singular.'), explanation: T('El imperfecto de subjuntivo es el infinitivo de {sum} más el final {-s}.') },
    { kind: 'choose', prompt: T('En {Si diligeretis me, gauderetis}, la condición es:'), options: [T('real en el presente'), T('irreal en el pasado'), T('irreal en el presente')], answer: 2, explanation: T('Las dos formas son el imperfecto de subjuntivo: infinitivo más {-tis}.') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'si venis', b: T('si vienes ahora') }, { a: 'si veneris', b: T('si vienes mañana') }, { a: 'si venires', b: T('si vinieras') }, { a: 'si venisses', b: T('si hubieras venido') }], answer: [0, 1, 2, 3], explanation: T('Indicativo para lo real, con futuro perfecto para lo que vendrá; subjuntivo para lo irreal.') },
  ],
};
