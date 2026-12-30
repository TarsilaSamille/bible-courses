import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Horas, dias e datas'),
  subtitle: T('hari Minggu, pukul tujuh, tahun 2026'),
  section: T('A frase'),
  bibleRef: ['GEN.1.5', 'LUK.2.11'],
  body: C(`Os dias da semana levam {hari} na frente: {hari Senin} «segunda», {hari Selasa} «terça», {hari Rabu} «quarta», {hari Kamis} «quinta», {hari Jumat} «sexta», {hari Sabtu} «sábado», {hari Minggu} «domingo». {Minggu} vem do português «domingo».

## Horas

{pukul} ou {jam} diz a hora: {pukul tujuh pagi} «sete da manhã». O dia se divide em {pagi} «manhã», {siang} «meio do dia», {sore} «fim da tarde» e {malam} «noite». As saudações usam as mesmas palavras: {selamat pagi}, {selamat malam}.

## Duração ou relógio

A ordem muda o sentido: {jam dua} «duas horas (no relógio)», {dua jam} «duas horas (de duração)».

## Datas

Dia, mês, ano: {tanggal 25 Desember 2026}. Para o tempo passado, {yang lalu}: {dua tahun yang lalu} «há dois anos». Para o que vem, {depan}: {minggu depan} «semana que vem». Com minúscula, {minggu} é «semana».`),
  vocab: [
    V('hari Minggu', 'minggu', 'domingo'),
    V('minggu', 'minggu', 'semana'),
    V('pukul', 'pukul', 'hora (no relógio)'),
    V('jam', 'jam', 'hora'),
    V('pagi', 'pagi', 'manhã'),
    V('siang', 'siang', 'meio do dia; dia claro'),
    V('malam', 'malam', 'noite'),
    V('petang', 'petang', 'tarde, anoitecer'),
    V('tahun', 'tahun', 'ano'),
    V('bulan', 'bulan', 'mês, lua'),
    V('lalu', 'lalu', 'passado; então'),
  ],
  rules: [
    { n: '1', text: T('{jam} + número = hora do relógio; número + {jam} = duração.') },
    { n: '2', text: T('«Há dois dias» é {dua hari yang lalu}.') },
    { n: '3', text: T('Data: dia, mês, ano.') },
  ],
  notes: [
    { label: T('O dia começa à tarde'), text: T('Em Gênesis 1, {petang} vem antes de {pagi}: o dia bíblico começa ao anoitecer.') },
  ],
  examples: [
    { text: 'Jadilah petang dan jadilah pagi, itulah hari pertama.', gloss: T('Houve tarde e manhã, o primeiro dia.') },
    { text: 'Hari ini telah lahir bagimu Juruselamat', gloss: T('Hoje vos nasceu um Salvador.') },
    { text: 'Kami berdoa pukul tujuh pagi.', gloss: T('Oramos às sete da manhã.') },
  ],
  tables: [
    { caption: T('Partes do dia'), head: [T('Palavra'), T('Horário'), T('Saudação')], rows: [['pagi', T('até umas 10h'), 'selamat pagi'], ['siang', T('das 10h às 15h'), 'selamat siang'], ['sore', T('das 15h às 18h'), 'selamat sore'], ['malam', T('depois das 18h'), 'selamat malam']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Duas horas de duração» é:'), options: [T('dua jam'), T('jam dua'), T('pukul dua')], answer: 0, explanation: T('O número antes conta horas. Depois, diz a hora do relógio.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Selamat ___!» («Bom dia!», às 7h).'), answer: 'pagi', hint: T('A parte da manhã.'), explanation: T('De manhã cedo a saudação usa {pagi}.') },
    { kind: 'choose', prompt: T('{minggu depan} é:'), options: [T('semana que vem'), T('domingo passado'), T('há uma semana')], answer: 0, explanation: T('{depan} é «à frente», e com minúscula {minggu} é «semana».') },
    { kind: 'match', prompt: T('Ligue o dia ao sentido.'), pairs: [{ a: 'hari Senin', b: T('segunda-feira') }, { a: 'hari Jumat', b: T('sexta-feira') }, { a: 'hari Sabtu', b: T('sábado') }, { a: 'hari Minggu', b: T('domingo') }], answer: [0, 1, 2, 3], explanation: T('{Sabtu} vem da mesma palavra hebraica que deu «sábado».') },
  ],
};
