import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('O dativo'),
  subtitle: T('mir, dem Kind, mit, von, zu'),
  section: T('Os casos'),
  bibleRef: ['PSA.23.4', 'JHN.10.27-28', 'MAT.6.24'],
  body: C(`O dativo marca a pessoa a quem algo se dirige: {Ich gebe dem Kind das Brot} «dou o pão à criança». Os artigos são {dem} para masculino e neutro, {der} para feminino, {den} para o plural, e o nome no plural ganha {-n}: {den Kindern}.

## Os pronomes

{mir} «a mim», {dir} «a ti», {ihm} «a ele», {ihr} «a ela», {uns} «a nós», {euch} «a vós», {ihnen} «a eles, a elas».

## Preposições de dativo

{aus} «de dentro de», {bei} «junto de», {mit} «com», {nach} «depois de», {seit} «desde», {von} «de», {zu} «para, a». Exemplos: {mit dem Vater} «com o pai», {bei mir} «comigo».

## Verbos que pedem dativo

{helfen} «ajudar», {danken} «agradecer», {folgen} «seguir», {dienen} «servir», {gehören} «pertencer». Aqui o alemão surpreende: diz-se {Ich helfe ihm} «eu o ajudo» e {Sie folgen mir} «elas me seguem», com dativo.

## A ordem

Com dois nomes, a pessoa costuma vir antes da coisa: {dem Kind das Brot}. Se a coisa for pronome, ela passa à frente: {Ich gebe es dem Kind}.`),
  vocab: [
    V('helfen', 'helfen', 'ajudar'),
    V('danken', 'danken', 'agradecer'),
    V('folgen', 'folgen', 'seguir'),
    V('dienen', 'dienen', 'servir'),
    V('gehören', 'gehören', 'pertencer'),
    V('aus', 'aus', 'de dentro de'),
    V('nach', 'nach', 'depois de; para (cidade, país)'),
    V('seit', 'seit', 'desde'),
    V('von', 'von', 'de'),
    V('zu', 'zu', 'para, a'),
    V('ewig', 'ewig', 'eterno'),
  ],
  rules: [
    { n: '1', text: T('{aus}, {bei}, {mit}, {nach}, {seit}, {von}, {zu} pedem dativo.') },
    { n: '2', text: T('{helfen}, {danken}, {folgen}, {dienen}, {gehören}: a pessoa fica no dativo.') },
    { n: '3', text: T('No plural: {den} + nome com {-n}.') },
  ],
  notes: [
    { label: T('uns e euch'), text: T('{uns} e {euch} servem ao acusativo e ao dativo. Nas outras pessoas há duas formas: {mich} e {mir}, {dich} e {dir}, {ihn} e {ihm}.') },
  ],
  examples: [
    { text: 'denn du bist bei mir', gloss: T('Porque tu estás comigo.') },
    { text: 'und ich gebe ihnen das ewige Leben', gloss: T('E eu lhes dou a vida eterna.') },
    { text: 'Niemand kann zwei Herren dienen', gloss: T('Ninguém pode servir a dois senhores.') },
    { text: 'Ich danke dir und helfe den Kindern.', gloss: T('Eu te agradeço e ajudo as crianças.') },
  ],
  tables: [
    { caption: T('Acusativo e dativo dos pronomes'), head: [T('Sujeito'), T('Acusativo'), T('Dativo')], rows: [['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er', 'ihn', 'ihm'], [T('sie (ela)'), 'sie', 'ihr'], ['es', 'es', 'ihm'], ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], [T('sie (eles)'), 'sie', 'ihnen']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu o ajudo» é:'), options: [T('Ich helfe ihm.'), T('Ich helfe ihn.'), T('Ich helfe er.')], answer: 0, explanation: T('{helfen} pede dativo: {ihm}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o artigo: «Sie kommt mit ___ Vater» («Ela vem com o pai»).'), answer: 'dem', hint: T('{mit} pede dativo; {Vater} é masculino.'), explanation: T('O dativo masculino do artigo é {dem}.') },
    { kind: 'choose', prompt: T('Qual preposição pede dativo?'), options: [T('von'), T('für'), T('ohne')], answer: 0, explanation: T('{für} e {ohne} pedem acusativo.') },
    { kind: 'match', prompt: T('Ligue o sujeito ao pronome no dativo.'), pairs: [{ a: 'ich', b: 'mir' }, { a: 'du', b: 'dir' }, { a: 'er', b: 'ihm' }, { a: 'wir', b: 'uns' }], answer: [0, 1, 2, 3], explanation: T('{ihm} tem o {m} do artigo {dem}.') },
  ],
};
