import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Reading: Philippians 2'),
  subtitle: T('mengosongkan diri, merendahkan diri'),
  section: T('Readings'),
  bibleRef: ['PHP.2.5-11'],
  body: C(`The hymn of Christ goes down and then up, and the verbs show the movement.

## Going down

{mengosongkan diri-Nya} "emptied himself": from {kosong} "empty", with {meN-} and {-kan}. The k of {kosong} dropped. {merendahkan diri-Nya} "humbled himself": from {rendah} "low". {taat sampai mati} is "obedient unto death".

The object of both is {diri-Nya} "himself". He was not emptied by someone else: the voice is active.

## Going up

In verse 9 the subject changes: now it is {Allah}. {sangat meninggikan Dia} "highly exalted him", from {tinggi} "high". {mengaruniakan} "grant freely" comes from {karunia} "gift".

## The ending

{supaya} "so that" opens the purpose: that every knee should bow and {segala lidah mengaku} "every tongue confess". What it confesses comes with {adalah}: {Yesus Kristus adalah Tuhan}.`),
  vocab: [
    V('mengosongkan', 'kosong', 'to empty'),
    V('merendahkan', 'rendah', 'to humble, to lower'),
    V('taat', 'taat', 'obedient'),
    V('mati', 'mati', 'to die, dead'),
    V('meninggikan', 'tinggi', 'to exalt'),
    V('mengaruniakan', 'karunia', 'to grant freely'),
    V('lidah', 'lidah', 'tongue'),
    V('mengaku', 'aku', 'to confess'),
    V('hamba', 'hamba', 'servant'),
  ],
  rules: [
    { n: '1', text: T('Adjective + {meN-…-kan} = bring to that state.') },
    { n: '2', text: T('{diri} + {-Nya} = "himself", referring to Christ.') },
    { n: '3', text: T('{supaya} introduces the purpose of all that came before.') },
  ],
  notes: [
    { label: T('Mengaku'), text: T('{mengaku} comes from {aku} "I": to say "it is I", to own up, to confess.') },
  ],
  examples: [
    { text: 'dan taat sampai mati', gloss: T('obedient to the point of death') },
    { text: 'Allah sangat meninggikan Dia', gloss: T('God highly exalted him.') },
    { text: 'Yesus Kristus adalah Tuhan', gloss: T('Jesus Christ is Lord.') },
  ],
  tables: [
    { caption: T('The verbs of the hymn'), head: [T('Verb'), T('Root'), T('Direction')], rows: [['mengosongkan', T('kosong (empty)'), T('down')], ['merendahkan', T('rendah (low)'), T('down')], ['meninggikan', T('tinggi (high)'), T('up')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Who is the subject of {meninggikan}?'), options: [T('Allah'), T('Yesus'), T('segala lidah')], answer: 0, explanation: T('Christ goes down by himself, but it is God who exalts him.') },
  exercises: [
    { kind: 'fill', prompt: T('Form "exalt" with {meN-…-kan} and {tinggi}: ___'), answer: 'meninggikan', hint: T('The t drops.'), explanation: T('{tinggi} is "high"; with {-kan}, "make high". The t disappears before {men-}.') },
    { kind: 'choose', prompt: T('{diri-Nya} in {mengosongkan diri-Nya} is:'), options: [T('himself'), T('his throne'), T('for them')], answer: 0, explanation: T('{diri} makes the reflexive, and {-Nya} says who is meant.') },
    { kind: 'match', prompt: T('Match the verb with its root.'), pairs: [{ a: 'mengosongkan', b: 'kosong' }, { a: 'merendahkan', b: 'rendah' }, { a: 'mengaku', b: 'aku' }, { a: 'mengaruniakan', b: 'karunia' }], answer: [0, 1, 2, 3], explanation: T('The k dropped in {kosong} and {karunia}; {aku} and {rendah} stayed whole.') },
  ],
};
