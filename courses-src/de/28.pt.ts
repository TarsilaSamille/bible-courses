import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('dass, weil, wenn e zu'),
  subtitle: T('Ich weiß, dass er kommt; um zu beten'),
  section: T('Os verbos'),
  bibleRef: ['GEN.1.10', 'MAT.2.2', 'JHN.14.3'],
  body: C(`Uma oração pode depender de outra. Em alemão, ela começa por uma palavra de ligação, vem depois de vírgula e leva o verbo conjugado para o fim.

## As ligações mais comuns

{dass} «que»: {Ich weiß, dass er heute kommt}. {weil} «porque»: {Ich bleibe, weil es regnet}. {wenn} «se, quando»: {Wenn es regnet, bleibe ich}. {ob} «se», na dúvida: {Ich weiß nicht, ob er kommt}. {damit} «para que». Compare com {denn} «pois», que não muda a ordem: {Ich bleibe, denn es regnet}.

## A dependente na frente

Ela conta como o primeiro lugar, e o verbo principal vem logo depois da vírgula: {Wenn es regnet, bleibe ich}.

## zu com infinitivo

Se o sujeito é o mesmo, usa-se {zu} com o infinitivo no fim: {Ich hoffe, dich zu sehen} «espero te ver». Finalidade é {um … zu}: {Er kommt, um zu beten} «ele vem para orar». «Sem» é {ohne … zu}: {ohne zu fragen} «sem perguntar». Depois dos modais não há {zu}.`),
  vocab: [
    V('dass', 'dass', 'que'),
    V('weil', 'weil', 'porque'),
    V('wenn', 'wenn', 'se; quando'),
    V('ob', 'ob', 'se (dúvida)'),
    V('damit', 'damit', 'para que'),
    V('denn', 'denn', 'pois'),
    V('fragen', 'fragen', 'perguntar'),
    V('anbeten', 'anbeten', 'adorar'),
    V('versuchen', 'versuchen', 'tentar'),
    V('sondern', 'sondern', 'mas sim'),
  ],
  rules: [
    { n: '1', text: T('Depois de {dass}, {weil}, {wenn}, {ob}, {damit}: verbo conjugado no fim.') },
    { n: '2', text: T('Mesmo sujeito: {zu} + infinitivo. Finalidade: {um … zu}.') },
    { n: '3', text: T('{denn} mantém a ordem comum; {weil} leva o verbo ao fim.') },
  ],
  notes: [
    { label: T('auf daß'), text: T('A Bíblia de 1912 usa {auf daß} para «a fim de que». Hoje se diz {damit}. Às vezes {daß} sozinho também indica finalidade.') },
  ],
  examples: [
    { text: 'Und Gott sah, daß es gut war.', gloss: T('E Deus viu que era bom.') },
    { text: 'auf daß ihr seid, wo ich bin', gloss: T('Para que estejais onde eu estou.') },
    { text: 'und sind gekommen, ihn anzubeten', gloss: T('E viemos para adorá-lo.') },
    { text: 'Ich lerne Deutsch, um die Bibel zu lesen.', gloss: T('Aprendo alemão para ler a Bíblia.') },
  ],
  tables: [
    { caption: T('Onde fica o verbo'), head: [T('Ligação'), T('Exemplo'), T('Verbo')], rows: [['dass', 'Ich weiß, dass er kommt.', T('no fim')], ['weil', 'Ich bleibe, weil es regnet.', T('no fim')], ['denn', 'Ich bleibe, denn es regnet.', T('em segundo')], ['und', 'Ich bleibe, und er geht.', T('em segundo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Sei que ele vem hoje» é:'), options: [T('Ich weiß, dass kommt er heute.'), T('Ich weiß, dass er heute kommt.'), T('Ich weiß, dass heute kommt er.')], answer: 1, explanation: T('{dass} leva o verbo conjugado para o fim da oração.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «porque»: «Ich bleibe, ___ es heute regnet» («Fico porque hoje chove»).'), answer: 'weil', hint: T('Quatro letras; o verbo está no fim, então não é {denn}.'), explanation: T('Com {denn} seria {denn es regnet heute}; o verbo no fim pede {weil}.') },
    { kind: 'choose', prompt: T('«Espero te ver» é:'), options: [T('Ich hoffe, dich sehen.'), T('Ich hoffe, dich zu sehen.'), T('Ich hoffe, zu dich sehen.')], answer: 1, explanation: T('{zu} fica logo antes do infinitivo, no fim.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'weil', b: T('porque') }, { a: 'damit', b: T('para que') }, { a: 'dass', b: T('que') }, { a: 'ob', b: T('se, na dúvida') }], answer: [0, 1, 2, 3], explanation: T('{ob} cabe depois de «não sei» e «pergunto»; {wenn} é o «se» da condição.') },
  ],
};
