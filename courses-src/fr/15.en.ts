import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('The past: passé composé'),
  subtitle: T('j’ai parlé, elle est venue'),
  section: T('Verbs'),
  bibleRef: ['JHN.20.29', 'JHN.1.11', 'LUK.15.18', 'JHN.3.16'],
  body: C(`This is the past of conversation. It has two parts: {avoir} or {être} in the present, plus the participle. {j’ai parlé} is "I spoke" or "I have spoken".

## The participle

{-er} gives {-é}: {parlé}. {-ir} often gives {-i}: {fini}. {-re} often gives {-u}: {rendu}. Several are irregular: {fait} "done", {dit} "said", {vu} "seen", {eu} "had", {été} "been", {pris} "taken", {mis} "put", {écrit} "written".

## avoir or être

Most use {avoir}. Some verbs of movement and change use {être}, such as {aller}, {venir}, {arriver}, {partir}, {entrer}, {sortir}, {monter}, {descendre}, {tomber}, {rester}, {naître}, {mourir} and {devenir}. So do the reflexive verbs.

## Agreement

With {être}, the participle agrees with the subject: {elle est venue}, {ils sont venus}. With {avoir}, it agrees only with a direct object that comes before: {la lettre que j’ai écrite} "the letter I wrote".

## The negative

It surrounds the auxiliary: {je n’ai pas vu} "I have not seen".`),
  vocab: [
    V('arriver', 'arriver', 'to arrive; to happen'),
    V('partir', 'partir', 'to leave'),
    V('entrer', 'entrer', 'to go in'),
    V('sortir', 'sortir', 'to go out'),
    V('naître', 'naître', 'to be born'),
    V('mourir', 'mourir', 'to die'),
    V('rester', 'rester', 'to stay'),
    V('devenir', 'devenir', 'to become'),
    V('voir', 'voir', 'to see'),
    V('écrire', 'écrire', 'to write'),
    V('pécher', 'pécher', 'to sin'),
    V('lettre', 'lettre', 'letter'),
  ],
  rules: [
    { n: '1', text: T('{avoir} or {être} in the present + participle.') },
    { n: '2', text: T('With {être}: agrees with the subject.') },
    { n: '3', text: T('With {avoir}: agrees only with a direct object placed before.') },
  ],
  notes: [
    { label: T('Two auxiliaries for one verb'), text: T('{monter}, {descendre}, {sortir} and a few others use {avoir} when they have a direct object: {elle est montée} "she went up", but {elle a monté la table} "she took the table up".') },
  ],
  examples: [
    { text: 'Parce que tu m’as vu, tu as cru', gloss: T('Because you have seen me, you have believed.') },
    { text: 'Elle est venue chez les siens', gloss: T('It came to its own.') },
    { text: 'j’ai péché contre le ciel et contre toi', gloss: T('I have sinned against heaven and against you.') },
    { text: 'il a donné son Fils unique', gloss: T('He gave his only Son.') },
  ],
  tables: [
    { caption: T('Participles'), head: [T('Infinitive'), T('Participle'), T('With "I"')], rows: [['parler', 'parlé', 'j’ai parlé'], ['finir', 'fini', 'j’ai fini'], ['voir', 'vu', 'j’ai vu'], ['faire', 'fait', 'j’ai fait'], ['venir', 'venu', 'je suis venu'], ['naître', 'né', 'je suis né'], ['mourir', 'mort', '(il est mort)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Fill in: "Marie ___ arrivée" ("Mary arrived").'), options: [T('est'), T('a'), T('sont')], answer: 0, explanation: T('{arriver} uses {être}, and the {-e} of {arrivée} agrees with {Marie}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Elles sont ___" (venir, participle).'), answer: 'venues', hint: T('Feminine and plural.'), explanation: T('With {être}, the participle agrees with {elles}: {-e} and {-s}.') },
    { kind: 'choose', prompt: T('"I have not seen" is:'), options: [T('Je n’ai pas vu'), T('Je n’ai vu pas'), T('Je ne suis pas vu')], answer: 0, explanation: T('The negative surrounds the auxiliary, and {voir} uses {avoir}.') },
    { kind: 'match', prompt: T('Match the verb with the participle.'), pairs: [{ a: 'faire', b: 'fait' }, { a: 'voir', b: 'vu' }, { a: 'écrire', b: 'écrit' }, { a: 'mettre', b: 'mis' }], answer: [0, 1, 2, 3], explanation: T('These are irregular and very common participles.') },
  ],
};
