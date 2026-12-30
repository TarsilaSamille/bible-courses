import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Yo, tú, esto y aquello'),
  subtitle: T('わたし (watashi), これ (kore), それ (sore), あれ (are)'),
  section: T('Pronombres'),
  bibleRef: ['PSA.23.4', 'JHN.15.5', 'ROM.1.1'],
  body: C(`El japonés tiene varias palabras para «yo» y «tú», que se eligen según la situación. En la Biblia bastan pocas.

## Las personas

{わたし} (watashi) es «yo» y {わたしたち} (watashitachi) es «nosotros». {あなた} (anata) es «tú» y {あなたがた} (anatagata) es «vosotros, ustedes». {彼} (kare) es «él», {彼女} (kanojo) es «ella», {彼ら} (karera) es «ellos».

## Muchas veces, nada

Si el contexto deja claro quién es, el pronombre se omite. {行きます} (ikimasu) puede ser «voy», «va» o «vamos». En la conversación, en lugar de {あなた} (anata), es común usar el nombre de la persona.

## Esto, eso, aquello

La primera sílaba dice la distancia. {これ} (kore) «esto», cerca de mí; {それ} (sore) «eso», cerca de ti; {あれ} (are) «aquello», lejos de los dos; {どれ} (dore) «¿cuál?».

## Delante de un nombre

Delante de un nombre la forma es otra: {この本} (kono hon) «este libro», {その人} (sono hito) «esa persona», {あの山} (ano yama) «aquel monte».

## Lugares

La misma familia da {ここ} (koko) «aquí», {そこ} (soko) «ahí», {あそこ} (asoko) «allí» y {どこ} (doko) «¿dónde?».`),
  vocab: [
    V('わたし', 'わたし', 'watashi, yo'),
    V('あなた', 'あなた', 'anata, tú'),
    V('あなたがた', 'あなたがた', 'anatagata, vosotros, ustedes'),
    V('彼', '彼', 'kare, él'),
    V('彼女', '彼女', 'kanojo, ella'),
    V('彼ら', '彼ら', 'karera, ellos'),
    V('これ', 'これ', 'kore, esto'),
    V('それ', 'それ', 'sore, eso'),
    V('だれ', 'だれ', 'dare, ¿quién?'),
    V('どこ', 'どこ', 'doko, ¿dónde?'),
  ],
  rules: [
    { n: '1', text: T('Solo: {これ} (kore). Con nombre: {この} (kono) + nombre.') },
    { n: '2', text: T('Cerca de mí {こ} (ko), cerca de ti {そ} (so), lejos {あ} (a), pregunta {ど} (do).') },
    { n: '3', text: T('El pronombre se omite cuando el contexto basta.') },
  ],
  notes: [
    { label: T('El mismo kanji, «yo» y «siervo»'), text: T('En la conversación muchos hombres dicen {僕} (boku) «yo». En la Biblia el mismo {僕} se lee {しもべ} (shimobe) «siervo», como en Romanos 1:1.') },
  ],
  examples: [
    { text: 'わたしはぶどうの木、あなたがたはその枝である', translit: 'Watashi wa budō no ki, anatagata wa sono eda de aru.', gloss: T('Yo soy la vid, vosotros sois sus ramas.') },
    { text: 'あなたがわたしと共におられる', translit: 'Anata ga watashi to tomo ni orareru.', gloss: T('Tú estás conmigo.') },
    { text: 'この本はわたしの本です。', translit: 'Kono hon wa watashi no hon desu.', gloss: T('Este libro es mi libro.') },
  ],
  tables: [
    { caption: T('Tres distancias y la pregunta'), head: [T('Uso'), T('cerca de mí'), T('cerca de ti'), T('lejos de los dos'), T('pregunta')], rows: [[T('cosa'), 'これ (kore)', 'それ (sore)', 'あれ (are)', 'どれ (dore)'], [T('con nombre'), 'この (kono)', 'その (sono)', 'あの (ano)', 'どの (dono)'], [T('lugar'), 'ここ (koko)', 'そこ (soko)', 'あそこ (asoko)', 'どこ (doko)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «este libro»?'), options: [T('この本 (kono hon)'), T('これ本 (kore hon)'), T('ここ本 (koko hon)')], answer: 0, explanation: T('Delante de un nombre se usa {この} (kono); {これ} (kore) va solo.') },
  exercises: [
    { kind: 'fill', prompt: T('«Esto es agua», cerca de mí: ___ {は} (wa) {水} (mizu) {です} (desu). Dos letras de hiragana.'), answer: 'これ', hint: T('Va solo, sin nombre después.'), explanation: T('{これ} (kore) es «esto», cerca de quien habla.') },
    { kind: 'choose', prompt: T('¿A quién habla {あなたがた} (anatagata)?'), options: [T('varias personas'), T('una sola persona'), T('la propia persona que habla')], answer: 0, explanation: T('{がた} (gata) es un plural respetuoso; para una sola persona es {あなた} (anata).') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'ここ (koko)', b: T('aquí') }, { a: 'あそこ (asoko)', b: T('allí, lejos de los dos') }, { a: 'どこ (doko)', b: T('¿dónde?') }, { a: 'だれ (dare)', b: T('¿quién?') }], answer: [0, 1, 2, 3], explanation: T('Las tres primeras son de la familia de los lugares; {だれ} (dare) pregunta por una persona.') },
  ],
};
