import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Infinitivos e a frase com acusativo'),
  subtitle: T('Dico Petrum venire; scio quia venit'),
  section: T('Pronomes e frases ligadas'),
  bibleRef: ['MAT.16.13', 'JHN.4.19', 'JHN.3.7'],
  body: C(`O latim tem mais infinitivos do que nós: há formas para as duas vozes e para três tempos.

## As formas

Presente: {amare} «amar», {amari} «ser amado». Perfeito: {amavisse} «ter amado», {amatus esse} «ter sido amado». Futuro: {amaturus esse} «haver de amar». Na terceira conjugação, o passivo presente é curto: {mittere} «enviar», {mitti} «ser enviado».

## Dizer que

Depois de «dizer», «saber» e «crer», o latim clássico não usa «que». O sujeito vai para o acusativo e o verbo para o infinitivo: {Dico Petrum venire} «digo que Pedro vem».

## O tempo

O infinitivo se mede pelo verbo principal. {venire} é ao mesmo tempo, {venisse} é antes, {venturum esse} é depois. O particípio concorda com o acusativo: {Mariam venturam esse}.

## O jeito da Vulgata

Ela usa essa construção, mas prefere muitas vezes {quia}, {quod} ou {quoniam} «que» com verbo conjugado: {scio quia venit} «sei que vem».

## Oportet

{oportet} «é preciso» também leva acusativo e infinitivo: {oportet me ire} «é preciso que eu vá».`),
  vocab: [
    V('esse', 'sum', 'ser, estar'),
    V('venisse', 'venio', 'ter vindo'),
    V('oportet', 'oportet', 'é preciso'),
    V('quia', 'quia', 'que, porque'),
    V('quod', 'quod', 'que, porque'),
    V('quoniam', 'quoniam', 'que, porque, pois'),
    V('puto', 'puto', 'pensar, julgar (inf. putare)'),
    V('denuo', 'denuo', 'de novo'),
    V('renascor', 'renascor', 'renascer (inf. renasci)'),
  ],
  rules: [
    { n: '1', text: T('Dizer, saber, crer + acusativo + infinitivo.') },
    { n: '2', text: T('Presente: ao mesmo tempo. Perfeito: antes. Futuro: depois.') },
    { n: '3', text: T('Na Vulgata, {quia}, {quod} e {quoniam} também introduzem «que».') },
  ],
  notes: [
    { label: T('Porque ou que'), text: T('{quia} é «porque» em muitos lugares e «que» depois de verbos de dizer e saber. Olhe o verbo que vem antes: {scimus quia} é «sabemos que».') },
  ],
  examples: [
    { text: 'Quem dicunt homines esse Filium hominis?', gloss: T('Quem dizem os homens que é o Filho do homem?') },
    { text: 'Domine, video quia propheta es tu.', gloss: T('Senhor, vejo que és profeta.') },
    { text: 'oportet vos nasci denuo', gloss: T('É preciso que nasçais de novo.') },
  ],
  tables: [
    { caption: T('Os infinitivos'), head: [T('Tempo'), T('Ativo'), T('Passivo'), T('Ativo'), T('Passivo')], rows: [[T('Presente'), 'amare', 'amari', 'mittere', 'mitti'], [T('Perfeito'), 'amavisse', 'amatus esse', 'misisse', 'missus esse'], [T('Futuro'), 'amaturus esse', T('(raro)'), 'missurus esse', T('(raro)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Dicit Mariam venisse} é:'), options: [T('diz que Maria virá'), T('Maria diz que veio'), T('diz que Maria veio')], answer: 2, explanation: T('{Mariam} é acusativo, sujeito do infinitivo. {venisse} é perfeito: aconteceu antes.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Scio Deum bonum ___» («sei que Deus é bom»; use {sum}).'), answer: 'esse', hint: T('Infinitivo presente.'), explanation: T('Depois de {scio}, com {Deum} no acusativo, o verbo vai para o infinitivo.') },
    { kind: 'choose', prompt: T('«Digo que Pedro vem», no modo clássico, é:'), options: [T('Dico Petrus venire'), T('Dico Petrum venit'), T('Dico Petrum venire')], answer: 2, explanation: T('Nesta construção o sujeito vai para o acusativo e o verbo para o infinitivo.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao sentido.'), pairs: [{ a: 'mittere', b: T('enviar') }, { a: 'mitti', b: T('ser enviado') }, { a: 'misisse', b: T('ter enviado') }, { a: 'missus esse', b: T('ter sido enviado') }], answer: [0, 1, 2, 3], explanation: T('O passivo presente da terceira conjugação termina só em {-i}. O perfeito ativo termina em {-isse}.') },
  ],
};
