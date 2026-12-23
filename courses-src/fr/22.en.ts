import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('The passive voice'),
  subtitle: T('il est aimé, elles ont été faites'),
  section: T('Verbs'),
  bibleRef: ['JHN.1.3', 'MAT.28.18', 'JHN.3.17', 'MAT.5.14-15'],
  body: C(`In the passive, the subject does not act: it receives the action. {Dieu crée le monde} is active; {le monde est créé par Dieu} "the world is created by God" is passive.

## The form

{être} + participle, which agrees with the subject: {la porte est ouverte} "the door is opened", {ils sont appelés} "they are called".

The tense is in {être}: {il était aimé} "he was loved", {il a été aimé} "he has been loved, was loved", {il sera aimé} "he will be loved". {été} does not change.

## By whom

The one who acts comes with {par}. With verbs of feeling, {de} is also used: {il est aimé de tous} "he is loved by all".

## Do not confuse

{elle est venue} is not passive: it is the past of {venir}, with the auxiliary {être}. For a passive, the verb must be able to take a direct object in the active.

## Another way: on

If nobody says who acts, French often prefers {on} with an active verb: {on a ouvert la porte} "someone opened the door, the door was opened". {on} takes the verb in the third person singular.`),
  vocab: [
    V('par', 'par', 'by, through'),
    V('on', 'on', 'one, people, we'),
    V('appeler', 'appeler', 'to call'),
    V('porte', 'porte', 'door'),
    V('pouvoir', 'pouvoir', 'power, authority'),
    V('bâtir', 'bâtir', 'to build'),
    V('lampe', 'lampe', 'lamp'),
    V('allumer', 'allumer', 'to light'),
    V('juger', 'juger', 'to judge'),
    V('sans', 'sans', 'without'),
  ],
  rules: [
    { n: '1', text: T('{être} in the tense you need + participle with agreement.') },
    { n: '2', text: T('The one who acts: {par}; with feelings, also {de}.') },
    { n: '3', text: T('{on} + singular verb avoids the passive.') },
  ],
  notes: [
    { label: T('l’on'), text: T('Careful writing sometimes puts {l’} before {on} without changing the meaning. Matthew 7.7 says {l’on vous donnera} "it will be given to you".') },
  ],
  examples: [
    { text: 'Toutes choses ont été faites par elle', gloss: T('All things were made through it.') },
    { text: 'Tout pouvoir m’a été donné dans le ciel et sur la terre', gloss: T('All authority has been given to me in heaven and on earth.') },
    { text: 'pour que le monde soit sauvé par lui', gloss: T('So that the world may be saved through him.') },
    { text: 'on n’allume pas une lampe pour la mettre sous le boisseau', gloss: T('People do not light a lamp to put it under a basket.') },
  ],
  tables: [
    { caption: T('The tense of the passive'), head: [T('Tense'), T('Active'), T('Passive')], rows: [[T('present'), 'Dieu aime le monde', 'le monde est aimé'], [T('imperfect'), 'Dieu aimait le monde', 'le monde était aimé'], ['passé composé', 'Dieu a aimé le monde', 'le monde a été aimé'], [T('future'), 'Dieu aimera le monde', 'le monde sera aimé']] },
  ],
  exercise: { kind: 'choose', prompt: T('"The door was opened by Mary" is:'), options: [T('La porte a ouvert par Marie'), T('La porte a été ouverte par Marie'), T('La porte est été ouverte par Marie')], answer: 1, explanation: T('In the {passé composé}, {être} uses {avoir}: {a été}, and the participle agrees with {porte}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Elles sont ___ par Dieu" (aimer, participle).'), answer: 'aimées', hint: T('Look at the gender and number of the subject.'), explanation: T('In the passive the participle agrees with the subject, here feminine plural.') },
    { kind: 'choose', prompt: T('Which of these sentences is not passive?'), options: [T('Elle est aimée'), T('Elle est venue'), T('Elle est appelée')], answer: 1, explanation: T('{venir} cannot take a direct object: {elle est venue} is "she came".') },
    { kind: 'match', prompt: T('Match the passive with its meaning.'), pairs: [{ a: 'il est aimé', b: T('he is loved') }, { a: 'il était aimé', b: T('he used to be loved') }, { a: 'il a été aimé', b: T('he has been loved') }, { a: 'il sera aimé', b: T('he will be loved') }], answer: [0, 1, 2, 3], explanation: T('Only {être} changes tense; the participle stays the same.') },
  ],
};
