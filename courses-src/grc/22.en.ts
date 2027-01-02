import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('The present participle'),
  subtitle: T('λύων, λύουσα, λῦον'),
  section: T('The verb'),
  bibleRef: ['JHN.3.16', 'MRK.1.16', 'MRK.1.3', 'JHN.9.25', 'JHN.1.12'],
  body: C(`The participle is verb and adjective at once. It has tense and voice, and also gender, number and case.

## The forms

{λύων} is masculine, {λύουσα} feminine, {λῦον} neuter. Masculine and neuter follow the third declension, with {-οντ-}: {λύοντος}, {λύοντι}, {λύοντα}. The feminine follows the first: {λυούσης}, {λυούσῃ}, {λύουσαν}. The middle-passive is in {-μενος}: {λυόμενος}, {λυομένη}, {λυόμενον}. From {εἰμί}: {ὤν}, {οὖσα}, {ὄν}.

## With an article

It points to the one who does the action: {πᾶς ὁ πιστεύων} "everyone who believes".

## Without an article

It usually gives the circumstances: {παράγων εἶδεν} "passing by, he saw". The participle agrees with the one who does the action: {παράγων} agrees with the subject of {εἶδεν}.

## The time

The present participle usually goes along with the main verb at the same moment, whatever the tense of that verb. The sense may be "while", "because", "although": in {τυφλὸς ὢν ἄρτι βλέπω}, "blind as I was, now I see", it is the context that shows the contrast.`),
  vocab: [
    V('πᾶς', 'πᾶς', 'every, all'),
    V('παράγω', 'παράγω', 'to pass by'),
    V('βοάω', 'βοάω', 'to cry out'),
    V('θάλασσα', 'θάλασσα', 'sea'),
    V('ὤν', 'εἰμί', 'being'),
    V('ζῶν', 'ζάω', 'living'),
    V('ἐρχόμενος', 'ἔρχομαι', 'coming'),
    V('παρά', 'παρά', 'beside, along (with accusative)'),
    V('εἰς', 'εἰς', 'into, to (with accusative)'),
  ],
  rules: [
    { n: '1', text: T('Masculine and neuter with {-οντ-}; feminine with {-ουσ-}.') },
    { n: '2', text: T('Middle-passive: {-μενος}, {-μένη}, {-μενον}, like {ἀγαθός}.') },
    { n: '3', text: T('With an article the participle points to someone; without it, it usually describes the circumstance.') },
  ],
  notes: [
    { label: T('A form that looks like the verb'), text: T('{λύουσιν} can be "they loose" or the dative plural of the participle, "to those who loose". In John 1:12, {τοῖς πιστεύουσιν} has an article: it is the participle, "to those who believe".') },
  ],
  examples: [
    { text: 'ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν … ἔχῃ ζωὴν αἰώνιον', translit: 'hina pas ho pisteuōn eis auton … echē zōēn aiōnion', gloss: T('so that everyone who believes in him may have eternal life') },
    { text: 'παράγων παρὰ τὴν θάλασσαν τῆς Γαλιλαίας εἶδεν Σίμωνα', translit: 'paragōn para tēn thalassan tēs Galilaias eiden Simōna', gloss: T('Passing along by the Sea of Galilee, he saw Simon.') },
    { text: 'φωνὴ βοῶντος ἐν τῇ ἐρήμῳ', translit: 'phōnē boōntos en tē erēmō', gloss: T('A voice of one crying out in the desert.') },
  ],
  tables: [
    { caption: T('The present active participle'), head: [T('Case'), T('Masculine'), T('Feminine'), T('Neuter')], rows: [[T('nominative singular'), 'λύων', 'λύουσα', 'λῦον'], [T('genitive singular'), 'λύοντος', 'λυούσης', 'λύοντος'], [T('dative singular'), 'λύοντι', 'λυούσῃ', 'λύοντι'], [T('accusative singular'), 'λύοντα', 'λύουσαν', 'λῦον'], [T('nominative plural'), 'λύοντες', 'λύουσαι', 'λύοντα'], [T('genitive plural'), 'λυόντων', 'λυουσῶν', 'λυόντων'], [T('dative plural'), 'λύουσι(ν)', 'λυούσαις', 'λύουσι(ν)'], [T('accusative plural'), 'λύοντας', 'λυούσας', 'λύοντα']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {φωνὴ βοῶντος}, why is the participle in the genitive?'), options: [T('It agrees with {φωνή}.'), T('It is "of one crying out".'), T('It is the object of the verb.')], answer: 1, explanation: T('{φωνή} is feminine nominative; {βοῶντος} is masculine genitive and tells whose voice it is.') },
  exercises: [
    { kind: 'fill', prompt: T('Put {πιστεύω} in the present participle, masculine plural: "οἱ ___" ("those who believe").'), answer: 'πιστεύοντες', hint: T('Compare {λύοντες}.'), explanation: T('Third-declension nominative plural: {-οντ-} + {-ες}.') },
    { kind: 'choose', prompt: T('In {παράγων … εἶδεν Σίμωνα}, who was passing by?'), options: [T('Simon'), T('the subject of {εἶδεν}'), T('the text does not show')], answer: 1, explanation: T('{παράγων} is nominative, like the subject. {Σίμωνα} is accusative.') },
    { kind: 'match', prompt: T('Match the article with the participle that agrees.'), pairs: [{ a: 'ὁ', b: 'λύων' }, { a: 'ἡ', b: 'λύουσα' }, { a: 'τοῦ', b: 'λύοντος' }, { a: 'τούς', b: 'λύοντας' }], answer: [0, 1, 2, 3], explanation: T('Article and participle have the same gender, number and case.') },
  ],
};
