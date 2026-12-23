import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Verbos depoentes e o subjuntivo presente'),
  subtitle: T('loquor, sequor, morior; fiat, sit'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['JHN.7.46', 'GEN.1.3', 'PSA.137.1'],
  body: C(`Alguns verbos têm forma passiva e sentido ativo. São os depoentes: {loquor} não é «sou falado», e sim «falo».

## Os finais

São os da voz passiva: {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}. Assim: {loquor}, {loqueris}, {loquitur}, {loquimur}, {loquimini}, {loquuntur}.

## O perfeito

Forma-se com um particípio e {sum}: {locutus sum} «falei». O particípio concorda com o sujeito: {Petrus locutus est}, {Maria locuta est}.

## Os mais comuns

{sequor} «sigo», {morior} «morro», {nascor} «nasço», {miror} «admiro», {confiteor} «confesso, louvo». Há depoentes nas quatro conjugações.

## O subjuntivo presente

O subjuntivo expressa desejo, ordem ou finalidade. No presente troca-se a vogal: {amat} «ama», {amet} «ame»; nas outras conjugações entra {a}: {habeat} «tenha», {mittat} «envie», {audiat} «ouça». O verbo {sum} faz {sit} «seja». De {fio} «tornar-se, ser feito» vem {fiat} «haja, seja feito».`),
  vocab: [
    V('loquor', 'loquor', 'falar (inf. loqui)'),
    V('sequor', 'sequor', 'seguir (inf. sequi)'),
    V('morior', 'morior', 'morrer (inf. mori)'),
    V('nascor', 'nascor', 'nascer (inf. nasci)'),
    V('miror', 'miror', 'admirar-se (inf. mirari)'),
    V('confiteor', 'confiteor', 'confessar, louvar (inf. confiteri)'),
    V('fio', 'fio', 'tornar-se, ser feito (inf. fieri)'),
    V('numquam', 'numquam', 'nunca'),
    V('sic', 'sic', 'assim'),
    V('cor', 'cor', 'coração (n., gen. cordis)'),
  ],
  rules: [
    { n: '1', text: T('Depoente: forma passiva, sentido ativo.') },
    { n: '2', text: T('Perfeito do depoente: particípio + {sum}, com concordância.') },
    { n: '3', text: T('Subjuntivo presente: {e} na 1.ª conjugação, {a} nas outras.') },
  ],
  notes: [
    { label: T('Duas formas iguais'), text: T('{mittam} e {audiam} podem ser futuro («enviarei») ou subjuntivo («envie»). Isso só acontece com «eu»; nas outras pessoas o futuro tem {e}: {mittet}, contra {mittat}.') },
  ],
  examples: [
    { text: 'Numquam sic locutus est homo', gloss: T('Nunca um homem falou assim.') },
    { text: 'Fiat lux. Et facta est lux.', gloss: T('Haja luz. E houve luz.') },
    { text: 'Confitebor tibi, Domine, in toto corde meo', gloss: T('Eu te louvarei, Senhor, de todo o meu coração.') },
  ],
  tables: [
    { caption: T('Depoentes comuns'), head: [T('Presente'), T('Infinitivo'), T('Perfeito'), T('Sentido')], rows: [['loquor', 'loqui', 'locutus sum', T('falar')], ['sequor', 'sequi', 'secutus sum', T('seguir')], ['morior', 'mori', 'mortuus sum', T('morrer')], ['nascor', 'nasci', 'natus sum', T('nascer')], ['miror', 'mirari', 'miratus sum', T('admirar-se')], ['confiteor', 'confiteri', 'confessus sum', T('confessar')]] },
    { caption: T('O subjuntivo presente'), head: [T('Pessoa'), 'amo', 'habeo', 'mitto', 'audio', 'sum'], rows: [[T('eu'), 'amem', 'habeam', 'mittam', 'audiam', 'sim'], [T('tu'), 'ames', 'habeas', 'mittas', 'audias', 'sis'], [T('ele, ela'), 'amet', 'habeat', 'mittat', 'audiat', 'sit'], [T('nós'), 'amemus', 'habeamus', 'mittamus', 'audiamus', 'simus'], [T('vós, vocês'), 'ametis', 'habeatis', 'mittatis', 'audiatis', 'sitis'], [T('eles, elas'), 'ament', 'habeant', 'mittant', 'audiant', 'sint']] },
  ],
  exercise: { kind: 'choose', prompt: T('{loquitur} é:'), options: [T('ele é falado'), T('ele falou'), T('ele fala')], answer: 2, explanation: T('{loquor} é depoente: o final {-tur} é passivo, mas o sentido é ativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Maria ___ est» («Maria falou»; use {loquor}).'), answer: 'locuta', hint: T('Particípio no feminino, porque o sujeito é uma mulher.'), explanation: T('O particípio do depoente concorda com o sujeito.') },
    { kind: 'choose', prompt: T('{Pax sit in terra} é:'), options: [T('há paz na terra'), T('havia paz na terra'), T('que haja paz na terra')], answer: 2, explanation: T('{sit} é subjuntivo de {sum} e expressa desejo. «Há» seria {est}.') },
    { kind: 'match', prompt: T('Ligue o depoente ao sentido.'), pairs: [{ a: 'sequor', b: T('sigo') }, { a: 'morior', b: T('morro') }, { a: 'nascor', b: T('nasço') }, { a: 'confiteor', b: T('confesso') }], answer: [0, 1, 2, 3], explanation: T('Todos terminam em {-r}, e o sentido é ativo.') },
  ],
};
