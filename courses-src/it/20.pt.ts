import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Contar e medir'),
  subtitle: T('il pane, un pezzo di pane, molta acqua'),
  section: T('O artigo e os pronomes'),
  bibleRef: ['MAT.6.11', 'LUK.15.17'],
  body: C(`Há coisas que se contam, como livros, e coisas que se medem, como água.

## As que se medem

{acqua}, {pane}, {vino} «vinho», {oro} «ouro», {pazienza} costumam ficar no singular. Para dizer «um», usa-se uma medida: {un pezzo di pane} «um pedaço de pão», {un bicchiere d’acqua} «um copo de água». {pane} também se conta quando são pães inteiros: {due pani}.

## Muito e pouco

{molto}, {poco}, {tanto}, {troppo} concordam com o nome: {molta acqua}, {molti libri}, {poche parole}. Antes de adjetivo ou com verbo não mudam: {molto grande}.

## qualche e alcuni

«Alguns» se diz de dois jeitos. {qualche} vem com singular: {qualche giorno} «alguns dias». {alcuni}, {alcune} vem com plural: {alcuni giorni}. O sentido é o mesmo.

## Só no plural

{le forbici} «a tesoura», {i pantaloni} «a calça», {gli occhiali} «os óculos».`),
  vocab: [
    V('vino', 'vino', 'vinho'),
    V('oro', 'oro', 'ouro'),
    V('pezzo', 'pezzo', 'pedaço'),
    V('bicchiere', 'bicchiere', 'copo'),
    V('poco', 'poco', 'pouco'),
    V('tanto', 'tanto', 'tanto'),
    V('troppo', 'troppo', 'demais'),
    V('qualche', 'qualche', 'algum, alguns'),
    V('alcuno', 'alcuno', 'algum'),
    V('abbondanza', 'abbondanza', 'fartura'),
  ],
  rules: [
    { n: '1', text: T('Medida + {di} + nome: {un pezzo di pane}.') },
    { n: '2', text: T('{molto} concorda com nome; com adjetivo ou verbo fica fixo.') },
    { n: '3', text: T('{qualche} + singular; {alcuni} + plural.') },
  ],
  notes: [
    { label: T('Lo zucchero, il sale'), text: T('{lo zucchero} «o açúcar» e {il sale} «o sal» são masculinos e se medem.') },
  ],
  examples: [
    { text: 'hanno pane in abbondanza', gloss: T('Têm pão com fartura.') },
    { text: 'Ho bevuto molta acqua e poco vino.', gloss: T('Bebi muita água e pouco vinho.') },
    { text: 'Resto qui qualche giorno.', gloss: T('Fico aqui alguns dias.') },
  ],
  tables: [
    { caption: T('molto em uso'), head: [T('Antes de'), T('Forma'), T('Exemplo')], rows: [[T('masculino singular'), 'molto', 'molto pane'], [T('feminino singular'), 'molta', 'molta acqua'], [T('masculino plural'), 'molti', 'molti giorni'], [T('feminino plural'), 'molte', 'molte parole'], [T('adjetivo'), 'molto', 'molto buona']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Uma casa muito boa» é:'), options: [T('una casa molta buona'), T('una casa molti buona'), T('una casa molto buona')], answer: 2, explanation: T('Antes de adjetivo, {molto} não muda.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «qualche ___» («alguns dias»).'), answer: 'giorno', hint: T('{qualche} pede singular.'), explanation: T('O sentido é plural, mas a palavra fica no singular.') },
    { kind: 'choose', prompt: T('«Muita água» é:'), options: [T('molte acqua'), T('molto acqua'), T('molta acqua')], answer: 2, explanation: T('{acqua} é feminino singular, e {molto} concorda com o nome.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'poco', b: T('pouco') }, { a: 'troppo', b: T('demais') }, { a: 'tanto', b: T('tanto') }, { a: 'alcuni', b: T('alguns') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras concordam com o nome, como {molto}.') },
  ],
};
