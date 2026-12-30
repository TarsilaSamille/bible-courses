import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('El wayyiqtol y los verbos débiles'),
  subtitle: T('וַיֹּאמֶר, וַיֵּלֶךְ, וַיָּקָם'),
  section: T('Verbos y números'),
  bibleRef: ['GEN.1.4', 'GEN.7.7', 'GEN.12.4', 'GEN.22.3'],
  body: C(`Cuando la Biblia cuenta una historia, los hechos van encadenados: «y fue, y vio, y dijo». La forma de ese encadenamiento es el wayyiqtol.

## Cómo se forma

Es {וַ} más dagesh en el prefijo del yiqtol: {יֹאמַר} (yomar) «dirá», {וַיֹּאמֶר} (vayyomer) «y dijo». A pesar de su parentesco con el yiqtol, en la narración se traduce por el pasado. En la forma de «yo», la vocal se alarga: {וָאֹמַר} (vaomar) «y yo dije».

## Una forma más corta

Muchas veces el verbo se encoge: {יִרְאֶה} (yire) «verá», {וַיַּרְא} (vayyar) «y vio»; {יַעֲשֶׂה} (yaʿase) «hará», {וַיַּעַשׂ} (vayyaʿas) «e hizo».

## Los verbos débiles

Son los que tienen en la raíz una letra que desaparece o se transforma. Los que terminan en {ה}, como {רָאָה} (raa) «ver», pierden ese final. Los que tienen {ו} o {י} en medio, como {קוּם} (qum) «levantarse», muestran solo dos consonantes en el qatal: {קָם} (qam). Los que empiezan con {נ}, como {נָתַן} (natan) «dar», funden la {נ} en la letra siguiente: {וַיִּתֵּן} (vayyitten) «y dio».

## Cuando la secuencia se detiene

Nada puede quedar entre el {וַ} y el verbo. Si hay que negar, vuelve el qatal: {וְלֹא} (velo) más el verbo en qatal.`),
  vocab: [
    V('וַיֹּאמֶר', 'אָמַר', 'y dijo'),
    V('וַיַּרְא', 'רָאָה', 'y vio'),
    V('וַיַּעַשׂ', 'עָשָׂה', 'e hizo'),
    V('וַיֵּלֶךְ', 'הָלַךְ', 'y fue'),
    V('וַיָּבֹא', 'בּוֹא', 'y vino, y entró'),
    V('קָם', 'קוּם', 'levantarse'),
    V('לָקַח', 'לָקַח', 'tomar'),
    V('יָשַׁב', 'יָשַׁב', 'sentarse, habitar'),
    V('יָצָא', 'יָצָא', 'salir'),
    V('קָרָא', 'קָרָא', 'llamar, leer'),
  ],
  rules: [
    { n: '1', text: T('Wayyiqtol = {וַ} + dagesh + yiqtol, muchas veces acortado.') },
    { n: '2', text: T('En la narración, el wayyiqtol cuenta hechos pasados en secuencia.') },
    { n: '3', text: T('Ante {א}, en la forma de «yo», {וַ} pasa a {וָ}: {וָאֹמַר}.') },
  ],
  notes: [
    { label: T('Y aconteció que'), text: T('{וַיְהִי} (vayehi) es el wayyiqtol de {הָיָה} (haya). Al comienzo de un relato quiere decir «y aconteció que» y abre la escena. La {י} con sheva no lleva el dagesh.') },
  ],
  examples: [
    { text: 'וַיַּרְא אֱלֹהִים אֶת־הָאוֹר', translit: 'vayyar elohim et haor', gloss: T('Y vio Dios la luz.') },
    { text: 'וַיֵּלֶךְ אַבְרָם', translit: 'vayyelekh avram', gloss: T('Y Abram fue.') },
    { text: 'וַיָּבֹא נֹחַ וּבָנָיו וְאִשְׁתּוֹ', translit: 'vayyavo noaḥ uvanav veishto', gloss: T('Y entró Noé, con sus hijos y su mujer.') },
    { text: 'וַיָּקָם וַיֵּלֶךְ אֶל־הַמָּקוֹם', translit: 'vayyaqom vayyelekh el hammaqom', gloss: T('Y se levantó y fue al lugar.') },
  ],
  tables: [
    { caption: T('Del yiqtol al wayyiqtol'), head: [T('Verbo'), 'Yiqtol', 'Wayyiqtol', T('Sentido')], rows: [['אָמַר', 'יֹאמַר', 'וַיֹּאמֶר', T('y dijo')], ['הָלַךְ', 'יֵלֵךְ', 'וַיֵּלֶךְ', T('y fue')], ['בָּא', 'יָבוֹא', 'וַיָּבֹא', T('y vino')], ['קָם', 'יָקוּם', 'וַיָּקָם', T('y se levantó')], ['רָאָה', 'יִרְאֶה', 'וַיַּרְא', T('y vio')], ['עָשָׂה', 'יַעֲשֶׂה', 'וַיַּעַשׂ', T('e hizo')], ['נָתַן', 'יִתֵּן', 'וַיִּתֵּן', T('y dio')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se traduce {וַיַּרְא} en una narración?'), options: [T('y verá'), T('que él vea'), T('y vio')], answer: 2, explanation: T('El wayyiqtol cuenta un hecho pasado, aunque se forme a partir del yiqtol.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Génesis 12:4 con el wayyiqtol de {הָלַךְ}: ___ {אַבְרָם} «y Abram fue».'), answer: 'וַיֵּלֶךְ', hint: T('La primera letra de la raíz, {ה}, no aparece.'), explanation: T('Al yiqtol {יֵלֵךְ} se une {וַ} con dagesh, y la última vocal cambia.') },
    { kind: 'choose', prompt: T('¿Qué ocurre con la {נ} de {נָתַן} en {וַיִּתֵּן}?'), options: [T('pasa a {ה}'), T('pasa al comienzo'), T('se funde en la letra siguiente')], answer: 2, explanation: T('Por eso la {תּ} lleva dagesh: vale por dos.') },
    { kind: 'match', prompt: T('Une el wayyiqtol con la forma de «él» en el qatal.'), pairs: [{ a: 'וַיַּעַשׂ', b: 'עָשָׂה' }, { a: 'וַיָּקָם', b: 'קָם' }, { a: 'וַיָּבֹא', b: 'בָּא' }, { a: 'וַיֹּאמֶר', b: 'אָמַר' }], answer: [0, 1, 2, 3], explanation: T('Quita {וַ} y el prefijo {י}, y busca las letras que quedan.') },
  ],
};
