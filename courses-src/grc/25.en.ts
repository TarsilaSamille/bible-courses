import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Sentences with "if"'),
  subtitle: T('εἰ, ἐάν, ἄν'),
  section: T('The sentence'),
  bibleRef: ['MAT.4.3', 'JHN.8.31', 'JHN.11.21', 'JHN.5.46'],
  body: C(`Greek has two words for "if" and three main patterns.

## {εἰ} with the indicative

{εἰ υἱὸς εἶ τοῦ θεοῦ} "if you are God's Son". The speaker takes the condition as the starting point of the argument. That does not mean it is true, nor that it should be translated "since".

## {ἐάν} with the subjunctive

{ἐάν} "if" points to something open that may happen: {ἐὰν ὑμεῖς μείνητε} "if you remain". The other verb can be present, future or imperative.

## {εἰ} with a past tense, and {ἄν}

This is the condition contrary to fact. {εἰ} comes with a past indicative, and the other part usually has {ἄν}, which is not translated on its own: {εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν} "if you had been here, he would not have died". The imperfect often speaks of the present, and the aorist of the past.

## Unless

{εἰ μή} is "except", and {ἐὰν μή}, "unless".`),
  vocab: [
    V('εἰ', 'εἰ', 'if'),
    V('ἄν', 'ἄν', 'particle of condition'),
    V('ἀληθῶς', 'ἀληθῶς', 'truly'),
    V('ἀδελφός', 'ἀδελφός', 'brother'),
    V('λίθος', 'λίθος', 'stone'),
    V('Μωϋσῆς', 'Μωϋσῆς', 'Moses'),
    V('ἐμός', 'ἐμός', 'my'),
    V('μείνητε', 'μένω', 'you may remain'),
    V('ἀπέθανεν', 'ἀποθνῄσκω', 'he died'),
  ],
  rules: [
    { n: '1', text: T('{εἰ} + indicative: condition taken as the basis of the argument.') },
    { n: '2', text: T('{ἐάν} + subjunctive: open condition.') },
    { n: '3', text: T('{εἰ} + past, with {ἄν} in the other part: contrary to fact.') },
  ],
  notes: [
    { label: T('The word {ἐάν}'), text: T('{ἐάν} came from joining {εἰ} and {ἄν}. Sometimes {ἄν} or {ἐάν} stands beside "who": {ὃς ἄν} with the subjunctive is "whoever".') },
  ],
  examples: [
    { text: 'εἰ υἱὸς εἶ τοῦ θεοῦ, εἰπὲ ἵνα οἱ λίθοι οὗτοι ἄρτοι γένωνται', translit: 'ei hyios ei tou theou, eipe hina hoi lithoi houtoi artoi genōntai', gloss: T('If you are God\'s Son, tell these stones to become loaves of bread.') },
    { text: 'ἐὰν ὑμεῖς μείνητε ἐν τῷ λόγῳ τῷ ἐμῷ, ἀληθῶς μαθηταί μού ἐστε', translit: 'ean hymeis meinēte en tō logō tō emō, alēthōs mathētai mou este', gloss: T('If you remain in my word, you are truly my disciples.') },
    { text: 'κύριε, εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν ὁ ἀδελφός μου', translit: 'kyrie, ei ēs hōde, ouk an apethanen ho adelphos mou', gloss: T('Lord, if you had been here, my brother would not have died.') },
    { text: 'εἰ γὰρ ἐπιστεύετε Μωϋσεῖ, ἐπιστεύετε ἂν ἐμοί', translit: 'ei gar episteuete Mōysei, episteuete an emoi', gloss: T('For if you believed Moses, you would believe me.') },
  ],
  tables: [
    { caption: T('Three patterns'), head: [T('With "if"'), T('Other part'), T('Meaning')], rows: [[T('εἰ + indicative'), T('various tenses and moods'), T('basis of the argument')], [T('ἐάν + subjunctive'), T('present, future, imperative'), T('open condition')], [T('εἰ + past indicative'), T('past indicative, usually with ἄν'), T('contrary to fact')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Martha says {εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν}. What does the sentence assume?'), options: [T('That Jesus was there.'), T('That Jesus was not there.'), T('That the brother did not die.')], answer: 1, explanation: T('{εἰ} with a past tense and {ἄν} in the other part speak of what did not happen.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the word for "if" that takes the subjunctive: "___ μείνητε".'), answer: ['ἐάν', 'ἐὰν'], hint: T('It has three letters.'), explanation: T('{μείνητε} is subjunctive, with {η}; an open condition begins with {ἐάν}.') },
    { kind: 'choose', prompt: T('What does {εἰ υἱὸς εἶ τοῦ θεοῦ} say about the truth of the condition?'), options: [T('It states that it is false.'), T('It takes it as a basis, proving nothing.'), T('It says that it is future.')], answer: 1, explanation: T('{εἰ} with the present indicative sets the condition as a starting point; the context tells the rest.') },
    { kind: 'match', prompt: T('Match the phrase with its meaning.'), pairs: [{ a: 'ἐὰν πιστεύσῃς', b: T('if you come to believe') }, { a: 'εἰ πιστεύεις', b: T('if you believe') }, { a: 'ὃς ἂν πιστεύσῃ', b: T('whoever believes') }, { a: 'εἰ μή', b: T('except') }], answer: [0, 1, 2, 3], explanation: T('{ἐάν} and {ἄν} go with the subjunctive; {εἰ} goes here with the indicative.') },
  ],
};
