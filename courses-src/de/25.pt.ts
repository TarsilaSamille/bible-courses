import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('O Präteritum, o passado da narração'),
  subtitle: T('er kam, er sagte, es ward Licht'),
  section: T('Os verbos'),
  bibleRef: ['LUK.15.20', 'JHN.1.14', 'GEN.1.3'],
  body: C(`Nas histórias escritas, o passado comum é o {Präteritum}, de uma só palavra. É o tempo de quase toda narrativa bíblica.

## As terminações

Os fracos juntam {-te}: {ich sagte}, {du sagtest}, {er sagte}, {wir sagten}, {ihr sagtet}, {sie sagten}. Os fortes usam a segunda forma: {ich kam}, {du kamst}, {er kam}, {wir kamen}, {ihr kamt}, {sie kamen}. Nos dois grupos, {ich} e {er} são iguais.

## Na fala também

Alguns verbos preferem este passado até na conversa: {ich war} «eu era, eu estava», {ich hatte} «eu tinha», {ich konnte} «eu podia», {ich musste} «eu tinha de».

## Um passado para dois nossos

{Er kam} pode ser «ele veio» ou «ele vinha». O contexto decide.

## ward

A Bíblia de 1912 usa {ward} no singular, onde hoje se diz {wurde}, passado de {werden}: {es ward Licht} «houve luz, fez-se luz».

## als e wenn

Para um momento ou período único no passado, «quando» é {als}: {Als er kam, schlief ich} «quando ele veio, eu dormia». Para o que se repetia, {wenn}.`),
  vocab: [
    V('war', 'sein', 'era, estava'),
    V('hatte', 'haben', 'tinha'),
    V('wurde', 'werden', 'tornou-se'),
    V('ward', 'werden', 'tornou-se (forma antiga)'),
    V('konnte', 'können', 'podia, pôde'),
    V('als', 'als', 'quando (uma vez, no passado)'),
    V('wenn', 'wenn', 'quando; se'),
    V('das Fleisch', 'Fleisch', 'carne'),
    V('küssen', 'küssen', 'beijar'),
    V('sich aufmachen', 'aufmachen', 'pôr-se a caminho'),
  ],
  rules: [
    { n: '1', text: T('Fraco: raiz + {-te}: {er sagte}. Forte: vogal nova, sem terminação: {er kam}.') },
    { n: '2', text: T('{ich} e {er} têm a mesma forma no passado.') },
    { n: '3', text: T('{als} para uma vez no passado; {wenn} para o que se repete.') },
  ],
  notes: [
    { label: T('da em vez de als'), text: T('Na Bíblia de 1912, «quando» aparece muitas vezes como {da}: {da Jesus kam} «quando Jesus veio» (João 20:24). No começo de uma oração principal, {da} é «então».') },
  ],
  examples: [
    { text: 'Und er machte sich auf und kam zu seinem Vater.', gloss: T('E ele se pôs a caminho e veio a seu pai.') },
    { text: 'Und das Wort ward Fleisch und wohnte unter uns', gloss: T('E a Palavra se fez carne e habitou entre nós.') },
    { text: 'Und Gott sprach: Es werde Licht! und es ward Licht.', gloss: T('E Deus disse: Haja luz! E houve luz.') },
    { text: 'Als ich jung war, wohnte ich hier.', gloss: T('Quando eu era jovem, morava aqui.') },
  ],
  tables: [
    { caption: T('O Präteritum'), head: [T('Pessoa'), 'sagen', 'kommen', 'sein', 'haben', 'werden'], rows: [['ich', 'sagte', 'kam', 'war', 'hatte', 'wurde'], ['du', 'sagtest', 'kamst', 'warst', 'hattest', 'wurdest'], ['er, sie, es', 'sagte', 'kam', 'war', 'hatte', 'wurde'], ['wir', 'sagten', 'kamen', 'waren', 'hatten', 'wurden'], ['ihr', 'sagtet', 'kamt', 'wart', 'hattet', 'wurdet'], ['sie, Sie', 'sagten', 'kamen', 'waren', 'hatten', 'wurden']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o passado certo de {kommen}?'), options: [T('er kamt'), T('er kam'), T('er kommte')], answer: 1, explanation: T('Verbo forte: com {er} não há terminação no passado.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {sagen} no Präteritum: «Er ___ nichts» («Ele não disse nada»).'), answer: 'sagte', hint: T('Verbo fraco.'), explanation: T('Aos fracos junta-se {-te}, e a vogal fica.') },
    { kind: 'choose', prompt: T('Que forma de hoje corresponde a {ward} em {es ward Licht}?'), options: [T('war'), T('wurde'), T('wird')], answer: 1, explanation: T('{ward} é passado de {werden}. {war} parece com ele, mas vem de {sein}.') },
    { kind: 'match', prompt: T('Ligue o presente ao passado.'), pairs: [{ a: 'er ist', b: 'er war' }, { a: 'er hat', b: 'er hatte' }, { a: 'er wird', b: 'er wurde' }, { a: 'er kann', b: 'er konnte' }], answer: [0, 1, 2, 3], explanation: T('São quatro verbos muito frequentes, usados neste passado também na conversa.') },
  ],
};
