import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('O Perfekt, o passado da conversa'),
  subtitle: T('ich habe gesehen, ich bin gekommen'),
  section: T('Os verbos'),
  bibleRef: ['JHN.20.25', 'MAT.2.2', 'LUK.15.18'],
  body: C(`Para contar o que aconteceu, a fala usa o {Perfekt}: {haben} ou {sein} no presente, em segundo lugar, e o particípio no fim. {Ich habe den Stern gesehen} «vi a estrela».

## haben ou sein

A maioria dos verbos usa {haben}. Usam {sein} os verbos sem objeto direto que indicam ir de um lugar a outro ou mudar de estado: {Er ist gekommen} «ele veio», {Er ist gestorben} «ele morreu», {Das Kind ist eingeschlafen} «a criança adormeceu». Também {sein} e {bleiben}: {Ich bin dort gewesen}, {ich bin geblieben}.

## O particípio com prefixo

Se o verbo se separa, {-ge-} entra no meio: {aufstehen}, {aufgestanden}; {ankommen}, {angekommen}. Se o prefixo é preso, não há {ge-}: {verstehen}, {verstanden}; {besuchen}, {besucht}. Os verbos em {-ieren} também não têm: {studieren}, {studiert}.

## O sentido

Parece «tenho visto», mas equivale a «vi»: um fato passado e completo.`),
  vocab: [
    V('sterben', 'sterben', 'morrer'),
    V('fallen', 'fallen', 'cair'),
    V('fahren', 'fahren', 'ir (de veículo)'),
    V('laufen', 'laufen', 'correr, andar'),
    V('sündigen', 'sündigen', 'pecar'),
    V('studieren', 'studieren', 'estudar'),
    V('das Morgenland', 'Morgenland', 'Oriente'),
    V('gestorben', 'sterben', 'morrido, morto'),
    V('gewesen', 'sein', 'sido, estado'),
  ],
  rules: [
    { n: '1', text: T('{haben} ou {sein} em segundo lugar, particípio no fim.') },
    { n: '2', text: T('{sein} com deslocamento e mudança de estado, e com {sein} e {bleiben}.') },
    { n: '3', text: T('{-ge-} no meio dos que se separam; sem {ge-} nos prefixos presos e em {-ieren}.') },
  ],
  notes: [
    { label: T('O auxiliar se conjuga'), text: T('O dicionário indica {haben} ou {sein}, e na frase eles tomam a pessoa: {ich bin gekommen}, {du bist gekommen}, {wir sind gekommen}. O particípio não muda.') },
  ],
  examples: [
    { text: 'Wir haben den HERRN gesehen.', gloss: T('Vimos o Senhor.') },
    { text: 'Wir haben seinen Stern gesehen im Morgenland und sind gekommen', gloss: T('Vimos a sua estrela no Oriente e viemos.') },
    { text: 'Vater, ich habe gesündigt gegen den Himmel und vor dir', gloss: T('Pai, pequei contra o céu e diante de ti.') },
    { text: 'Er ist heute sehr früh aufgestanden.', gloss: T('Hoje ele se levantou muito cedo.') },
  ],
  tables: [
    { caption: T('O particípio'), head: [T('Tipo'), T('Infinitivo'), 'Perfekt'], rows: [[T('fraco'), 'sagen', 'er hat gesagt'], [T('forte'), 'sehen', 'er hat gesehen'], [T('forte, com sein'), 'kommen', 'er ist gekommen'], [T('separável'), 'aufstehen', 'er ist aufgestanden'], [T('prefixo preso'), 'verstehen', 'er hat verstanden'], [T('em -ieren'), 'studieren', 'er hat studiert']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele veio» é:'), options: [T('Er ist gekommen.'), T('Er hat gekommen.'), T('Er ist gekommt.')], answer: 0, explanation: T('{kommen} indica deslocamento e usa {sein}; é forte, com particípio em {-en}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {sehen}: «Wir haben den Stern ___» («Vimos a estrela»).'), answer: 'gesehen', hint: T('Particípio de um verbo forte.'), explanation: T('{sehen}, {sah}, {gesehen}: o particípio fecha a frase.') },
    { kind: 'choose', prompt: T('Qual é o particípio de {verstehen}?'), options: [T('verstanden'), T('geverstanden'), T('vergestanden')], answer: 0, explanation: T('{ver-} é prefixo preso, e com ele não entra {ge-}.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao particípio.'), pairs: [{ a: 'ankommen', b: 'angekommen' }, { a: 'bekommen', b: 'bekommen' }, { a: 'besuchen', b: 'besucht' }, { a: 'aufstehen', b: 'aufgestanden' }], answer: [0, 1, 2, 3], explanation: T('Com {an} e {auf}, {-ge-} fica no meio; com {be-}, não aparece.') },
  ],
};
