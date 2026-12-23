import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('El weqatal y Deuteronomio 6:4-7'),
  subtitle: T('שְׁמַע יִשְׂרָאֵל; וְאָהַבְתָּ'),
  section: T('Lecturas y formas compuestas'),
  bibleRef: ['DEU.6.4-7'],
  body: C(`Ya sabes que {וַ} con el yiqtol cuenta el pasado. Existe también el par inverso: {וְ} (ve) con el qatal, el weqatal, que muchas veces apunta al futuro o a una orden.

## Versículo 4

{שְׁמַע} (shemaʿ) «oye» es imperativo. {יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד} (Adonai elohenu Adonai eḥad) no tiene verbo: «el Señor es nuestro Dios, el Señor es uno» es una de las traducciones posibles.

## Versículo 5

{וְאָהַבְתָּ} (veahavta) parece «y amaste», pero después de una orden quiere decir «amarás». {בְּכָל־לְבָבְךָ} (bekhol levavekha) es «con todo tu corazón». {מְאֹד}, que conoces como «muy», aquí es un nombre, «fuerza»: {מְאֹדֶךָ} (meodekha).

## Versículos 6 y 7

{וְהָיוּ} (vehayu) «y estarán» es otro weqatal, y su sujeto es {הַדְּבָרִים הָאֵלֶּה} (haddevarim haelle) «estas palabras». {מְצַוְּךָ} (metsavvekha) «te ordeno» es participio Piel con sufijo. {וְשִׁנַּנְתָּם} (veshinnantam) «y las repetirás» termina en el sufijo {־ם}, «las». {בְּשִׁבְתְּךָ} (beshivtekha) es «al sentarte», infinitivo de {יָשַׁב}.`),
  vocab: [
    V('אָהַב', 'אָהַב', 'amar'),
    V('לֵבָב', 'לֵבָב', 'corazón'),
    V('נֶפֶשׁ', 'נֶפֶשׁ', 'vida, alma'),
    V('מְאֹד', 'מְאֹד', 'muy; aquí, fuerza'),
    V('צִוָּה', 'צִוָּה', 'ordenar'),
    V('שִׁנֵּן', 'שִׁנֵּן', 'repetir, inculcar'),
    V('זֶה', 'זֶה', 'este'),
    V('זֹאת', 'זֹאת', 'esta'),
    V('אֵלֶּה', 'אֵלֶּה', 'estos, estas'),
    V('דֶּרֶךְ', 'דֶּרֶךְ', 'camino'),
  ],
  rules: [
    { n: '1', text: T('{וַ} + yiqtol: en general pasado, en secuencia. {וְ} + qatal: muchas veces futuro u orden, en secuencia.') },
    { n: '2', text: T('El weqatal continúa el tono del verbo anterior: después de una orden, manda.') },
    { n: '3', text: T('«Este» va después del nombre, los dos con artículo: {הַדָּבָר הַזֶּה} (haddavar hazze) «esta palabra».') },
  ],
  notes: [
    { label: T('Un corazón que piensa'), text: T('{לֵב} (lev) o {לֵבָב} (levav) «corazón» es, en la Biblia, también el lugar del pensamiento y de la decisión, no solo del sentimiento.') },
  ],
  examples: [
    { text: 'שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד', translit: 'shemaʿ yisrael Adonai elohenu Adonai eḥad', gloss: T('Oye, Israel: el Señor es nuestro Dios, el Señor es uno.') },
    { text: 'וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ', translit: 'veahavta et Adonai elohekha bekhol levavekha', gloss: T('Y amarás al Señor tu Dios con todo tu corazón.') },
    { text: 'וְהָיוּ הַדְּבָרִים הָאֵלֶּה … עַל־לְבָבֶךָ', translit: 'vehayu haddevarim haelle … ʿal levavekha', gloss: T('Y estas palabras estarán sobre tu corazón.') },
  ],
  tables: [
    { caption: T('Los cuatro caminos del verbo'), head: [T('Forma'), T('Ejemplo'), T('Uso común')], rows: [['qatal', 'שָׁמַר', T('guardó')], ['wayyiqtol', 'וַיִּשְׁמֹר', T('y guardó')], ['yiqtol', 'יִשְׁמֹר', T('guardará')], ['weqatal', 'וְשָׁמַר', T('y guardará')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se entiende {וְאָהַבְתָּ} en Deuteronomio 6:5?'), options: [T('y amaste'), T('y amarás'), T('y él amó')], answer: 1, explanation: T('Es weqatal después de la orden {שְׁמַע}: sigue mandando.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «uno»: {יְהוָה} ___'), answer: 'אֶחָד', hint: T('Es la última palabra de Deuteronomio 6:4, en masculino.'), explanation: T('El número «uno» va después del nombre, como un adjetivo.') },
    { kind: 'choose', prompt: T('¿A qué se refiere la {־ם} de {וְשִׁנַּנְתָּם}?'), options: [T('a los hijos'), T('a {הַדְּבָרִים} «las palabras»'), T('al Señor')], answer: 1, explanation: T('Son las palabras las que se repiten; los hijos vienen después, con {לְ}: {לְבָנֶיךָ} (levanekha) «a tus hijos».') },
    { kind: 'match', prompt: T('Une la forma con su traducción.'), pairs: [{ a: 'שָׁמַר', b: T('guardó') }, { a: 'יִשְׁמֹר', b: T('guardará') }, { a: 'שְׁמֹר', b: T('¡guarda!') }, { a: 'וַיִּשְׁמֹר', b: T('y guardó') }], answer: [0, 1, 2, 3], explanation: T('{וַ} con dagesh lleva el yiqtol a la narración del pasado.') },
  ],
};
