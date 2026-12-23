import { C, T, V } from '../shared.mts';

export default {
  id: 35,
  title: T('Leitura: Salmo 23'),
  subtitle: T('Jehová es mi pastor; nada me faltará'),
  section: T('Leituras'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`O salmo é quase todo feito de futuros e de possessivos curtos. Acompanhe também a quem o poeta fala.

## Versículos 1 a 3: ele

{Jehová es mi pastor; nada me faltará}. O sujeito de {faltará} é {nada}, e por vir antes do verbo não há {no}. Seguem futuros de «ele»: {me hará descansar} «me fará descansar», {me pastoreará}, {Confortará}, {Me guiará}. Fala-se de Deus na terceira pessoa.

## Versículo 4: tu

{Aunque ande} «ainda que eu ande»: {ande} é subjuntivo de {andar}, uma hipótese. {No temeré mal alguno}: {alguno} depois do nome nega com força. Então o poeta se volta para Deus: {tú estarás conmigo}. {Tu vara y tu cayado} são dois sujeitos, e por isso {infundirán} está no plural.

## Versículo 5: ainda tu

{Aderezas mesa} «preparas uma mesa» e {Unges mi cabeza} «unges a minha cabeça» estão no presente, com o {-s} de {tú}. {está rebosando} «está transbordando» é {estar} + gerúndio.

## Versículo 6

{el bien y la misericordia me seguirán}: outra vez dois sujeitos e plural. {moraré} «morarei» é «eu».`),
  vocab: [
    V('pasto', 'pasto', 'pasto'),
    V('reposo', 'reposo', 'repouso'),
    V('guiar', 'guiar', 'guiar'),
    V('senda', 'senda', 'vereda'),
    V('valle', 'valle', 'vale'),
    V('sombra', 'sombra', 'sombra'),
    V('vara', 'vara', 'vara'),
    V('cayado', 'cayado', 'cajado'),
    V('aliento', 'aliento', 'ânimo, fôlego'),
    V('copa', 'copa', 'taça, cálice'),
    V('aceite', 'aceite', 'óleo, azeite'),
    V('misericordia', 'misericordia', 'misericórdia'),
  ],
  rules: [
    { n: '1', text: T('{aunque} + subjuntivo: uma hipótese, {Aunque ande}.') },
    { n: '2', text: T('Dois sujeitos pedem verbo no plural: {me infundirán}, {me seguirán}.') },
    { n: '3', text: T('{-s} no verbo: o poeta fala com Deus, {Unges}.') },
  ],
  notes: [
    { label: T('Duas palavras que enganam'), text: T('{aceite} é azeite ou óleo; em português, «aceite» é outra coisa. {largos días} são «longos dias»: em espanhol {largo} é «comprido», não «largo», que se diz {ancho}.') },
  ],
  examples: [
    { text: 'Jehová es mi pastor; nada me faltará.', gloss: T('Jeová é o meu pastor; nada me faltará.') },
    { text: 'Aunque ande en valle de sombra de muerte', gloss: T('Ainda que eu ande por um vale de sombra de morte') },
    { text: 'Unges mi cabeza con aceite; mi copa está rebosando.', gloss: T('Unges a minha cabeça com óleo; o meu cálice está transbordando.') },
  ],
  tables: [
    { caption: T('Quem é o sujeito'), head: [T('Verbo'), T('Sujeito'), T('Versículo')], rows: [['faltará', 'nada', '1'], ['me guiará', 'Jehová', '3'], ['temeré', 'yo', '4'], ['infundirán', 'tu vara y tu cayado', '4'], ['unges', 'tú', '5'], ['me seguirán', 'el bien y la misericordia', '6']] },
  ],
  exercise: { kind: 'choose', prompt: T('Por que {infundirán} está no plural?'), options: [T('o sujeito é {Jehová}'), T('o sujeito é {valle}'), T('o sujeito é {tu vara y tu cayado}')], answer: 2, explanation: T('Duas coisas dão ânimo ao poeta, e o verbo conta as duas.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o futuro de {temer}: «No ___ mal alguno» (eu).'), answer: 'temeré', hint: T('Infinitivo inteiro + o final de «eu».'), explanation: T('O futuro de «eu» termina em {-é}, com acento.') },
    { kind: 'choose', prompt: T('A partir de qual versículo o poeta fala diretamente com Deus?'), options: [T('1'), T('6'), T('4')], answer: 2, explanation: T('No versículo 4 aparece {tú estarás conmigo}. Até ali Deus era «ele», e no 6 volta a sê-lo.') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'moraré', b: 'yo' }, { a: 'unges', b: 'tú' }, { a: 'guiará', b: 'él' }, { a: 'seguirán', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo basta para saber quem age em cada linha.') },
  ],
};
