import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('As quatro conjugações'),
  subtitle: T('amo, amabam, amabo; amaturus sum'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['JHN.14.16', 'JHN.14.26', 'REV.1.8'],
  body: C(`Os verbos latinos se dividem em quatro famílias, as conjugações. O infinitivo mostra qual: {amare} «amar», {habere} «ter», {mittere} «enviar», {audire} «ouvir». A segunda e a terceira se escrevem igual no infinitivo, mas «eu» separa: {habeo} tem {-eo}, {mitto} não.

## O imperfeito

É o passado que durava ou se repetia. Tem {-ba-}: {amabam} «amava», {habebam}, {mittebam}, {audiebam}.

## O futuro em -bo

A primeira e a segunda conjugação usam {-bo}, {-bis}, {-bit}: {amabo} «amarei», {habebit} «terá».

## O futuro em -am, -es

A terceira e a quarta usam {-am}, {-es}, {-et}: {mittam} «enviarei», {mittet} «enviará», {audiet} «ouvirá». Cuidado: {mittit} é «envia», e {mittet} é «enviará».

## Estar para fazer

A forma em {-urus} com {sum} fala do que está para acontecer: {amaturus sum} «estou para amar», {venturus est} «há de vir». Ela concorda com o sujeito: {Maria ventura est}.`),
  vocab: [
    V('amo', 'amo', 'amar (inf. amare)'),
    V('laudo', 'laudo', 'louvar (inf. laudare)'),
    V('voco', 'voco', 'chamar (inf. vocare)'),
    V('rogo', 'rogo', 'pedir, rogar (inf. rogare)'),
    V('timeo', 'timeo', 'temer (inf. timere)'),
    V('mitto', 'mitto', 'enviar (inf. mittere)'),
    V('credo', 'credo', 'crer (inf. credere)'),
    V('audio', 'audio', 'ouvir (inf. audire)'),
    V('venturus', 'venio', 'que há de vir'),
    V('manifesto', 'manifesto', 'manifestar (inf. manifestare)'),
  ],
  rules: [
    { n: '1', text: T('Imperfeito: {-bam}, {-bas}, {-bat}, {-bamus}, {-batis}, {-bant}.') },
    { n: '2', text: T('Futuro da 1.ª e 2.ª: {-bo}, {-bis}, {-bit}.') },
    { n: '3', text: T('Futuro da 3.ª e 4.ª: {-am}, {-es}, {-et}.') },
  ],
  notes: [
    { label: T('Verbos como facio'), text: T('{facio} tem {-io} em «eu», mas o infinitivo é {facere}. É da terceira conjugação, com um {i} a mais em algumas formas: {faciunt}, {faciebam}, {faciet}.') },
  ],
  examples: [
    { text: 'et ego rogabo Patrem', gloss: T('E eu rogarei ao Pai.') },
    { text: 'ille vos docebit omnia', gloss: T('Ele vos ensinará todas as coisas.') },
    { text: 'qui est, et qui erat, et qui venturus est', gloss: T('Que é, e que era, e que há de vir.') },
  ],
  tables: [
    { caption: T('O presente'), head: [T('Pessoa'), 'amare', 'habere', 'mittere', 'audire'], rows: [[T('eu'), 'amo', 'habeo', 'mitto', 'audio'], [T('tu'), 'amas', 'habes', 'mittis', 'audis'], [T('ele, ela'), 'amat', 'habet', 'mittit', 'audit'], [T('nós'), 'amamus', 'habemus', 'mittimus', 'audimus'], [T('vós, vocês'), 'amatis', 'habetis', 'mittitis', 'auditis'], [T('eles, elas'), 'amant', 'habent', 'mittunt', 'audiunt']] },
    { caption: T('O futuro'), head: [T('Pessoa'), 'amare', 'habere', 'mittere', 'audire'], rows: [[T('eu'), 'amabo', 'habebo', 'mittam', 'audiam'], [T('tu'), 'amabis', 'habebis', 'mittes', 'audies'], [T('ele, ela'), 'amabit', 'habebit', 'mittet', 'audiet'], [T('nós'), 'amabimus', 'habebimus', 'mittemus', 'audiemus'], [T('vós, vocês'), 'amabitis', 'habebitis', 'mittetis', 'audietis'], [T('eles, elas'), 'amabunt', 'habebunt', 'mittent', 'audient']] },
  ],
  exercise: { kind: 'choose', prompt: T('{mittet} é:'), options: [T('enviará'), T('envia'), T('enviava')], answer: 0, explanation: T('Na terceira conjugação, {-et} é futuro. O presente é {mittit}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Dominum semper ___» («sempre louvarei o Senhor»; use {laudo}).'), answer: 'laudabo', hint: T('Futuro de um verbo em -are, primeira pessoa.'), explanation: T('A primeira conjugação faz o futuro com {-bo}.') },
    { kind: 'choose', prompt: T('«Nós ouvíamos» é:'), options: [T('audiebamus'), T('audiemus'), T('audimus')], answer: 0, explanation: T('{-ba-} é a marca do imperfeito. {audiemus} é «ouviremos».') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'amas', b: T('amas (agora)') }, { a: 'amabas', b: T('amavas') }, { a: 'amabis', b: T('amarás') }, { a: 'amaturus es', b: T('estás para amar') }], answer: [0, 1, 2, 3], explanation: T('{-ba-} é passado, {-bi-} é futuro, e {-urus} com {sum} fala do que está para acontecer.') },
  ],
};
