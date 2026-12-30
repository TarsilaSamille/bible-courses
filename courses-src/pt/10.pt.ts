import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O pronome antes e depois do verbo'),
  subtitle: T('me viu, viu-me, para vê-lo'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.1.11', 'JHN.14.6', 'JHN.14.2', 'LUK.15.20', 'LUK.15.22'],
  body: C(`Os pronomes pequenos acompanham o verbo: {me}, {te}, {se}, {o}, {a}, {lhe}, {nos}, {vos}, {os}, {as}, {lhes}.

## o ou lhe

{o} e {a} são quem recebe a ação direta: {viu-o} «viu ele». {lhe} é «a ele, a ela»: {disse-lhe} «disse a ele». {me}, {te}, {nos}, {vos} servem para os dois usos.

## Depois do verbo

Na escrita formal, o pronome não abre a frase: {Disse-lhe Jesus}. O hífen o prende ao verbo.

## Antes do verbo

{não}, {nunca}, {que}, {quem}, {quando} e {se} puxam o pronome para antes: {não o receberam}, {quem me segue}. No Brasil, o pronome antes é o mais natural mesmo sem essas palavras, e a fala até começa com ele: {Me dá um pão}.

## lo e no

Depois de {-r}, {-s} e {-z}, essa letra cai e {o} vira {lo}: {amar} + {o} dá {amá-lo}. Depois de som nasal, vira {no}: {levaram-no}.

## Dois pronomes juntos

A Bíblia antiga funde dois: {vo-lo} é {vos} + {o}, «isso a vocês»; {lho} é {lhe} + {o}, «isso a ele».`),
  vocab: [
    V('o', 'o', 'ele, isso, como objeto do verbo'),
    V('lhes', 'lhe', 'a eles, a elas'),
    V('comigo', 'comigo', 'em minha companhia'),
    V('contigo', 'contigo', 'em tua companhia'),
    V('consigo', 'consigo', 'em sua própria companhia'),
    V('conosco', 'conosco', 'em nossa companhia'),
    V('beijou', 'beijar', 'tocou com os lábios'),
    V('ninguém', 'ninguém', 'nenhuma pessoa'),
    V('nunca', 'nunca', 'em tempo nenhum'),
    V('levar', 'levar', 'conduzir para lá'),
  ],
  rules: [
    { n: '1', text: T('{o}, {a} para o objeto direto; {lhe} para «a ele, a ela».') },
    { n: '2', text: T('Na escrita formal, a frase não começa com pronome pequeno.') },
    { n: '3', text: T('Palavra negativa, {que}, {quem}, {quando}, {se}: pronome antes.') },
  ],
  notes: [
    { label: T('Vesti-lho'), text: T('Em Lucas 15.22, o pai diz {vesti-lho}: {vesti} é ordem a {vós}, e {lho} é «a ele» + «isso». Em português atual: {vistam nele}.') },
  ],
  examples: [
    { text: 'os seus não o receberam', gloss: T('O seu povo não acolheu a ele.') },
    { text: 'Disse-lhe Jesus: Eu sou o caminho', gloss: T('Jesus falou a ele: Sou eu o caminho.') },
    { text: 'eu vo-lo teria dito', gloss: T('Eu teria dito isso a vocês.') },
    { text: 'e, correndo, lançou-se-lhe ao pescoço, e o beijou', gloss: T('Correu, abraçou-o pelo pescoço e deu-lhe um beijo.') },
  ],
  tables: [
    { caption: T('Os pronomes pequenos'), head: [T('Pessoa'), T('Objeto direto'), T('«A alguém»'), T('Com «com»')], rows: [['eu', 'me', 'me', 'comigo'], ['tu', 'te', 'te', 'contigo'], ['ele, ela', 'o, a', 'lhe', 'com ele, com ela'], ['nós', 'nos', 'nos', 'conosco'], ['vós', 'vos', 'vos', 'convosco'], ['eles, elas', 'os, as', 'lhes', 'com eles, com elas']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase segue a escrita formal?'), options: [T('Ele não viu-o.'), T('Ele não o viu.'), T('O viu ele não.')], answer: 1, explanation: T('{não} puxa o pronome para antes do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Troque {a Pedro} por um pronome: «Jesus disse a Pedro» fica «Jesus ___ disse».'), answer: 'lhe', hint: T('É «a ele».'), explanation: T('{a Pedro} responde a «a quem?», e por isso é {lhe}.') },
    { kind: 'choose', prompt: T('{amar} + {o} dá:'), options: [T('amar-o'), T('amá-lo'), T('amá-no')], answer: 1, explanation: T('O {-r} cai e {o} vira {lo}. O acento guarda a força da vogal.') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido.'), pairs: [{ a: 'conosco', b: T('em nossa companhia') }, { a: 'lhes', b: T('a eles') }, { a: 'vo-lo', b: T('isso a vocês') }, { a: 'lho', b: T('isso a ele') }], answer: [0, 1, 2, 3], explanation: T('Os dois últimos juntam dois pronomes numa palavra.') },
  ],
};
