import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('O subjuntivo'),
  subtitle: T('que ton règne vienne; il faut que je fasse'),
  section: T('Os verbos'),
  bibleRef: ['MAT.6.10', 'JHN.10.10', 'JHN.9.4', 'JHN.15.11'],
  body: C(`O subjuntivo apresenta a ação como desejada, necessária ou incerta. Vem quase sempre depois de {que}.

## A forma

Pega-se a forma de {ils} no presente, tira-se {-ent} e põe-se {-e}, {-es}, {-e}, {-ions}, {-iez}, {-ent}: {ils finissent}, {que je finisse}. Em {parler}, o singular fica igual ao presente: {que je parle}.

{venir} tem duas raízes: {que je vienne}, {que nous venions}.

## Irregulares

{être}: {qu’il soit}. {avoir}: {qu’il ait}. {aller}: {qu’il aille}. {faire}: {qu’il fasse}. {pouvoir}: {qu’il puisse}. {savoir}: {qu’il sache}.

## Quando se usa

Necessidade: {il faut que} «é preciso que». Vontade: {je veux que}. Finalidade: {afin que}, {pour que} «para que». Também {avant que} «antes que» e {bien que} «embora».

Sozinho com {que}, exprime um desejo: {que ton règne vienne} «venha o teu reino».

## Quando não se usa

{je crois que} e {j’espère que} afirmativos levam indicativo: {j’espère qu’il viendra} «espero que ele venha». Em português, «espero que» pede subjuntivo.`),
  vocab: [
    V('il faut', 'falloir', 'é preciso'),
    V('afin que', 'afin que', 'para que, a fim de que'),
    V('pour que', 'pour que', 'para que'),
    V('avant que', 'avant que', 'antes que'),
    V('bien que', 'bien que', 'embora'),
    V('volonté', 'volonté', 'vontade'),
    V('joie', 'joie', 'alegria'),
    V('abondance', 'abondance', 'abundância'),
    V('sauver', 'sauver', 'salvar'),
    V('parfait', 'parfait', 'perfeito'),
  ],
  rules: [
    { n: '1', text: T('Forma de {ils} sem {-ent} + {-e}, {-es}, {-e}, {-ions}, {-iez}, {-ent}.') },
    { n: '2', text: T('{il faut que}, {vouloir que}, {afin que}, {avant que}, {bien que} + subjuntivo.') },
    { n: '3', text: T('{je crois que} e {j’espère que} + indicativo.') },
  ],
  notes: [
    { label: T('Formas que só se leem'), text: T('João 1.7 diz {afin que tous crussent par lui} «para que todos cressem por meio dele». {crussent} é o imperfeito do subjuntivo de {croire}, que a fala de hoje trocou por {croient}.') },
  ],
  examples: [
    { text: 'que ton règne vienne', gloss: T('Venha o teu reino.') },
    { text: 'afin que les brebis aient la vie', gloss: T('Para que as ovelhas tenham a vida.') },
    { text: 'Il faut que je fasse … les œuvres de celui qui m’a envoyé', gloss: T('É preciso que eu faça … as obras daquele que me enviou.') },
    { text: 'afin que ma joie soit en vous', gloss: T('Para que a minha alegria esteja em vós.') },
  ],
  tables: [
    { caption: T('Subjuntivo presente'), head: [T('Pessoa'), 'finir', 'être', 'avoir', 'faire'], rows: [['que je, que j’', 'finisse', 'sois', 'aie', 'fasse'], ['que tu', 'finisses', 'sois', 'aies', 'fasses'], ['qu’il, qu’elle', 'finisse', 'soit', 'ait', 'fasse'], ['que nous', 'finissions', 'soyons', 'ayons', 'fassions'], ['que vous', 'finissiez', 'soyez', 'ayez', 'fassiez'], ['qu’ils, qu’elles', 'finissent', 'soient', 'aient', 'fassent']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Il faut qu’il ___» («é preciso que ele venha»).'), options: [T('vienne'), T('vient'), T('viendra')], answer: 0, explanation: T('{il faut que} exprime necessidade e pede subjuntivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Que ta volonté ___ faite» (être, subjuntivo).'), answer: 'soit', hint: T('Terceira pessoa do singular.'), explanation: T('{que} + subjuntivo exprime um desejo ou um pedido.') },
    { kind: 'choose', prompt: T('Qual destas expressões leva indicativo?'), options: [T('je crois que'), T('il faut que'), T('afin que')], answer: 0, explanation: T('Quem diz {je crois que} apresenta o fato como verdadeiro para si. As outras falam de necessidade e finalidade.') },
    { kind: 'match', prompt: T('Ligue o subjuntivo ao infinitivo.'), pairs: [{ a: 'soit', b: 'être' }, { a: 'ait', b: 'avoir' }, { a: 'fasse', b: 'faire' }, { a: 'puisse', b: 'pouvoir' }], answer: [0, 1, 2, 3], explanation: T('São raízes próprias do subjuntivo, que não saem da forma de {ils}.') },
  ],
};
