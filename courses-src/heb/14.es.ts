import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Las letras guturales'),
  subtitle: T('א ה ח ע, y con ellas ר'),
  section: T('Otras formas del verbo y guturales'),
  bibleRef: ['GEN.1.28', 'PSA.4.4', 'JOS.24.15'],
  body: C(`{א}, {ה}, {ח} y {ע} son letras de garganta. Cambian las vocales de alrededor, y eso explica muchas formas que parecen irregulares.

## No se duplican

No aceptan el dagesh que duplica. {ר} tampoco. A cambio, la vocal anterior puede alargarse: {הָאִישׁ} (haish) «el hombre». En el Piel, {קִדַּשׁ} (qiddash) tiene dagesh, pero {בֵּרַךְ} (berakh) «bendijo» no lo tiene, y la «i» pasa a «e».

## Les gusta la «a»

Cerca de ellas la vocal muchas veces es «a»: {יִכְתֹּב} (yikhtov) «escribirá», pero {יִשְׁמַע} (yishmaʿ) «oirá», por causa de la {ע} final.

## Piden una vocal brevísima

Donde otras letras tienen un sheva que se pronuncia, ellas suelen tener un hatef, el sheva junto a una vocal: {עֲבָדִים} (ʿavadim) «siervos», {אֱלֹהִים} (elohim) «Dios», {חֳלִי} (ḥoli) «enfermedad». En el yiqtol eso aparece en {יַעֲבֹד} (yaʿavod) «servirá» y {יַעֲמֹד} (yaʿamod) «estará de pie».

## La «a» que se cuela

Al final de la palabra, tras una vocal larga que no es «a», {ח} y {ע} ganan una «a» que se lee antes que ellas: {רוּחַ} (ruaḥ) «espíritu», {שֹׁמֵעַ} (shomeaʿ) «que oye».`),
  vocab: [
    V('עָבַד', 'עָבַד', 'servir, trabajar'),
    V('עָמַד', 'עָמַד', 'estar de pie'),
    V('בֵּרַךְ', 'בֵּרַךְ', 'bendecir'),
    V('בָּחַר', 'בָּחַר', 'escoger'),
    V('חֲלוֹם', 'חֲלוֹם', 'sueño'),
    V('חֳלִי', 'חֳלִי', 'enfermedad'),
    V('חֶסֶד', 'חֶסֶד', 'amor leal, bondad'),
    V('אֲדָמָה', 'אֲדָמָה', 'suelo, tierra'),
    V('אֱמֶת', 'אֱמֶת', 'verdad, firmeza'),
  ],
  rules: [
    { n: '1', text: T('{א}, {ה}, {ח}, {ע} y {ר} en general no llevan dagesh.') },
    { n: '2', text: T('Con gutural, espera «a» donde el verbo común tiene otra vocal: {יִשְׁמַע}.') },
    { n: '3', text: T('Los tres hatef son {ֲ} «a», {ֱ} «e» y {ֳ} «o», todos muy breves.') },
  ],
  notes: [
    { label: T('El caso de ר'), text: T('{ר} se comporta como las guturales solo en parte: en general no se duplica y a veces atrae la «a», pero acepta el sheva común, como en {בָּרְכוּ} (barekhu) «bendecid».') },
  ],
  examples: [
    { text: 'וַיְבָרֶךְ אֹתָם אֱלֹהִים', translit: 'vayevarekh otam elohim', gloss: T('Y Dios los bendijo.') },
    { text: 'יְהוָה יִשְׁמַע בְּקָרְאִי אֵלָיו', translit: 'Adonai yishmaʿ beqori elav', gloss: T('El Señor oirá cuando yo lo llame.') },
    { text: 'וְאָנֹכִי וּבֵיתִי נַעֲבֹד אֶת־יְהוָה', translit: 'veanokhi uveti naʿavod et Adonai', gloss: T('Pero yo y mi casa serviremos al Señor.') },
  ],
  tables: [
    { caption: T('Verbo común y verbo con gutural'), head: [T('Qué cambia'), T('Común'), T('Con gutural')], rows: [[T('«a» en lugar de «o»'), 'יִכְתֹּב', 'יִשְׁמַע'], [T('hatef tras el prefijo'), 'יִכְתֹּב', 'יַעֲמֹד'], [T('hatef en lugar del sheva'), 'כָּתְבוּ', 'בָּחֲרוּ'], [T('sin dagesh en el Piel'), 'קִדַּשׁ', 'בֵּרַךְ']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Por qué {בֵּרַךְ} no tiene dagesh en la letra del medio?'), options: [T('el verbo es Qal'), T('la palabra es plural'), T('{ר} no se duplica')], answer: 2, explanation: T('Es Piel, pero {ר} rechaza el dagesh, y la vocal anterior se alarga.') },
  exercises: [
    { kind: 'fill', prompt: T('Como {יַעֲבֹד}, forma «él estará de pie», de {עָמַד}: ___'), answer: ['יַעֲמֹד', 'יַעֲמוֹד'], hint: T('Prefijo de «él» más las tres letras de la raíz.'), explanation: T('La {ע} pide el hatef, y el prefijo recibe «a».') },
    { kind: 'choose', prompt: T('¿Cuál de estas palabras tiene hatef?'), options: [T('מֶלֶךְ'), T('בְּרִית'), T('חֲלוֹם')], answer: 2, explanation: T('El signo bajo la {ח} une sheva y pataḥ: es una «a» brevísima.') },
    { kind: 'match', prompt: T('Une cada forma con el efecto de la gutural.'), pairs: [{ a: 'הָאִישׁ', b: T('falta el dagesh del artículo') }, { a: 'יִשְׁמַע', b: T('última vocal «a» en vez de «o»') }, { a: 'רוּחַ', b: T('«a» leída antes de la última letra') }, { a: 'עֲבָדִים', b: T('hatef en la primera letra') }], answer: [0, 1, 2, 3], explanation: T('Son los cuatro hábitos de estas letras.') },
  ],
};
