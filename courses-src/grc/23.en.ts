import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('The aorist and perfect participles'),
  subtitle: T('λύσας, λαβών, λυθείς, λελυκώς'),
  section: T('The verb'),
  bibleRef: ['MRK.14.22', 'MAT.2.10', 'JHN.20.29', 'EPH.2.8'],
  body: C(`These participles tell what happened around the main verb, often before it.

## The aorist

The active is {λύσας}, {λύσασα}, {λῦσαν}: "having loosed". There is no augment. The second aorist has its own stem and endings like those of {λύων}: {λαβών}, {λαβοῦσα}, {λαβόν} "having taken". The passive is {λυθείς}, {λυθεῖσα}, {λυθέν} "having been loosed".

## The time

Usually the action comes before the main verb: {ἰδόντες τὸν ἀστέρα ἐχάρησαν} "when they saw the star, they rejoiced". But it may be the same action: {ἀποκριθεὶς εἶπεν} is "answering, he said", not two speeches.

## Several in a row

This part of Mark 14:22 has two participles and two verbs: {λαβὼν ἄρτον εὐλογήσας ἔκλασεν καὶ ἔδωκεν}. In English we can say "he took bread, blessed, broke it and gave it".

## The perfect

It shows a state: {λελυκώς}, {λελυκυῖα}, {λελυκός} in the active; {λελυμένος}, {-μένη}, {-μένον} in the middle-passive. {σεσῳσμένοι} is "saved", people who were saved and are in that state.`),
  vocab: [
    V('εὐλογέω', 'εὐλογέω', 'to bless'),
    V('εὐχαριστέω', 'εὐχαριστέω', 'to give thanks'),
    V('κλάω', 'κλάω', 'to break (bread)'),
    V('ἀστήρ', 'ἀστήρ', 'star'),
    V('χαίρω', 'χαίρω', 'to rejoice'),
    V('μακάριος', 'μακάριος', 'blessed, happy'),
    V('λαβών', 'λαμβάνω', 'having taken'),
    V('ἰδών', 'ὁράω', 'having seen'),
    V('εἰπών', 'λέγω', 'having said'),
  ],
  rules: [
    { n: '1', text: T('Aorist participle: no augment, often for an earlier action.') },
    { n: '2', text: T('Second aorist: {-ών}, {-οῦσα}, {-όν}, with the accent on the ending.') },
    { n: '3', text: T('Perfect: reduplication and the sense of a state.') },
  ],
  notes: [
    { label: T('Two verbs at the Supper'), text: T('Over the bread, Mark 14:22 says {εὐλογήσας} "having blessed", and Luke 22:19 says {εὐχαριστήσας} "having given thanks". Mark uses {εὐχαριστήσας} in the next verse, over the cup.') },
  ],
  examples: [
    { text: 'λαβὼν ἄρτον εὐλογήσας ἔκλασεν καὶ ἔδωκεν αὐτοῖς', translit: 'labōn arton eulogēsas eklasen kai edōken autois', gloss: T('He took bread, blessed, broke it and gave it to them.') },
    { text: 'ἰδόντες δὲ τὸν ἀστέρα ἐχάρησαν χαρὰν μεγάλην σφόδρα', translit: 'idontes de ton astera echarēsan charan megalēn sphodra', gloss: T('When they saw the star, they rejoiced with very great joy.') },
    { text: 'μακάριοι οἱ μὴ ἰδόντες καὶ πιστεύσαντες', translit: 'makarioi hoi mē idontes kai pisteusantes', gloss: T('Blessed are those who have not seen and have believed.') },
    { text: 'τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως', translit: 'tē gar chariti este sesōsmenoi dia pisteōs', gloss: T('For by grace you have been saved, through faith.') },
  ],
  tables: [
    { caption: T('Participles in the nominative'), head: [T('Tense and voice'), T('Masculine'), T('Feminine'), T('Neuter'), T('Masculine genitive')], rows: [[T('aorist active'), 'λύσας', 'λύσασα', 'λῦσαν', 'λύσαντος'], [T('second aorist active'), 'λαβών', 'λαβοῦσα', 'λαβόν', 'λαβόντος'], [T('aorist passive'), 'λυθείς', 'λυθεῖσα', 'λυθέν', 'λυθέντος'], [T('perfect active'), 'λελυκώς', 'λελυκυῖα', 'λελυκός', 'λελυκότος'], [T('perfect middle-passive'), 'λελυμένος', 'λελυμένη', 'λελυμένον', 'λελυμένου']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which participle is aorist passive?'), options: [T('λύσας'), T('λελυμένος'), T('λυθείς')], answer: 2, explanation: T('The {θ} comes from the passive sign {-θη-}. {λύσας} is active and {λελυμένος}, with reduplication, is perfect.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {λαμβάνω} in the aorist participle, masculine nominative singular: ___'), answer: 'λαβών', hint: T('Start from {ἔλαβον}, without the augment.'), explanation: T('Stem {λαβ-} + {-ών}, with the accent on the ending: "having taken".') },
    { kind: 'choose', prompt: T('In Ephesians 2:8, {ἐστε σεσῳσμένοι} presents:'), options: [T('a command'), T('a future action'), T('a state resulting from an action')], answer: 2, explanation: T('It is {εἰμί} in the present with a perfect passive participle: "you have been saved and are so".') },
    { kind: 'match', prompt: T('Match the participle with the dictionary verb.'), pairs: [{ a: 'ἰδών', b: 'ὁράω' }, { a: 'ἐλθών', b: 'ἔρχομαι' }, { a: 'εἰπών', b: 'λέγω' }, { a: 'ἀποκριθείς', b: 'ἀποκρίνομαι' }], answer: [0, 1, 2, 3], explanation: T('The participle uses the aorist stem: {εἶδον}, {ἦλθον}, {εἶπον}, {ἀπεκρίθην}.') },
  ],
};
