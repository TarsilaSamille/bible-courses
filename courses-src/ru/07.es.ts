import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Adjetivos largos y cortos'),
  subtitle: T('добрый пастырь, Бог свят'),
  section: T('Género, número y adjetivo'),
  bibleRef: ['JHN.10.11', 'MAT.11.29', 'REV.21.5'],
  body: C(`El adjetivo sigue el género y el número del nombre. Muchos tienen dos formas, la larga y la corta.

## La forma larga

Va junto al nombre: {новый закон} (novɨy zakon) «ley nueva», {новая земля} (novaya zemlya) «tierra nueva», {новое слово} (novoye slovo) «palabra nueva», {новые люди} (novɨye lyudi) «personas nuevas». En plural hay una sola forma para los tres géneros.

Con el acento en el final, el masculino es {-ой}: {молодой} (molodoy) «joven». Tras {г}, {к}, {х} se escribe {-ий}: {великий} (velikiy) «grande». Algunos tienen consonante blanda: {последний} (posledniy) «último», {последняя} (poslednyaya), {последнее} (posledneye), {последние} (posledniye).

## La forma corta

Sirve para decir cómo es o está alguien o algo. Va después del nombre, sin verbo en presente: {Бог свят} (Bog svyat) «Dios es santo». El masculino no tiene final, el femenino tiene {-а}, el neutro {-о}, el plural {-ы} o {-и}: {добр} (dobr), {добра} (dobra), {добро} (dobro), {добры} (dobrɨ) «bueno, buena, buenos».

## El orden

El adjetivo largo suele ir antes del nombre. La Biblia Sinodal lo pone a menudo después, con tono solemne: {пастырь добрый} (pastɨr’ dobrɨy) «el buen pastor».`),
  vocab: [
    V('новый', 'новый', 'nuevo'),
    V('добрый', 'добрый', 'bueno, bondadoso'),
    V('великий', 'великий', 'grande'),
    V('святой', 'святой', 'santo'),
    V('последний', 'последний', 'último'),
    V('молодой', 'молодой', 'joven'),
    V('пастырь', 'пастырь', 'pastor'),
    V('кроткий', 'кроткий', 'manso'),
    V('верный', 'верный', 'fiel, verdadero'),
    V('смиренный', 'смиренный', 'humilde'),
  ],
  rules: [
    { n: '1', text: T('Larga: {-ый}, {-ая}, {-ое}, {-ые}.') },
    { n: '2', text: T('Corta: sin final en el masculino, {-а}, {-о}, {-ы} en las demás.') },
    { n: '3', text: T('La corta es predicado: dice cómo es o está el sujeto, y no acompaña al nombre.') },
  ],
  notes: [
    { label: T('No todos tienen la corta'), text: T('Los adjetivos que clasifican, como {небесный} (nebesnɨy) «celestial» y {последний} (posledniy), en general solo se usan en la forma larga.') },
  ],
  examples: [
    { text: 'Я есмь пастырь добрый', translit: 'Ya yesm’ pastɨr’ dobrɨy', gloss: T('Yo soy el buen pastor.') },
    { text: 'Я кроток и смирен сердцем', translit: 'Ya krotok i smiren serdtsem', gloss: T('Soy manso y humilde de corazón.') },
    { text: 'слова сии истинны и верны', translit: 'slova sii istinnɨ i vernɨ', gloss: T('Estas palabras son verdaderas y fieles.') },
  ],
  tables: [
    { caption: T('Larga y corta'), head: [T('Forma'), T('Masculino'), T('Femenino'), T('Neutro'), 'Plural'], rows: [[T('larga'), 'новый', 'новая', 'новое', 'новые'], [T('larga, blanda'), 'последний', 'последняя', 'последнее', 'последние'], [T('larga, acento final'), 'святой', 'святая', 'святое', 'святые'], [T('corta'), 'свят', 'свята', 'свято', 'святы']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Palabra santa» es:'), options: [T('святая слово'), T('святое слово'), T('святой слово')], answer: 1, explanation: T('{слово} es neutro, y el adjetivo largo neutro termina en {-ое}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {новый} en la forma larga: «___ книга».'), answer: 'новая', hint: T('{книга} termina en {-а}.'), explanation: T('{книга} es femenino: final {-ая}.') },
    { kind: 'choose', prompt: T('¿En qué frase el adjetivo está en la forma corta?'), options: [T('Он добрый отец.'), T('Он добр.'), T('Это добрый человек.')], answer: 1, explanation: T('{добр} no tiene final: es la forma corta masculina.') },
    { kind: 'match', prompt: T('Une el sujeto con la forma corta.'), pairs: [{ a: 'Бог', b: 'свят' }, { a: 'земля', b: 'свята' }, { a: 'имя', b: 'свято' }, { a: 'люди', b: 'святы' }], answer: [0, 1, 2, 3], explanation: T('La corta también sigue el género y el número: nada, {-а}, {-о}, {-ы}.') },
  ],
};
