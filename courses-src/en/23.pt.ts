import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Verbos com sua preposição'),
  subtitle: T('believe in, listen to, wait for'),
  section: T('As preposições'),
  bibleRef: ['JHN.14.1', 'JHN.3.36', 'PSA.27.14'],
  body: C(`Muitos verbos pedem uma preposição fixa. Ela nem sempre é a tradução da nossa, por isso se aprende junto com o verbo.

## Pares para guardar

{believe in God} «crer em Deus», {listen to me} «escute-me», {wait for him} «esperar por ele», {look at this} «olhar para isto», {look for} «procurar», {ask for bread} «pedir pão», {think about} «pensar em», {depend on} «depender de», {thank you for} «agradecer por», {belong to} «pertencer a».

## Sem preposição em inglês

{enter the house} «entrar na casa», {answer me} «responda-me», {obey God} «obedecer a Deus», {marry her} «casar-se com ela», {need help} «precisar de ajuda».

## A preposição na pergunta

Ela fica no fim: {What are you looking for?} «O que você está procurando?», {Who are you waiting for?} «Por quem você espera?».

## Depois da preposição

Se vem um verbo, ele fica em {-ing}: {thank you for coming} «obrigado por vir». Se vem um pronome, usa-se a forma de objeto: {wait for me}.

## Muda a preposição, muda o sentido

{look at} é olhar, {look for} é procurar, {look after} é cuidar.`),
  vocab: [
    V('believe in', 'believe in', 'crer em'),
    V('listen', 'listen', 'escutar'),
    V('wait', 'wait', 'esperar'),
    V('look at', 'look at', 'olhar para'),
    V('ask for', 'ask for', 'pedir'),
    V('think', 'think', 'pensar'),
    V('depend', 'depend', 'depender'),
    V('thank', 'thank', 'agradecer'),
    V('belong', 'belong', 'pertencer'),
    V('obey', 'obey', 'obedecer'),
    V('enter', 'enter', 'entrar em'),
  ],
  rules: [
    { n: '1', text: T('Aprenda o verbo com a preposição: {listen to}, {wait for}, {depend on}.') },
    { n: '2', text: T('{enter}, {answer}, {obey} e {marry} levam o objeto direto.') },
    { n: '3', text: T('Preposição + verbo em {-ing}.') },
  ],
  notes: [
    { label: T('Outras preposições na KJV'), text: T('A KJV diz {believe on} ao lado de {believe in}, e {wait on the LORD} «esperar no Senhor». Hoje, {wait on} costuma ser «servir à mesa», e «esperar» é {wait for}.') },
  ],
  examples: [
    { text: 'ye believe in God, believe also in me', gloss: T('Credes em Deus, crede também em mim.') },
    { text: 'He that believeth on the Son hath everlasting life', gloss: T('Quem crê no Filho tem a vida eterna.') },
    { text: 'Wait on the LORD: be of good courage', gloss: T('Espera no Senhor, tem bom ânimo.') },
    { text: 'She thanked him for helping her.', gloss: T('Ela lhe agradeceu por ajudá-la.') },
  ],
  tables: [
    { caption: T('Verbo e preposição'), head: [T('Inglês'), T('Sentido')], rows: [['listen to', T('escutar')], ['wait for', T('esperar')], ['depend on', T('depender de')], ['belong to', T('pertencer a')], [T('enter (sem preposição)'), T('entrar em')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Listen me.'), T('Listen at me to.'), T('Listen to me.')], answer: 2, explanation: T('{listen} pede {to} antes da pessoa.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «It depends ___ the weather» («Depende do tempo»).'), answer: 'on', hint: T('Duas letras; não é a tradução de «de».'), explanation: T('A preposição fixa de {depend} é {on}.') },
    { kind: 'choose', prompt: T('{I am looking for my son} quer dizer que eu:'), options: [T('estou olhando para meu filho'), T('estou cuidando do meu filho'), T('estou procurando meu filho')], answer: 2, explanation: T('{look for} é procurar; olhar é {look at}, e cuidar é {look after}.') },
    { kind: 'match', prompt: T('Ligue o verbo à preposição.'), pairs: [{ a: 'believe', b: 'in God' }, { a: 'belong', b: 'to the teacher' }, { a: 'wait', b: 'for the bus' }, { a: 'depend', b: 'on your help' }], answer: [0, 1, 2, 3], explanation: T('São pares fixos: {believe in}, {belong to}, {wait for}, {depend on}.') },
  ],
};
