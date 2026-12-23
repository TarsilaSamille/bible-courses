import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Números nos casos e na ordem'),
  subtitle: T('двум господам, в третий день, двое или трое'),
  section: T('Pronomes e numerais'),
  bibleRef: ['MAT.6.24', 'MAT.18.20', '1CO.15.4'],
  body: C(`Os números também mudam de caso. E há outros dois tipos: os que põem em ordem e os que contam um grupo.

## Dois, três, cinco nos casos

{два} faz {двух} no genitivo, {двум} no dativo e {двумя} no instrumental. {три} faz {трёх}, {трём}, {тремя}. {пять} segue os femininos em {-ь}: {пяти}, {пятью}.

Nesses casos o nome vai para o mesmo caso do número, no plural: {двум братьям} «a dois irmãos», {с пятью хлебами} «com cinco pães».

## Primeiro, segundo

Os ordinais são adjetivos: {первый день} «primeiro dia», {вторая книга} «segundo livro», {пятое слово} «quinta palavra». {третий} «terceiro» é especial: {третья}, {третье}, {третьи}.

Para dizer em que dia algo acontece, o russo usa {в} com acusativo: {в первый день} «no primeiro dia».

## Dois juntos

{двое}, {трое} e {четверо} contam pessoas como grupo, muitas vezes sem nome ao lado: {двое или трое} «dois ou três». Com nome, pedem o genitivo plural: {двое детей} «duas crianças».`),
  vocab: [
    V('первый', 'первый', 'primeiro'),
    V('второй', 'второй', 'segundo'),
    V('третий', 'третий', 'terceiro'),
    V('двое', 'двое', 'dois (em grupo)'),
    V('трое', 'трое', 'três (em grupo)'),
    V('никто', 'никто', 'ninguém'),
    V('господин', 'господин', 'senhor, dono'),
    V('собраны', 'собрать', 'reunidos'),
    V('воскреснуть', 'воскреснуть', 'ressuscitar'),
    V('дети', 'ребёнок', 'crianças, filhos'),
  ],
  rules: [
    { n: '1', text: T('Fora do nominativo e do acusativo, número e nome vão no mesmo caso.') },
    { n: '2', text: T('Os ordinais concordam com o nome como adjetivos.') },
    { n: '3', text: T('«No dia tal»: {в} + acusativo, {в третий день}.') },
  ],
  notes: [
    { label: T('O acusativo de dois e três'), text: T('Com pessoas, {два}, {три} e {четыре} seguem a regra dos seres vivos: {я вижу двух братьев} «vejo dois irmãos». Com coisas ficam iguais: {я вижу два дома}.') },
  ],
  examples: [
    { text: 'Никто не может служить двум господам', translit: 'Nikto ne mozhet sluzhit’ dvum gospodam', gloss: T('Ninguém pode servir a dois senhores.') },
    { text: 'где двое или трое собраны во имя Мое', translit: 'gde dvoye ili troye sobranɨ vo imya Moye', gloss: T('Onde dois ou três estão reunidos em meu nome.') },
    { text: 'воскрес в третий день', translit: 'voskres v tretiy den’', gloss: T('Ressuscitou no terceiro dia.') },
  ],
  tables: [
    { caption: T('Dois, três e cinco nos casos'), head: [T('Caso'), 'два', 'три', 'пять'], rows: [[T('nominativo'), 'два, две', 'три', 'пять'], [T('genitivo'), 'двух', 'трёх', 'пяти'], [T('dativo'), 'двум', 'трём', 'пяти'], ['instrumental', 'двумя', 'тремя', 'пятью'], [T('prepositivo'), 'двух', 'трёх', 'пяти']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Servir a dois reis» é:'), options: [T('служить двух царей'), T('служить два царя'), T('служить двум царям')], answer: 2, explanation: T('{служить} pede o dativo, e número e nome vão juntos: {двум царям}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {пять} no genitivo: «без ___ дней» («sem cinco dias»).'), answer: 'пяти', hint: T('Declina como {жизнь}.'), explanation: T('{пять} troca {-ь} por {-и}, como {жизни}.') },
    { kind: 'choose', prompt: T('O que quer dizer {в третий день}?'), options: [T('durante três dias'), T('três vezes por dia'), T('no terceiro dia')], answer: 2, explanation: T('{третий} é ordinal, e {в} com acusativo marca o dia.') },
    { kind: 'match', prompt: T('Ligue o número ao seu ordinal.'), pairs: [{ a: 'один', b: 'первый' }, { a: 'два', b: 'второй' }, { a: 'три', b: 'третий' }, { a: 'пять', b: 'пятый' }], answer: [0, 1, 2, 3], explanation: T('Os dois primeiros têm raiz diferente; os outros se parecem com o número.') },
  ],
};
