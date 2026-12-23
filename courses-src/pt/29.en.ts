import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Verbs that need a preposition'),
  subtitle: T('crer em, obedecer a, lembrar-se de'),
  section: T('The sentence'),
  bibleRef: ['ACT.5.29', 'JHN.14.1', 'MAT.26.75', 'MAT.21.3'],
  body: C(`Some verbs link directly to the noun: {vejo a casa} "I see the house". Others need a fixed preposition. It is best to learn the verb together with it, as in English "wait for", "listen to".

## With em

{crer em} "believe in", {confiar em} "trust in", {pensar em} "think of": {credes em Deus, crede também em mim} "you believe in God, believe also in me". Remember the joined forms: {nele} "in him", {no Senhor} "in the Lord".

## With a

{obedecer a} "obey", {servir a} "serve": {obedecer a Deus}. With a pronoun, {lhe}: {até o vento e o mar lhe obedecem} "even the wind and the sea obey him". {perdoar} separates the offence and the person: {perdoar a dívida} "forgive the debt", {perdoar ao devedor} "forgive the debtor".

## With de

{precisar de} "need", {gostar de} "like", {lembrar-se de} "remember", {esquecer-se de} "forget": {o Senhor precisa deles} "the Lord needs them". Without {se}, {lembrar} and {esquecer} are direct: {esqueci o livro} "I forgot the book".

## With com

{concordar com} "agree with", {falar com} "speak with", {sonhar com} "dream of".

## amar a Deus

{amar} is direct: {amo meu pai} "I love my father". But with {Deus} tradition adds {a}: {amar a Deus} "to love God".

## In the relative

The preposition goes before {que} or {quem}: {o Deus em quem creio} "the God in whom I believe", {o pão de que preciso} "the bread I need". Speech often drops it; the standard keeps it.`),
  vocab: [
    V('obedecer', 'obedecer', 'to obey'),
    V('confiar', 'confiar', 'to trust'),
    V('pensar', 'pensar', 'to think'),
    V('precisar', 'precisar', 'to need'),
    V('gostar', 'gostar', 'to like'),
    V('lembrar-se', 'lembrar', 'to remember'),
    V('esquecer', 'esquecer', 'to forget'),
    V('concordar', 'concordar', 'to agree'),
    V('sonhar', 'sonhar', 'to dream'),
    V('devedor', 'devedor', 'debtor'),
  ],
  rules: [
    { n: '1', text: T('{crer}, {confiar}, {pensar} + {em}.') },
    { n: '2', text: T('{precisar}, {gostar}, {lembrar-se}, {esquecer-se} + {de}.') },
    { n: '3', text: T('{obedecer} + {a}; with a pronoun, {lhe}.') },
  ],
  notes: [
    { label: T('The verb gostar'), text: T('The one who feels is the subject, as in English "I like", but {de} is added: {eu gosto de pão} "I like bread", {gosto dele} "I like him".') },
  ],
  examples: [
    { text: 'Mais importa obedecer a Deus do que aos homens.', gloss: T('It matters more to obey God than men.') },
    { text: 'credes em Deus, crede também em mim', gloss: T('You believe in God, believe also in me.') },
    { text: 'E lembrou-se Pedro das palavras de Jesus', gloss: T('And Peter remembered the words of Jesus.') },
    { text: 'o Senhor precisa deles', gloss: T('The Lord needs them.') },
  ],
  tables: [
    { caption: T('Verb and preposition'), head: [T('Verb'), T('Preposition'), T('Example')], rows: [['crer', 'em', 'Creio em Deus.'], ['confiar', 'em', 'Confio nele.'], ['obedecer', 'a', 'Obedeço ao pai.'], ['precisar', 'de', 'Preciso de pão.'], ['lembrar-se', 'de', 'Lembrou-se da palavra.'], ['concordar', 'com', 'Concordo contigo.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence follows the standard?'), options: [T('Confio em ele.'), T('Confio dele.'), T('Confio nele.')], answer: 2, explanation: T('{confiar} takes {em}, and {em} + {ele} join.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the preposition: "Nós precisamos ___ ti" ("we need you").'), answer: 'de', hint: T('It is the same as for {gostar}.'), explanation: T('{precisar} takes {de} before what is lacking.') },
    { kind: 'choose', prompt: T('{o Deus em quem creio} has {em} because:'), options: [T('Deus takes em'), T('quem is plural'), T('crer takes em')], answer: 2, explanation: T('The preposition of the verb moves in front of the relative.') },
    { kind: 'match', prompt: T('Match the verb with its complement.'), pairs: [{ a: 'Eu creio', b: 'em ti' }, { a: 'Eu me esqueci', b: 'da porta aberta' }, { a: 'Eu concordo', b: 'com ele' }, { a: 'Eu obedeço', b: 'à lei' }], answer: [0, 1, 2, 3], explanation: T('Each verb takes its preposition: {em}, {de}, {com}, {a}.') },
  ],
};
