import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Los verbos irregulares más usados'),
  subtitle: T('sou, fui, vim, fiz, disse'),
  section: T('La flexión y la concordancia'),
  bibleRef: ['JHN.14.3', 'JHN.1.14', 'GEN.1.3'],
  body: C(`Los verbos muy usados suelen ser irregulares: la raíz o la terminación se aparta del modelo.

## {ser} e {ir}

En presente son distintos: {sou} «soy», {vou} «voy». En pasado son iguales, como en español: {fui}, {foste}, {foi}, {fomos}, {fostes}, {foram}. El contexto decide: {foi rei} «fue rey» es de {ser}; {foi ao templo} «fue al templo» es de {ir}.

## {vir} y {ver}

{vir} «venir» hace {venho} en presente y {vim}, {veio}, {viemos} en pasado. {ver} «ver» hace {vejo}, y en pasado {vi}, {viu}, {vimos}. La forma {vimos} sirve para los dos: es presente de {vir}, «venimos», y pasado de {ver}, «vimos».

## El futuro de subjuntivo

Toma la forma de «ellos» del pasado y quita {-am}: {fizeram} «hicieron» da {fizer}; {disseram} «dijeron» da {disser}; {vieram} «vinieron» da {vier}; {foram} da {for}. De {viram} «vieron» sale {vir}: {se eu vir} «si veo» es del verbo {ver}.

## {haver}

En el sentido de existir, se usa en singular: {há} «hay», {havia} «había», {houve} «hubo», {haja} «haya».`),
  vocab: [
    V('ser', 'ser', 'ser'),
    V('estar', 'estar', 'estar'),
    V('ter', 'ter', 'tener'),
    V('haver', 'haver', 'haber'),
    V('ir', 'ir', 'ir'),
    V('vir', 'vir', 'venir'),
    V('ver', 'ver', 'ver'),
    V('fazer', 'fazer', 'hacer'),
    V('for', 'ir', 'vaya'),
  ],
  rules: [
    { n: '1', text: T('{fui}, {foi}, {foram} son de {ser} y de {ir}: decide por el contexto.') },
    { n: '2', text: T('Futuro de subjuntivo: forma de «ellos» del pasado sin {-am}.') },
    { n: '3', text: T('{vier} es de {vir}; {vir}, después de {se} o {quando}, es de {ver}.') },
  ],
  notes: [
    { label: T('Los derivados siguen el modelo'), text: T('{deter} «detener», {manter} «mantener» y {conter} «contener» van como {ter}: {ele deteve}. {intervir} «intervenir» va como {vir}: {ele interveio}. {refazer} «rehacer» va como {fazer}: {ele refez}.') },
  ],
  examples: [
    { text: 'se eu for e vos preparar lugar, virei outra vez', gloss: T('Si me voy y os preparo lugar, vendré otra vez. «For» es futuro de subjuntivo de «ir»; «virei» es futuro de «vir».') },
    { text: 'vimos a sua glória', gloss: T('Vimos su gloria. Aquí «vimos» es pasado de «ver».') },
    { text: 'E disse Deus: Haja luz. E houve luz.', gloss: T('Y dijo Dios: Haya luz. Y hubo luz. «Haja» y «houve» son de «haver»; «disse» es de «dizer».') },
  ],
  tables: [
    { caption: T('Tres formas que enseñan el resto'), head: [T('Verbo'), T('yo, presente'), T('ellos, pasado'), T('si yo…')], rows: [['ser', 'sou', 'foram', 'for'], ['estar', 'estou', 'estiveram', 'estiver'], ['ter', 'tenho', 'tiveram', 'tiver'], ['ir', 'vou', 'foram', 'for'], ['vir', 'venho', 'vieram', 'vier'], ['ver', 'vejo', 'viram', 'vir'], ['fazer', 'faço', 'fizeram', 'fizer'], ['dizer', 'digo', 'disseram', 'disser']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {se eu for e vos preparar lugar}, {for} es del verbo:'), options: [T('ser'), T('ir'), T('fazer')], answer: 1, explanation: T('El sentido es desplazarse para preparar un lugar.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {vir} en futuro de subjuntivo: «Quando ele ___, falaremos» («Cuando venga, hablaremos»).'), answer: 'vier', hint: T('Parte de la forma de «ellos» del pasado: {vieram}.'), explanation: T('Sin {-am}, {vieram} da la forma pedida. {quando ele vir} sería del verbo {ver}.') },
    { kind: 'choose', prompt: T('{Nós vimos a sua glória} «Nosotros vimos su gloria»: {vimos} aquí es:'), options: [T('presente de {vir}'), T('pasado de {ver}'), T('pasado de {ir}')], answer: 1, explanation: T('Tiene objeto directo, {a sua glória}: el sentido es ver, no llegar.') },
    { kind: 'match', prompt: T('Une el verbo con su forma de «yo» en pasado.'), pairs: [{ a: 'fazer', b: 'fiz' }, { a: 'dizer', b: 'disse' }, { a: 'ter', b: 'tive' }, { a: 'vir', b: 'vim' }], answer: [0, 1, 2, 3], explanation: T('Estas formas tienen raíz propia y no siguen el modelo regular.') },
  ],
};
