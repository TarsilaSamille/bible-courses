import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Lectura: Salmo 23:1-4'),
  subtitle: T('耶和华是我的牧者'),
  section: T('Lecturas'),
  bibleRef: ['PSA.23.1-4'],
  body: C(`El Salmo 23 usa frases cortas y, hasta el versículo 3, casi ninguna palabra de enlace.

## Versículo 1

{耶和华是我的牧者} (Yēhéhuá shì wǒ de mùzhě) es A {是} (shì) B: «el Señor es mi pastor». {牧者} (mùzhě) es «el que pastorea». Sigue {我必不致缺乏} (wǒ bì bùzhì quēfá): {必} (bì) da certeza, {不致} (bùzhì) es «no llegar a», y el verbo «faltar» va sin objeto.

## Versículo 2

{他使我躺卧在青草地上} (tā shǐ wǒ tǎngwò zài qīng cǎodì shàng): {他} (tā) actúa, {我} (wǒ) se acuesta. El lugar va después del verbo, con {在} (zài)… {上} (shàng). En la segunda mitad falta el sujeto: {领我} (lǐng wǒ)… «me guía». Sigue siendo {他} (tā).

## Versículo 3

{引导我走义路} (yǐndǎo wǒ zǒu yì lù): {我} (wǒ) es guiado y es quien camina. Antes está el motivo, {为自己的名} (wèi zìjǐ de míng) «por su propio nombre».

## Versículo 4

{虽然} (suīrán)… {也} (yě) es «aunque… aun así». Y aquí algo cambia: hasta el versículo 3 el salmo hablaba de {他} (tā); ahora habla con {你} (nǐ): {你与我同在} (nǐ yǔ wǒ tóng zài) «tú estás conmigo». Al final, {都} (dōu) reúne la vara y el cayado: ambos consuelan.`),
  vocab: [
    V('耶和华', '耶和华', 'el Señor, Yahvé (Yēhéhuá)'),
    V('牧者', '牧者', 'pastor (mùzhě)'),
    V('缺乏', '缺乏', 'carecer (quēfá)'),
    V('躺卧', '躺卧', 'acostarse (tǎngwò)'),
    V('青草地', '青草地', 'prado verde (qīng cǎodì)'),
    V('领', '领', 'conducir (lǐng)'),
    V('灵魂', '灵魂', 'alma (línghún)'),
    V('引导', '引导', 'guiar (yǐndǎo)'),
    V('义路', '义路', 'camino justo (yì lù)'),
    V('与', '与', 'con, y (escrito) (yǔ)'),
    V('同在', '同在', 'estar junto (tóng zài)'),
    V('都', '都', 'todos, ambos (dōu)'),
  ],
  rules: [
    { n: '1', text: T('El sujeto dicho una vez vale para las frases siguientes, hasta que cambia.') },
    { n: '2', text: T('{都} (dōu) va antes del verbo y reúne lo anterior.') },
    { n: '3', text: T('{与} (yǔ)… {同在} (tóng zài): estar con alguien.') },
  ],
  notes: [
    { label: T('Motivo y favor: {为} (wèi)'), text: T('{为} (wèi) indica el motivo o a quién se beneficia: en Juan 10:11 el pastor {为羊舍命} (wèi yáng shě mìng), «da la vida por las ovejas».') },
  ],
  examples: [
    { text: '耶和华是我的牧者，我必不致缺乏。', translit: 'Yēhéhuá shì wǒ de mùzhě, wǒ bì bùzhì quēfá.', gloss: T('El Señor es mi pastor; nada me faltará.') },
    { text: '他使我躺卧在青草地上，领我在可安歇的水边。', translit: 'Tā shǐ wǒ tǎngwò zài qīng cǎodì shàng, lǐng wǒ zài kě ānxiē de shuǐ biān.', gloss: T('Me hace descansar en prados verdes y me conduce junto a aguas de reposo.') },
    { text: '为自己的名引导我走义路。', translit: 'Wèi zìjǐ de míng yǐndǎo wǒ zǒu yì lù.', gloss: T('Me guía por caminos justos por su propio nombre.') },
    { text: '我虽然行过死荫的幽谷，也不怕遭害，因为你与我同在', translit: 'Wǒ suīrán xíngguò sǐyìn de yōugǔ, yě bù pà zāo hài, yīnwèi nǐ yǔ wǒ tóng zài', gloss: T('Aunque pase por el valle de sombra de muerte, no temo mal alguno, porque tú estás conmigo.') },
  ],
  tables: [
    { caption: T('Quién hace cada verbo'), head: [T('Versículo'), T('Verbo'), T('Quién actúa'), T('¿Está escrito?')], rows: [['1', '缺乏 (quēfá)', '我 (wǒ)', T('sí')], ['2', '使 (shǐ)', '他 (tā)', T('sí')], ['2', '领 (lǐng)', '他 (tā)', T('no')], ['3', '引导 (yǐndǎo)', '他 (tā)', T('no')], ['3', '走 (zǒu)', '我 (wǒ)', T('sí, como objeto de 引导 (yǐndǎo)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Con quién habla el salmo en el versículo 4?'), options: [T('con las ovejas'), T('con Dios, llamado 你 (nǐ)'), T('con los enemigos')], answer: 1, explanation: T('En los versículos 1 a 3 Dios es {他} (tā); en el 4 pasa a ser {你} (nǐ).') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «hacer que»: «他___我躺卧在青草地上» («me hace descansar en prados verdes»), como está en el versículo 2.'), answer: '使', hint: T('También aparece en «ángel».'), explanation: T('{使} (shǐ) + {我} (wǒ) + lo que yo hago.') },
    { kind: 'choose', prompt: T('¿Quién es el sujeto de {领我} (lǐng wǒ) «me conduce», en el versículo 2?'), options: [T('我 (wǒ)'), T('他 (tā), dicho en la frase anterior'), T('青草地 (qīng cǎodì)')], answer: 1, explanation: T('El sujeto no se repite porque sigue siendo el mismo.') },
    { kind: 'match', prompt: T('Une las palabras del salmo con su sentido.'), pairs: [{ a: '牧者 (mùzhě)', b: T('pastor') }, { a: '灵魂 (línghún)', b: T('alma') }, { a: '义路 (yì lù)', b: T('camino justo') }, { a: '同在 (tóng zài)', b: T('estar con') }], answer: [0, 1, 2, 3], explanation: T('{路} (lù) «camino» y {在} (zài) «estar» ya eran conocidas y ayudan a adivinar las nuevas.') },
  ],
};
