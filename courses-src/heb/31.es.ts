import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura final: Salmo 121'),
  subtitle: T('אֶשָּׂא עֵינַי אֶל־הֶהָרִים'),
  section: T('Lectura final'),
  bibleRef: ['PSA.121.1-8'],
  body: C(`En este salmo casi todo ya es conocido. Una raíz vuelve seis veces: {שׁמר} «guardar».

## Versículos 1 y 2

{אֶשָּׂא} (essa) «levanto» es el yiqtol de «yo» de {נָשָׂא} (nasa); la {נ} se fundió en la {שּׂ}. {מֵאַיִן} (meayin) «de dónde» une {מִן} y una palabra de pregunta. {עֶזְרִי} (ʿezri) es «mi auxilio». {עֹשֵׂה שָׁמַיִם וָאָרֶץ} (ʿose shamayim vaarets) «el que hizo cielos y tierra» es un participio en constructo.

## Versículos 3 y 4

{אַל־יִתֵּן} (al yitten) «que él no deje», literalmente «no dé», usa el «no» de los deseos. Enseguida viene la certeza, con {לֹא}: {לֹא־יָנוּם וְלֹא יִישָׁן} (lo yanum velo yishan) «no se adormece ni duerme».

## Versículos 5 y 6

{שֹׁמְרֶךָ} (shomerekha) «tu guardián» es participio con sufijo. {יַכֶּכָּה} (yakkekka) «te herirá» es Hifil de {הִכָּה} (hikka) «herir», con el sufijo «te».

## Versículos 7 y 8

{יִשְׁמָרְךָ} (yishmorkha) «te guardará» y {יִשְׁמֹר} (yishmor) «guardará» son yiqtol. {צֵאתְךָ וּבוֹאֶךָ} (tsetekha uvoekha) «tu salir y tu entrar» son dos infinitivos con sufijo.`),
  vocab: [
    V('נָשָׂא', 'נָשָׂא', 'levantar, llevar'),
    V('עֵזֶר', 'עֵזֶר', 'auxilio'),
    V('נוּם', 'נוּם', 'adormecerse'),
    V('יָשֵׁן', 'יָשֵׁן', 'dormir'),
    V('צֵל', 'צֵל', 'sombra'),
    V('יָמִין', 'יָמִין', 'mano derecha, lado derecho'),
    V('שֶׁמֶשׁ', 'שֶׁמֶשׁ', 'sol'),
    V('יָרֵחַ', 'יָרֵחַ', 'luna'),
    V('הִכָּה', 'הִכָּה', 'herir, golpear'),
    V('עוֹלָם', 'עוֹלָם', 'eternidad'),
  ],
  rules: [
    { n: '1', text: T('La misma raíz en formas distintas: {שֹׁמְרֶךָ} «tu guardián», {יִשְׁמֹר} «guardará».') },
    { n: '2', text: T('{אַל} para el deseo en el versículo 3, {לֹא} para la certeza en el versículo 4.') },
    { n: '3', text: T('El infinitivo con sufijo dice quién actúa: {צֵאתְךָ} «tu salir».') },
  ],
  notes: [
    { label: T('Los cánticos de las subidas'), text: T('El título {שִׁיר לַמַּעֲלוֹת} (shir lammaʿalot) «cántico para las subidas» abre este salmo. Quince salmos, del 120 al 134, llevan un título de este tipo. Muchos los relacionan con los viajes a Jerusalén para las fiestas.') },
  ],
  examples: [
    { text: 'אֶשָּׂא עֵינַי אֶל־הֶהָרִים מֵאַיִן יָבֹא עֶזְרִי', translit: 'essa ʿenay el heharim meayin yavo ʿezri', gloss: T('Levanto mis ojos a los montes: ¿de dónde vendrá mi auxilio?') },
    { text: 'עֶזְרִי מֵעִם יְהוָה עֹשֵׂה שָׁמַיִם וָאָרֶץ', translit: 'ʿezri meʿim Adonai ʿose shamayim vaarets', gloss: T('Mi auxilio viene del Señor, que hizo cielos y tierra.') },
    { text: 'יְהוָה שֹׁמְרֶךָ יְהוָה צִלְּךָ', translit: 'Adonai shomerekha Adonai tsillekha', gloss: T('El Señor es tu guardián, el Señor es tu sombra.') },
    { text: 'יְהוָה יִשְׁמָר־צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד־עוֹלָם', translit: 'Adonai yishmor tsetekha uvoekha meʿatta veʿad ʿolam', gloss: T('El Señor guardará tu salida y tu entrada, desde ahora y para siempre.') },
  ],
  tables: [
    { caption: T('La raíz de «guardar» en el salmo'), head: [T('Versículo'), T('Forma'), T('Qué es')], rows: [['3', 'שֹׁמְרֶךָ', T('participio + «tu»')], ['4', 'שׁוֹמֵר', T('participio')], ['5', 'שֹׁמְרֶךָ', T('participio + «tu»')], ['7', 'יִשְׁמָרְךָ', T('yiqtol + «te»')], ['7', 'יִשְׁמֹר', 'yiqtol'], ['8', 'יִשְׁמָר־', 'yiqtol']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué diferencia hay entre {שֹׁמְרֶךָ} y {יִשְׁמָרְךָ}?'), options: [T('«mi guardián» y «me guardará»'), T('«tu guardián» y «te guardará»'), T('ninguna, son la misma forma')], answer: 1, explanation: T('La primera es un participio usado como nombre; la segunda es un yiqtol, con el prefijo {י}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «mi auxilio»: ___ {מֵעִם יְהוָה}'), answer: 'עֶזְרִי', hint: T('Es {עֵזֶר} con el sufijo de «yo».'), explanation: T('El sufijo {־ִי} es «mi», y las vocales de la palabra se ajustan.') },
    { kind: 'choose', prompt: T('¿Por qué el versículo 3 dice {אַל־יִתֵּן} y no {לֹא יִתֵּן}?'), options: [T('porque cuenta el pasado'), T('porque expresa un deseo'), T('porque es una pregunta')], answer: 1, explanation: T('{אַל} acompaña pedidos y deseos: «que él no deje».') },
    { kind: 'match', prompt: T('Une el hebreo con su sentido.'), pairs: [{ a: 'עֵינַי', b: T('mis ojos') }, { a: 'עֶזְרִי', b: T('mi auxilio') }, { a: 'צִלְּךָ', b: T('tu sombra') }, { a: 'אֶשָּׂא', b: T('levanto') }], answer: [0, 1, 2, 3], explanation: T('Los sufijos dicen de quién es; la {א} delante del verbo es «yo».') },
  ],
};
