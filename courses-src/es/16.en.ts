import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('The perfect, participle and gerund'),
  subtitle: T('he venido, has dicho, está orando'),
  section: T('Verbs'),
  bibleRef: ['LUK.15.18', 'JHN.10.10', 'JHN.13.34'],
  body: C(`There is another past, made with the present of {haber} and the participle: {he venido} "I have come".

## The participle

{-ar} makes {-ado}: {hablado} "spoken". {-er} and {-ir} make {-ido}: {comido} "eaten", {venido} "come". Some are irregular: {hecho} "done", {dicho} "said", {visto} "seen", {escrito} "written", {puesto} "put", {muerto} "died, dead", {abierto} "opened", {vuelto} "returned".

## With haber

{he}, {has}, {ha}, {hemos}, {habéis}, {han} + participle. The participle does not agree: {ella ha venido}. Nothing comes between the two verbs: {no he visto} "I have not seen". The helping verb is {haber}, not {tener}.

## What it says

It ties a past event to the present, much like the English "have done": {he pecado} "I have sinned", and it weighs now. In the Americas the preterite often takes its place.

## The gerund

{-ar} makes {-ando}; {-er} and {-ir} make {-iendo}: {orando}, {comiendo}. With {estar}, it shows the action in progress: {está orando} "he is praying". Some change: {diciendo}, {durmiendo}, {leyendo}. After a preposition Spanish uses the infinitive, not this form.`),
  vocab: [
    V('haber', 'haber', 'to have (auxiliary)'),
    V('hecho', 'hacer', 'done, made'),
    V('dicho', 'decir', 'said'),
    V('visto', 'ver', 'seen'),
    V('escrito', 'escribir', 'written'),
    V('pecar', 'pecar', 'to sin'),
    V('contra', 'contra', 'against'),
    V('aprender', 'aprender', 'to learn'),
    V('abundancia', 'abundancia', 'abundance'),
    V('como', 'como', 'as, like'),
  ],
  rules: [
    { n: '1', text: T('Present of {haber} + participle without agreement.') },
    { n: '2', text: T('Participle: {-ado}, {-ido}; irregular {hecho}, {dicho}, {visto}, {escrito}, {puesto}.') },
    { n: '3', text: T('{estar} + {-ando} or {-iendo}: action in progress.') },
  ],
  notes: [
    { label: T('Before another past'), text: T('With the imperfect of {haber}, the event comes before another one: {había venido} "he had come". The Reina-Valera also uses {hubo tomado}, close in meaning and rare today.') },
  ],
  examples: [
    { text: 'he pecado contra el cielo y contra ti', gloss: T('I have sinned against heaven and against you.') },
    { text: 'yo he venido para que tengan vida', gloss: T('I have come so that they may have life.') },
    { text: 'como yo os he amado', gloss: T('as I have loved you') },
  ],
  tables: [
    { caption: T('haber and the participle'), head: [T('Person'), 'haber', 'hablar', 'venir', 'decir'], rows: [['yo', 'he', 'hablado', 'venido', 'dicho'], ['tú', 'has', 'hablado', 'venido', 'dicho'], ['él, ella, usted', 'ha', 'hablado', 'venido', 'dicho'], ['nosotros', 'hemos', 'hablado', 'venido', 'dicho'], ['vosotros', 'habéis', 'hablado', 'venido', 'dicho'], ['ellos, ustedes', 'han', 'hablado', 'venido', 'dicho']] },
  ],
  exercise: { kind: 'choose', prompt: T('Which sentence is right?'), options: [T('Ella ha venida'), T('Ella ha venido'), T('Ella tiene venido')], answer: 1, explanation: T('With {haber} the participle does not change, and the helping verb is not {tener}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in with the participle of {ver}: "No he ___ al rey".'), answer: 'visto', hint: T('It is irregular: it does not end in {-ido}.'), explanation: T('{ver} makes {visto}: {no he visto} "I have not seen".') },
    { kind: 'choose', prompt: T('{Está orando} means that he:'), options: [T('has finished praying'), T('is praying at this moment'), T('will pray tomorrow')], answer: 1, explanation: T('{estar} + gerund shows the action in progress.') },
    { kind: 'match', prompt: T('Match the infinitive with the participle.'), pairs: [{ a: 'hacer', b: 'hecho' }, { a: 'poner', b: 'puesto' }, { a: 'morir', b: 'muerto' }, { a: 'volver', b: 'vuelto' }], answer: [0, 1, 2, 3], explanation: T('All four are irregular and very frequent in the Bible.') },
  ],
};
