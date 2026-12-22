import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Horas, días y fechas'),
  subtitle: T('hari Minggu, pukul tujuh, tahun 2026'),
  section: T('La frase'),
  bibleRef: ['GEN.1.5', 'LUK.2.11'],
  body: C(`Los días de la semana llevan {hari} delante: {hari Senin} «lunes», {hari Selasa} «martes», {hari Rabu} «miércoles», {hari Kamis} «jueves», {hari Jumat} «viernes», {hari Sabtu} «sábado», {hari Minggu} «domingo». {Minggu} viene del portugués «domingo».

## Horas

{pukul} o {jam} dice la hora: {pukul tujuh pagi} «las siete de la mañana». El día se divide en {pagi} «mañana», {siang} «mediodía», {sore} «final de la tarde» y {malam} «noche». Los saludos usan las mismas palabras: {selamat pagi}, {selamat malam}.

## Duración o reloj

El orden cambia el sentido: {jam dua} «las dos», {dua jam} «dos horas».

## Fechas

Día, mes, año: {tanggal 25 Desember 2026}. Para el pasado, {yang lalu}: {dua tahun yang lalu} «hace dos años». Para lo que viene, {depan}: {minggu depan} «la semana que viene». Con minúscula, {minggu} es «semana».`),
  vocab: [
    V('hari Minggu', 'minggu', 'domingo'),
    V('minggu', 'minggu', 'semana'),
    V('pukul', 'pukul', 'hora (en el reloj)'),
    V('jam', 'jam', 'hora'),
    V('pagi', 'pagi', 'mañana'),
    V('siang', 'siang', 'mediodía; día claro'),
    V('malam', 'malam', 'noche'),
    V('petang', 'petang', 'tarde, atardecer'),
    V('tahun', 'tahun', 'año'),
    V('bulan', 'bulan', 'mes, luna'),
    V('lalu', 'lalu', 'pasado; entonces'),
  ],
  rules: [
    { n: '1', text: T('{jam} + número = hora del reloj; número + {jam} = duración.') },
    { n: '2', text: T('«Hace dos días» es {dua hari yang lalu}.') },
    { n: '3', text: T('Fecha: día, mes, año.') },
  ],
  notes: [
    { label: T('El día empieza por la tarde'), text: T('En Génesis 1, {petang} va antes de {pagi}: el día bíblico empieza al anochecer.') },
  ],
  examples: [
    { text: 'Jadilah petang dan jadilah pagi, itulah hari pertama.', gloss: T('Fue la tarde y la mañana, el primer día.') },
    { text: 'Hari ini telah lahir bagimu Juruselamat', gloss: T('Hoy os ha nacido un Salvador.') },
    { text: 'Kami berdoa pukul tujuh pagi.', gloss: T('Oramos a las siete de la mañana.') },
  ],
  tables: [
    { caption: T('Partes del día'), head: [T('Palabra'), T('Horario'), T('Saludo')], rows: [['pagi', T('hasta las 10'), 'selamat pagi'], ['siang', T('de 10 a 15 h'), 'selamat siang'], ['sore', T('de 15 a 18 h'), 'selamat sore'], ['malam', T('después de las 18 h'), 'selamat malam']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dos horas de duración» es:'), options: [T('dua jam'), T('jam dua'), T('pukul dua')], answer: 0, explanation: T('El número antes cuenta horas. Después, dice la hora del reloj.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Selamat ___!» («¡Buenos días!», a las 7).'), answer: 'pagi', hint: T('La parte de la mañana.'), explanation: T('Por la mañana temprano el saludo usa {pagi}.') },
    { kind: 'choose', prompt: T('{minggu depan} es:'), options: [T('la semana que viene'), T('el domingo pasado'), T('hace una semana')], answer: 0, explanation: T('{depan} es «delante», y con minúscula {minggu} es «semana».') },
    { kind: 'match', prompt: T('Une el día con su sentido.'), pairs: [{ a: 'hari Senin', b: T('lunes') }, { a: 'hari Jumat', b: T('viernes') }, { a: 'hari Sabtu', b: T('sábado') }, { a: 'hari Minggu', b: T('domingo') }], answer: [0, 1, 2, 3], explanation: T('{Sabtu} viene de la misma palabra hebrea que dio «sábado».') },
  ],
};
