import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('The genitive absolute and the infinitive with article'),
  subtitle: T('αὐτοῦ λαλοῦντος; ἐν τῷ σπείρειν'),
  section: T('The sentence'),
  bibleRef: ['MRK.5.35', 'MRK.1.32', 'MRK.4.4-6', 'MRK.1.14', 'JHN.17.5'],
  body: C(`Greek has two compact ways of saying "when", "while", "because".

## The genitive absolute

It is two words in the genitive, a noun or pronoun and a participle, with a subject of its own, usually different from that of the sentence: {αὐτοῦ λαλοῦντος ἔρχονται} "while he was speaking, some people come". One is speaking; others arrive.

With a present participle the sense is usually "while". With an aorist, "after, when": {ὀψίας γενομένης} "when evening came".

## The infinitive with an article

With the neuter article, the infinitive becomes a noun and accepts a preposition.

{ἐν τῷ σπείρειν} "in sowing, while he sowed". {διὰ τὸ μὴ ἔχειν ῥίζαν} "because it had no root". {μετὰ τὸ παραδοθῆναι} "after being handed over". {πρὸ τοῦ εἶναι} "before being". {εἰς τό} with an infinitive usually tells the purpose, "in order to".

## Who acts

The subject of this infinitive is in the accusative: {μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην} "after John was handed over".`),
  vocab: [
    V('ἔτι', 'ἔτι', 'still, yet'),
    V('ὀψία', 'ὀψία', 'evening'),
    V('σπείρω', 'σπείρω', 'to sow'),
    V('ῥίζα', 'ῥίζα', 'root'),
    V('ἥλιος', 'ἥλιος', 'sun'),
    V('διά', 'διά', 'because of (with accusative)'),
    V('μετά', 'μετά', 'after (with accusative)'),
    V('πρό', 'πρό', 'before (with genitive)'),
    V('ξηραίνω', 'ξηραίνω', 'to dry up'),
  ],
  rules: [
    { n: '1', text: T('Genitive absolute: noun or pronoun + participle, both in the genitive.') },
    { n: '2', text: T('{ἐν τῷ}: while. {διὰ τό}: because. {μετὰ τό}: after. {πρὸ τοῦ}: before.') },
    { n: '3', text: T('The subject of the infinitive is in the accusative.') },
  ],
  notes: [
    { label: T('Not always so absolute'), text: T('The classical rule asks for a subject that does not appear in the rest of the sentence. In the New Testament this is sometimes not kept: the person in the genitive comes back later in another case. Translate it the same way.') },
  ],
  examples: [
    { text: 'ἔτι αὐτοῦ λαλοῦντος ἔρχονται ἀπὸ τοῦ ἀρχισυναγώγου', translit: 'eti autou lalountos erchontai apo tou archisynagōgou', gloss: T('While he was still speaking, some people come from the synagogue leader\'s house.') },
    { text: 'Ὀψίας δὲ γενομένης, ὅτε ἔδυ ὁ ἥλιος', translit: 'opsias de genomenēs, hote edy ho hēlios', gloss: T('When evening came, once the sun had set') },
    { text: 'διὰ τὸ μὴ ἔχειν ῥίζαν ἐξηράνθη', translit: 'dia to mē echein rhizan exēranthē', gloss: T('Because it had no root, it withered.') },
    { text: 'πρὸ τοῦ τὸν κόσμον εἶναι', translit: 'pro tou ton kosmon einai', gloss: T('before the world existed') },
  ],
  tables: [
    { caption: T('Preposition + article + infinitive'), head: [T('Phrase'), T('Meaning'), T('Example')], rows: [['ἐν τῷ', T('while, in'), 'ἐν τῷ σπείρειν'], ['διὰ τό', T('because'), 'διὰ τὸ μὴ ἔχειν'], ['μετὰ τό', T('after'), 'μετὰ τὸ παραδοθῆναι'], ['πρὸ τοῦ', T('before'), 'πρὸ τοῦ εἶναι'], ['εἰς τό', T('in order to'), 'εἰς τὸ σῶσαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {ἔτι αὐτοῦ λαλοῦντος ἔρχονται}, who is speaking?'), options: [T('the person shown by {αὐτοῦ}'), T('those who arrive'), T('everyone at once')], answer: 0, explanation: T('The pronoun and the participle are genitive singular and form a pair. Those who arrive are the subject of {ἔρχονται}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the article: "διὰ ___ μὴ ἔχειν ῥίζαν" ("because it had no root").'), answer: ['τό', 'τὸ'], hint: T('The infinitive counts as a neuter singular noun; the case here is accusative.'), explanation: T('{διά} meaning "because of" takes the accusative, and the neuter article is {τό}.') },
    { kind: 'choose', prompt: T('{μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην} means:'), options: [T('after John was handed over'), T('before John was handed over'), T('because John was handed over')], answer: 0, explanation: T('{μετά} with the accusative is "after", and {τὸν Ἰωάννην} is the subject of the passive infinitive.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'ἐν τῷ λέγειν', b: T('while saying') }, { a: 'διὰ τὸ λέγειν', b: T('because of saying') }, { a: 'μετὰ τὸ λέγειν', b: T('after saying') }, { a: 'πρὸ τοῦ λέγειν', b: T('before saying') }], answer: [0, 1, 2, 3], explanation: T('The infinitive is the same; the preposition and the case of the article change the meaning.') },
  ],
};
