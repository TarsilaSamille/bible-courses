import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Comparaciones y colores'),
  subtitle: T('טוֹב מִן, לָבָן, שָׁחֹר'),
  section: T('Preposiciones, comparación, preguntas y tiempo'),
  bibleRef: ['PRO.8.11', 'ECC.7.1', 'SNG.1.5', '1SA.9.2'],
  body: C(`El adjetivo hebreo no tiene forma especial para «mejor» o «mayor». La comparación se hace con {מִן} (min), la misma palabra de «desde».

## «Más que»

{טוֹב מִן} (tov min) es literalmente «bueno desde», es decir, «mejor que»: {טוֹבָה חָכְמָה מִפְּנִינִים} (tova ḥokhma mippeninim) «la sabiduría es mejor que las joyas». El adjetivo sigue concordando con el nombre.

## El grado más alto

Para «el mayor» o «el menor», muchas veces basta el artículo: {הַקָּטָן} (haqqatan) «el menor, el más joven». El contexto muestra que se habla del grado más alto.

## Igualdad

«Como, igual que» es {כְּ}: {כַּשֶּׁלֶג} (kashsheleg) «como la nieve».

## Los colores

Son adjetivos comunes y concuerdan con el nombre: {לָבָן} (lavan) «blanco», {לְבָנָה} (levana) «blanca»; {שָׁחֹר} (shaḥor) «negro», {שְׁחֹרָה} (sheḥora) «negra»; {אָדֹם} (adom) «rojo», {אֲדֻמָּה} (adumma) «roja». La Biblia habla también de color con nombres, como {תְּכֵלֶת} (tekhelet), un hilo o tela azul violeta.`),
  vocab: [
    V('חָכְמָה', 'חָכְמָה', 'sabiduría'),
    V('לָבָן', 'לָבָן', 'blanco'),
    V('שָׁחֹר', 'שָׁחֹר', 'negro'),
    V('אָדֹם', 'אָדֹם', 'rojo'),
    V('תְּכֵלֶת', 'תְּכֵלֶת', 'azul violeta, tela azul'),
    V('שֶׁלֶג', 'שֶׁלֶג', 'nieve'),
    V('יַיִן', 'יַיִן', 'vino'),
    V('שֶׁמֶן', 'שֶׁמֶן', 'aceite'),
    V('גָּבֹהַּ', 'גָּבֹהַּ', 'alto'),
    V('כֶּסֶף', 'כֶּסֶף', 'plata, dinero'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo + {מִן} = «más que».') },
    { n: '2', text: T('El adjetivo no cambia de grado; quien compara es {מִן}.') },
    { n: '3', text: T('Los colores concuerdan: {לָבָן}, {לְבָנָה}.') },
  ],
  notes: [
    { label: T('Rojo, hombre y suelo'), text: T('{אָדֹם} «rojo», {אָדָם} (adam) «ser humano» y {אֲדָמָה} (adama) «suelo» tienen las mismas tres primeras consonantes. Génesis 2:7 acerca las dos últimas: el hombre es formado del polvo del suelo.') },
  ],
  examples: [
    { text: 'כִּי־טוֹבָה חָכְמָה מִפְּנִינִים', translit: 'ki tova ḥokhma mippeninim', gloss: T('Porque la sabiduría es mejor que las joyas.') },
    { text: 'טוֹב שֵׁם מִשֶּׁמֶן טוֹב', translit: 'tov shem mishshemen tov', gloss: T('Mejor es un buen nombre que un buen aceite.') },
    { text: 'גָּבֹהַּ מִכָּל־הָעָם', translit: 'gavoah mikkol haʿam', gloss: T('Más alto que todo el pueblo.') },
    { text: 'שְׁחוֹרָה אֲנִי וְנָאוָה', translit: 'sheḥora ani venava', gloss: T('Soy morena y hermosa.') },
  ],
  tables: [
    { caption: T('Colores'), head: [T('Sentido'), T('Masculino'), T('Femenino')], rows: [[T('blanco'), 'לָבָן', 'לְבָנָה'], [T('negro'), 'שָׁחֹר', 'שְׁחֹרָה'], [T('rojo'), 'אָדֹם', 'אֲדֻמָּה']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {טוֹבָה חָכְמָה מִפְּנִינִים}, ¿qué muestra la comparación?'), options: [T('el final {־ָה} de {טוֹבָה}'), T('{מִ} pegada a {פְּנִינִים}'), T('el orden de las palabras')], answer: 1, explanation: T('{מִן} pegada quiere decir «que»; {־ָה} es solo el femenino.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el femenino de {לָבָן}: ___ «blanca».'), answer: 'לְבָנָה', hint: T('Añade el final común del femenino.'), explanation: T('El color concuerda como cualquier adjetivo, y la primera vocal se acorta.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «mayor que el rey»?'), options: [T('גָּדוֹל כַּמֶּלֶךְ'), T('גָּדוֹל מִן־הַמֶּלֶךְ'), T('הַמֶּלֶךְ הַגָּדוֹל')], answer: 1, explanation: T('{מִן} compara; con {כְּ} sería «grande como el rey».') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'שֶׁלֶג לָבָן', b: T('nieve blanca') }, { a: 'סוּס שָׁחֹר', b: T('caballo negro') }, { a: 'טוֹב מִיַּיִן', b: T('mejor que el vino') }, { a: 'כַּשֶּׁלֶג', b: T('como la nieve') }], answer: [0, 1, 2, 3], explanation: T('El adjetivo va después del nombre, {מִן} compara y {כְּ} iguala.') },
  ],
};
