import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('The past: passato prossimo'),
  subtitle: T('ho parlato, sono venuto'),
  section: T('The past and reading'),
  bibleRef: ['JHN.1.10-12', 'JHN.20.29', 'JHN.1.14'],
  body: C(`The most common past has two parts: {avere} or {essere} in the present, plus the participle. {ho parlato} is "I spoke" or "I have spoken".

## The participle

{-are} gives {-ato}: {parlato}. {-ere} gives {-uto}: {creduto}. {-ire} gives {-ito}: {dormito}. Several are irregular: {fatto} "done", {detto} "said", {scritto} "written", {visto} "seen", {venuto} "come".

## avere or essere

Most use {avere}. {essere} is used with verbs of going, coming, being born, dying, staying and becoming, and with all reflexives: {sono andato}, {è nato}, {è diventato}.

## Agreement

With {essere}, the participle agrees with the subject: {Maria è venuta}, {i discepoli sono venuti}. With {avere} it stays in {-o}, unless {lo}, {la}, {li} or {le} comes before: {l’ho vista} "I saw her".

## The other past

The Bible also uses the {passato remoto}, a single word: {disse} "said", {venne} "came". It narrates distant events. {disse} and {ha detto} are not the same tense.`),
  vocab: [
    V('creduto', 'credere', 'believed'),
    V('detto', 'dire', 'said'),
    V('fatto', 'fare', 'done, made'),
    V('scritto', 'scrivere', 'written'),
    V('visto', 'vedere', 'seen'),
    V('venuto', 'venire', 'come'),
    V('nato', 'nascere', 'born'),
    V('diventato', 'diventare', 'become'),
    V('ricevuto', 'ricevere', 'received'),
    V('abitare', 'abitare', 'to dwell'),
  ],
  rules: [
    { n: '1', text: T('Past = {avere} or {essere} in the present + participle.') },
    { n: '2', text: T('With {essere}, the participle agrees with the subject.') },
    { n: '3', text: T('Go, come, be born, die, stay, become and reflexives: {essere}.') },
  ],
  notes: [
    { label: T('Partire'), text: T('"I left" is {sono partito}, with {essere}, because it is a verb of going, like {andare}.') },
  ],
  examples: [
    { text: 'È venuto in casa sua e i suoi non l’hanno ricevuto', gloss: T('He came to his own home, and his own did not receive him.') },
    { text: 'Perché mi hai visto, tu hai creduto', gloss: T('Because you have seen me, you have believed.') },
    { text: 'E la Parola è diventata carne', gloss: T('And the Word became flesh.') },
  ],
  tables: [
    { caption: T('avere or essere'), head: [T('Verb'), T('Auxiliary'), T('Example')], rows: [['parlare', 'avere', 'ho parlato'], ['vedere', 'avere', 'ho visto'], ['andare', 'essere', 'sono andato, sono andata'], ['nascere', 'essere', 'è nato, è nata'], ['alzarsi', 'essere', 'si è alzato, si è alzata']] },
  ],
  exercise: { kind: 'choose', prompt: T('A woman says "I came". Which form?'), options: [T('ho venuto'), T('sono venuto'), T('sono venuta')], answer: 2, explanation: T('{venire} uses {essere}, and the participle agrees with the speaker: {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Gesù ha ___ la verità" (dire).'), answer: 'detto', hint: T('Irregular participle.'), explanation: T('The participle of {dire} is {detto}, with double t.') },
    { kind: 'choose', prompt: T('Which of these is {passato remoto}, not {passato prossimo}?'), options: [T('è venuto'), T('ha detto'), T('venne')], answer: 2, explanation: T('The {passato remoto} is a single word. The others have an auxiliary.') },
    { kind: 'match', prompt: T('Match the infinitive with the participle.'), pairs: [{ a: 'fare', b: 'fatto' }, { a: 'scrivere', b: 'scritto' }, { a: 'vedere', b: 'visto' }, { a: 'credere', b: 'creduto' }], answer: [0, 1, 2, 3], explanation: T('Only {creduto} is regular; the other three must be memorized.') },
  ],
};
