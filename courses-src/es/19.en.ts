import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('The subjunctive'),
  subtitle: T('venga tu reino, para que tengan vida'),
  section: T('Verbs'),
  bibleRef: ['MAT.6.10', 'JHN.10.10', 'LUK.23.42', 'JHN.15.12'],
  body: C(`The indicative states a fact. The subjunctive presents something as wished, uncertain or still to come. English has only traces of it, as in "I ask that he come".

## The present

Start from the "I" form and switch the vowel: {hablo}, {hable}; {tengo}, {tenga}; {digo}, {diga}. Six do not follow the "I" form: {sea} (ser), {esté} (estar), {vaya} (ir), {sepa} (saber), {dé} (dar), {haya} (haber).

## When to use it

After a wish: {quiero que vengas} "I want you to come". After {para que} "so that": {para que tengan vida}. When denying a belief: {no creo que sea así} "I do not think it is so". In wishes: {venga tu reino} "your kingdom come".

## When, in the future

English says "when you come", with the present. For something still to come, Spanish uses the present subjunctive: {cuando vengas}. With {si} "if", it is the indicative: {si vienes} "if you come".

## The past

It comes from the "they" form of the preterite, without {-ron}: {hablaron}, {hablara} or {hablase}; {tuvieron}, {tuviera} or {tuviese}. The two forms mean the same: {quería que viniera} "he wanted him to come".`),
  vocab: [
    V('desear', 'desear', 'to wish'),
    V('para que', 'para que', 'so that'),
    V('si', 'si', 'if'),
    V('voluntad', 'voluntad', 'will'),
    V('acordarse', 'acordarse', 'to remember'),
    V('esperar', 'esperar', 'to hope; to wait'),
    V('así', 'así', 'so, in this way'),
    V('salvar', 'salvar', 'to save'),
    V('pueblo', 'pueblo', 'people'),
    V('mundo', 'mundo', 'world'),
  ],
  rules: [
    { n: '1', text: T('The present "I" with the vowel switched: {tengo}, {tenga}.') },
    { n: '2', text: T('{quiero que} and {para que} take the subjunctive.') },
    { n: '3', text: T('Future: {cuando} + subjunctive; {si} + present indicative.') },
  ],
  notes: [
    { label: T('Forms in -re'), text: T('The Reina-Valera keeps an old future subjunctive: {si me fuere} "if I go", in John 14:3. In today\'s Spanish it hardly appears outside legal texts.') },
  ],
  examples: [
    { text: 'Venga tu reino.', gloss: T('Your kingdom come.') },
    { text: 'Que os améis unos a otros', gloss: T('that you love one another') },
    { text: 'Acuérdate de mí cuando vengas en tu reino.', gloss: T('Remember me when you come into your kingdom.') },
  ],
  tables: [
    { caption: T('The present subjunctive'), head: [T('Person'), 'hablar', 'tener', 'ser', 'ir'], rows: [['yo', 'hable', 'tenga', 'sea', 'vaya'], ['tú', 'hables', 'tengas', 'seas', 'vayas'], ['él, ella, usted', 'hable', 'tenga', 'sea', 'vaya'], ['nosotros', 'hablemos', 'tengamos', 'seamos', 'vayamos'], ['vosotros', 'habléis', 'tengáis', 'seáis', 'vayáis'], ['ellos, ustedes', 'hablen', 'tengan', 'sean', 'vayan']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in with the future in mind: {Cuando ___, hablamos}.'), options: [T('vendrás'), T('vengas'), T('vendrías')], answer: 1, explanation: T('After {cuando}, what has not happened yet goes in the present subjunctive, not in the future.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Quiero que tú ___ la verdad" ({decir}).'), answer: 'digas', hint: T('Start from the present "I" form.'), explanation: T('{digo} gives {diga}, and {tú} adds {-s}. {quiero que} takes the subjunctive.') },
    { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Si vengas, te doy pan'), T('Si vienes, te doy pan'), T('Si vendrás, te doy pan')], answer: 1, explanation: T('The {si} of condition, for something possible, goes with the present indicative.') },
    { kind: 'match', prompt: T('Match the infinitive with the present subjunctive.'), pairs: [{ a: 'ser', b: 'sea' }, { a: 'ir', b: 'vaya' }, { a: 'saber', b: 'sepa' }, { a: 'haber', b: 'haya' }], answer: [0, 1, 2, 3], explanation: T('They are four of the six verbs that do not follow the "I" form.') },
  ],
};
