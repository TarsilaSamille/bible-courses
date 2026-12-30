import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Los infinitivos'),
  subtitle: T('לִשְׁמֹר, לַעֲשׂוֹת, זָכוֹר'),
  section: T('Otras formas del verbo y guturales'),
  bibleRef: ['GEN.2.17', 'EXO.20.8', 'ECC.3.7', '1KI.3.9'],
  body: C(`El hebreo tiene dos infinitivos. El más común se llama constructo y corresponde a nuestro «escribir, hacer, ir».

## El constructo con לְ

Aparece mucho con {לְ} «para»: {לִשְׁמֹר} (lishmor) «guardar, para guardar», {לִכְתֹּב} (likhtov) «escribir». Los verbos débiles tienen formas propias: {לַעֲשׂוֹת} (laʿasot) «hacer», {לָלֶכֶת} (lalekhet) «ir», {לָתֵת} (latet) «dar», {לִהְיוֹת} (lihyot) «ser». Los que terminan en {ה} en el qatal hacen {־וֹת} en el infinitivo.

## Con «cuando»

Después de {בְּ}, y con sufijo para decir quién actúa, el infinitivo indica el momento: {בְּקוּמֶךָ} (bequmekha), forma usada en pausa, es «al levantarte».

## El absoluto

El otro infinitivo, como {זָכוֹר} (zakhor) «recordar», no lleva el prefijo {לְ} ni sufijo. Puesto al lado del mismo verbo, refuerza la idea: {מוֹת תָּמוּת} (mot tamut), literalmente «morir morirás», quiere decir «ciertamente morirás». Solo, puede valer como orden: {זָכוֹר} «acuérdate».`),
  vocab: [
    V('זָכַר', 'זָכַר', 'recordar'),
    V('מֵת', 'מוּת', 'morir'),
    V('שָׁפַט', 'שָׁפַט', 'juzgar, gobernar'),
    V('בָּכָה', 'בָּכָה', 'llorar'),
    V('עֵת', 'עֵת', 'tiempo, momento'),
    V('בִּקֵּשׁ', 'בִּקֵּשׁ', 'buscar'),
    V('שַׁבָּת', 'שַׁבָּת', 'sábado'),
    V('מִצְוָה', 'מִצְוָה', 'mandamiento'),
    V('שָׁכַב', 'שָׁכַב', 'acostarse'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo constructo + {לְ} = «para hacer», «hacer».') },
    { n: '2', text: T('Los verbos en {־ָה} hacen el infinitivo constructo en {־וֹת}: {עָשָׂה}, {לַעֲשׂוֹת}.') },
    { n: '3', text: T('Infinitivo absoluto junto al mismo verbo = refuerzo.') },
  ],
  notes: [
    { label: T('Las comillas del hebreo'), text: T('{לֵאמֹר} (lemor) es el infinitivo de {אָמַר} con {לְ}. En la narración abre el discurso directo y funciona como dos puntos y comillas: «diciendo:».') },
  ],
  examples: [
    { text: 'מוֹת תָּמוּת', translit: 'mot tamut', gloss: T('Ciertamente morirás.') },
    { text: 'זָכוֹר אֶת־יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ', translit: 'zakhor et yom hashshabbat leqaddesho', gloss: T('Acuérdate del día de sábado para santificarlo.') },
    { text: 'עֵת לַחֲשׁוֹת וְעֵת לְדַבֵּר', translit: 'ʿet laḥashot veʿet ledabber', gloss: T('Tiempo de callar y tiempo de hablar.') },
    { text: 'לִשְׁפֹּט אֶת־עַמְּךָ', translit: 'lishpot et ʿammekha', gloss: T('Para juzgar a tu pueblo.') },
  ],
  tables: [
    { caption: T('Infinitivos constructos con {לְ}'), head: [T('Verbo'), T('Infinitivo'), T('Sentido')], rows: [['שָׁמַר', 'לִשְׁמֹר', T('guardar')], ['עָשָׂה', 'לַעֲשׂוֹת', T('hacer')], ['הָלַךְ', 'לָלֶכֶת', T('ir')], ['נָתַן', 'לָתֵת', T('dar')], ['בָּא', 'לָבוֹא', T('venir')], ['דִּבֶּר', 'לְדַבֵּר', T('hablar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {מוֹת תָּמוּת}?'), options: [T('no morirás'), T('ciertamente morirás'), T('moriste')], answer: 1, explanation: T('El infinitivo absoluto junto al mismo verbo refuerza la afirmación.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma «para guardar», de {שָׁמַר}, con el prefijo {לְ}: ___'), answer: ['לִשְׁמֹר', 'לִשְׁמוֹר'], hint: T('El prefijo se pega a las tres letras de la raíz.'), explanation: T('Ante sheva, {לְ} pasa a {לִ}: lishmor.') },
    { kind: 'choose', prompt: T('¿De qué verbo viene {לָתֵת}?'), options: [T('מֵת'), T('נָתַן'), T('הָיָה')], answer: 1, explanation: T('Es «dar»: las dos {נ} de {נָתַן} no aparecen en el infinitivo.') },
    { kind: 'match', prompt: T('Une el infinitivo con su sentido.'), pairs: [{ a: 'לַעֲשׂוֹת', b: T('hacer') }, { a: 'לָלֶכֶת', b: T('ir') }, { a: 'לִהְיוֹת', b: T('ser') }, { a: 'לְדַבֵּר', b: T('hablar') }], answer: [0, 1, 2, 3], explanation: T('{לַעֲשׂוֹת} y {לִהְיוֹת} tienen {־וֹת} porque vienen de verbos en {ה}.') },
  ],
};
