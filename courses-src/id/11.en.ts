import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('The prefix meN-'),
  subtitle: T('tulis → menulis, pukul → memukul'),
  section: T('Prefixes and suffixes'),
  bibleRef: ['GEN.1.1', 'JHN.21.15'],
  body: C(`{meN-} forms the active verb, the one whose subject does the action: {tulis} "writing, write" gives {menulis} "write". The capital N is not a letter. It warns you that the nasal sound changes with the start of the root.

## When the root loses its first letter

With {p}, {t}, {k} and {s}, the nasal takes the letter's place: {pukul} becomes {memukul} "hit", {tulis} becomes {menulis}, {kirim} becomes {mengirim} "send", {sapu} becomes {menyapu} "sweep".

## When the root stays whole

With {b}, use {mem-}: {baca}, {membaca}. With {d}, {c} and {j}, use {men-}: {dengar}, {mendengar} "hear"; {cari}, {mencari} "look for". With a vowel, {g} and {h}, use {meng-}: {ambil}, {mengambil} "take". With {l}, {m}, {n}, {r}, {w} and {y}, just {me-}: {lihat}, {melihat} "see"; {rasa}, {merasa} "feel".

## In the dictionary

Look up the root. Faced with {menulis}, think: the nasal n may be hiding a t. The root is {tulis}.`),
  vocab: [
    V('menulis', 'tulis', 'to write'),
    V('mengirim', 'kirim', 'to send'),
    V('memukul', 'pukul', 'to hit'),
    V('menyapu', 'sapu', 'to sweep'),
    V('mendengar', 'dengar', 'to hear'),
    V('mencari', 'cari', 'to look for'),
    V('mengambil', 'ambil', 'to take'),
    V('melihat', 'lihat', 'to see'),
    V('merasa', 'rasa', 'to feel'),
    V('surat', 'surat', 'letter'),
  ],
  rules: [
    { n: '1', text: T('p, t, k, s drop and the nasal replaces them: {mem-}, {men-}, {meng-}, {meny-}.') },
    { n: '2', text: T('Before l, m, n, r, w, y the prefix is just {me-}.') },
    { n: '3', text: T('A verb with {meN-} has a subject that acts.') },
  ],
  notes: [
    { label: T('One-syllable roots and exceptions'), text: T('Very short roots take {menge-}: {cek} "check" gives {mengecek}. And there are exceptions to the dropped letter: {mempunyai}, from {punya}, keeps its p.') },
  ],
  examples: [
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('God saw that the light was good.') },
    { text: 'Lalu aku mendengar suara yang nyaring', gloss: T('Then I heard a loud voice.') },
    { text: 'Paulus menulis surat.', gloss: T('Paul writes a letter.') },
  ],
  tables: [
    { caption: T('meN- and the start of the root'), head: [T('Start'), T('Prefix'), T('Example')], rows: [[T('p (drops)'), 'mem-', 'pukul → memukul'], [T('t (drops)'), 'men-', 'tulis → menulis'], [T('k (drops)'), 'meng-', 'kirim → mengirim'], [T('s (drops)'), 'meny-', 'sapu → menyapu'], ['b', 'mem-', 'baca → membaca'], ['d, c, j', 'men-', 'dengar → mendengar'], [T('vowel, g, h'), 'meng-', 'ambil → mengambil'], ['l, m, n, r, w, y', 'me-', 'lihat → melihat']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the root of {mengirim}?'), options: [T('girim'), T('irim'), T('kirim')], answer: 2, explanation: T('The k drops before {meng-}. That is why the dictionary lists {kirim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Form the active verb of {tulis}: ___'), answer: 'menulis', hint: T('The t disappears.'), explanation: T('With t, the nasal n takes the consonant\'s place.') },
    { kind: 'choose', prompt: T('In which root does the first letter NOT drop?'), options: [T('pukul'), T('sapu'), T('baca')], answer: 2, explanation: T('Only p, t, k and s drop. The b of {baca} stays: {membaca}.') },
    { kind: 'match', prompt: T('Match the root with its active verb.'), pairs: [{ a: 'lihat', b: 'melihat' }, { a: 'ambil', b: 'mengambil' }, { a: 'cari', b: 'mencari' }, { a: 'sapu', b: 'menyapu' }], answer: [0, 1, 2, 3], explanation: T('Each root beginning calls for its own form of the prefix.') },
  ],
};
