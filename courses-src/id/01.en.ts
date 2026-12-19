import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Pronunciation and pronouns'),
  subtitle: T('saya/aku, kamu/Anda, dia'),
  section: T('Phonology and pronouns'),
  body: C(`Indonesian (bahasa Indonesia) does not inflect verbs for person or number, has no grammatical gender, and normally needs no article. The verb form stays the same: {saya percaya}, {kamu percaya}, and {mereka percaya} mean “I believe,” “you believe,” and “they believe.” Time, aspect, and negation are expressed by separate words.

PRONUNCIATION
• {c} is /tʃ/, as in {cinta} “love”.
• {j} is /dʒ/, as in {jalan} “road”.
• {y} is /j/, as in {yakin} “firm”.
• {ng} is /ŋ/, as in {dengan} “with”; {ny} is /ɲ/, as in {nyanyi} “to sing”.
• {kh} is /x/, as in {khotbah} “sermon”; {g} is always /ɡ/, as in {gembira} “happy” and {guru} “teacher”.
• Final vowels in {sebut}, {saya}, and {buku} are greatly reduced in everyday speech; spelling preserves the final vowel.

Indonesian has no written accents. Stress usually falls on the second-to-last syllable, as in {membaca} [məmˈbatʃa] and {bermuka} [bərˈmuka].`),
  vocab: [
    V('saya', 'saya', 'I (formal or neutral)'),
    V('aku', 'aku', 'I (intimate)'),
    V('kamu', 'kamu', 'you (informal)'),
    V('Anda', 'Anda', 'you (formal)'),
    V('dia', 'dia', 'he, she'),
    V('kami', 'kami', 'we (excluding you)'),
    V('kita', 'kita', 'we (including you)'),
    V('mereka', 'mereka', 'they'),
    V('ini', 'ini', 'this'),
    V('itu', 'itu', 'that'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('Which pronoun means “we,” including the listener?'),
    options: [T('kami'), T('kita'), T('mereka'), T('dia')],
    answer: 1,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Complete: “___ percaya” = “I believe” (formal).'),
      answer: 'saya',
      hint: T('Formal first-person pronoun.'),
    },
    {
      kind: 'choose',
      prompt: T('How is {cinta} approximately pronounced?'),
      options: [T('chinta'), T('jinta'), T('sinta'), T('tsinta')],
      answer: 0,
    },
  ],
  rules: [
    {
      n: '1',
      text: T(
        'The verb does not change with person or number: {dia membaca} = “he reads”; {mereka membaca} = “they read”.',
      ),
    },
    {
      n: '2',
      text: T(
        '{kami} excludes the addressee; {kita} includes the addressee. The choice does not depend on who is physically present.',
      ),
    },
    { n: '3', text: T('{dia} covers both “he” and “she”; for things, Indonesian uses {itu} “that”.') },
  ],
  notes: [
    {
      label: T('Caution'),
      text: T('The word {dan} is lowercase and means “and”; the country is {Indonesia}.'),
    },
  ],
  examples: [
    { text: 'Saya percaya kepada Yesus.', gloss: T('I believe in Jesus.') },
    { text: 'Kamu dan aku membaca Firman.', gloss: T('You and I read the Word.') },
    { text: 'Kita adalah saudara.', gloss: T('We are brothers (including the listener).') },
  ],
  tables: [
    {
      caption: T('Personal pronouns'),
      head: [T('Function'), T('Indonesian'), T('Meaning')],
      rows: [
        [T('1st person'), T('saya / aku'), T('formal I / intimate I')],
        [T('2nd person'), T('kamu / Anda'), T('informal / formal')],
        [T('3rd person'), T('dia / mereka'), T('he or she / they')],
        [T('We'), T('kami / kita'), T('exclusive / inclusive')],
      ],
    },
  ],
};
