import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('O artigo definido'),
  subtitle: T('le, la, l’, les; au, du'),
  section: T('Os artigos'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'PSA.23.3'],
  body: C(`Todo nome francês é masculino ou feminino, e o artigo ajuda a saber qual.

## As formas

{le} é «o»: {le monde} «o mundo». {la} é «a»: {la terre} «a terra». Antes de vogal ou {h} mudo, os dois viram {l’}: {l’homme} «o homem», {l’eau} «a água». No plural há uma forma só, {les}: {les hommes}, {les terres}.

## As junções

{à} «a, em» e {de} «de» se juntam com {le} e {les}:

{à} + {le} dá {au}; {à} + {les} dá {aux}; {de} + {le} dá {du}; {de} + {les} dá {des}.

Com {la} e {l’} nada muda: {à la terre}, {de la vie}, {de l’homme}.

## O h

O {h} não se pronuncia. Mas algumas palavras têm {h} chamado «aspirado», que impede o apóstrofo: {le héros} «o herói». O dicionário avisa quais são.

## Quando se usa

Usa-se o artigo também com ideias gerais: {la foi} «a fé», {la justice} «a justiça». Os nomes de pessoa não levam artigo: {Marie}, {Pierre}.`),
  vocab: [
    V('commencement', 'commencement', 'começo, princípio'),
    V('parole', 'parole', 'palavra'),
    V('lumière', 'lumière', 'luz'),
    V('monde', 'monde', 'mundo'),
    V('terre', 'terre', 'terra'),
    V('vie', 'vie', 'vida'),
    V('foi', 'foi', 'fé'),
    V('justice', 'justice', 'justiça'),
    V('sentier', 'sentier', 'vereda, trilha'),
    V('héros', 'héros', 'herói'),
  ],
  rules: [
    { n: '1', text: T('{le} masculino, {la} feminino, {l’} antes de vogal ou {h} mudo, {les} plural.') },
    { n: '2', text: T('{au}, {aux}, {du}, {des} são obrigatórios: não se diz {à le} nem {de les}.') },
    { n: '3', text: T('{à la}, {à l’}, {de la}, {de l’} ficam separados.') },
  ],
  notes: [
    { label: T('O plural se ouve no artigo'), text: T('{la terre} e {les terres} só diferem, na fala, pelo artigo. O {-s} do nome é mudo.') },
  ],
  examples: [
    { text: 'Au commencement était la Parole', gloss: T('No princípio era a Palavra.') },
    { text: 'la vie était la lumière des hommes', gloss: T('A vida era a luz dos homens.') },
    { text: 'Il me conduit dans les sentiers de la justice', gloss: T('Ele me conduz nas veredas da justiça.') },
  ],
  tables: [
    { caption: T('Artigo e preposição'), head: [T('Artigo'), T('com à'), T('com de')], rows: [['le', 'au', 'du'], ['la', 'à la', 'de la'], ['l’', 'à l’', 'de l’'], ['les', 'aux', 'des']] },
  ],
  exercise: { kind: 'choose', prompt: T('{de} + {le monde} dá:'), options: [T('du monde'), T('de le monde'), T('des monde')], answer: 0, explanation: T('{de} e {le} se juntam em {du}. {des} é para o plural.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «la lumière ___ hommes» («a luz dos homens»).'), answer: 'des', hint: T('{de} + {les}'), explanation: T('{hommes} está no plural, e {de} + {les} vira uma palavra só.') },
    { kind: 'choose', prompt: T('«O homem» é:'), options: [T('l’homme'), T('le homme'), T('la homme')], answer: 0, explanation: T('O {h} de {homme} é mudo, então o artigo perde a vogal.') },
    { kind: 'match', prompt: T('Ligue a forma à soma.'), pairs: [{ a: 'au', b: 'à + le' }, { a: 'aux', b: 'à + les' }, { a: 'du', b: 'de + le' }, { a: 'des', b: 'de + les' }], answer: [0, 1, 2, 3], explanation: T('As formas com {x} e {s} no fim são de plural.') },
  ],
};
