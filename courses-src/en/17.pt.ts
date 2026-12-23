import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Quando não há artigo'),
  subtitle: T('go to church, by night, at home'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.13.30', 'MAT.4.4', '1CO.13.13'],
  body: C(`Algumas expressões do dia a dia vão sem artigo, mesmo quando se sabe qual é o lugar.

## Lugares pela sua função

{go to school} «ir à escola» para estudar, {go to church} «ir à igreja» para o culto, {in prison} «na prisão» como preso, {in bed} «na cama» para dormir. Conta a função, não o prédio. Se alguém só visita o prédio, volta o artigo: {he went to the prison to see his brother}.

{home} «casa, lar» vai sem artigo e, com verbo de movimento, também sem {to}: {go home} «ir para casa».

## Transporte, refeições e horas

{by boat} «de barco», {by car} «de carro». {have dinner} «jantar». {at night} «à noite», {by day} «de dia». Mas {in the morning} «de manhã» leva {the}.

## Nomes próprios e línguas

{John}, {Rome}, {Egypt} e {Greek} «grego» vão sem artigo. Países com nome plural ou com palavra como {states} levam {the}: {the United States}.

## A profissão leva a

Aqui o português omite e o inglês exige: {he is a teacher} «ele é professor», {she was a prophet} «ela era profetisa».`),
  vocab: [
    V('school', 'school', 'escola'),
    V('prison', 'prison', 'prisão'),
    V('bed', 'bed', 'cama'),
    V('home', 'home', 'casa, lar'),
    V('boat', 'boat', 'barco'),
    V('dinner', 'dinner', 'jantar'),
    V('morning', 'morning', 'manhã'),
    V('teacher', 'teacher', 'professor'),
    V('alone', 'alone', 'só'),
    V('hope', 'hope', 'esperança'),
  ],
  rules: [
    { n: '1', text: T('Lugar pela função, sem artigo: {go to church}, {in prison}.') },
    { n: '2', text: T('{home} sem {the}; depois de {go}, também sem {to}.') },
    { n: '3', text: T('Profissão com {a} ou {an}: {he is a teacher}.') },
  ],
  notes: [
    { label: T('Dias da semana e meses'), text: T('Vão sem artigo e com maiúscula: {on Sunday} «no domingo», {in May} «em maio».') },
  ],
  examples: [
    { text: 'went immediately out: and it was night', gloss: T('Saiu logo; e era noite.') },
    { text: 'Man shall not live by bread alone', gloss: T('O homem não viverá só de pão.') },
    { text: 'And now abideth faith, hope, charity, these three', gloss: T('E agora permanecem a fé, a esperança e o amor, estes três.') },
    { text: 'My brother is a teacher, and he goes home by boat.', gloss: T('Meu irmão é professor e vai para casa de barco.') },
  ],
  tables: [
    { caption: T('Com ou sem artigo'), head: [T('Sem artigo'), T('Com artigo')], rows: [['at night', 'in the morning'], [T('in prison (preso)'), T('in the prison (visita)')], ['in Egypt', 'in the United States'], ['go home', 'go to the house']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('She is teacher.'), T('She is the teacher of profession.'), T('She is a teacher.')], answer: 2, explanation: T('A profissão pede {a} ou {an} em inglês.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com uma palavra: «He works at ___ and sleeps by day» («Ele trabalha à noite e dorme de dia»).'), answer: 'night', hint: T('O contrário de {day}, sem artigo.'), explanation: T('{at night} vai sem {the}, ao contrário de {in the morning}.') },
    { kind: 'choose', prompt: T('«Ir para casa» é:'), options: [T('go to home'), T('go the home'), T('go home')], answer: 2, explanation: T('{home} depois de {go} vai sem {to} e sem {the}.') },
    { kind: 'match', prompt: T('Ligue o começo ao fim.'), pairs: [{ a: 'at', b: 'night' }, { a: 'in the', b: 'morning' }, { a: 'in', b: 'May' }, { a: 'on', b: 'Sunday' }], answer: [0, 1, 2, 3], explanation: T('São expressões fixas: {at night}, {in the morning}, {in May}, {on Sunday}.') },
  ],
};
