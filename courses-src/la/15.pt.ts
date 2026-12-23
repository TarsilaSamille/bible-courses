import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Demonstrativos e o relativo'),
  subtitle: T('hic, iste, ille, ipse; qui, quæ, quod'),
  section: T('Pronomes e frases ligadas'),
  bibleRef: ['MAT.26.26', 'JHN.1.9', 'JHN.4.18'],
  body: C(`Demonstrativo é a palavra que aponta. O relativo é a palavra que liga uma segunda frase a um nome.

## Apontar

{hic}, {hæc}, {hoc} é «este», perto de quem fala. {ille}, {illa}, {illud} é «aquele». {iste} é «esse», perto de quem ouve, e na Vulgata muitas vezes vale só «este». {ipse} dá destaque: {ipse venit} «ele mesmo veio».

## Sem nome

Sozinhos, eles viram «ele, isto»: {ille dixit} «ele disse», {hæc dixit} «disse estas coisas».

## O relativo

{qui} (masculino), {quæ} (feminino), {quod} (neutro) é «que, quem, o qual».

## A regra

O relativo toma o gênero e o número do nome que retoma. O caso depende do papel dele na própria frase. Em {servus quem video} «o servo que vejo», {quem} é masculino singular por causa de {servus}, e acusativo porque é o objeto de {video}.

## De quem

{cujus} é «cujo, de quem», e {cui} é «a quem», nos três gêneros.`),
  vocab: [
    V('hic', 'hic', 'este'),
    V('iste', 'iste', 'esse, este'),
    V('ille', 'ille', 'aquele, ele'),
    V('ipse', 'ipse', 'ele mesmo, o próprio'),
    V('qui', 'qui', 'que, quem'),
    V('quem', 'qui', 'que, a quem (acusativo)'),
    V('cujus', 'qui', 'cujo, de quem'),
    V('bibo', 'bibo', 'beber (inf. bibere)'),
    V('illumino', 'illumino', 'iluminar'),
    V('vir', 'vir', 'homem, marido (m., gen. viri)'),
  ],
  rules: [
    { n: '1', text: T('{hic} perto, {ille} longe, {ipse} com destaque.') },
    { n: '2', text: T('Relativo: gênero e número do nome retomado, caso da própria frase.') },
    { n: '3', text: T('Muitos pronomes fazem o genitivo em {-jus} ou {-ius} e o dativo em {-i}: {hujus}, {illius}, {cujus}; {illi}, {cui}.') },
  ],
  notes: [
    { label: T('Hic, este ou aqui'), text: T('{hic} pode ser também o advérbio «aqui», escrito igual. Em {Hic est Filius meus} é «este»; em {non est hic} é «aqui».') },
  ],
  examples: [
    { text: 'hoc est corpus meum', gloss: T('Isto é o meu corpo.') },
    { text: 'Erat lux vera, quæ illuminat omnem hominem', gloss: T('Era a luz verdadeira, que ilumina todo homem.') },
    { text: 'et nunc, quem habes, non est tuus vir', gloss: T('E o que agora tens não é teu marido.') },
  ],
  tables: [
    { caption: T('Hic e ille no singular'), head: [T('Caso'), 'hic m.', 'hic f.', 'hic n.', 'ille m.', 'ille f.', 'ille n.'], rows: [[T('Nominativo'), 'hic', 'hæc', 'hoc', 'ille', 'illa', 'illud'], [T('Genitivo'), 'hujus', 'hujus', 'hujus', 'illius', 'illius', 'illius'], [T('Dativo'), 'huic', 'huic', 'huic', 'illi', 'illi', 'illi'], [T('Acusativo'), 'hunc', 'hanc', 'hoc', 'illum', 'illam', 'illud'], [T('Ablativo'), 'hoc', 'hac', 'hoc', 'illo', 'illa', 'illo']] },
    { caption: T('O relativo'), head: [T('Caso'), 'Sing. m.', 'Sing. f.', 'Sing. n.', 'Plur. m.', 'Plur. f.', 'Plur. n.'], rows: [[T('Nominativo'), 'qui', 'quæ', 'quod', 'qui', 'quæ', 'quæ'], [T('Genitivo'), 'cujus', 'cujus', 'cujus', 'quorum', 'quarum', 'quorum'], [T('Dativo'), 'cui', 'cui', 'cui', 'quibus', 'quibus', 'quibus'], [T('Acusativo'), 'quem', 'quam', 'quod', 'quos', 'quas', 'quæ'], [T('Ablativo'), 'quo', 'qua', 'quo', 'quibus', 'quibus', 'quibus']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {lux quæ illuminat}, por que {quæ} e não {quam}?'), options: [T('é o sujeito de {illuminat}'), T('é o objeto de {illuminat}'), T('{lux} é neutro')], answer: 0, explanation: T('É a luz que ilumina, e o sujeito vai no nominativo. {lux} é feminino, daí {quæ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «aqua ___ bibo» («a água que bebo»).'), answer: 'quam', hint: T('Feminino singular, e é o objeto direto de {bibo}.'), explanation: T('{aqua} dá o feminino singular, e {bibo} pede acusativo.') },
    { kind: 'choose', prompt: T('«Este homem» é:'), options: [T('hic homo'), T('hoc homo'), T('hæc homo')], answer: 0, explanation: T('{homo} é masculino, e o masculino é {hic}.') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido.'), pairs: [{ a: 'hic', b: T('este') }, { a: 'ille', b: T('aquele') }, { a: 'ipse', b: T('ele mesmo') }, { a: 'cujus', b: T('cujo') }], answer: [0, 1, 2, 3], explanation: T('{hic} e {ille} apontam, {ipse} destaca, e {cujus} é o genitivo do relativo.') },
  ],
};
