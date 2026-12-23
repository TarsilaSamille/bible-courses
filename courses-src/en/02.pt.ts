import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Os verbos essenciais: be, have, do'),
  subtitle: T('I am, he has, she does'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.6', 'JHN.3.36', '1JN.4.8'],
  body: C(`Três verbos sustentam o inglês: {be}, {have} e {do}. Eles têm sentido próprio e também ajudam os outros verbos.

## be

{I am}, {you are}, {he is}, {we are}, {they are}. {be} cobre «ser» e «estar»: {God is love} «Deus é amor», {he is here} «ele está aqui». Para negar, basta {not}: {he is not here}.

Fome, sede, medo e idade usam {be}, onde o português usa «ter»: {I am hungry} «tenho fome», {I am twenty} «tenho vinte anos».

## have

{I have}, {you have}, {he has}, {we have}, {they have}. É o «ter» de posse: {she has a son} «ela tem um filho».

## do

{I do}, {you do}, {he does}, {we do}, {they do}. É «fazer», no sentido de agir: {do good} «fazer o bem». Para «fazer» no sentido de criar, usa-se {make}: {make bread} «fazer pão».

## O sujeito aparece

Em português dizemos «é bom» sem sujeito. Em inglês ele é necessário: {it is good}. {you} serve para «tu», «você», «vós» e «vocês».

## As formas curtas

Na fala e em textos informais: {I'm}, {he's}, {they're}, {isn't}, {aren't}.`),
  vocab: [
    V('be', 'be', 'ser, estar'),
    V('have', 'have', 'ter'),
    V('do', 'do', 'fazer, agir'),
    V('make', 'make', 'fazer, criar'),
    V('go', 'go', 'ir'),
    V('come', 'come', 'vir'),
    V('say', 'say', 'dizer'),
    V('give', 'give', 'dar'),
    V('life', 'life', 'vida'),
    V('truth', 'truth', 'verdade'),
  ],
  rules: [
    { n: '1', text: T('{be}: {am} com {I}, {is} com {he, she, it}, {are} com os outros.') },
    { n: '2', text: T('{have} vira {has}, e {do} vira {does}, com {he, she, it}.') },
    { n: '3', text: T('A afirmação precisa de sujeito: {it is good}.') },
  ],
  notes: [
    { label: T('As formas antigas'), text: T('Na KJV, {thou} é «tu» e tem verbo próprio: {thou art} é {you are}, {thou hast} é {you have}. {he hath} é a forma antiga de {he has}.') },
  ],
  examples: [
    { text: 'I am the way, the truth, and the life', gloss: T('Eu sou o caminho, a verdade e a vida.') },
    { text: 'for God is love', gloss: T('Pois Deus é amor.') },
    { text: 'He that believeth on the Son hath everlasting life', gloss: T('Quem crê no Filho tem a vida eterna.') },
    { text: 'She is hungry, but she has bread.', gloss: T('Ela tem fome, mas tem pão.') },
  ],
  tables: [
    { caption: T('be, have e do no presente'), head: [T('Sujeito'), 'be', 'have', 'do'], rows: [['I', 'am', 'have', 'do'], ['you', 'are', 'have', 'do'], ['he, she, it', 'is', 'has', 'does'], ['we', 'are', 'have', 'do'], ['they', 'are', 'have', 'do']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «tenho fome»?'), options: [T('I have hungry.'), T('I do hungry.'), T('I am hungry.')], answer: 2, explanation: T('Fome, sede e medo usam {be} com adjetivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {have}: «He ___ two sons» («Ele tem dois filhos», presente).'), answer: 'has', hint: T('O sujeito é «ele».'), explanation: T('Com {he}, {she} e {it}, {have} vira {has}.') },
    { kind: 'choose', prompt: T('Qual frase está completa?'), options: [T('Is good.'), T('It good.'), T('It is good.')], answer: 2, explanation: T('A afirmação precisa do sujeito {it} e do verbo {is}.') },
    { kind: 'match', prompt: T('Ligue a forma antiga à de hoje.'), pairs: [{ a: 'thou art', b: 'you are' }, { a: 'thou hast', b: 'you have' }, { a: 'he hath', b: 'he has' }], answer: [0, 1, 2], explanation: T('{art} vem de {be}; {hast} e {hath} vêm de {have}.') },
  ],
};
