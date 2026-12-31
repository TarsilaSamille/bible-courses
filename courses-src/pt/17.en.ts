import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The other pronouns'),
  subtitle: T('meu, teu, seu; este, aquele; alguém; cujo'),
  section: T('Pronouns'),
  bibleRef: ['JHN.1.6', 'JHN.14.1', 'LUK.15.24', 'JHN.1.12', '1CO.13.7'],
  body: C(`Some pronouns say whose, which one and who, without repeating the noun.

## The possessives

{meu} "my", {teu} "your", {seu} "his, her, your", {nosso} "our", {vosso} "your" plural, {seu} "their". They agree with the thing possessed: {meu pai} "my father", {minha casa} "my house", {vossos filhos} "your children". In Brazil the article before them is optional: {minha casa} or {a minha casa}. Portugal normally uses it.

## seu or dele

{seu} can be "his", "her", "their" or "your" with {você}. To be clear, use {dele}, {dela}, {deles}, {delas} after the noun: {a casa dela} "her house".

## este, esse, aquele

In the standard, {este} points to what is near the speaker, {esse} to what is near the listener, {aquele} to what is far from both. {isto}, {isso}, {aquilo} have no noun beside them. They join with {de} and {em}: {deste} "of this", {nesse} "in that". With {a}, only {aquele}, {aquela} and {aquilo} join: {àquele} "to that".

## The indefinites

{alguém} "someone" and {ninguém} "no one" are for people; {algo} "something" and {nada} "nothing", for things. {cada} "each" does not change. {tudo} "everything" stands alone: {tudo sofre} "bears all things"; {todo} goes with a noun.

## The relatives

{que} "who, which, that" is the most used. {quem}, with a preposition, is for people: {de quem eu dizia} "of whom I was saying". {cujo} is "whose", and agrees with what follows: {cujo nome} "whose name", {cuja filha} "whose daughter".`),
  vocab: [
    V('meu', 'meu', 'my, mine'),
    V('vosso', 'vosso', 'your (plural)'),
    V('seu', 'seu', 'his, her, their, your'),
    V('este', 'este', 'this'),
    V('aquele', 'aquele', 'that (over there)'),
    V('alguém', 'alguém', 'someone'),
    V('tudo', 'tudo', 'everything'),
    V('cada', 'cada', 'each'),
    V('cujo', 'cujo', 'whose'),
    V('varão', 'varão', 'man'),
  ],
  rules: [
    { n: '1', text: T('The possessive agrees with the thing possessed, not with the owner.') },
    { n: '2', text: T('{este} near me, {esse} near you, {aquele} far from us.') },
    { n: '3', text: T('After {cujo} comes the noun, with no article.') },
  ],
  notes: [
    { label: T('In speech'), text: T('In Brazil, conversation mixes {este} and {esse}, and {cujo} is hardly heard. For reading the Bible, the distinction and {cujo} are still useful.') },
  ],
  examples: [
    { text: 'Houve um homem enviado de Deus, cujo nome era João.', gloss: T('There was a man sent from God, whose name was John.') },
    { text: 'Não se turbe o vosso coração', gloss: T('Do not let your heart be troubled.') },
    { text: 'este meu filho estava morto e reviveu', gloss: T('This son of mine was dead and came to life again.') },
    { text: 'tudo sofre, tudo crê, tudo espera, tudo suporta', gloss: T('It bears all things, believes all things, hopes all things, endures all things.') },
  ],
  tables: [
    { caption: T('The possessives'), head: [T('Owner'), T('Masculine'), T('Feminine'), 'Plural'], rows: [['eu', 'meu', 'minha', 'meus, minhas'], ['tu', 'teu', 'tua', 'teus, tuas'], ['ele, ela, você', 'seu', 'sua', 'seus, suas'], ['nós', 'nosso', 'nossa', 'nossos, nossas'], ['vós', 'vosso', 'vossa', 'vossos, vossas'], ['eles, elas, vocês', 'seu', 'sua', 'seus, suas']] },
  ],
  exercise: { kind: 'choose', prompt: T('João speaks of Maria\'s book. Which sentence leaves no doubt?'), options: [T('João leu o seu livro.'), T('João leu o livro dele.'), T('João leu o livro dela.')], answer: 2, explanation: T('{dela} can only refer to a woman. {seu} could be João\'s own or {você}\'s.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "uma mulher ___ filha era doente" (possession: "a woman whose daughter was ill").'), answer: 'cuja', hint: T('Make it agree with {filha}.'), explanation: T('{cujo} agrees with the thing possessed, and {filha} is feminine.') },
    { kind: 'choose', prompt: T('Which sentence uses {tudo} or {todo} correctly?'), options: [T('Deus fez tudo homem.'), T('Deus fez tudos os homens.'), T('Deus fez tudo.')], answer: 2, explanation: T('{tudo} stands alone and does not change. With a noun use {todo}: {todo homem}, {todos os homens}.') },
    { kind: 'match', prompt: T('Match the form with its parts.'), pairs: [{ a: 'deste', b: 'de + este' }, { a: 'naquele', b: 'em + aquele' }, { a: 'àquele', b: 'a + aquele' }, { a: 'nisso', b: 'em + isso' }], answer: [0, 1, 2, 3], explanation: T('The demonstrative joins the preposition, as the article does.') },
  ],
};
