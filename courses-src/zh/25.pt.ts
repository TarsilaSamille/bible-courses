import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Leitura: Salmo 23.1-4'),
  subtitle: T('耶和华是我的牧者'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-4'],
  body: C(`O Salmo 23 usa frases curtas e, até o versículo 3, quase nenhuma palavra de ligação.

## Versículo 1

{耶和华是我的牧者} (Yēhéhuá shì wǒ de mùzhě) é A {是} (shì) B: «o Senhor é o meu pastor». {牧者} (mùzhě) é «aquele que pastoreia». Segue {我必不致缺乏} (wǒ bì bùzhì quēfá): {必} (bì) dá certeza, {不致} (bùzhì) é «não chegar a», e o verbo «faltar» vem sem objeto.

## Versículo 2

{他使我躺卧在青草地上} (tā shǐ wǒ tǎngwò zài qīng cǎodì shàng): {他} (tā) age, {我} (wǒ) se deita. O lugar vem depois do verbo, com {在} (zài)… {上} (shàng). Na segunda metade o sujeito falta: {领我} (lǐng wǒ)… «guia-me». Continua a ser {他} (tā).

## Versículo 3

{引导我走义路} (yǐndǎo wǒ zǒu yì lù): {我} (wǒ) é guiado e é quem anda. Antes disso está o motivo, {为自己的名} (wèi zìjǐ de míng) «por causa do seu próprio nome».

## Versículo 4

{虽然} (suīrán)… {也} (yě) é «ainda que… mesmo assim». E aqui algo muda: até o versículo 3 o salmo falava de {他} (tā); agora fala com {你} (nǐ): {你与我同在} (nǐ yǔ wǒ tóng zài) «tu estás comigo». No fim, {都} (dōu) reúne a vara e o cajado: ambos consolam.`),
  vocab: [
    V('耶和华', '耶和华', 'o Senhor, Javé (Yēhéhuá)'),
    V('牧者', '牧者', 'pastor (mùzhě)'),
    V('缺乏', '缺乏', 'ter falta (quēfá)'),
    V('躺卧', '躺卧', 'deitar-se (tǎngwò)'),
    V('青草地', '青草地', 'pasto verde (qīng cǎodì)'),
    V('领', '领', 'conduzir (lǐng)'),
    V('灵魂', '灵魂', 'alma (línghún)'),
    V('引导', '引导', 'guiar (yǐndǎo)'),
    V('义路', '义路', 'caminho justo (yì lù)'),
    V('与', '与', 'com, e (escrito) (yǔ)'),
    V('同在', '同在', 'estar junto (tóng zài)'),
    V('都', '都', 'todos, ambos (dōu)'),
  ],
  rules: [
    { n: '1', text: T('O sujeito dito uma vez vale para as frases seguintes, até mudar.') },
    { n: '2', text: T('{都} (dōu) fica antes do verbo e reúne o que veio antes.') },
    { n: '3', text: T('{与} (yǔ)… {同在} (tóng zài): estar com alguém.') },
  ],
  notes: [
    { label: T('Motivo e favor: {为} (wèi)'), text: T('{为} (wèi) indica o motivo ou a quem se faz bem: em João 10.11 o pastor {为羊舍命} (wèi yáng shě mìng), «dá a vida pelas ovelhas».') },
  ],
  examples: [
    { text: '耶和华是我的牧者，我必不致缺乏。', translit: 'Yēhéhuá shì wǒ de mùzhě, wǒ bì bùzhì quēfá.', gloss: T('O Senhor é o meu pastor; nada me faltará.') },
    { text: '他使我躺卧在青草地上，领我在可安歇的水边。', translit: 'Tā shǐ wǒ tǎngwò zài qīng cǎodì shàng, lǐng wǒ zài kě ānxiē de shuǐ biān.', gloss: T('Ele me faz deitar em pastos verdes e me conduz junto a águas de descanso.') },
    { text: '为自己的名引导我走义路。', translit: 'Wèi zìjǐ de míng yǐndǎo wǒ zǒu yì lù.', gloss: T('Guia-me por caminhos justos por causa do seu nome.') },
    { text: '我虽然行过死荫的幽谷，也不怕遭害，因为你与我同在', translit: 'Wǒ suīrán xíngguò sǐyìn de yōugǔ, yě bù pà zāo hài, yīnwèi nǐ yǔ wǒ tóng zài', gloss: T('Ainda que eu passe pelo vale da sombra da morte, não temo mal algum, porque tu estás comigo.') },
  ],
  tables: [
    { caption: T('Quem age em cada verbo'), head: [T('Versículo'), T('Verbo'), T('Quem age'), T('Está escrito?')], rows: [['1', '缺乏 (quēfá)', '我 (wǒ)', T('sim')], ['2', '使 (shǐ)', '他 (tā)', T('sim')], ['2', '领 (lǐng)', '他 (tā)', T('não')], ['3', '引导 (yǐndǎo)', '他 (tā)', T('não')], ['3', '走 (zǒu)', '我 (wǒ)', T('sim, como objeto de 引导 (yǐndǎo)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Com quem o salmo fala no versículo 4?'), options: [T('com as ovelhas'), T('com Deus, chamado 你 (nǐ)'), T('com os inimigos')], answer: 1, explanation: T('Nos versículos 1 a 3 Deus é {他} (tā); no 4 passa a ser {你} (nǐ).') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «fazer que»: «他___我躺卧在青草地上» («ele me faz deitar em pastos verdes»), como está no versículo 2.'), answer: '使', hint: T('Também aparece em «anjo».'), explanation: T('{使} (shǐ) + {我} (wǒ) + o que eu faço.') },
    { kind: 'choose', prompt: T('Quem é o sujeito de {领我} (lǐng wǒ) «conduz-me», no versículo 2?'), options: [T('我 (wǒ)'), T('他 (tā), dito na frase anterior'), T('青草地 (qīng cǎodì)')], answer: 1, explanation: T('O sujeito não se repete porque continua o mesmo.') },
    { kind: 'match', prompt: T('Ligue as palavras do salmo ao sentido.'), pairs: [{ a: '牧者 (mùzhě)', b: T('pastor') }, { a: '灵魂 (línghún)', b: T('alma') }, { a: '义路 (yì lù)', b: T('caminho justo') }, { a: '同在 (tóng zài)', b: T('estar com') }], answer: [0, 1, 2, 3], explanation: T('{路} (lù) «caminho» e {在} (zài) «estar» já eram conhecidas e ajudam a adivinhar as novas.') },
  ],
};
