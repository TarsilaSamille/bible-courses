import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Gerund and gerundive'),
  subtitle: T('amandi, ad audiendum; amandus est'),
  section: T('Participles, gerund and conditions'),
  bibleRef: ['JAS.1.19', 'GEN.2.10', 'LUK.15.13'],
  body: C(`The infinitive serves as subject, {audire bonum est} "to hear is good", and as direct object, {audire volo} "I want to hear". For the other cases, and after {ad}, Latin uses the gerund, which is the noun of the verb.

## The gerund

It has {-nd-} and the singular endings of {verbum}. Genitive: {tempus audiendi} "time to hear, time of hearing". Accusative with {ad}, for purpose: {ad audiendum} "in order to hear". Ablative, for manner or means: {audiendo} "by hearing".

## The gerundive

It is an adjective: {amandus}, {amanda}, {amandum}. With {sum} it shows duty: {Deus amandus est} "God must be loved". The person with the duty goes in the dative: {verbum mihi audiendum est} "I must hear the word".

## The two meet

With an object, Latin usually prefers the gerundive, which agrees with the noun: {ad verbum audiendum} "in order to hear the word".

## A false friend

The English "-ing" covers more than the Latin gerund. "I am hearing" is just {audio}. For "hearing, he came" Latin generally uses the participle: {audiens venit}.`),
  vocab: [
    V('tempus', 'tempus', 'time (n., gen. temporis)'),
    V('velox', 'velox', 'quick (gen. velocis)'),
    V('tardus', 'tardus', 'slow'),
    V('ira', 'ira', 'anger (f.)'),
    V('irrigo', 'irrigo', 'to water (inf. irrigare)'),
    V('paradisus', 'paradisus', 'garden, paradise (m.)'),
    V('vivo', 'vivo', 'to live (inf. vivere)'),
    V('dissipo', 'dissipo', 'to scatter, to squander'),
    V('pario', 'pario', 'to give birth (inf. parere)'),
    V('docendo', 'doceo', 'by teaching'),
  ],
  rules: [
    { n: '1', text: T('Gerund: {-ndi}, {-ndo}, {ad} {-ndum}, {-ndo}.') },
    { n: '2', text: T('Gerundive + {sum}: "must be".') },
    { n: '3', text: T('{ad} + gerund or gerundive: purpose.') },
  ],
  notes: [
    { label: T('The vowels before -nd-'), text: T('{amandi}, {habendi}, {mittendi}, {audiendi}. The first conjugation has {a}, the second and third {e}, and the fourth {ie}. Verbs like {facio} also have {ie}: {faciendi}.') },
  ],
  examples: [
    { text: 'velox ad audiendum: tardus autem ad loquendum', gloss: T('Quick to hear, but slow to speak.') },
    { text: 'ad irrigandum paradisum', gloss: T('To water the garden.') },
    { text: 'et ibi dissipavit substantiam suam vivendo luxuriose', gloss: T('And there he squandered his property by living wildly.') },
  ],
  tables: [
    { caption: T('The gerund'), head: [T('Case'), 'amare', 'habere', 'mittere', 'audire', T('Meaning of audire')], rows: [[T('Genitive'), 'amandi', 'habendi', 'mittendi', 'audiendi', T('of hearing')], [T('Dative'), 'amando', 'habendo', 'mittendo', 'audiendo', T('to hearing')], [T('ad + accusative'), 'ad amandum', 'ad habendum', 'ad mittendum', 'ad audiendum', T('in order to hear')], [T('Ablative'), 'amando', 'habendo', 'mittendo', 'audiendo', T('by hearing')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Deus laudandus est} is:'), options: [T('God was praised'), T('God must be praised'), T('God is praising')], answer: 1, explanation: T('The gerundive with {est} shows duty. "Was praised" is {laudatus est}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "tempus ___" ("a time of loving"; use {amo}).'), answer: 'amandi', hint: T('Gerund in the genitive.'), explanation: T('"Of" after a noun is genitive, and the gerund makes it in {-ndi}.') },
    { kind: 'choose', prompt: T('"In order to hear the word" is:'), options: [T('ad verbum audiendi'), T('ad verbum audiendum'), T('ad verbo audiendo')], answer: 1, explanation: T('{ad} takes the accusative, and the gerundive agrees with {verbum}.') },
    { kind: 'match', prompt: T('Match the Latin with its meaning.'), pairs: [{ a: 'mittendi', b: T('of sending') }, { a: 'ad mittendum', b: T('in order to send') }, { a: 'mittendus est', b: T('he must be sent') }, { a: 'missus est', b: T('he was sent') }], answer: [0, 1, 2, 3], explanation: T('{-nd-} with {est} is duty. The perfect participle with {est} is past.') },
  ],
};
