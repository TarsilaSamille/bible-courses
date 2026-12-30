import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El yiqtol y los verbos más comunes'),
  subtitle: T('יִכְתֹּב, יֹאמַר, יִהְיֶה'),
  section: T('Verbos y números'),
  bibleRef: ['EXO.3.14', 'EXO.15.18', '1SA.16.7'],
  body: C(`Junto al qatal existe otra forma, el yiqtol, llamado también imperfecto. En él la persona va al comienzo del verbo: {יִכְתֹּב} (yikhtov) «él escribirá».

## Los prefijos

{א} es «yo»: {אֶכְתֹּב} (ekhtov). {נ} es «nosotros»: {נִכְתֹּב} (nikhtov). {י} es «él», y {ת} sirve para «tú» y para «ella»: {תִּכְתֹּב} (tikhtov) puede ser «tú escribirás», dicho a un hombre, o «ella escribirá». En el plural hay también un final: {יִכְתְּבוּ} (yikhtevu) «ellos escribirán».

## Lo que expresa

El yiqtol habla de lo que aún no está completo: el futuro, lo que se suele hacer, lo que puede o debe ocurrir. Por eso también sirve para prohibir: {לֹא תִּגְנֹב} (lo tignov) «no hurtarás».

## Los verbos más usados

Varios de los verbos más comunes pierden una letra o cambian de vocal en el yiqtol. {הָלַךְ} (halakh) «ir» hace {יֵלֵךְ} (yelekh). {נָתַן} (natan) «dar» hace {יִתֵּן} (yitten). {אָמַר} (amar) «decir» hace {יֹאמַר} (yomar). {הָיָה} (haya) «ser» hace {יִהְיֶה} (yihye). Como son muy frecuentes, vale la pena memorizarlos.`),
  vocab: [
    V('הָלַךְ', 'הָלַךְ', 'ir, andar'),
    V('בָּא', 'בּוֹא', 'venir, entrar'),
    V('נָתַן', 'נָתַן', 'dar'),
    V('אָכַל', 'אָכַל', 'comer'),
    V('רָאָה', 'רָאָה', 'ver'),
    V('עָשָׂה', 'עָשָׂה', 'hacer'),
    V('מָלַךְ', 'מָלַךְ', 'reinar'),
    V('גָּנַב', 'גָּנַב', 'hurtar'),
    V('עוֹלָם', 'עוֹלָם', 'eternidad, tiempo sin fin'),
  ],
  rules: [
    { n: '1', text: T('En el yiqtol, la persona va delante del verbo.') },
    { n: '2', text: T('{א} «yo», {ת} «tú» o «ella», {י} «él», {נ} «nosotros».') },
    { n: '3', text: T('El yiqtol puede ser futuro, costumbre, posibilidad o deber; el contexto dice cuál.') },
  ],
  notes: [
    { label: T('«Yo soy el que soy»'), text: T('En Éxodo 3:14, {אֶהְיֶה} (ehye) es el yiqtol de {הָיָה} en la forma de «yo». Por eso se traduce tanto «yo soy» como «yo seré».') },
  ],
  examples: [
    { text: 'יְהוָה יִמְלֹךְ לְעֹלָם וָעֶד', translit: 'Adonai yimlokh leʿolam vaʿed', gloss: T('El Señor reinará por siempre jamás.') },
    { text: 'אֶהְיֶה אֲשֶׁר אֶהְיֶה', translit: 'ehye asher ehye', gloss: T('Yo soy el que soy.') },
    { text: 'הָאָדָם יִרְאֶה לַעֵינַיִם וַיהוָה יִרְאֶה לַלֵּבָב', translit: 'haadam yire laʿenayim vadonai yire lallevav', gloss: T('El ser humano mira lo exterior, pero el Señor mira el corazón.') },
  ],
  tables: [
    { caption: T('El yiqtol de «escribir»'), head: [T('Persona'), 'Singular', 'Plural'], rows: [[T('1.ª'), 'אֶכְתֹּב', 'נִכְתֹּב'], [T('2.ª masc.'), 'תִּכְתֹּב', 'תִּכְתְּבוּ'], [T('2.ª fem.'), 'תִּכְתְּבִי', 'תִּכְתֹּבְנָה'], [T('3.ª masc.'), 'יִכְתֹּב', 'יִכְתְּבוּ'], [T('3.ª fem.'), 'תִּכְתֹּב', 'תִּכְתֹּבְנָה']] },
    { caption: T('Verbos comunes en la forma de «él»'), head: [T('Sentido'), 'Qatal', 'Yiqtol'], rows: [[T('ir'), 'הָלַךְ', 'יֵלֵךְ'], [T('venir'), 'בָּא', 'יָבוֹא'], [T('dar'), 'נָתַן', 'יִתֵּן'], [T('decir'), 'אָמַר', 'יֹאמַר'], [T('comer'), 'אָכַל', 'יֹאכַל'], [T('ver'), 'רָאָה', 'יִרְאֶה'], [T('hacer'), 'עָשָׂה', 'יַעֲשֶׂה'], [T('ser'), 'הָיָה', 'יִהְיֶה']] },
  ],
  exercise: { kind: 'choose', prompt: T('{תִּכְתֹּב} puede ser «tú escribirás» y también:'), options: [T('ella escribirá'), T('yo escribiré'), T('nosotros escribiremos')], answer: 0, explanation: T('El prefijo {ת} sirve para «tú» y para «ella».') },
  exercises: [
    { kind: 'fill', prompt: T('Como {יִכְתֹּב}, forma «él guardará», de {שָׁמַר}: ___'), answer: ['יִשְׁמֹר', 'יִשְׁמוֹר'], hint: T('Pon el prefijo de «él» antes de las tres letras de la raíz.'), explanation: T('El prefijo {יִ} más la raíz {שׁמר} da {יִשְׁמֹר}.') },
    { kind: 'choose', prompt: T('¿Cuál de estas formas es «nosotros»?'), options: [T('נִשְׁמֹר'), T('אֶשְׁמֹר'), T('יִשְׁמְרוּ')], answer: 0, explanation: T('{נ} es el prefijo de «nosotros»: «guardaremos».') },
    { kind: 'match', prompt: T('Une el qatal con el yiqtol del mismo verbo.'), pairs: [{ a: 'הָלַךְ', b: 'יֵלֵךְ' }, { a: 'נָתַן', b: 'יִתֵּן' }, { a: 'אָמַר', b: 'יֹאמַר' }, { a: 'הָיָה', b: 'יִהְיֶה' }], answer: [0, 1, 2, 3], explanation: T('En {יֵלֵךְ} desaparece la {ה}, y en {יִתֵּן} la {נ} se funde en la letra siguiente.') },
  ],
};
