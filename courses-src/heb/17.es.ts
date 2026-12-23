import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Orden, deseo y prohibición'),
  subtitle: T('שְׁמֹר, נֵלְכָה, אַל־תִּירָא'),
  section: T('Otras formas del verbo y guturales'),
  bibleRef: ['GEN.12.1', 'GEN.15.1', 'GEN.1.26', 'PSA.118.24'],
  body: C(`Para mandar, desear y prohibir, el hebreo parte del yiqtol y lo modifica un poco.

## La orden

El imperativo es, en general, el yiqtol de «tú» sin el prefijo: {תִּשְׁמֹר} (tishmor) «guardarás», {שְׁמֹר} (shemor) «¡guarda!». A una mujer, {שִׁמְרִי} (shimri); a varios, {שִׁמְרוּ} (shimru). De {הָלַךְ} viene {לֵךְ} (lekh) «¡ve!».

## «Vamos»

En primera persona, una {־ָה} al final expresa voluntad: {נֵלְכָה} (nelekha) «vamos». Esa forma se llama cohortativo. En verbos como {עָשָׂה} el final no cambia, y {נַעֲשֶׂה} (naʿase) puede ser «haremos» o «hagamos».

## «Que él haga»

El yusivo es el deseo o la orden sobre «él» o «ella». Muchas veces es igual al yiqtol; en algunos verbos es más corto: {יְהִי} (yehi) «haya», al lado de {יִהְיֶה} (yihye) «habrá».

## Prohibir

El imperativo no se niega. Se usa {אַל} (al) con esa forma corta, para un pedido del momento: {אַל־תִּירָא} (al tira) «no temas». En cambio, {לֹא} (lo) con el yiqtol suele dar una regla permanente: {לֹא תִּגְנֹב} (lo tignov) «no hurtarás».`),
  vocab: [
    V('אַל', 'אַל', 'no (en pedidos)'),
    V('יָרֵא', 'יָרֵא', 'temer'),
    V('לֵךְ', 'הָלַךְ', '¡ve!'),
    V('שְׁמֹר', 'שָׁמַר', '¡guarda!'),
    V('שָׂמַח', 'שָׂמֵחַ', 'alegrarse'),
    V('חָזַק', 'חָזַק', 'ser fuerte'),
    V('נָא', 'נָא', 'por favor, pues'),
    V('צֶלֶם', 'צֶלֶם', 'imagen'),
    V('מָגֵן', 'מָגֵן', 'escudo'),
  ],
  rules: [
    { n: '1', text: T('Imperativo = yiqtol de «tú» sin la {ת}.') },
    { n: '2', text: T('{אַל} + forma corta del yiqtol: «no hagas» ahora. {לֹא} + yiqtol: «no harás», regla.') },
    { n: '3', text: T('{־ָה} al final de la primera persona: «vamos», «quiero».') },
  ],
  notes: [
    { label: T('Una orden con «para ti»'), text: T('En Génesis 12:1, {לֶךְ־לְךָ} (lekh lekha) es literalmente «ve para ti». El {לְךָ} da un tono personal a la orden y se refleja en «vete».') },
  ],
  examples: [
    { text: 'לֶךְ־לְךָ מֵאַרְצְךָ', translit: 'lekh lekha meartsekha', gloss: T('Vete de tu tierra.') },
    { text: 'אַל־תִּירָא אַבְרָם', translit: 'al tira avram', gloss: T('No temas, Abram.') },
    { text: 'נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ', translit: 'naʿase adam betsalmenu', gloss: T('Hagamos al ser humano a nuestra imagen.') },
    { text: 'נָגִילָה וְנִשְׂמְחָה בוֹ', translit: 'nagila venismeḥa vo', gloss: T('Gocémonos y alegrémonos en él.') },
  ],
  tables: [
    { caption: T('Mandar y prohibir, con «guardar»'), head: [T('A quién'), T('Orden'), T('Prohibición')], rows: [[T('un hombre'), 'שְׁמֹר', 'אַל־תִּשְׁמֹר'], [T('una mujer'), 'שִׁמְרִי', 'אַל־תִּשְׁמְרִי'], [T('varios'), 'שִׁמְרוּ', 'אַל־תִּשְׁמְרוּ']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase da una regla permanente?'), options: [T('אַל־תִּירָא'), T('לֵךְ'), T('לֹא תִּגְנֹב')], answer: 2, explanation: T('{לֹא} con el yiqtol es el modo de los mandamientos: «no hurtarás».') },
  exercises: [
    { kind: 'fill', prompt: T('De {תִּשְׁמֹר} «guardarás», haz la orden a un hombre: ___ «¡guarda!».'), answer: ['שְׁמֹר', 'שְׁמוֹר'], hint: T('Quita el prefijo.'), explanation: T('Sin la {ת} quedan las tres letras de la raíz.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {נֵלְכָה}?'), options: [T('fuimos'), T('¡ve!'), T('vamos')], answer: 2, explanation: T('La {נ} es «nosotros», y la {־ָה} final expresa voluntad.') },
    { kind: 'match', prompt: T('Une la forma con la persona a quien se habla.'), pairs: [{ a: 'שְׁמֹר', b: T('un hombre') }, { a: 'שִׁמְרִי', b: T('una mujer') }, { a: 'שִׁמְרוּ', b: T('varios hombres') }], answer: [0, 1, 2], explanation: T('{־ִי} marca el femenino singular y {־וּ} el plural, como en el yiqtol.') },
  ],
};
