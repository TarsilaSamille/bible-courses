import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('As conjunções'),
  subtitle: T('ma, perché, benché, se'),
  section: T('Números, conjunções e gerúndio'),
  bibleRef: ['JHN.3.16-17', 'JHN.11.25'],
  body: C(`Elas ligam palavras e frases. Algumas pedem {congiuntivo}.

## Ligar e opor

{e} «e», {o} «ou», {ma} «mas», {però} «porém», {quindi} e {dunque} «portanto». Antes de vogal igual, {e} costuma virar {ed}: {ed essi}.

## perché tem três usos

Pergunta: {perché piangi?} «por que choras?». Resposta: {perché ho paura} «porque tenho medo». E «para que», com {congiuntivo}: {perché il mondo sia salvato}.

## As que pedem congiuntivo

{benché} e {sebbene} «embora», {affinché} «para que», {prima che} «antes que», {a meno che} «a não ser que»: {benché sia tardi} «embora seja tarde».

## Tempo e causa com indicativo

{quando} «quando», {mentre} «enquanto», {dopo che} «depois que», {poiché} «já que», {anche se} «mesmo que, ainda que».

## Se

Condição real: {se vieni, ti vedo}. Condição imaginada: {se venissi, ti vedrei} «se viesses, eu te veria», com {congiuntivo} imperfeito e {condizionale}.`),
  vocab: [
    V('e', 'e', 'e'),
    V('ma', 'ma', 'mas'),
    V('però', 'però', 'porém'),
    V('dunque', 'dunque', 'portanto'),
    V('perché', 'perché', 'porque; por quê; para que'),
    V('benché', 'benché', 'embora'),
    V('poiché', 'poiché', 'já que, pois'),
    V('se', 'se', 'se'),
    V('salvare', 'salvare', 'salvar'),
    V('giudicare', 'giudicare', 'julgar'),
  ],
  rules: [
    { n: '1', text: T('{benché}, {affinché}, {prima che} + {congiuntivo}.') },
    { n: '2', text: T('{anche se} costuma ir com indicativo.') },
    { n: '3', text: T('{perché} + {congiuntivo} = «para que»; + indicativo = «porque».') },
  ],
  notes: [
    { label: T('O acento de perché'), text: T('{perché}, {poiché} e {né} levam acento agudo. {è} e {cioè} levam grave.') },
  ],
  examples: [
    { text: 'ma perché il mondo sia salvato per mezzo di lui', gloss: T('Mas para que o mundo seja salvo por ele') },
    { text: 'chi crede in me, anche se muore, vivrà', gloss: T('Quem crê em mim, ainda que morra, viverá.') },
    { text: 'Benché sia stanco, prega.', gloss: T('Embora esteja cansado, ora.') },
  ],
  tables: [
    { caption: T('Conjunção e modo'), head: [T('Conjunção'), T('Sentido'), T('Modo')], rows: [['benché', T('embora'), 'congiuntivo'], ['affinché', T('para que'), 'congiuntivo'], ['anche se', T('mesmo que'), T('indicativo')], ['poiché', T('já que'), T('indicativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {perché il mondo sia salvato}, {perché} é:'), options: [T('porque'), T('por quê?'), T('para que')], answer: 2, explanation: T('O {congiuntivo} {sia} mostra a finalidade.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Benché ___ tardi, prega» (essere).'), answer: 'sia', hint: T('{congiuntivo} presente.'), explanation: T('{benché} sempre pede {congiuntivo}.') },
    { kind: 'choose', prompt: T('«Se viesses, eu te veria» é:'), options: [T('Se vieni, ti vedo'), T('Se verresti, ti vedrei'), T('Se venissi, ti vedrei')], answer: 2, explanation: T('A condição imaginada usa {congiuntivo} imperfeito depois de {se}, nunca {condizionale}.') },
    { kind: 'match', prompt: T('Ligue a conjunção ao sentido.'), pairs: [{ a: 'ma', b: T('mas') }, { a: 'dunque', b: T('portanto') }, { a: 'prima che', b: T('antes que') }, { a: 'mentre', b: T('enquanto') }], answer: [0, 1, 2, 3], explanation: T('Das quatro, só {prima che} pede {congiuntivo}.') },
  ],
};
