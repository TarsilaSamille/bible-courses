import { C, T, V } from '../shared.mts';

export default {
  id: 33,
  title: T('Os possessivos'),
  subtitle: T('mein Vater, deine Mutter, ihr Haus'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.14.1', 'MAT.6.10', 'JHN.10.27'],
  body: C(`O possessivo responde a duas perguntas: de quem é e o que é.

## A palavra vem do dono

{mein} «meu», {dein} «teu», {sein} «dele», {ihr} «dela», {unser} «nosso», {euer} «vosso», {ihr} «deles», {Ihr} «do senhor, da senhora».

## A terminação vem da coisa

As terminações são as de {ein}: {mein Vater}, {meine Mutter}, {mein Kind}; no plural, {meine Kinder}. No objeto direto masculino, {meinen Vater}; no dativo, {meinem Vater}, {meiner Mutter}.

## sein ou ihr

O português «seu» não diz quem é o dono; o alemão diz. Se o dono é homem, {sein}: {sein Haus} «a casa dele». Se é mulher, {ihr}: {ihr Haus} «a casa dela». O gênero de {Haus} não interfere.

## euer perde um e

Com terminação, {euer} vira {eur-}: {euer Herz}, mas {eure Kinder}.

## Sem artigo

O possessivo ocupa o lugar do artigo: {mein Vater}, e não {der mein Vater}.`),
  vocab: [
    V('mein', 'mein', 'meu'),
    V('dein', 'dein', 'teu'),
    V('sein', 'sein', 'dele'),
    V('ihr', 'ihr', 'dela; deles'),
    V('unser', 'unser', 'nosso'),
    V('euer', 'euer', 'vosso'),
    V('erschrecken', 'erschrecken', 'assustar-se'),
    V('die Schwester', 'Schwester', 'irmã'),
    V('der Wille', 'Wille', 'vontade'),
  ],
  rules: [
    { n: '1', text: T('O dono escolhe a palavra; a coisa escolhe a terminação.') },
    { n: '2', text: T('Terminações iguais às de {ein}; no plural, {-e}: {meine Kinder}.') },
    { n: '3', text: T('Dono homem ou neutro: {sein}. Dona mulher ou vários donos: {ihr}.') },
  ],
  notes: [
    { label: T('unser e euer'), text: T('O {-er} de {unser} e {euer} faz parte da palavra, não é terminação: {unser Vater}, {unser Kind}. A terminação vem depois: {unsere Mutter}.') },
  ],
  examples: [
    { text: 'Euer Herz erschrecke nicht!', gloss: T('Não se assuste o vosso coração!') },
    { text: 'Dein Reich komme.', gloss: T('Venha o teu reino.') },
    { text: 'Denn meine Schafe hören meine Stimme', gloss: T('Porque as minhas ovelhas ouvem a minha voz.') },
    { text: 'Maria liebt ihren Bruder und seine Kinder.', gloss: T('Maria ama o irmão dela e os filhos dele.') },
  ],
  tables: [
    { caption: T('Do pronome ao possessivo'), head: [T('Dono'), T('Masc., neutro'), 'Fem., plural'], rows: [['ich', 'mein', 'meine'], ['du', 'dein', 'deine'], ['er, es', 'sein', 'seine'], [T('sie (ela)'), 'ihr', 'ihre'], ['wir', 'unser', 'unsere'], ['ihr', 'euer', 'eure'], [T('sie (eles)'), 'ihr', 'ihre'], ['Sie', 'Ihr', 'Ihre']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A casa dela» é:'), options: [T('ihr Haus'), T('sein Haus'), T('ihre Haus')], answer: 0, explanation: T('A dona é mulher: {ihr}. {Haus} é neutro, e o neutro não leva terminação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {mein}: «Ich liebe ___ Vater» («Amo meu pai»).'), answer: 'meinen', hint: T('Objeto direto masculino.'), explanation: T('Como em {einen}, o acusativo masculino leva {-en}.') },
    { kind: 'choose', prompt: T('«Vossos filhos», falando a vários amigos, é:'), options: [T('eure Kinder'), T('euer Kinder'), T('ihre Kinder')], answer: 0, explanation: T('O dono é {ihr} «vós»: {euer} perde um {e} e ganha {-e} no plural.') },
    { kind: 'match', prompt: T('Ligue o dono ao possessivo.'), pairs: [{ a: 'ich', b: 'mein' }, { a: 'er', b: 'sein' }, { a: 'wir', b: 'unser' }, { a: T('ihr (vós)'), b: 'euer' }], answer: [0, 1, 2, 3], explanation: T('Cuidado com {ihr}: como sujeito é «vós», como possessivo é «dela» ou «deles».') },
  ],
};
