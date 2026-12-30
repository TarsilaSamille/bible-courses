import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('As formas do verbo'),
  subtitle: T('speak, speaks, spoke, spoken, speaking'),
  section: T('O verbo'),
  bibleRef: ['JHN.10.11', 'PSA.23.5', 'JHN.7.46'],
  body: C(`Quase todo verbo inglês tem até cinco formas. Com elas e os auxiliares se montam todos os tempos.

## As cinco

Base: {speak}. Com {-s}: {speaks}. Passado: {spoke}. Particípio, que vai com {have} e na passiva: {spoken}. Forma em {-ing}: {speaking}. Nos regulares, passado e particípio são iguais: {called}, {called}. {be} é o que tem mais formas.

## Famílias de irregulares

Três vogais diferentes: {sing}, {sang}, {sung} «cantar»; {begin}, {began}, {begun} «começar».

Passado e particípio iguais: {bring}, {brought}, {brought} «trazer»; {keep}, {kept}, {kept} «guardar»; {find}, {found}, {found} «achar».

As três iguais: {put}, {put}, {put} «pôr»; {let}, {let}, {let} «deixar».

Particípio igual à base: {come}, {came}, {come}; {run}, {ran}, {run} «correr».

Particípio em {-en} ou {-n}: {give}, {gave}, {given}; {know}, {knew}, {known}.

## Escrever -ing

O {e} mudo cai: {make}, {making}. {see} e {be} guardam o {e}: {seeing}, {being}. Se o verbo termina em uma vogal + uma consoante, com a força no fim, a consoante dobra: {run}, {running}. {ie} vira {y}: {lie}, {lying}.`),
  vocab: [
    V('speak', 'speak', 'falar'),
    V('sing', 'sing', 'cantar'),
    V('begin', 'begin', 'começar'),
    V('bring', 'bring', 'trazer'),
    V('keep', 'keep', 'guardar'),
    V('find', 'find', 'achar, encontrar'),
    V('put', 'put', 'pôr'),
    V('let', 'let', 'deixar'),
    V('run', 'run', 'correr'),
    V('lie', 'lie', 'deitar-se, jazer'),
  ],
  rules: [
    { n: '1', text: T('O passado vai sozinho: {he spoke}. Particípio pede auxiliar: {he has spoken}.') },
    { n: '2', text: T('Aprenda o irregular em três formas: {sing}, {sang}, {sung}.') },
    { n: '3', text: T('{-ing}: cai o {e} mudo; dobra a consoante em {running}.') },
  ],
  notes: [
    { label: T('Formas antigas de verbos'), text: T('Na KJV, {-est} acompanha {thou} e {-eth} acompanha {he}, {she}, {it}, com qualquer verbo comum: {thou preparest}, {he giveth}. {spake} é {spoke}, {bare} é {bore} «deu à luz, carregou», e {gat} é {got}.') },
  ],
  examples: [
    { text: 'the good shepherd giveth his life for the sheep', gloss: T('O bom pastor dá a sua vida pelas ovelhas.') },
    { text: 'Thou preparest a table before me', gloss: T('Preparas uma mesa diante de mim.') },
    { text: 'Never man spake like this man', gloss: T('Nunca homem algum falou como este homem.') },
    { text: 'They have begun to sing.', gloss: T('Eles começaram a cantar.') },
  ],
  tables: [
    { caption: T('Irregulares por família'), head: ['Base', T('Passado'), T('Particípio'), '-ing'], rows: [['sing', 'sang', 'sung', 'singing'], ['bring', 'brought', 'brought', 'bringing'], ['put', 'put', 'put', 'putting'], ['run', 'ran', 'run', 'running'], ['write', 'wrote', 'written', 'writing']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('She has sung.'), T('She has sang.'), T('She sung yesterday.')], answer: 0, explanation: T('Com {has} vai o particípio {sung}; sozinho, no passado, vai {sang}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva a forma em -ing de {make}: ___'), answer: 'making', hint: T('A última letra não se pronuncia.'), explanation: T('O {e} mudo cai antes de {-ing}.') },
    { kind: 'choose', prompt: T('Qual verbo tem as três formas iguais?'), options: [T('put'), T('run'), T('keep')], answer: 0, explanation: T('{put}, {put}, {put}. Já {run} faz {ran} no passado, e {keep} faz {kept}.') },
    { kind: 'match', prompt: T('Ligue o passado ao particípio.'), pairs: [{ a: 'began', b: 'begun' }, { a: 'came', b: 'come' }, { a: 'brought', b: 'brought' }, { a: 'knew', b: 'known' }], answer: [0, 1, 2, 3], explanation: T('Em {come} o particípio volta à base; em {bring} ele é igual ao passado.') },
  ],
};
