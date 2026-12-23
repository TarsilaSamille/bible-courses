import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Os pronomes relativos'),
  subtitle: T('el que cree, lo que dice, donde están'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.8.12', 'GEN.22.2', 'MAT.18.20', 'JHN.1.6'],
  body: C(`O relativo une duas frases e retoma um nome já dito: {el hombre que habla} «o homem que fala».

## que

É o mais comum, para pessoas e coisas: {la luz que alumbra} «a luz que ilumina».

## el que, lo que

{el que}, {la que}, {los que}, {las que} são «aquele que», «aquela que», «os que», «as que»: {el que cree} «quem crê». {lo que} é «o que», uma ideia: {lo que dices} «o que dizes».

## quien

Só para pessoas: {quien}, {quienes}. Aparece depois de preposição ou de vírgula: {Isaac, a quien amas} «Isaque, a quem amas». Sozinho, vale «aquele que»: {quien busca, halla} «quem busca acha». Logo depois do nome, usa-se {que}: {el hombre que vino}.

## Com preposição

O artigo entra no meio: {la casa en la que vivo} «a casa em que moro», {el camino por el que vino}. {el cual}, {la cual} é mais formal, e concorda com o nome.

## donde e cuyo

{donde} é «onde», para lugar. {cuyo} é «cujo» e concorda com a coisa possuída: {el rey cuya casa cayó} «o rei cuja casa caiu».`),
  vocab: [
    V('que', 'que', 'que'),
    V('quien', 'quien', 'quem'),
    V('lo que', 'lo que', 'o que'),
    V('donde', 'donde', 'onde'),
    V('cuyo', 'cuyo', 'cujo'),
    V('el cual', 'cual', 'o qual'),
    V('tres', 'tres', 'três'),
    V('caer', 'caer', 'cair'),
    V('enviar', 'enviar', 'enviar'),
    V('medio', 'medio', 'meio'),
  ],
  rules: [
    { n: '1', text: T('{que} serve para pessoas e coisas.') },
    { n: '2', text: T('Preposição + {el que}, {la que} ou, com pessoas, {quien}.') },
    { n: '3', text: T('{cuyo} concorda com o que vem depois: {cuya casa}.') },
  ],
  notes: [
    { label: T('O acento separa'), text: T('Sem acento, {que}, {quien}, {donde} ligam frases. Com acento, {qué}, {quién}, {dónde} perguntam.') },
  ],
  examples: [
    { text: 'el que me sigue, no andará en tinieblas', gloss: T('Quem me segue não andará em trevas.') },
    { text: 'Isaac, a quien amas', gloss: T('Isaque, a quem amas') },
    { text: 'Porque donde están dos o tres congregados en mi nombre', gloss: T('Porque onde estão dois ou três reunidos em meu nome') },
  ],
  tables: [
    { caption: T('Os relativos'), head: [T('Relativo'), T('Para'), T('Exemplo')], rows: [['que', T('pessoas e coisas'), 'el libro que leo'], ['quien', T('pessoas'), 'el amigo con quien hablo'], ['lo que', T('ideias'), 'lo que dices'], ['donde', T('lugar'), 'la casa donde vivo'], ['cuyo', T('posse'), 'el hombre cuyo hijo vino']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: {La mujer ___ canta es mi hermana}.'), options: [T('quien'), T('que'), T('cuya')], answer: 1, explanation: T('Sem preposição nem vírgula, usa-se {que}, também para pessoas.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «el rey ___ hija canta» («o rei cuja filha canta»).'), answer: 'cuya', hint: T('Concorda com {hija}.'), explanation: T('O relativo de posse concorda com a coisa possuída: {hija} é feminino singular.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('la casa la que vivo en'), T('la casa en la que vivo'), T('la casa en quien vivo')], answer: 1, explanation: T('A preposição vai antes do relativo, e {quien} é só para pessoas.') },
    { kind: 'match', prompt: T('Ligue o nome à continuação.'), pairs: [{ a: 'el amigo', b: 'con quien hablo' }, { a: 'la ciudad', b: 'donde vivo' }, { a: 'los libros', b: 'que leo' }], answer: [0, 1, 2], explanation: T('{quien} pede uma pessoa, {donde} um lugar, e livros se leem.') },
  ],
};
