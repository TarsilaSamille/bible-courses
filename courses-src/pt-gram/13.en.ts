import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Sounds, syllables and accents'),
  subtitle: T('amor, vida, lâmpada'),
  section: T('Inflection and agreement'),
  bibleRef: ['PSA.119.105', 'PSA.23.5', 'LUK.2.14'],
  body: C(`A letter is the written sign; a phoneme is the sound. {chave} "key" has five letters and four phonemes, because {ch} stands for a single sound.

## The stressed syllable

It is the strongest in the word. If it is the last, the word is {oxítona}: {amor} "love". If it is the last but one, {paroxítona}: {vida} "life". If it is the third from the end, {proparoxítona}: {lâmpada} "lamp".

## Which words take an accent

All words stressed on the third from the end: {cálice} "cup", {médico} "doctor". Words stressed on the last, if they end in {-a}, {-e}, {-o}, with or without {-s}, or in {-em}, {-ens}: {Josué} "Joshua", {avó} "grandmother", {também} "also". Words stressed on the last but one with less common endings, such as {-l}, {-r}, {-n}, {-x}, {-i} and a diphthong: {fácil} "easy", {caráter} "character", {glória} "glory". Stressed one-syllable words in {-a}, {-e}, {-o}: {fé} "faith", {pó} "dust".

## The marks

The acute marks an open stressed vowel, {avó}, or stressed {i} and {u}, {saída} "exit"; it also appears in the ending {-ém}, {também}. The circumflex marks a closed vowel, {avô} "grandfather". The tilde shows a nasal sound, {mãe} "mother". The grave shows crasis, {à}.`),
  vocab: [
    V('sílaba', 'sílaba', 'syllable'),
    V('lâmpada', 'lâmpada', 'lamp'),
    V('cálice', 'cálice', 'cup'),
    V('glória', 'glória', 'glory'),
    V('fé', 'fé', 'faith'),
    V('avó', 'avó', 'grandmother'),
    V('avô', 'avô', 'grandfather'),
    V('chave', 'chave', 'key'),
    V('também', 'também', 'also'),
  ],
  rules: [
    { n: '1', text: T('Every word stressed on the third syllable from the end takes an accent.') },
    { n: '2', text: T('As a rule, a word stressed on the last but one and ending in {-a}, {-e}, {-o} or {-em}, with no final diphthong, takes no accent: {casa}, {homem}.') },
    { n: '3', text: T('Acute: usually an open sound. Circumflex: closed sound.') },
  ],
  notes: [
    { label: T('Accents that tell words apart'), text: T('{pôde} "could" is past and {pode} "can" is present. {pôr} "to put" is a verb and {por} "by" is a preposition. {têm} "they have" and {vêm} "they come" are plural; {tem} and {vem} are singular.') },
  ],
  examples: [
    { text: 'Lâmpada para os meus pés é tua palavra', gloss: T('Your word is a lamp to my feet. "Lâmpada" is stressed on the third syllable from the end. "Pés" is a stressed monosyllable in "-es".') },
    { text: 'o meu cálice transborda', gloss: T('My cup overflows. "Cálice": the strong syllable is "cá", the third from the end.') },
    { text: 'Glória a Deus nas alturas', gloss: T('Glory to God in the highest. "Glória" is stressed on the last but one and ends in a diphthong.') },
  ],
  tables: [
    { caption: T('Where the stress falls'), head: [T('Name'), T('Stressed syllable'), T('No accent'), T('Accent')], rows: [['oxítona', T('last'), 'amor, feliz', 'avó, também'], ['paroxítona', T('last but one'), 'vida, homem', 'fácil, glória'], ['proparoxítona', T('third from the end'), T('none'), 'cálice, médico']] },
  ],
  exercise: { kind: 'choose', prompt: T('{cálice} takes an accent because it is:'), options: [T('oxítona'), T('proparoxítona'), T('paroxítona')], answer: 1, explanation: T('The strong syllable is the third from the end, and all such words take an accent.') },
  exercises: [
    { kind: 'fill', prompt: T('The accent is missing in "lampada" ("lamp"). Write it correctly: ___.'), answer: 'lâmpada', hint: T('Before {m}, the vowel has a closed sound.'), explanation: T('It is stressed on the third syllable from the end, and the closed vowel takes a circumflex.') },
    { kind: 'choose', prompt: T('Why does {fácil} have an accent and {vida} not?'), options: [T('{fácil} is stressed on the last syllable'), T('{fácil} ends in {-l}'), T('{fácil} is an adjective')], answer: 1, explanation: T('Both are stressed on the last but one; the ending {-l} calls for an accent and {-a} does not.') },
    { kind: 'match', prompt: T('Match the word with its type.'), pairs: [{ a: 'amor', b: 'oxítona' }, { a: 'vida', b: 'paroxítona' }, { a: 'médico', b: 'proparoxítona' }, { a: 'fé', b: T('stressed monosyllable') }], answer: [0, 1, 2, 3], explanation: T('Count the syllables from the end of the word.') },
  ],
};
