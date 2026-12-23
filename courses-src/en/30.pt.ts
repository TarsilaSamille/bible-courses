import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('A ordem da frase'),
  subtitle: T('God so loved the world; give us bread; there was light'),
  section: T('A frase'),
  bibleRef: ['JHN.3.16', 'GEN.1.3', 'JHN.14.27'],
  body: C(`O inglês marca quem faz o quê pela ordem, não por terminações.

## Sujeito, verbo, objeto

{The father saw the son} e {the son saw the father} têm as mesmas palavras e sentidos opostos. Por isso a ordem é firme.

## O resto da frase

Lugar e tempo vão no fim, em geral nessa ordem: {he taught the people there every day}. O adjetivo vem antes do nome e não tem plural: {the good shepherds} «os bons pastores».

## Dois objetos

Com {give}, {tell}, {show} e {send}, há duas ordens: {give him bread} ou {give bread to him} «dar pão a ele».

## Sujeito obrigatório

Sem outro sujeito, entra {it}: {it is late} «é tarde», {it rained} «choveu». «Há» é {there is} ou {there are}, conforme o nome que segue: {there is a lad here}, {there are two men}. No passado, {there was} e {there were}.

## Inversão

No inglês de hoje, o auxiliar passa à frente em perguntas e depois de um negativo que abre a frase: {Never have I seen this} «nunca vi isto». A KJV inverte mais: {then spake Jesus}, {In him was life}. Procure o verbo e pergunte quem age.`),
  vocab: [
    V('world', 'world', 'mundo'),
    V('father', 'father', 'pai'),
    V('son', 'son', 'filho'),
    V('show', 'show', 'mostrar'),
    V('send', 'send', 'enviar'),
    V('lad', 'lad', 'rapaz'),
    V('good', 'good', 'bom'),
    V('peace', 'peace', 'paz'),
    V('there', 'there', 'ali; em {there is}, «há»'),
    V('leave', 'leave', 'deixar'),
  ],
  rules: [
    { n: '1', text: T('Sujeito + verbo + objeto + lugar + tempo.') },
    { n: '2', text: T('Adjetivo antes do nome, sem plural: {good men}.') },
    { n: '3', text: T('«Há»: {there is} + singular, {there are} + plural.') },
  ],
  notes: [
    { label: T('have não é «há»'), text: T('Em português do Brasil dizemos «tem um homem aqui». Em inglês não se usa {have} nesse caso: {there is a man here}.') },
  ],
  examples: [
    { text: 'For God so loved the world, that he gave his only begotten Son', gloss: T('Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito.') },
    { text: 'And God said, Let there be light: and there was light', gloss: T('E disse Deus: haja luz. E houve luz.') },
    { text: 'Peace I leave with you, my peace I give unto you', gloss: T('Deixo-vos a paz, a minha paz vos dou.') },
    { text: 'She sent them a letter yesterday.', gloss: T('Ela lhes enviou uma carta ontem.') },
  ],
  tables: [
    { caption: T('A frase em ordem'), head: [T('Sujeito'), T('Verbo'), T('Objeto'), T('Lugar'), T('Tempo')], rows: [['he', 'taught', 'the people', 'there', 'every day'], ['they', 'took', 'the bread', 'home', 'yesterday'], ['we', 'will read', 'the Psalm', 'in church', 'on Sunday']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está na ordem certa?'), options: [T('She read the letter at home yesterday.'), T('She read at home yesterday the letter.'), T('Read she the letter yesterday at home.')], answer: 0, explanation: T('O objeto fica junto do verbo; lugar e tempo vão no fim.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «There ___ two men at the door» («Há dois homens à porta», agora).'), answer: 'are', hint: T('{be} no presente; veja o número do nome.'), explanation: T('O verbo concorda com {two men}, que é plural.') },
    { kind: 'choose', prompt: T('Em {Peace I leave with you}, o sujeito é:'), options: [T('I'), T('peace'), T('you')], answer: 0, explanation: T('{Peace} é o objeto, posto na frente para dar destaque. Na ordem comum: {I leave peace with you}.') },
    { kind: 'match', prompt: T('Ligue duas frases de mesmo sentido.'), pairs: [{ a: 'Give him bread.', b: 'Give bread to him.' }, { a: 'Tell us the truth.', b: 'Tell the truth to us.' }, { a: 'Send me a letter.', b: 'Send a letter to me.' }], answer: [0, 1, 2], explanation: T('A pessoa pode vir logo depois do verbo, sem {to}, ou no fim, com {to}.') },
  ],
};
