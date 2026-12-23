import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Verbos essenciais'),
  subtitle: T('был, иду, хочу, могу, ем'),
  section: T('O verbo: presente e aspecto'),
  bibleRef: ['ACT.3.6', 'JHN.15.5', 'MAT.16.24'],
  body: C(`Estes verbos aparecem a toda hora e têm formas próprias. Vale a pena decorá-los inteiros.

## {быть}, «ser, estar»

No presente quase não se usa, a não ser a forma única {есть}. No passado é {был}, {была}, {было}, {были}, conforme o gênero: {Слово было} «a Palavra era».

## Ter

O russo diz «junto a mim há»: {у меня есть брат} «tenho um irmão». Para «não ter», usa {нет} com genitivo: {у меня нет брата} «não tenho irmão».

## Ir, querer, poder

{идти} «ir a pé» tem {иду}, {идёшь}. {хотеть} «querer» mistura as conjugações: {хочу}, {хочешь}, {хочет}, mas {хотим}, {хотите}, {хотят}. {мочь} «poder» alterna {г} e {ж}: {могу}, {можешь}, {могут}.

Depois de {хотеть} e {мочь} vem o infinitivo: {я хочу читать} «quero ler».

## Comer

{есть} «comer» se escreve igual a «há», mas tem outra conjugação: {ем}, {ешь}, {ест}, {едим}, {едите}, {едят}. O contexto distingue.`),
  vocab: [
    V('быть', 'быть', 'ser, estar'),
    V('идти', 'идти', 'ir (a pé)'),
    V('хотеть', 'хотеть', 'querer'),
    V('мочь', 'мочь', 'poder'),
    V('есть', 'есть', 'comer; há'),
    V('нет', 'нет', 'não; não há'),
    V('у', 'у', 'junto a'),
    V('ничего', 'ничто', 'nada'),
    V('если', 'если', 'se'),
    V('золото', 'золото', 'ouro'),
  ],
  rules: [
    { n: '1', text: T('Ter: {у} + genitivo + {есть}.') },
    { n: '2', text: T('Não ter: {у} + genitivo + {нет} + genitivo da coisa.') },
    { n: '3', text: T('Depois de {хотеть} e {мочь}, o segundo verbo fica no infinitivo.') },
  ],
  notes: [
    { label: T('E {иметь}?'), text: T('Existe também {иметь} «ter», com acusativo. No russo de hoje aparece sobretudo com ideias, mas a Bíblia Sinodal o usa bastante: {имел жизнь вечную} «tivesse vida eterna».') },
  ],
  examples: [
    { text: 'серебра и золота нет у меня', translit: 'serebra i zolota net u menya', gloss: T('Prata e ouro não tenho.') },
    { text: 'без Меня не можете делать ничего', translit: 'bez Menya ne mozhete delat’ nichego', gloss: T('Sem mim não podeis fazer nada.') },
    { text: 'если кто хочет идти за Мною', translit: 'yesli kto khochet idti za Mnoyu', gloss: T('Se alguém quer vir após mim.') },
  ],
  tables: [
    { caption: T('O presente dos essenciais'), head: [T('Pessoa'), 'идти', 'хотеть', 'мочь', T('есть «comer»')], rows: [['я', 'иду', 'хочу', 'могу', 'ем'], ['ты', 'идёшь', 'хочешь', 'можешь', 'ешь'], ['он, она', 'идёт', 'хочет', 'может', 'ест'], ['мы', 'идём', 'хотим', 'можем', 'едим'], ['вы', 'идёте', 'хотите', 'можете', 'едите'], ['они', 'идут', 'хотят', 'могут', 'едят']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tenho uma irmã» é:'), options: [T('Я есть сестра.'), T('У меня есть сестра.'), T('У меня нет сестры.')], answer: 1, explanation: T('Quem tem vai no genitivo depois de {у}; o que se tem fica no nominativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {мочь}: «я ___ читать» («eu posso ler»).'), answer: 'могу', hint: T('«Eu» termina em {-у}.'), explanation: T('Em «eu» e «eles» aparece o {г}: {могу}, {могут}.') },
    { kind: 'choose', prompt: T('«Nós queremos» é:'), options: [T('мы хочем'), T('мы хотим'), T('мы хотят')], answer: 1, explanation: T('No plural, {хотеть} segue a segunda conjugação: {хотим}.') },
    { kind: 'match', prompt: T('Ligue o infinitivo à forma de «eu».'), pairs: [{ a: 'идти', b: 'иду' }, { a: 'хотеть', b: 'хочу' }, { a: 'мочь', b: 'могу' }, { a: 'есть', b: 'ем' }], answer: [0, 1, 2, 3], explanation: T('São formas irregulares: decore-as com o infinitivo.') },
  ],
};
