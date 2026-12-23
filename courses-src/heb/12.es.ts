import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Los números'),
  subtitle: T('שְׁלֹשָׁה בָנִים, שֶׁבַע שָׁנִים'),
  section: T('Verbos y números'),
  bibleRef: ['GEN.6.10', 'GEN.29.20', 'EXO.24.18', 'PSA.90.10'],
  body: C(`Los números hebreos también tienen forma para el masculino y para el femenino. De tres a diez, sin embargo, ocurre algo inesperado.

## Uno y dos

{אֶחָד} (eḥad) «uno» va después del nombre, como un adjetivo: {יוֹם אֶחָד} (yom eḥad) «un día». El femenino es {אַחַת} (aḥat). «Dos» es {שְׁנַיִם} (shenayim), femenino {שְׁתַּיִם} (shetayim). Ante el nombre suelen aparecer las formas {שְׁנֵי} (shene) y {שְׁתֵּי} (shete).

## De tres a diez

Con nombre masculino se usa el número terminado en {־ָה}, que parece femenino: {שְׁלֹשָׁה בָנִים} (shelosha vanim) «tres hijos». Con nombre femenino se usa la forma corta: {שָׁלֹשׁ בָּנוֹת} (shalosh banot) «tres hijas». Las terminaciones se cruzan.

## Las decenas

De treinta a noventa, el número parece el plural de la unidad: {שְׁלֹשִׁים} (sheloshim) «treinta», {אַרְבָּעִים} (arbaʿim) «cuarenta», {שִׁבְעִים} (shivʿim) «setenta». «Veinte» es {עֶשְׂרִים} (ʿesrim). Sirven para los dos géneros.

## Singular después del número

De tres a diez, el nombre va en plural. Después de las decenas, palabras comunes de cuenta quedan en singular: {אַרְבָּעִים יוֹם} (arbaʿim yom) «cuarenta días».`),
  vocab: [
    V('אֶחָד', 'אֶחָד', 'uno'),
    V('שְׁנַיִם', 'שְׁנַיִם', 'dos'),
    V('שָׁלֹשׁ', 'שָׁלֹשׁ', 'tres'),
    V('שֶׁבַע', 'שֶׁבַע', 'siete'),
    V('עֶשֶׂר', 'עֶשֶׂר', 'diez'),
    V('אַרְבָּעִים', 'אַרְבָּעִים', 'cuarenta'),
    V('מֵאָה', 'מֵאָה', 'cien'),
    V('אֶלֶף', 'אֶלֶף', 'mil'),
    V('שָׁנָה', 'שָׁנָה', 'año'),
    V('לַיְלָה', 'לַיְלָה', 'noche'),
  ],
  rules: [
    { n: '1', text: T('De tres a diez, el nombre masculino pide el número en {־ָה}.') },
    { n: '2', text: T('De tres a diez, el nombre femenino pide el número corto: {שֶׁבַע שָׁנִים} «siete años».') },
    { n: '3', text: T('«Uno» va después del nombre y concuerda con él normalmente.') },
  ],
  notes: [
    { label: T('Atención al género real'), text: T('{שָׁנִים} (shanim) «años» termina en {־ִים}, pero {שָׁנָה} (shana) es femenino. Por eso se dice {שֶׁבַע} (shevaʿ), la forma corta.') },
  ],
  examples: [
    { text: 'וַיּוֹלֶד נֹחַ שְׁלֹשָׁה בָנִים', translit: 'vayyoled noaḥ shelosha vanim', gloss: T('Y Noé engendró tres hijos.') },
    { text: 'וַיַּעֲבֹד יַעֲקֹב בְּרָחֵל שֶׁבַע שָׁנִים', translit: 'vayyaʿavod yaʿaqov beraḥel shevaʿ shanim', gloss: T('Y Jacob sirvió por Raquel siete años.') },
    { text: 'אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה', translit: 'arbaʿim yom vearbaʿim layela', gloss: T('Cuarenta días y cuarenta noches.') },
    { text: 'שִׁבְעִים שָׁנָה', translit: 'shivʿim shana', gloss: T('Setenta años.') },
  ],
  tables: [
    { caption: T('Del uno al diez'), head: [T('Número'), T('Con masculino'), T('Con femenino')], rows: [['1', 'אֶחָד', 'אַחַת'], ['2', 'שְׁנַיִם', 'שְׁתַּיִם'], ['3', 'שְׁלֹשָׁה', 'שָׁלֹשׁ'], ['4', 'אַרְבָּעָה', 'אַרְבַּע'], ['5', 'חֲמִשָּׁה', 'חָמֵשׁ'], ['6', 'שִׁשָּׁה', 'שֵׁשׁ'], ['7', 'שִׁבְעָה', 'שֶׁבַע'], ['8', 'שְׁמֹנָה', 'שְׁמֹנֶה'], ['9', 'תִּשְׁעָה', 'תֵּשַׁע'], ['10', 'עֲשָׂרָה', 'עֶשֶׂר']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «tres hijos»?'), options: [T('שְׁלֹשָׁה בָנִים'), T('שָׁלֹשׁ בָּנִים'), T('שְׁלֹשִׁים בָּנִים')], answer: 0, explanation: T('{בָּנִים} es masculino y pide el número en {־ָה}; {שְׁלֹשִׁים} es «treinta».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el número: ___ {שָׁנִים} «siete años».'), answer: 'שֶׁבַע', hint: T('El singular es {שָׁנָה}, femenino.'), explanation: T('Con nombre femenino, el número de tres a diez no lleva {־ָה}.') },
    { kind: 'choose', prompt: T('¿Por qué {אַרְבָּעִים יוֹם} tiene el nombre en singular?'), options: [T('es el uso común después de las decenas'), T('porque es un solo día'), T('porque {יוֹם} no tiene plural')], answer: 0, explanation: T('Son «cuarenta días»; el número ya dice que son muchos.') },
    { kind: 'match', prompt: T('Une el número con su valor.'), pairs: [{ a: 'שְׁנַיִם', b: '2' }, { a: 'חָמֵשׁ', b: '5' }, { a: 'עֶשֶׂר', b: '10' }, { a: 'שְׁלֹשִׁים', b: '30' }], answer: [0, 1, 2, 3], explanation: T('{שְׁלֹשִׁים} viene de {שָׁלֹשׁ}, con el final de plural.') },
  ],
};
