import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Objects, noun complement and agent'),
  subtitle: T('eles verão a Deus, feito por ele'),
  section: T('The clause and its parts'),
  bibleRef: ['MAT.5.8', 'JHN.1.10', 'LUK.15.12'],
  body: C(`These parts complete a meaning. To tell them apart, see which word they complete.

## The objects

They complete a verb. The direct object comes without a required preposition: {viu o filho} "he saw his son". The indirect object comes with the preposition the verb requires: {obedeceu ao pai} "he obeyed his father". One verb can have both: {deu a parte ao filho} "he gave the share to his son". In {eles verão a Deus} "they will see God", the {a} is not required by {ver}: it is a direct object with a preposition.

## The noun complement

It completes a noun or adjective that requires a preposition: {obediência à lei} "obedience to the law", {cheio de graça} "full of grace". Do not confuse it with the noun modifier. If the part shows who acts, it is a modifier: {o amor da mãe pelo filho} "the mother's love for her son", the mother loves. If it shows who receives, it is a complement: {o amor ao filho} "love for one's son".

## The agent

In the active voice the subject acts: {ele fez o mundo} "he made the world". In the passive the subject receives the action, and the one who acts comes with {por} "by": {o mundo foi feito por ele} "the world was made by him".`),
  vocab: [
    V('voz', 'voz', 'voice'),
    V('ativa', 'ativo', 'active'),
    V('passiva', 'passivo', 'passive'),
    V('agente', 'agente', 'agent'),
    V('obediência', 'obediência', 'obedience'),
    V('feito', 'fazer', 'made, done'),
    V('limpos', 'limpo', 'clean, pure'),
    V('conheceu', 'conhecer', 'knew'),
    V('pertence', 'pertencer', 'belongs'),
  ],
  rules: [
    { n: '1', text: T('Completes a verb: object. Completes a noun: noun complement.') },
    { n: '2', text: T('The direct object of the active becomes the subject of the passive.') },
    { n: '3', text: T('The one who acts in the passive usually comes with {por}.') },
  ],
  notes: [
    { label: T('{o amor de Deus}'), text: T('Out of context, {o amor de Deus} "the love of God" allows two readings. If God loves, {de Deus} is a noun modifier. If God is loved, it is a noun complement. {o amor a Deus} "love for God" allows only the second.') },
  ],
  examples: [
    { text: 'eles verão a Deus', gloss: T('They will see God. "A Deus" is a direct object with a preposition: "ver" does not require one.') },
    { text: 'o mundo foi feito por ele e o mundo não o conheceu', gloss: T('The world was made by him and the world did not know him. "Por ele" is the agent; "o", before "conheceu", is the direct object.') },
    { text: 'E ele repartiu por eles a fazenda', gloss: T('And he divided the property among them. The voice is active: "ele" acts, and "por eles" means "among them". It is not an agent.') },
  ],
  tables: [
    { caption: T('From active to passive'), head: [T('Active voice'), T('Passive voice')], rows: [['Deus criou a luz.', 'A luz foi criada por Deus.'], ['O pai viu o filho.', 'O filho foi visto pelo pai.'], ['Os pastores guardam a ovelha.', 'A ovelha é guardada pelos pastores.'], ['Ele fará a paz.', 'A paz será feita por ele.']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {eles verão a Deus}, {a Deus} is:'), options: [T('direct object with a preposition'), T('indirect object'), T('noun complement')], answer: 0, explanation: T('{ver} is a direct transitive verb. The preposition is there for emphasis or reverence.') },
  exercises: [
    { kind: 'fill', prompt: T('Change to the passive: {Ele criou a luz} "He created light", "A luz foi ___ por ele".'), answer: 'criada', hint: T('The participle agrees with the subject of the passive.'), explanation: T('{a luz} is feminine singular, and the participle of {criar} takes that form.') },
    { kind: 'choose', prompt: T('In {a obediência à lei}, {à lei} is:'), options: [T('noun complement'), T('indirect object'), T('agent')], answer: 0, explanation: T('It completes the noun {obediência}. If it completed {obedecer}, it would be an indirect object.') },
    { kind: 'match', prompt: T('What part is in brackets?'), pairs: [{ a: 'Ela partiu (o pão).', b: T('direct object') }, { a: 'Ela obedece (ao pai).', b: T('indirect object') }, { a: 'A luz foi feita (por Deus).', b: T('agent') }, { a: 'Ele é fiel (à promessa).', b: T('noun complement') }], answer: [0, 1, 2, 3], explanation: T('{partiu} and {obedece} are verbs; {fiel} is an adjective; {foi feita} is passive.') },
  ],
};
