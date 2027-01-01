import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Personal pronouns'),
  subtitle: T('ἐγώ, σύ, αὐτός'),
  section: T('Pronouns'),
  bibleRef: ['JHN 15:16', '1CO 12:5', '1TH 4:16', 'JHN 1:5', '1JN 4:19'],
  body: C(`Pronouns have cases too.

## I and you

{ἐγώ} "I" has {μου} "my, of me", {μοι} "to me", {με} "me". {σύ} "you" has {σου}, {σοι}, {σε}. The forms {ἐμοῦ}, {ἐμοί}, {ἐμέ}, and also {σοῦ}, {σοί}, {σέ} with an accent, are stronger and are common after prepositions.

## We and you (several)

{ἡμεῖς} "we" and {ὑμεῖς} "you" differ only in the first letter. {η} is "we", {υ} is "you": {ἡμῶν} "our", {ὑμῶν} "your".

## The possessive

For "my father" Greek says "the father of me": {ὁ πατήρ μου}.

## The three uses of {αὐτός}

Alone and outside the nominative, {αὐτός} is our "him, her, it": {αὐτόν} "him", {αὐτῇ} "to her", {αὐτοῦ} "his". Next to a noun but without an article right before it, it is "himself": {αὐτὸς ὁ κύριος} "the Lord himself". Right after the article, it is "the same": {ὁ αὐτὸς κύριος} "the same Lord".

## Gender follows the word

{αὐτό} in John 1:5 refers back to {τὸ φῶς}, a neuter; here English "it" fits well.`),
  vocab: [
    V('ἡμεῖς', 'ἡμεῖς', 'we'),
    V('ὑμεῖς', 'ὑμεῖς', 'you (several)'),
    V('αὐτός', 'αὐτός', 'he; self, same'),
    V('μου', 'ἐγώ', 'my, of me'),
    V('σε', 'σύ', 'you (object)'),
    V('ἐκλέγομαι', 'ἐκλέγομαι', 'to choose'),
    V('καταλαμβάνω', 'καταλαμβάνω', 'to seize, to overcome'),
    V('οὕτως', 'οὕτως', 'thus, so'),
    V('πρός', 'πρός', 'to, with (with accusative)'),
  ],
  rules: [
    { n: '1', text: T('{ἡμ-} is "we"; {ὑμ-} is "you" (several).') },
    { n: '2', text: T('A subject pronoun appears for emphasis or contrast.') },
    { n: '3', text: T('{αὐτὸς ὁ}: "himself". {ὁ αὐτός}: "the same".') },
  ],
  notes: [
    { label: T('{Αὐτός} as a subject'), text: T('In the nominative without a noun, {αὐτός} gives emphasis: "he himself" or just a strong "he". In 1 John 4:19, {αὐτὸς πρῶτος ἠγάπησεν ἡμᾶς} is "he loved us first".') },
  ],
  examples: [
    { text: 'οὐχ ὑμεῖς με ἐξελέξασθε, ἀλλ’ ἐγὼ ἐξελεξάμην ὑμᾶς', translit: 'ouch hymeis me exelexasthe, all’ egō exelexamēn hymas', gloss: T('You did not choose me, but I chose you.') },
    { text: 'ὁ αὐτὸς κύριος', translit: 'ho autos kyrios', gloss: T('the same Lord') },
    { text: 'αὐτὸς ὁ κύριος … καταβήσεται ἀπ’ οὐρανοῦ', translit: 'autos ho kyrios … katabēsetai ap’ ouranou', gloss: T('The Lord himself will come down from heaven.') },
    { text: 'ἡ σκοτία αὐτὸ οὐ κατέλαβεν', translit: 'hē skotia auto ou katelaben', gloss: T('The darkness did not overcome it.') },
  ],
  tables: [
    { caption: T('Personal pronouns'), head: [T('Case'), T('I'), T('you (one)'), T('we'), T('you (several)')], rows: [[T('nominative'), 'ἐγώ', 'σύ', 'ἡμεῖς', 'ὑμεῖς'], [T('genitive'), 'ἐμοῦ, μου', 'σοῦ, σου', 'ἡμῶν', 'ὑμῶν'], [T('dative'), 'ἐμοί, μοι', 'σοί, σοι', 'ἡμῖν', 'ὑμῖν'], [T('accusative'), 'ἐμέ, με', 'σέ, σε', 'ἡμᾶς', 'ὑμᾶς']] },
    { caption: T('αὐτός: he, she, it'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'αὐτός', 'αὐτή', 'αὐτό'], [T('genitive singular'), 'αὐτοῦ', 'αὐτῆς', 'αὐτοῦ'], [T('dative singular'), 'αὐτῷ', 'αὐτῇ', 'αὐτῷ'], [T('accusative singular'), 'αὐτόν', 'αὐτήν', 'αὐτό'], [T('nominative plural'), 'αὐτοί', 'αὐταί', 'αὐτά'], [T('genitive plural'), 'αὐτῶν', 'αὐτῶν', 'αὐτῶν'], [T('dative plural'), 'αὐτοῖς', 'αὐταῖς', 'αὐτοῖς'], [T('accusative plural'), 'αὐτούς', 'αὐτάς', 'αὐτά']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ὁ αὐτὸς λόγος} means:'), options: [T('the same word'), T('his word'), T('the word itself')], answer: 0, explanation: T('Right after the article, {αὐτός} is "the same". "The word itself" would be {αὐτὸς ὁ λόγος}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in "our", the genitive of {ἡμεῖς}: "ὁ πατὴρ ___".'), answer: 'ἡμῶν', hint: T('The ending is that of the genitive plural.'), explanation: T('{ἡμῶν} is "of us". With {υ}, {ὑμῶν}, it would be "of you".') },
    { kind: 'choose', prompt: T('In {ἡ σκοτία αὐτὸ οὐ κατέλαβεν}, {αὐτό} refers to:'), options: [T('τὸ φῶς'), T('ἡ σκοτία'), T('ὁ λόγος')], answer: 0, explanation: T('{αὐτό} is neuter, and the only neuter noun of the three is {φῶς}.') },
    { kind: 'match', prompt: T('Match the pronoun with its meaning.'), pairs: [{ a: 'μοι', b: T('to me') }, { a: 'ἡμῖν', b: T('to us') }, { a: 'ὑμῖν', b: T('to you (several)') }, { a: 'αὐτῇ', b: T('to her') }], answer: [0, 1, 2, 3], explanation: T('All are datives, the "to whom" case.') },
  ],
};
