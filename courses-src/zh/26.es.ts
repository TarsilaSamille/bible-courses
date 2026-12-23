import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Frases en pareja: {若} (ruò)… {就} (jiù), {虽然} (suīrán)… {也} (yě)'),
  subtitle: T('若 … 就 · 虽然 … 也 · 不是 … 乃是'),
  section: T('La frase'),
  bibleRef: ['JHN.14.15', 'JHN.11.25', 'MAT.5.17'],
  body: C(`Muchas frases de la Biblia china tienen dos mitades, y cada mitad lleva una palabra de aviso. Al ver la primera, espera la segunda.

## Condición: {若} (ruò)… {就} (jiù)

{若} (ruò) es «si»; {就} (jiù) es «entonces» y va después del sujeto, junto al verbo: {你若信，就必得救} (nǐ ruò xìn, jiù bì dé jiù) «si crees, serás salvo». {若} (ruò) también puede ir después del sujeto, como ahí. En el habla de hoy, «si» suele ser {如果} (rúguǒ).

## Concesión: {虽然} (suīrán)… {也} (yě)

{虽然} (suīrán) es «aunque»; {也} (yě) «aun así» abre la segunda mitad. En lugar de {也} (yě) puede ir {但是} (dànshì) o {却} (què).

## Corrección: {不是} (bù shì)… {乃是} (nǎi shì)

«No esto, sino aquello»: se niega una cosa y se afirma otra. {乃是} (nǎi shì) es de la lengua escrita; el habla usa {而是} (ér shì).

## Todos: {凡} (fán)… {都} (dōu)

{凡} (fán) es «todo aquel que»; {都} (dōu) o {就} (jiù) va después: {凡信他的都得救} (fán xìn tā de dōu dé jiù) «todos los que creen en él son salvos».`),
  vocab: [
    V('若', '若', 'si (ruò)'),
    V('就', '就', 'entonces, enseguida (jiù)'),
    V('虽然', '虽然', 'aunque (suīrán)'),
    V('也', '也', 'también; aun así (yě)'),
    V('乃是', '乃是', 'sino que es (nǎi shì)'),
    V('凡', '凡', 'todo aquel que (fán)'),
    V('遵守', '遵守', 'guardar, obedecer (zūnshǒu)'),
    V('命令', '命令', 'mandamiento, orden (mìnglìng)'),
    V('得救', '得救', 'ser salvo (dé jiù)'),
    V('成全', '成全', 'cumplir, completar (chéngquán)'),
  ],
  rules: [
    { n: '1', text: T('{若} (ruò) abre la condición; {就} (jiù) abre el resultado.') },
    { n: '2', text: T('{虽然} (suīrán) pide {也} (yě), {却} (què) o {但是} (dànshì) en la segunda mitad.') },
    { n: '3', text: T('{不是} (bù shì) A {乃是} (nǎi shì) B: no A, sino B.') },
  ],
  notes: [
    { label: T('El «si» que no aparece'), text: T('{就} (jiù) solo ya puede mostrar la condición. En Mateo 7:7, {寻找，就寻见} (xúnzhǎo, jiù xúnjiàn) es «buscad y hallaréis», o «si buscáis, hallaréis».') },
  ],
  examples: [
    { text: '你们若爱我，就必遵守我的命令。', translit: 'Nǐmen ruò ài wǒ, jiù bì zūnshǒu wǒ de mìnglìng.', gloss: T('Si me amáis, guardaréis mis mandamientos.') },
    { text: '信我的人虽然死了，也必复活', translit: 'Xìn wǒ de rén suīrán sǐ le, yě bì fùhuó', gloss: T('El que cree en mí, aunque muera, resucitará.') },
    { text: '我来不是要废掉，乃是要成全。', translit: 'Wǒ lái bù shì yào fèidiào, nǎi shì yào chéngquán.', gloss: T('No he venido a abolir, sino a cumplir.') },
    { text: '因为凡祈求的，就得着', translit: 'Yīnwèi fán qíqiú de, jiù dézháo', gloss: T('Porque todo el que pide recibe.') },
  ],
  tables: [
    { caption: T('Las dos mitades'), head: [T('Primera'), T('Segunda'), T('Relación')], rows: [['若 (ruò)', '就 (jiù)', T('condición')], ['虽然 (suīrán)', '也 (yě)', T('concesión')], ['不是 (bù shì)', '乃是 (nǎi shì)', T('corrección')], ['凡 (fán)', '都 (dōu)', T('totalidad')], ['因为 (yīnwèi)', '所以 (suǒyǐ)', T('causa')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En «No he venido a abolir, sino a cumplir», ¿qué par se usa?'), options: [T('若 (ruò)… 就 (jiù)'), T('虽然 (suīrán)… 也 (yě)'), T('不是 (bù shì)… 乃是 (nǎi shì)')], answer: 2, explanation: T('Se niega la primera parte y se afirma la segunda.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa Juan 14:15 con «si»: «你们___爱我，就必遵守我的命令。»'), answer: '若', hint: T('Un carácter, propio de la escritura; forma pareja con {就} (jiù).'), explanation: T('{若} (ruò) va después del sujeto {你们} (nǐmen) y abre la condición.') },
    { kind: 'choose', prompt: T('Después de leer {虽然} (suīrán), ¿qué se espera?'), options: [T('un resultado, con 所以 (suǒyǐ)'), T('una lista de nombres, con 和 (hé)'), T('un contraste, con 也 (yě), 却 (què) o 但是 (dànshì)')], answer: 2, explanation: T('{虽然} (suīrán) admite un hecho, y la segunda mitad dice algo que contrasta con él.') },
    { kind: 'match', prompt: T('Une la primera palabra con su pareja.'), pairs: [{ a: '若 (ruò)', b: '就 (jiù)' }, { a: '虽然 (suīrán)', b: '也 (yě)' }, { a: '不是 (bù shì)', b: '乃是 (nǎi shì)' }, { a: '因为 (yīnwèi)', b: '所以 (suǒyǐ)' }], answer: [0, 1, 2, 3], explanation: T('Condición, concesión, corrección y causa: cada relación tiene su par más común.') },
  ],
};
