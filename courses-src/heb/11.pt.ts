import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('O wayyiqtol e os verbos fracos'),
  subtitle: T('וַיֹּאמֶר, וַיֵּלֶךְ, וַיָּקָם'),
  section: T('Verbos e números'),
  bibleRef: ['GEN.1.4', 'GEN.7.7', 'GEN.12.4', 'GEN.22.3'],
  body: C(`Quando a Bíblia conta uma história, os fatos vêm encadeados: «e foi, e viu, e disse». A forma desse encadeamento é o wayyiqtol.

## Como se forma

É {וַ} mais dagesh no prefixo do yiqtol: {יֹאמַר} (yomar) «dirá», {וַיֹּאמֶר} (vayyomer) «e disse». Apesar do parentesco com o yiqtol, na narração ele se traduz pelo passado. Na forma de «eu», a vogal se alonga: {וָאֹמַר} (vaomar) «e eu disse».

## Uma forma mais curta

Muitas vezes o verbo encolhe: {יִרְאֶה} (yire) «verá», {וַיַּרְא} (vayyar) «e viu»; {יַעֲשֶׂה} (yaʿase) «fará», {וַיַּעַשׂ} (vayyaʿas) «e fez».

## Os verbos fracos

São os que têm na raiz uma letra que some ou se transforma. Os que terminam em {ה}, como {רָאָה} (raa) «ver», perdem esse final. Os que têm {ו} ou {י} no meio, como {קוּם} (qum) «levantar-se», mostram só duas consoantes no qatal: {קָם} (qam). Os que começam com {נ}, como {נָתַן} (natan) «dar», fundem o {נ} na letra seguinte: {וַיִּתֵּן} (vayyitten) «e deu».

## Quando a sequência para

Nada pode ficar entre o {וַ} e o verbo. Se é preciso negar, volta o qatal: {וְלֹא} (velo) mais o verbo no qatal.`),
  vocab: [
    V('וַיֹּאמֶר', 'אָמַר', 'e disse'),
    V('וַיַּרְא', 'רָאָה', 'e viu'),
    V('וַיַּעַשׂ', 'עָשָׂה', 'e fez'),
    V('וַיֵּלֶךְ', 'הָלַךְ', 'e foi'),
    V('וַיָּבֹא', 'בּוֹא', 'e veio, e entrou'),
    V('קָם', 'קוּם', 'levantar-se'),
    V('לָקַח', 'לָקַח', 'tomar, pegar'),
    V('יָשַׁב', 'יָשַׁב', 'sentar-se, morar'),
    V('יָצָא', 'יָצָא', 'sair'),
    V('קָרָא', 'קָרָא', 'chamar, ler'),
  ],
  rules: [
    { n: '1', text: T('Wayyiqtol = {וַ} + dagesh + yiqtol, muitas vezes encurtado.') },
    { n: '2', text: T('Na narração, o wayyiqtol conta fatos passados em sequência.') },
    { n: '3', text: T('Antes de {א}, na forma de «eu», {וַ} vira {וָ}: {וָאֹמַר}.') },
  ],
  notes: [
    { label: T('E aconteceu que'), text: T('{וַיְהִי} (vayehi) é o wayyiqtol de {הָיָה} (haya). No começo de um relato quer dizer «e aconteceu que» e abre a cena. O {י} com sheva não leva o dagesh.') },
  ],
  examples: [
    { text: 'וַיַּרְא אֱלֹהִים אֶת־הָאוֹר', translit: 'vayyar elohim et haor', gloss: T('E Deus viu a luz.') },
    { text: 'וַיֵּלֶךְ אַבְרָם', translit: 'vayyelekh avram', gloss: T('E Abrão foi.') },
    { text: 'וַיָּבֹא נֹחַ וּבָנָיו וְאִשְׁתּוֹ', translit: 'vayyavo noaḥ uvanav veishto', gloss: T('E entrou Noé, com seus filhos e sua mulher.') },
    { text: 'וַיָּקָם וַיֵּלֶךְ אֶל־הַמָּקוֹם', translit: 'vayyaqom vayyelekh el hammaqom', gloss: T('E levantou-se e foi ao lugar.') },
  ],
  tables: [
    { caption: T('Do yiqtol ao wayyiqtol'), head: [T('Verbo'), 'Yiqtol', 'Wayyiqtol', T('Sentido')], rows: [['אָמַר', 'יֹאמַר', 'וַיֹּאמֶר', T('e disse')], ['הָלַךְ', 'יֵלֵךְ', 'וַיֵּלֶךְ', T('e foi')], ['בָּא', 'יָבוֹא', 'וַיָּבֹא', T('e veio')], ['קָם', 'יָקוּם', 'וַיָּקָם', T('e levantou-se')], ['רָאָה', 'יִרְאֶה', 'וַיַּרְא', T('e viu')], ['עָשָׂה', 'יַעֲשֶׂה', 'וַיַּעַשׂ', T('e fez')], ['נָתַן', 'יִתֵּן', 'וַיִּתֵּן', T('e deu')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se traduz {וַיַּרְא} numa narração?'), options: [T('e verá'), T('que ele veja'), T('e viu')], answer: 2, explanation: T('O wayyiqtol conta um fato passado, embora se forme a partir do yiqtol.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Gênesis 12:4 com o wayyiqtol de {הָלַךְ}: ___ {אַבְרָם} «e Abrão foi».'), answer: 'וַיֵּלֶךְ', hint: T('A primeira letra da raiz, {ה}, não aparece.'), explanation: T('Ao yiqtol {יֵלֵךְ} se junta {וַ} com dagesh, e a última vogal muda.') },
    { kind: 'choose', prompt: T('O que acontece com o {נ} de {נָתַן} em {וַיִּתֵּן}?'), options: [T('vira {ה}'), T('vai para o começo'), T('funde-se na letra seguinte')], answer: 2, explanation: T('Por isso o {תּ} traz dagesh: ele vale por dois.') },
    { kind: 'match', prompt: T('Ligue o wayyiqtol à forma de «ele» no qatal.'), pairs: [{ a: 'וַיַּעַשׂ', b: 'עָשָׂה' }, { a: 'וַיָּקָם', b: 'קָם' }, { a: 'וַיָּבֹא', b: 'בָּא' }, { a: 'וַיֹּאמֶר', b: 'אָמַר' }], answer: [0, 1, 2, 3], explanation: T('Tire {וַ} e o prefixo {י}, e procure as letras que restam.') },
  ],
};
