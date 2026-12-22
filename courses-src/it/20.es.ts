import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Contar y medir'),
  subtitle: T('il pane, un pezzo di pane, molta acqua'),
  section: T('El artículo y los pronombres'),
  bibleRef: ['MAT.6.11', 'LUK.15.17'],
  body: C(`Hay cosas que se cuentan, como libros, y cosas que se miden, como agua.

## Las que se miden

{acqua}, {pane}, {vino} «vino», {oro} «oro», {pazienza} suelen quedar en singular. Para decir «un», se usa una medida: {un pezzo di pane} «un trozo de pan», {un bicchiere d’acqua} «un vaso de agua». {pane} también se cuenta cuando son panes enteros: {due pani}.

## Mucho y poco

{molto}, {poco}, {tanto}, {troppo} concuerdan con el nombre: {molta acqua}, {molti libri}, {poche parole}. Ante adjetivo o con verbo no cambian: {molto grande}.

## qualche y alcuni

«Algunos» se dice de dos maneras. {qualche} va con singular: {qualche giorno} «algunos días». {alcuni}, {alcune} va con plural: {alcuni giorni}. El sentido es el mismo.

## Solo en plural

{le forbici} «las tijeras», {i pantaloni} «los pantalones», {gli occhiali} «las gafas».`),
  vocab: [
    V('vino', 'vino', 'vino'),
    V('oro', 'oro', 'oro'),
    V('pezzo', 'pezzo', 'trozo'),
    V('bicchiere', 'bicchiere', 'vaso'),
    V('poco', 'poco', 'poco'),
    V('tanto', 'tanto', 'tanto'),
    V('troppo', 'troppo', 'demasiado'),
    V('qualche', 'qualche', 'algún, algunos'),
    V('alcuno', 'alcuno', 'alguno'),
    V('abbondanza', 'abbondanza', 'abundancia'),
  ],
  rules: [
    { n: '1', text: T('Medida + {di} + nombre: {un pezzo di pane}.') },
    { n: '2', text: T('{molto} concuerda con nombre; con adjetivo o verbo queda fijo.') },
    { n: '3', text: T('{qualche} + singular; {alcuni} + plural.') },
  ],
  notes: [
    { label: T('Lo zucchero, il sale'), text: T('{lo zucchero} «el azúcar» e {il sale} «la sal» son masculinos y se miden.') },
  ],
  examples: [
    { text: 'hanno pane in abbondanza', gloss: T('Tienen pan en abundancia.') },
    { text: 'Ho bevuto molta acqua e poco vino.', gloss: T('Bebí mucha agua y poco vino.') },
    { text: 'Resto qui qualche giorno.', gloss: T('Me quedo aquí algunos días.') },
  ],
  tables: [
    { caption: T('molto en uso'), head: [T('Antes de'), T('Forma'), T('Ejemplo')], rows: [[T('masculino singular'), 'molto', 'molto pane'], [T('femenino singular'), 'molta', 'molta acqua'], [T('masculino plural'), 'molti', 'molti giorni'], [T('femenino plural'), 'molte', 'molte parole'], [T('adjetivo'), 'molto', 'molto buona']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Una casa muy buena» es:'), options: [T('una casa molta buona'), T('una casa molti buona'), T('una casa molto buona')], answer: 2, explanation: T('Ante adjetivo, {molto} no cambia.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «qualche ___» («algunos días»).'), answer: 'giorno', hint: T('{qualche} pide singular.'), explanation: T('El sentido es plural, pero la palabra queda en singular.') },
    { kind: 'choose', prompt: T('«Mucha agua» es:'), options: [T('molte acqua'), T('molto acqua'), T('molta acqua')], answer: 2, explanation: T('{acqua} es femenino singular, y {molto} concuerda con el nombre.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'poco', b: T('poco') }, { a: 'troppo', b: T('demasiado') }, { a: 'tanto', b: T('tanto') }, { a: 'alcuni', b: T('algunos') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras concuerdan con el nombre, como {molto}.') },
  ],
};
