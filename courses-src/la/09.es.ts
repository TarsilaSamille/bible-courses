import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('Pronombres personales y reflexivos'),
  subtitle: T('ego, tu, nos, vos; is, ea, id; se'),
  section: T('Pronombres y frases unidas'),
  bibleRef: ['JHN.10.30', 'PSA.22.4', 'JHN.1.11'],
  body: C(`Como el verbo ya muestra la persona, el pronombre sujeto aparece para destacar o contrastar: {venio} «vengo», {ego venio} «soy yo quien viene».

## Yo y tú

{ego} «yo» y {tu} «tú» tienen formas propias para cada caso: {me} «me», {mihi} «a mí», {te} «te», {tibi} «a ti». {nos} y {vos} sirven de sujeto y de objeto; {nobis} y {vobis} son «a nosotros» y «a vosotros».

## Él, ella, ello

{is}, {ea}, {id} tienen tres géneros. {eum} es «lo, le», {eam} es «la». El genitivo {ejus} «de él, de ella» y el dativo {ei} «a él, a ella» valen para los tres géneros en singular.

## Con cum

La preposición {cum} se une detrás de estos pronombres: {mecum} «conmigo», {tecum} «contigo», {nobiscum}, {vobiscum}.

## El reflexivo se

{se} vuelve al sujeto: {Petrus se videt} «Pedro se ve a sí mismo». En {Petrus eum videt}, ve a otra persona. Lo mismo vale para {suus} y {ejus}: {filium suum videt} es «ve a su propio hijo», y {filium ejus videt} es «ve al hijo de otro».`),
  vocab: [
    V('ego', 'ego', 'yo'),
    V('tu', 'tu', 'tú'),
    V('nos', 'nos', 'nosotros, nos'),
    V('vos', 'vos', 'vosotros, os'),
    V('is', 'is', 'él, aquel'),
    V('mihi', 'ego', 'a mí'),
    V('tibi', 'tu', 'a ti'),
    V('ejus', 'is', 'de él, de ella'),
    V('suus', 'suus', 'su (del propio sujeto)'),
    V('mecum', 'ego', 'conmigo'),
    V('tecum', 'tu', 'contigo'),
  ],
  rules: [
    { n: '1', text: T('{cum} se une al pronombre: {mecum}, {tecum}, {nobiscum}.') },
    { n: '2', text: T('{se} vuelve al sujeto; {eum} y {eam} son otra persona.') },
    { n: '3', text: T('{suus} es del sujeto; {ejus} es de otro.') },
  ],
  notes: [
    { label: T('Se en singular y plural'), text: T('{se} y {sibi} sirven para «él», «ella» y «ellos»: {Judæi se vident} puede ser «los judíos se ven a sí mismos». No existe nominativo, porque el reflexivo no es sujeto.') },
  ],
  examples: [
    { text: 'Ego et Pater unum sumus.', gloss: T('Yo y el Padre somos uno.') },
    { text: 'quoniam tu mecum es', gloss: T('Porque tú estás conmigo.') },
    { text: 'et sui eum non receperunt', gloss: T('Y los suyos no lo recibieron.') },
  ],
  tables: [
    { caption: T('Los pronombres personales'), head: [T('Caso'), T('yo'), T('tú'), T('nosotros'), T('vosotros'), T('reflexivo')], rows: [[T('Nominativo'), 'ego', 'tu', 'nos', 'vos', T('(no hay)')], [T('Genitivo'), 'mei', 'tui', 'nostri, nostrum', 'vestri, vestrum', 'sui'], [T('Dativo'), 'mihi', 'tibi', 'nobis', 'vobis', 'sibi'], [T('Acusativo'), 'me', 'te', 'nos', 'vos', 'se'], [T('Ablativo'), 'me', 'te', 'nobis', 'vobis', 'se']] },
    { caption: T('El pronombre is, ea, id'), head: [T('Caso'), 'm.', 'f.', 'n.', 'm. pl.', 'f. pl.', 'n. pl.'], rows: [[T('Nominativo'), 'is', 'ea', 'id', 'ei, ii', 'eæ', 'ea'], [T('Genitivo'), 'ejus', 'ejus', 'ejus', 'eorum', 'earum', 'eorum'], [T('Dativo'), 'ei', 'ei', 'ei', 'eis, iis', 'eis, iis', 'eis, iis'], [T('Acusativo'), 'eum', 'eam', 'id', 'eos', 'eas', 'ea'], [T('Ablativo'), 'eo', 'ea', 'eo', 'eis, iis', 'eis, iis', 'eis, iis']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Petrus filium suum amat}. ¿De quién es el hijo?'), options: [T('de Pedro'), T('de otro hombre'), T('de quien habla')], answer: 0, explanation: T('{suus} vuelve al sujeto. Para el hijo de otro sería {filium ejus}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dominus ___ est» («el Señor está contigo»).'), answer: 'tecum', hint: T('Preposición y pronombre forman una sola palabra.'), explanation: T('El ablativo de {tu} es {te}, y {cum} se une detrás.') },
    { kind: 'choose', prompt: T('{Maria eam videt} es:'), options: [T('María ve a otra mujer'), T('María se ve a sí misma'), T('María ve a un hombre')], answer: 0, explanation: T('{eam} es femenino y no vuelve al sujeto. «A sí misma» sería {se}.') },
    { kind: 'match', prompt: T('Une el dativo con su sentido.'), pairs: [{ a: 'mihi', b: T('a mí') }, { a: 'nobis', b: T('a nosotros') }, { a: 'vobis', b: T('a vosotros') }, { a: 'ei', b: T('a él') }], answer: [0, 1, 2, 3], explanation: T('El dativo muestra a quién se da o se dice algo.') },
  ],
};
