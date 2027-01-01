import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('The suffixes -kan and -i'),
  subtitle: T('membersihkan, memberikan, mengasihi'),
  section: T('Prefixes and suffixes'),
  bibleRef: ['MAT.22.39', 'JHN.3.17', 'MAT.5.6'],
  body: C(`Both suffixes work together with {meN-} or {di-} and change who or what receives the action.

## -kan: make it so

{bersih} "clean" gives {membersihkan} "to clean". {hidup} "live" gives {menghidupkan} "give life to". {selamat} "safe" gives {menyelamatkan} "save".

## -kan: for someone

{membeli} "buy" gives {membelikan} "buy for": {ibu membelikan anaknya buku} "mother buys her child a book".

## -i: the target is a person or place

{kasih} "love" gives {mengasihi} "love someone". {datang} gives {mendatangi} "go up to someone". {naik} "go up" gives {menaiki} "climb onto".

## The pair

With "give": {memberikan buku kepada dia} puts the book first; {memberi dia buku} puts the person first (here the i belongs to the root {beri}; it is not the suffix). With "send": {mengirimkan surat} takes the letter as its object; {mengirimi dia surat} takes the person.`),
  vocab: [
    V('membersihkan', 'bersih', 'to clean'),
    V('menghidupkan', 'hidup', 'to give life to'),
    V('menyelamatkan', 'selamat', 'to save'),
    V('membelikan', 'beli', 'to buy for someone'),
    V('memberikan', 'beri', 'to give (something)'),
    V('mengasihi', 'kasih', 'to love'),
    V('menaiki', 'naik', 'to climb onto'),
    V('mengirimi', 'kirim', 'to send (someone)'),
    V('kasihilah', 'kasih', 'love!'),
    V('dipuaskan', 'puas', 'to be satisfied'),
  ],
  rules: [
    { n: '1', text: T('{-kan} with an adjective or state = cause that state.') },
    { n: '2', text: T('{-kan} with a verb that already has an object can mean "do it for someone": {membelikan}.') },
    { n: '3', text: T('{-i} makes the person or place the direct object.') },
  ],
  notes: [
    { label: T('Not every root takes them'), text: T('Use {-kan} and {-i} with verbs you have already met. {mendengarkan} "listen to" has {-kan} with no idea of causing.') },
  ],
  examples: [
    { text: 'Kasihilah sesamamu manusia seperti dirimu sendiri.', gloss: T('Love your neighbor as yourself.') },
    { text: 'melainkan untuk menyelamatkannya', gloss: T('but to save it') },
    { text: 'karena mereka akan dipuaskan', gloss: T('For they will be satisfied.') },
  ],
  tables: [
    { caption: T('-kan and -i with the same root'), head: [T('Root'), '-kan', '-i'], rows: [['kirim', T('mengirimkan surat (send the letter)'), T('mengirimi dia (send him)')], ['datang', T('mendatangkan (bring)'), T('mendatangi (go up to)')], ['naik', T('menaikkan (raise)'), T('menaiki (climb onto)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{bersih} is "clean". "To clean" is:'), options: [T('membersihkan'), T('kebersihan'), T('terbersih')], answer: 0, explanation: T('{-kan} brings the thing into the state the adjective names.') },
  exercises: [
    { kind: 'fill', prompt: T('Form "love" with {meN-} + {kasih} + {-i}: ___'), answer: 'mengasihi', hint: T('The k drops.'), explanation: T('{meN-} removes the k, and {-i} makes the loved person the object.') },
    { kind: 'choose', prompt: T('"Ibu membelikan anaknya buku": who is the book for?'), options: [T('for the child'), T('for the mother'), T('for the seller')], answer: 0, explanation: T('Here {-kan} means "for someone", and whoever follows the verb is the one who benefits.') },
    { kind: 'match', prompt: T('Match the verb with its meaning.'), pairs: [{ a: 'menyelamatkan', b: T('to save') }, { a: 'menghidupkan', b: T('to give life') }, { a: 'menaiki', b: T('to climb onto') }, { a: 'mengasihi', b: T('to love') }], answer: [0, 1, 2, 3], explanation: T('The first two cause a state; the last two have a target.') },
  ],
};
