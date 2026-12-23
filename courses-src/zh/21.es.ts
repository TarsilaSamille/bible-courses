import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Dos, cuántos, primero'),
  subtitle: T('二 · 两 · 几 · 第一'),
  section: T('Números y tiempo'),
  bibleRef: ['MAT.15.34', 'MAT.18.20', 'JHN.2.1'],
  body: C(`El chino tiene dos palabras para «dos» y dos para «cuánto». La elección depende del lugar en la frase.

## {二} (èr) y {两} (liǎng)

{二} (èr) sirve para contar en voz alta, para números mayores y para el orden: {十二} (shí'èr), {二十} (èrshí), {第二} (dì-èr). {两} (liǎng) va antes de clasificador: {两个人} (liǎng gè rén), {两条鱼} (liǎng tiáo yú). Con cien se oyen los dos: {二百} (èrbǎi) y {两百} (liǎngbǎi).

## {几} (jǐ) y {多少} (duōshǎo)

{几} (jǐ) pregunta por un número pequeño y pide clasificador: {几个人} (jǐ gè rén) «¿cuántas personas?». {多少} (duōshǎo) sirve para cualquier cantidad, y el clasificador puede faltar: {多少人} (duōshǎo rén), {多少钱} (duōshǎo qián) «¿cuánto dinero?».

Fuera de pregunta, {几} (jǐ) es «algunos»: {几个人} (jǐ gè rén) «algunas personas». El contexto y la puntuación muestran cuál es.

## El orden: {第} (dì)

{第} (dì) antes del número forma el ordinal: {第一} (dì-yī) «primero», {第三} (dì-sān) «tercero». El clasificador sigue: {第一个人} (dì-yī gè rén) «la primera persona». En la Biblia, «primero» también es {头一} (tóu yī): {头一日} (tóu yī rì) «el primer día».

## Más o menos

Dos números seguidos dan una idea aproximada: {两三个人} (liǎng sān gè rén) «dos o tres personas».`),
  vocab: [
    V('二', '二', 'dos (número, orden) (èr)'),
    V('两', '两', 'dos (con clasificador) (liǎng)'),
    V('几', '几', 'cuántos; algunos (jǐ)'),
    V('多少', '多少', 'cuánto, cuántos (duōshǎo)'),
    V('第', '第', 'forma el ordinal (dì)'),
    V('第一', '第一', 'primero (dì-yī)'),
    V('头', '头', 'cabeza; primero (tóu)'),
    V('次', '次', 'vez (cì)'),
    V('钱', '钱', 'dinero (qián)'),
    V('日子', '日子', 'día, días (rìzi)'),
  ],
  rules: [
    { n: '1', text: T('{两} (liǎng) + clasificador; {二} (èr) en los números compuestos y en el orden.') },
    { n: '2', text: T('{几} (jǐ) pide clasificador; {多少} (duōshǎo) puede prescindir de él.') },
    { n: '3', text: T('{第} (dì) + número + clasificador + nombre.') },
  ],
  notes: [
    { label: T('El día siguiente'), text: T('{第二天} (dì-èr tiān) es, al pie de la letra, «el segundo día». En los relatos quiere decir muchas veces «al día siguiente».') },
  ],
  examples: [
    { text: '耶稣说：“你们有多少饼？”他们说：“有七个，还有几条小鱼。”', translit: 'Yēsū shuō: "Nǐmen yǒu duōshǎo bǐng?" Tāmen shuō: "Yǒu qī gè, hái yǒu jǐ tiáo xiǎo yú."', gloss: T('Jesús dijo: «¿Cuántos panes tenéis?» Ellos dijeron: «Siete, y además unos pececillos.»') },
    { text: '有两三个人奉我的名聚会', translit: 'yǒu liǎng sān gè rén fèng wǒ de míng jùhuì', gloss: T('hay dos o tres personas que se reúnen en mi nombre') },
    { text: '第三日，在加利利的迦拿有娶亲的筵席', translit: 'Dì-sān rì, zài Jiālìlì de Jiāná yǒu qǔqīn de yánxí', gloss: T('Al tercer día hubo una fiesta de bodas en Caná de Galilea.') },
  ],
  tables: [
    { caption: T('{二} (èr) o {两} (liǎng)'), head: [T('Uso'), T('Forma'), T('Sentido')], rows: [[T('con clasificador'), '两个人 (liǎng gè rén)', T('dos personas')], [T('número compuesto'), '十二 (shí\'èr)', T('doce')], [T('orden'), '第二 (dì-èr)', T('segundo')], [T('decena'), '二十 (èrshí)', T('veinte')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Dos peces» es:'), options: [T('两条鱼 (liǎng tiáo yú)'), T('二条鱼 (èr tiáo yú)'), T('第二条鱼 (dì-èr tiáo yú)')], answer: 0, explanation: T('Ante el clasificador {条} (tiáo), «dos» es {两} (liǎng). {第二条鱼} (dì-èr tiáo yú) sería «el segundo pez».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 2:1: «___三日» («el tercer día»).'), answer: '第', hint: T('Va antes del número e indica el orden.'), explanation: T('Sin {第} (dì), {三日} (sān rì) sería una fecha o «tres días».') },
    { kind: 'choose', prompt: T('¿Qué pregunta es incorrecta?'), options: [T('几人个？ (jǐ rén gè)'), T('几个人？ (jǐ gè rén)'), T('多少人？ (duōshǎo rén)')], answer: 0, explanation: T('El clasificador va entre {几} (jǐ) y el nombre.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '第一 (dì-yī)', b: T('primero') }, { a: '多少钱 (duōshǎo qián)', b: T('cuánto dinero') }, { a: '两三个人 (liǎng sān gè rén)', b: T('dos o tres personas') }, { a: '第二 (dì-èr)', b: T('segundo') }], answer: [0, 1, 2, 3], explanation: T('{第} (dì) marca el orden; dos números juntos dan una cantidad aproximada.') },
  ],
};
