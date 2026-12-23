import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('La lengua antigua en la Biblia'),
  subtitle: T('なり (nari), わが (waga), 愛せよ (aiseyo)'),
  section: T('Lecturas'),
  bibleRef: ['PSA.1.1', 'MAT.22.39', 'JHN.20.28'],
  body: C(`Hasta la primera mitad del siglo 20, muchos textos formales japoneses usaban una lengua escrita propia, el {文語} (bungo). Las Biblias modernas guardan restos de ella.

## Leer chino en japonés

Durante siglos, los textos cultos llegaron en chino. El lector japonés los leía en el orden de su propia lengua, con marcas al lado de los kanji. Ese método se liga al {漢文} (kanbun), «texto chino». En chino el verbo va antes del objeto: {読書} (dokusho) tiene «leer» y después «libro». En japonés queda {書を読む} (sho o yomu), con el verbo al final.

## Terminaciones antiguas

{なり} (nari) es el antiguo {である} (de aru) «es». {ず} (zu) niega, como {ない} (nai): {歩まず} (ayumazu) «no anda». {せよ} (seyo) es la orden de {する} (suru): {愛せよ} (aiseyo) «¡ama!».

## Palabras antiguas

{わが} (waga) es «mi», como {わたしの} (watashi no): {わが神} (waga Kami) «mi Dios». {悪しき} (ashiki) es el antiguo {悪い} (warui) «malo».

## Por qué quedaron

El sonido antiguo es solemne, y muchos lectores ya sabían esas frases de memoria.`),
  vocab: [
    V('文語', '文語', 'bungo, lengua literaria antigua'),
    V('漢文', '漢文', 'kanbun, texto en chino clásico'),
    V('わが', 'わが', 'waga, mi (literario)'),
    V('悪い', '悪い', 'warui, malo'),
    V('歩む', '歩む', 'ayumu, caminar (literario)'),
    V('隣り人', '隣り人', 'tonaribito, prójimo'),
    V('自分', '自分', 'jibun, uno mismo'),
    V('書', '書', 'sho, escrito, libro (formal)'),
  ],
  rules: [
    { n: '1', text: T('{なり} (nari) antiguo: {である} (de aru) hoy.') },
    { n: '2', text: T('{ず} (zu) al final del verbo niega.') },
    { n: '3', text: T('{せよ} (seyo) da una orden.') },
  ],
  notes: [
    { label: T('Juan 1:1 en la traducción de 1917'), text: T('Dice {言は神なりき} (kotoba wa Kami nariki). La {き} (ki) final es el pasado antiguo: «la Palabra era Dios». La versión moderna dice {言は神であった} (kotoba wa Kami de atta).') },
  ],
  examples: [
    { text: 'わが主よ、わが神よ', translit: 'Waga Shu yo, waga Kami yo.', gloss: T('¡Señor mío y Dios mío!') },
    { text: '自分を愛するようにあなたの隣り人を愛せよ', translit: 'Jibun o aisuru yō ni anata no tonaribito o aiseyo.', gloss: T('Ama a tu prójimo como a ti mismo.') },
    { text: '悪しき者のはかりごとに歩まず', translit: 'Ashiki mono no hakarigoto ni ayumazu.', gloss: T('No anda según los planes de los malos.') },
  ],
  tables: [
    { caption: T('Antiguo y actual'), head: [T('Antiguo'), T('Actual'), T('Sentido')], rows: [['なり (nari)', 'である (de aru)', T('es')], ['歩まず (ayumazu)', '歩まない (ayumanai)', T('no camina')], ['愛せよ (aiseyo)', '愛しなさい (aishinasai)', T('¡ama!')], ['わが (waga)', 'わたしの (watashi no)', T('mi')], ['悪しき (ashiki)', '悪い (warui)', T('malo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{歩まず} (ayumazu) quiere decir:'), options: [T('camina'), T('¡camina!'), T('no camina')], answer: 2, explanation: T('{ず} (zu) es la negativa antigua, igual en sentido a {ない} (nai).') },
  exercises: [
    { kind: 'fill', prompt: T('¿Qué palabra de tres letras de hiragana hace en las Biblias modernas el papel del antiguo {なり} (nari) «es»? {神は愛} (Kami wa ai) ___'), answer: 'である', hint: T('Es la forma escrita del verbo «ser», en presente.'), explanation: T('{神は愛である} (Kami wa ai de aru) es como se lee en 1 Juan 4:8.') },
    { kind: 'choose', prompt: T('Al leer un texto chino en japonés, ¿adónde va el verbo?'), options: [T('al comienzo de la frase'), T('no cambia de lugar'), T('después del objeto')], answer: 2, explanation: T('El chino pone el verbo antes del objeto; el japonés lo lleva al final.') },
    { kind: 'match', prompt: T('Une la forma antigua con la actual.'), pairs: [{ a: 'なり (nari)', b: 'である (de aru)' }, { a: 'わが (waga)', b: 'わたしの (watashi no)' }, { a: '愛せよ (aiseyo)', b: '愛しなさい (aishinasai)' }, { a: '悪しき (ashiki)', b: '悪い (warui)' }], answer: [0, 1, 2, 3], explanation: T('Cada pareja tiene el mismo sentido; cambian la época y el tono.') },
  ],
};
