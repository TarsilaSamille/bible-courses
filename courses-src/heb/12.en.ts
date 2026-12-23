import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Numbers'),
  subtitle: T('שְׁלֹשָׁה בָנִים, שֶׁבַע שָׁנִים'),
  section: T('Verbs and numbers'),
  bibleRef: ['GEN.6.10', 'GEN.29.20', 'EXO.24.18', 'PSA.90.10'],
  body: C(`Hebrew numbers also have a masculine and a feminine form. From three to ten, however, something unexpected happens.

## One and two

{אֶחָד} (eḥad) "one" comes after the noun, like an adjective: {יוֹם אֶחָד} (yom eḥad) "one day". The feminine is {אַחַת} (aḥat). "Two" is {שְׁנַיִם} (shenayim), feminine {שְׁתַּיִם} (shetayim). Before the noun the usual forms are {שְׁנֵי} (shene) and {שְׁתֵּי} (shete).

## From three to ten

With a masculine noun one uses the number ending in {־ָה}, which looks feminine: {שְׁלֹשָׁה בָנִים} (shelosha vanim) "three sons". With a feminine noun one uses the short form: {שָׁלֹשׁ בָּנוֹת} (shalosh banot) "three daughters". The endings cross over.

## The tens

From thirty to ninety, the number looks like the plural of the unit: {שְׁלֹשִׁים} (sheloshim) "thirty", {אַרְבָּעִים} (arbaʿim) "forty", {שִׁבְעִים} (shivʿim) "seventy". "Twenty" is {עֶשְׂרִים} (ʿesrim). They serve both genders.

## Singular after the number

From three to ten, the noun is plural. After the tens, common counting words stay in the singular: {אַרְבָּעִים יוֹם} (arbaʿim yom) "forty days".`),
  vocab: [
    V('אֶחָד', 'אֶחָד', 'one'),
    V('שְׁנַיִם', 'שְׁנַיִם', 'two'),
    V('שָׁלֹשׁ', 'שָׁלֹשׁ', 'three'),
    V('שֶׁבַע', 'שֶׁבַע', 'seven'),
    V('עֶשֶׂר', 'עֶשֶׂר', 'ten'),
    V('אַרְבָּעִים', 'אַרְבָּעִים', 'forty'),
    V('מֵאָה', 'מֵאָה', 'hundred'),
    V('אֶלֶף', 'אֶלֶף', 'thousand'),
    V('שָׁנָה', 'שָׁנָה', 'year'),
    V('לַיְלָה', 'לַיְלָה', 'night'),
  ],
  rules: [
    { n: '1', text: T('From three to ten, a masculine noun calls for the number in {־ָה}.') },
    { n: '2', text: T('From three to ten, a feminine noun calls for the short number: {שֶׁבַע שָׁנִים} "seven years".') },
    { n: '3', text: T('"One" comes after the noun and agrees with it in the normal way.') },
  ],
  notes: [
    { label: T('Watch the real gender'), text: T('{שָׁנִים} (shanim) "years" ends in {־ִים}, but {שָׁנָה} (shana) is feminine. This is why one says {שֶׁבַע} (shevaʿ), the short form.') },
  ],
  examples: [
    { text: 'וַיּוֹלֶד נֹחַ שְׁלֹשָׁה בָנִים', translit: 'vayyoled noaḥ shelosha vanim', gloss: T('And Noah fathered three sons.') },
    { text: 'וַיַּעֲבֹד יַעֲקֹב בְּרָחֵל שֶׁבַע שָׁנִים', translit: 'vayyaʿavod yaʿaqov beraḥel shevaʿ shanim', gloss: T('And Jacob served seven years for Rachel.') },
    { text: 'אַרְבָּעִים יוֹם וְאַרְבָּעִים לָיְלָה', translit: 'arbaʿim yom vearbaʿim layela', gloss: T('Forty days and forty nights.') },
    { text: 'שִׁבְעִים שָׁנָה', translit: 'shivʿim shana', gloss: T('Seventy years.') },
  ],
  tables: [
    { caption: T('From one to ten'), head: [T('Number'), T('With masculine'), T('With feminine')], rows: [['1', 'אֶחָד', 'אַחַת'], ['2', 'שְׁנַיִם', 'שְׁתַּיִם'], ['3', 'שְׁלֹשָׁה', 'שָׁלֹשׁ'], ['4', 'אַרְבָּעָה', 'אַרְבַּע'], ['5', 'חֲמִשָּׁה', 'חָמֵשׁ'], ['6', 'שִׁשָּׁה', 'שֵׁשׁ'], ['7', 'שִׁבְעָה', 'שֶׁבַע'], ['8', 'שְׁמֹנָה', 'שְׁמֹנֶה'], ['9', 'תִּשְׁעָה', 'תֵּשַׁע'], ['10', 'עֲשָׂרָה', 'עֶשֶׂר']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you say "three sons"?'), options: [T('שְׁלֹשָׁה בָנִים'), T('שָׁלֹשׁ בָּנִים'), T('שְׁלֹשִׁים בָּנִים')], answer: 0, explanation: T('{בָּנִים} is masculine and calls for the number in {־ָה}; {שְׁלֹשִׁים} is "thirty".') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in the number: ___ {שָׁנִים} "seven years".'), answer: 'שֶׁבַע', hint: T('The singular is {שָׁנָה}, feminine.'), explanation: T('With a feminine noun, the numbers from three to ten do not take {־ָה}.') },
    { kind: 'choose', prompt: T('Why does {אַרְבָּעִים יוֹם} have a singular noun?'), options: [T('it is common usage after the tens'), T('because it is a single day'), T('because {יוֹם} has no plural')], answer: 0, explanation: T('It is "forty days"; the number already says there are many.') },
    { kind: 'match', prompt: T('Match the number with its value.'), pairs: [{ a: 'שְׁנַיִם', b: '2' }, { a: 'חָמֵשׁ', b: '5' }, { a: 'עֶשֶׂר', b: '10' }, { a: 'שְׁלֹשִׁים', b: '30' }], answer: [0, 1, 2, 3], explanation: T('{שְׁלֹשִׁים} comes from {שָׁלֹשׁ}, with the plural ending.') },
  ],
};
