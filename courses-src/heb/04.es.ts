import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Adjetivos'),
  subtitle: T('אִישׁ טוֹב, אִשָּׁה טוֹבָה'),
  section: T('Nombres, adjetivos y pronombres'),
  bibleRef: ['GEN.1.16', 'GEN.1.31', 'PSA.100.5', 'DEU.8.7'],
  body: C(`El adjetivo hebreo va después del nombre y concuerda con él en género y número. Tiene cuatro formas: {טוֹב} (tov) «bueno», {טוֹבָה} (tova) «buena», {טוֹבִים} (tovim) «buenos», {טוֹבוֹת} (tovot) «buenas».

## Junto al nombre

{אִישׁ טוֹב} (ish tov) «un hombre bueno», {אִשָּׁה טוֹבָה} (ishsha tova) «una mujer buena». Si el nombre es definido, el adjetivo también lleva artículo: {הָאִישׁ הַטּוֹב} (haish hattov) «el hombre bueno», literalmente «el hombre el bueno».

## Como afirmación

Sin artículo en el adjetivo, la frase afirma algo: {הָאִישׁ טוֹב} (haish tov) «el hombre es bueno». El hebreo no necesita aquí el verbo «ser». El adjetivo puede ir antes: {טוֹב הָאִישׁ} (tov haish), con el mismo sentido básico.

## Concordar con el género

Cuenta el género real del nombre, no su final. {עָרִים} (ʿarim) «ciudades» es femenino, por eso {עָרִים גְּדֹלוֹת} (ʿarim gedolot) «ciudades grandes». {אָבוֹת} (avot) «padres» es masculino, por eso {אָבוֹת טוֹבִים} (avot tovim) «padres buenos».

## Una vocal que se acorta

En {גָּדוֹל} (gadol) «grande» la primera vocal pasa a sheva cuando la palabra crece: {גְּדוֹלָה} (gedola), {גְּדוֹלִים} (gedolim).`),
  vocab: [
    V('טוֹב', 'טוֹב', 'bueno'),
    V('גָּדוֹל', 'גָּדוֹל', 'grande'),
    V('קָטֹן', 'קָטֹן', 'pequeño'),
    V('רַע', 'רַע', 'malo'),
    V('קָדוֹשׁ', 'קָדוֹשׁ', 'santo'),
    V('חָדָשׁ', 'חָדָשׁ', 'nuevo'),
    V('רַב', 'רַב', 'mucho, numeroso'),
    V('צַדִּיק', 'צַדִּיק', 'justo'),
    V('מְאֹד', 'מְאֹד', 'muy'),
    V('גּוֹי', 'גּוֹי', 'nación, pueblo'),
  ],
  rules: [
    { n: '1', text: T('El adjetivo sigue al nombre y concuerda en género y número.') },
    { n: '2', text: T('Nombre con artículo + adjetivo con artículo: {הָאִישׁ הַטּוֹב} «el hombre bueno».') },
    { n: '3', text: T('Nombre con artículo + adjetivo sin artículo: {הָאִישׁ טוֹב} «el hombre es bueno».') },
  ],
  notes: [
    { label: T('El nombre de Dios'), text: T('{יְהוָה} son las cuatro letras del nombre de Dios. Por reverencia, la tradición judía lee en su lugar {אֲדֹנָי} (Adonai) «Señor», y los puntos vienen de esa lectura. Aquí la escritura latina sigue esa tradición.') },
  ],
  examples: [
    { text: 'וְהִנֵּה־טוֹב מְאֹד', translit: 'vehinne tov meod', gloss: T('Y he aquí que era muy bueno.') },
    { text: 'אֶת־הַמָּאוֹר הַגָּדֹל', translit: 'et hammaor haggadol', gloss: T('La lumbrera grande.') },
    { text: 'אֶל־אֶרֶץ טוֹבָה', translit: 'el erets tova', gloss: T('A una tierra buena.') },
    { text: 'כִּי־טוֹב יְהוָה', translit: 'ki tov Adonai', gloss: T('Porque el Señor es bueno.') },
  ],
  tables: [
    { caption: T('Las cuatro formas'), head: [T('Sentido'), 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'], rows: [[T('bueno'), 'טוֹב', 'טוֹבָה', 'טוֹבִים', 'טוֹבוֹת'], [T('grande'), 'גָּדוֹל', 'גְּדוֹלָה', 'גְּדוֹלִים', 'גְּדוֹלוֹת'], [T('malo'), 'רַע', 'רָעָה', 'רָעִים', 'רָעוֹת'], [T('nuevo'), 'חָדָשׁ', 'חֲדָשָׁה', 'חֲדָשִׁים', 'חֲדָשׁוֹת']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {הָאִישׁ טוֹב}?'), options: [T('el hombre bueno'), T('el hombre es bueno'), T('un hombre bueno')], answer: 1, explanation: T('El nombre tiene artículo y el adjetivo no: es una oración completa.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la forma de {טוֹב}: {אִשָּׁה} ___ «una mujer buena».'), answer: 'טוֹבָה', hint: T('El nombre es femenino singular.'), explanation: T('El adjetivo recibe {־ָה} para concordar con {אִשָּׁה}.') },
    { kind: 'choose', prompt: T('¿Cuál es la forma correcta de «ciudades grandes»?'), options: [T('עָרִים גְּדֹלִים'), T('עָרִים גְּדֹלוֹת'), T('עָרִים גָּדוֹל')], answer: 1, explanation: T('{עָרִים} termina como masculino, pero es femenino, y el adjetivo sigue el género real.') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'הַיּוֹם הַגָּדוֹל', b: T('el día grande') }, { a: 'הַיּוֹם גָּדוֹל', b: T('el día es grande') }, { a: 'יוֹם גָּדוֹל', b: T('un día grande') }], answer: [0, 1, 2], explanation: T('Lo que decide es dónde está el artículo: en los dos, solo en el nombre o en ninguno.') },
  ],
};
