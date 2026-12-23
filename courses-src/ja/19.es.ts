import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Hacer preguntas'),
  subtitle: T('だれですか (dare desu ka)'),
  section: T('El verbo'),
  bibleRef: ['JHN.21.17', 'JHN.20.15', 'MAT.2.2'],
  body: C(`Para preguntar, el japonés no cambia el orden de las palabras. Basta poner {か} (ka) al final.

## Sí o no

{これは水です} (kore wa mizu desu) es «esto es agua». {これは水ですか} (kore wa mizu desu ka) es «¿esto es agua?». La escritura formal termina con punto y no necesita signo de interrogación.

## Con palabra de pregunta

La palabra que pregunta va en el lugar de la respuesta. {だれ} (dare) «quién», {何} (nani) «qué», {どこ} (doko) «dónde», {いつ} (itsu) «cuándo», {なぜ} (naze) «por qué». Así, {だれを見ましたか} (dare o mimashita ka) es «¿a quién viste?».

## En la Biblia

Aparece {か} justo después del verbo simple, o {のか} (no ka), que pide una explicación: {なぜ泣いているのか} (naze naite iru no ka) «¿por qué lloras?».

## Responder

{はい} (hai) es «sí» y {いいえ} (iie) es «no». Muchas veces se repite el verbo: {行きますか} (ikimasu ka) «¿vas?» recibe {はい、行きます} (hai, ikimasu) «sí, voy».`),
  vocab: [
    V('か', 'か', 'ka, marca la pregunta'),
    V('何', '何', 'nani, qué'),
    V('いつ', 'いつ', 'itsu, cuándo'),
    V('なぜ', 'なぜ', 'naze, por qué'),
    V('はい', 'はい', 'hai, sí'),
    V('いいえ', 'いいえ', 'iie, no'),
    V('女', '女', 'onna, mujer'),
    V('泣く', '泣く', 'naku, llorar'),
    V('王', '王', 'ō, rey'),
  ],
  rules: [
    { n: '1', text: T('Pregunta: frase + {か} (ka).') },
    { n: '2', text: T('La palabra que pregunta va en el lugar de la respuesta.') },
    { n: '3', text: T('{のか} (no ka) pide una explicación.') },
  ],
  notes: [
    { label: T('{はい} (hai) a una pregunta negativa'), text: T('{はい} (hai) quiere decir «es como dices». A {知りませんか} (shirimasen ka) «¿no lo sabes?», la respuesta {はい、知りません} (hai, shirimasen) es «así es, no lo sé».') },
  ],
  examples: [
    { text: 'わたしを愛するか', translit: 'Watashi o aisuru ka.', gloss: T('¿Me amas?') },
    { text: '女よ、なぜ泣いているのか。だれを捜しているのか', translit: 'Onna yo, naze naite iru no ka. Dare o sagashite iru no ka.', gloss: T('Mujer, ¿por qué lloras? ¿A quién buscas?') },
    { text: 'どこにおられますか', translit: 'Doko ni oraremasu ka.', gloss: T('¿Dónde está él?') },
  ],
  tables: [
    { caption: T('Palabras de pregunta'), head: [T('Japonés'), T('Lectura'), T('Sentido')], rows: [['だれ', 'dare', T('quién')], ['何', 'nani', T('qué')], ['どこ', 'doko', T('dónde')], ['いつ', 'itsu', T('cuándo')], ['なぜ', 'naze', T('por qué')], ['どう', 'dō', T('cómo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se pregunta «¿esto es agua?»?'), options: [T('ですかこれは水 (desu ka kore wa mizu)'), T('これは水ですか (kore wa mizu desu ka)'), T('これは水です (kore wa mizu desu)')], answer: 1, explanation: T('El orden no cambia; {か} (ka) entra al final.') },
  exercises: [
    { kind: 'fill', prompt: T('«¿Vas?»: {行きます} (ikimasu) ___. Una letra de hiragana.'), answer: 'か', hint: T('Cierra la frase y marca la pregunta.'), explanation: T('{か} (ka) al final convierte la afirmación en pregunta.') },
    { kind: 'choose', prompt: T('Preguntan {知りませんか} (shirimasen ka) y alguien dice {はい、知りません} (hai, shirimasen). ¿Qué quiere decir esa persona?'), options: [T('que sabe'), T('que no sabe'), T('que no va')], answer: 1, explanation: T('{はい} (hai) confirma la frase negativa: así es, no lo sé.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'だれ (dare)', b: T('quién') }, { a: 'どこ (doko)', b: T('dónde') }, { a: 'いつ (itsu)', b: T('cuándo') }, { a: 'なぜ (naze)', b: T('por qué') }], answer: [0, 1, 2, 3], explanation: T('Todas van en el lugar donde estaría la respuesta.') },
  ],
};
