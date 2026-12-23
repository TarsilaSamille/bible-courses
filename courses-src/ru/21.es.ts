import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Orden, deseo y finalidad'),
  subtitle: T('слушай! да будет! чтобы вы имели'),
  section: T('El verbo: tiempo, modo y negación'),
  bibleRef: ['MRK.12.29', 'MAT.6.10', 'JHN.16.33', 'EXO.20.13'],
  body: C(`Para mandar, desear y decir para qué, el ruso tiene tres recursos sencillos.

## La orden

Se parte de la forma de «ellos», en presente o en futuro perfectivo, y se quita el final. Tras vocal se pone {-й}: {читают}, {читай!} «¡lee!». Tras consonante se pone {-и}, o {-ь} cuando la forma de «yo» no lleva el acento en el final: {говорят}, {говори!} «¡habla!»; {приготовят}, {приготовь!} «¡prepara!».

Para varias personas, o por respeto, se añade {-те}: {читайте!}, {говорите!}. {будь!} «¡sé!» sigue la regla; {дай!} «¡da!» es irregular. Tras dos consonantes queda {-и}: {помни!} «¡acuérdate!».

## La prohibición

Un mandamiento negativo suele usar el imperfectivo: {не убивай} «no mates», {не бойся} «no temas».

## El deseo

{пусть} más el verbo en tercera persona es «que él haga»: {пусть он читает} «que él lea». En la Biblia y en la oración aparece {да}: {да будет свет} «haya luz».

## La finalidad

{чтобы} es «para, para que». Con el mismo sujeto lleva infinitivo: {я пришёл, чтобы читать} «vine para leer». Con otro sujeto lleva la forma del pasado: {я хочу, чтобы ты читал} «quiero que leas».`),
  vocab: [
    V('слушать', 'слушать', 'escuchar'),
    V('пусть', 'пусть', 'que (deseo)'),
    V('да', 'да', 'que (deseo solemne); sí'),
    V('чтобы', 'чтобы', 'para, para que'),
    V('воля', 'воля', 'voluntad'),
    V('единый', 'единый', 'único, uno'),
    V('убивать', 'убивать', 'matar'),
    V('будь', 'быть', '¡sé!'),
    V('дай', 'дать', '¡da!'),
    V('имели', 'иметь', 'tuvierais; tenían'),
  ],
  rules: [
    { n: '1', text: T('Varias personas o respeto: imperativo + {-те}.') },
    { n: '2', text: T('Deseo: {пусть} o {да} + tercera persona.') },
    { n: '3', text: T('{чтобы} + infinitivo con el mismo sujeto; {чтобы} + pasado con otro.') },
  ],
  notes: [
    { label: T('La petición y el aspecto'), text: T('La petición de un acto único suele ir en perfectivo: {дай мне хлеб} «dame pan». Una orden que vale para muchas veces va en imperfectivo: {читай каждый день} «lee todos los días».') },
  ],
  examples: [
    { text: 'слушай, Израиль! Господь Бог наш есть Господь единый', translit: 'slushay, Izrail’! Gospod’ Bog nash yest’ Gospod’ yedinɨy', gloss: T('¡Escucha, Israel! El Señor nuestro Dios es el único Señor.') },
    { text: 'да будет воля Твоя', translit: 'da budet volya Tvoya', gloss: T('Hágase tu voluntad.') },
    { text: 'чтобы вы имели во Мне мир', translit: 'chtobɨ vɨ imeli vo Mne mir', gloss: T('Para que en mí tengáis paz.') },
    { text: 'Не убивай.', translit: 'Ne ubivay.', gloss: T('No mates.') },
  ],
  tables: [
    { caption: T('El imperativo'), head: [T('Infinitivo'), T('Ellos'), T('Tú'), T('Vosotros')], rows: [['читать', 'читают', 'читай', 'читайте'], ['говорить', 'говорят', 'говори', 'говорите'], ['любить', 'любят', 'люби', 'любите'], ['приготовить', 'приготовят', 'приготовь', 'приготовьте'], ['дать', 'дадут', 'дай', 'дайте'], ['быть', 'будут', 'будь', 'будьте']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Quiero que él lea» es:'), options: [T('Я хочу, чтобы он читал.'), T('Я хочу, чтобы он читает.'), T('Я хочу, чтобы он читать.')], answer: 0, explanation: T('Con otro sujeto, {чтобы} pide la forma del pasado.') },
  exercises: [
    { kind: 'fill', prompt: T('Dirige a varias personas la orden {слушай!}: ___'), answer: 'слушайте', hint: T('Compara {читай} y {читайте}.'), explanation: T('El plural del imperativo se hace con {-те}.') },
    { kind: 'choose', prompt: T('¿Qué expresa {да} en {да будет свет}?'), options: [T('un deseo o decreto'), T('una pregunta'), T('una negación')], answer: 0, explanation: T('Con la tercera persona, este {да} es solemne: «haya luz».') },
    { kind: 'match', prompt: T('Une el infinitivo con el imperativo.'), pairs: [{ a: 'дать', b: 'дай' }, { a: 'быть', b: 'будь' }, { a: 'любить', b: 'люби' }, { a: 'читать', b: 'читай' }], answer: [0, 1, 2, 3], explanation: T('{дай} es irregular; los otros salen de la forma de «ellos».') },
  ],
};
