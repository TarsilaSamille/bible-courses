import { C, T, V } from '../shared.mts';

export default {
  id: 32,
  title: T('Os pronomes pessoais'),
  subtitle: T('du, ihr, Sie; er, sie, es; sich'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.15.9', '1JN.4.19', 'JHN.21.16'],
  body: C(`Aqui se juntam as formas que você já viu e entram três detalhes: o tratamento, o gênero das coisas e {sich}.

## Três modos de dizer «você»

{du} para um amigo, um parente, uma criança e Deus. {ihr} para vários deles. {Sie}, com maiúscula, para quem se trata com formalidade, um ou vários: {Kommen Sie?}

## er, sie, es para coisas

O pronome segue o gênero da palavra: {der Tisch} «a mesa» é {er}, {die Tür} é {sie}, {das Buch} é {es}. {Wo ist der Tisch? Er ist hier.}

## Quem é sie?

O verbo resolve: {sie kommt} «ela vem», {sie kommen} «eles vêm».

## sich

Quando a ação volta ao sujeito, usam-se {mich}, {dich}, {uns}, {euch}; e {sich} para «ele, ela, eles» e {Sie}: {Ich freue mich} «eu me alegro», {Er freut sich} «ele se alegra».

## Coisas depois de preposição

Em geral não se diz {mit es}. Junta-se {da-}: {damit} «com isso», {davon} «disso», {darauf} «sobre isso». Entra um {r} antes de vogal.`),
  vocab: [
    V('du', 'du', 'tu, você'),
    V('ihr', 'ihr', 'vós, vocês'),
    V('Sie', 'Sie', 'o senhor, a senhora'),
    V('sich', 'sich', 'se, a si'),
    V('der Tisch', 'Tisch', 'mesa'),
    V('waschen', 'waschen', 'lavar'),
    V('setzen', 'setzen', 'sentar, pôr'),
    V('zuerst', 'zuerst', 'primeiro'),
    V('darauf', 'darauf', 'sobre isso'),
  ],
  rules: [
    { n: '1', text: T('Um amigo: {du}. Vários: {ihr}. Formal: {Sie}.') },
    { n: '2', text: T('O pronome segue o gênero da palavra: {der Tisch} é {er}.') },
    { n: '3', text: T('{sich} serve a {er}, {sie}, {es}, {sie} plural e {Sie}.') },
  ],
  notes: [
    { label: T('Deus se trata por du'), text: T('Nas orações alemãs se diz {du} a Deus: {denn du bist bei mir}. É a forma da proximidade, e não falta de respeito.') },
  ],
  examples: [
    { text: 'Gleichwie mich mein Vater liebt, also liebe ich euch auch.', gloss: T('Assim como meu Pai me ama, assim também eu vos amo.') },
    { text: 'denn er hat uns zuerst geliebt', gloss: T('Porque ele nos amou primeiro.') },
    { text: 'du weißt, daß ich dich liebhabe', gloss: T('Tu sabes que eu te amo.') },
    { text: 'Der Tisch ist alt, aber er ist schön.', gloss: T('A mesa é velha, mas é bonita.') },
  ],
  tables: [
    { caption: T('Todas as formas'), head: [T('Sujeito'), T('Acusativo'), T('Dativo'), T('Reflexivo (acus.)')], rows: [['ich', 'mich', 'mir', 'mich'], ['du', 'dich', 'dir', 'dich'], ['er', 'ihn', 'ihm', 'sich'], [T('sie (ela)'), 'sie', 'ihr', 'sich'], ['es', 'es', 'ihm', 'sich'], ['wir', 'uns', 'uns', 'uns'], ['ihr', 'euch', 'euch', 'euch'], [T('sie (eles)'), 'sie', 'ihnen', 'sich'], ['Sie', 'Sie', 'Ihnen', 'sich']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Wo ist der Tisch?» Qual resposta cabe?'), options: [T('Es ist hier.'), T('Sie ist hier.'), T('Er ist hier.')], answer: 2, explanation: T('{der Tisch} é masculino, e o pronome é {er}, mesmo para uma coisa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Das Kind freut ___» («A criança se alegra»).'), answer: 'sich', hint: T('A ação volta ao sujeito, terceira pessoa.'), explanation: T('Na terceira pessoa, o reflexivo é {sich}, no singular e no plural.') },
    { kind: 'choose', prompt: T('Como pedir ajuda a um desconhecido adulto?'), options: [T('Kannst du mir helfen?'), T('Könnt ihr mir helfen?'), T('Können Sie mir helfen?')], answer: 2, explanation: T('Com quem não se conhece usa-se {Sie}; {du} e {ihr} são familiares.') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: 'sie kommt', b: T('ela vem') }, { a: 'sie kommen', b: T('eles vêm') }, { a: 'ihr kommt', b: T('vós vindes') }, { a: 'er kommt', b: T('ele vem') }], answer: [0, 1, 2, 3], explanation: T('A terminação do verbo separa {sie} «ela» de {sie} «eles».') },
  ],
};
