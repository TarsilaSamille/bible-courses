import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Hours, days and dates'),
  subtitle: T('hari Minggu, pukul tujuh, tahun 2026'),
  section: T('The sentence'),
  bibleRef: ['GEN.1.5', 'LUK.2.11'],
  body: C(`The days of the week take {hari} in front: {hari Senin} "Monday", {hari Selasa} "Tuesday", {hari Rabu} "Wednesday", {hari Kamis} "Thursday", {hari Jumat} "Friday", {hari Sabtu} "Saturday", {hari Minggu} "Sunday". {Minggu} comes from the Portuguese "domingo".

## Hours

{pukul} or {jam} gives the hour: {pukul tujuh pagi} "seven in the morning". The day is divided into {pagi} "morning", {siang} "midday", {sore} "late afternoon" and {malam} "night". Greetings use the same words: {selamat pagi}, {selamat malam}.

## Duration or clock

Word order changes the meaning: {jam dua} "two o'clock", {dua jam} "two hours".

## Dates

Day, month, year: {tanggal 25 Desember 2026}. For the past, {yang lalu}: {dua tahun yang lalu} "two years ago". For what is coming, {depan}: {minggu depan} "next week". In lower case, {minggu} is "week".`),
  vocab: [
    V('hari Minggu', 'minggu', 'Sunday'),
    V('minggu', 'minggu', 'week'),
    V('pukul', 'pukul', 'o\'clock'),
    V('jam', 'jam', 'hour'),
    V('pagi', 'pagi', 'morning'),
    V('siang', 'siang', 'midday; daytime'),
    V('malam', 'malam', 'night'),
    V('petang', 'petang', 'evening'),
    V('tahun', 'tahun', 'year'),
    V('bulan', 'bulan', 'month, moon'),
    V('lalu', 'lalu', 'past; then'),
  ],
  rules: [
    { n: '1', text: T('{jam} + number = clock time; number + {jam} = duration.') },
    { n: '2', text: T('"Two days ago" is {dua hari yang lalu}.') },
    { n: '3', text: T('Date: day, month, year.') },
  ],
  notes: [
    { label: T('The day begins in the evening'), text: T('In Genesis 1, {petang} comes before {pagi}: the biblical day begins at nightfall.') },
  ],
  examples: [
    { text: 'Jadilah petang dan jadilah pagi, itulah hari pertama.', gloss: T('There was evening and morning, the first day.') },
    { text: 'Hari ini telah lahir bagimu Juruselamat', gloss: T('Today a Savior has been born to you.') },
    { text: 'Kami berdoa pukul tujuh pagi.', gloss: T('We pray at seven in the morning.') },
  ],
  tables: [
    { caption: T('Parts of the day'), head: [T('Word'), T('Time'), T('Greeting')], rows: [['pagi', T('until about 10'), 'selamat pagi'], ['siang', T('10 to 3'), 'selamat siang'], ['sore', T('3 to 6'), 'selamat sore'], ['malam', T('after 6'), 'selamat malam']] },
  ],
  exercise: { kind: 'choose', prompt: T('"Two hours long" is:'), options: [T('dua jam'), T('jam dua'), T('pukul dua')], answer: 0, explanation: T('A number before counts hours. After, it tells the time.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Selamat ___!" ("Good morning!", at 7).'), answer: 'pagi', hint: T('The morning part.'), explanation: T('Early in the morning the greeting uses {pagi}.') },
    { kind: 'choose', prompt: T('{minggu depan} is:'), options: [T('next week'), T('last Sunday'), T('a week ago')], answer: 0, explanation: T('{depan} is "ahead", and in lower case {minggu} is "week".') },
    { kind: 'match', prompt: T('Match the day with its meaning.'), pairs: [{ a: 'hari Senin', b: T('Monday') }, { a: 'hari Jumat', b: T('Friday') }, { a: 'hari Sabtu', b: T('Saturday') }, { a: 'hari Minggu', b: T('Sunday') }], answer: [0, 1, 2, 3], explanation: T('{Sabtu} comes from the same Hebrew word as "Sabbath".') },
  ],
};
