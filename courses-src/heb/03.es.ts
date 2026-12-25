import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Nombres: género y número'),
  subtitle: T('סוּס, סוּסִים; תּוֹרָה, תּוֹרוֹת'),
  section: T('Nombres, adjetivos y pronombres'),
  bibleRef: ['GEN.1.27', 'GEN.5.4', 'GEN.27.22'],
  body: C(`Todo nombre hebreo es masculino o femenino. Hay singular, plural y, para algunas palabras, el dual, que indica un par.

## El femenino

El masculino singular no lleva marca. El femenino termina muchas veces en {־ָה} o en {־ת}: {תּוֹרָה} (tora) «enseñanza», {בַּת} (bat) «hija», {בְּרִית} (berit) «alianza».

## El plural

El final común del masculino es {־ִים}: {סוּס} (sus) «caballo», {סוּסִים} (susim) «caballos». El del femenino es {־וֹת}: {תּוֹרוֹת} (torot) «enseñanzas, leyes».

## El dual

El final {־ַיִם} aparece en lo que viene por pares: {יָד} (yad) «mano», {יָדַיִם} (yadayim) «dos manos, manos». También está en {יוֹמַיִם} (yomayim) «dos días».

## El final engaña

El final del plural no siempre muestra el género. {אָב} (av) «padre» es masculino y hace {אָבוֹת} (avot). {עִיר} (ʿir) «ciudad» es femenino y hace {עָרִים} (ʿarim). {אִשָּׁה} (ishsha) «mujer» hace {נָשִׁים} (nashim).

## Femeninos sin marca

{אֶרֶץ} (erets) «tierra» y, en general, {רוּחַ} (ruaḥ) «espíritu» son femeninos. Las partes del cuerpo que vienen por pares también suelen ser femeninas, como {יָד} y {עַיִן} (ʿayin) «ojo».`),
  vocab: [
    V('סוּס', 'סוּס', 'caballo'),
    V('בֵּן', 'בֵּן', 'hijo'),
    V('בַּת', 'בַּת', 'hija'),
    V('אִשָּׁה', 'אִשָּׁה', 'mujer'),
    V('יָד', 'יָד', 'mano'),
    V('עַיִן', 'עַיִן', 'ojo'),
    V('דָּבָר', 'דָּבָר', 'palabra, cosa'),
    V('זָכָר', 'זָכָר', 'macho'),
    V('נְקֵבָה', 'נְקֵבָה', 'hembra'),
    V('יֶלֶד', 'יֶלֶד', 'niño'),
  ],
  rules: [
    { n: '1', text: T('Plural: {־ִים} en general para el masculino, {־וֹת} en general para el femenino.') },
    { n: '2', text: T('El dual {־ַיִם} indica un par.') },
    { n: '3', text: T('Aprende el género y el plural junto con la palabra: {אָב}, {אָבוֹת}, masculino.') },
  ],
  notes: [
    { label: T('Plural en la forma'), text: T('{אֱלֹהִים} (elohim) tiene final de plural. Cuando es el Dios de Israel, el verbo suele ir en singular: «Dios creó». Cuando son dioses, el verbo va en plural. {שָׁמַיִם} (shamayim) «cielos» y {מַיִם} (mayim) «agua» no tienen singular en uso.') },
  ],
  examples: [
    { text: 'זָכָר וּנְקֵבָה', translit: 'zakhar uneqeva', gloss: T('Macho y hembra.') },
    { text: 'וַיּוֹלֶד בָּנִים וּבָנוֹת', translit: 'vayyoled banim uvanot', gloss: T('Y engendró hijos e hijas.') },
    { text: 'וְהַיָּדַיִם יְדֵי עֵשָׂו', translit: 'vehayyadayim yede ʿesav', gloss: T('Pero las manos son las manos de Esaú.') },
  ],
  tables: [
    { caption: T('Singular y plural'), head: [T('Sentido'), 'Singular', 'Plural', T('Género')], rows: [[T('caballo'), 'סוּס', 'סוּסִים', T('masculino')], [T('palabra'), 'דָּבָר', 'דְּבָרִים', T('masculino')], [T('hijo'), 'בֵּן', 'בָּנִים', T('masculino')], [T('hija'), 'בַּת', 'בָּנוֹת', T('femenino')], [T('padre'), 'אָב', 'אָבוֹת', T('masculino')], [T('mujer'), 'אִשָּׁה', 'נָשִׁים', T('femenino')], [T('ciudad'), 'עִיר', 'עָרִים', T('femenino')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {אָב}?'), options: [T('אָבוֹת'), T('אָבִים'), T('אָבַיִם')], answer: 0, explanation: T('{אָב} es masculino, pero hace el plural en {־וֹת}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el plural de {סוּס}: ___ «caballos».'), answer: 'סוּסִים', hint: T('Es el final más común del masculino.'), explanation: T('El final {־ִים} se une a la palabra, que no cambia.') },
    { kind: 'choose', prompt: T('¿Qué indica el final de {יָדַיִם}?'), options: [T('un par'), T('una sola cosa'), T('una pregunta')], answer: 0, explanation: T('{־ַיִם} es el dual, el número de lo que viene de dos en dos.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'בֵּן', b: 'בָּנִים' }, { a: 'בַּת', b: 'בָּנוֹת' }, { a: 'אִשָּׁה', b: 'נָשִׁים' }, { a: 'עִיר', b: 'עָרִים' }], answer: [0, 1, 2, 3], explanation: T('Estos plurales son irregulares: apréndelos junto con el singular.') },
  ],
};
