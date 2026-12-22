import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('A negação'),
  subtitle: T('non, mai, più, ancora, neanche'),
  section: T('O advérbio'),
  bibleRef: ['JHN.11.26', 'MRK.4.40', 'REV.21.4'],
  body: C(`{non} vem antes do verbo e dos pronomes que o acompanham: {non lo so} «não sei».

## non e uma segunda palavra

{non … mai} «nunca», {non … più} «não mais», {non … ancora} «ainda não», {non … niente} «nada», {non … nessuno} «ninguém»: {non parlo mai}, {non parlo più}.

## No tempo composto

{mai}, {più} e {ancora} ficam no meio: {non ho mai visto}. {nessuno} e {niente}, no fim: {non ho visto nessuno}.

## Quando a palavra negativa abre a frase

Cai o {non}: {nessuno viene}, {mai ho visto questo}.

## Nem

{né … né} «nem … nem»: {né oro né argento}. {neanche}, {nemmeno} e {neppure} são «nem mesmo, também não»: {neanch’io} «eu também não». Com o verbo depois, dispensam o {non}: {neanch’io voglio}.

## No

{no} é a resposta. {non} acompanha o verbo.`),
  vocab: [
    V('non', 'non', 'não (com verbo)'),
    V('no', 'no', 'não (resposta)'),
    V('mai', 'mai', 'nunca'),
    V('né', 'né', 'nem'),
    V('neanche', 'neanche', 'nem, também não'),
    V('morire', 'morire', 'morrer'),
    V('fede', 'fede', 'fé'),
    V('dolore', 'dolore', 'dor'),
    V('argento', 'argento', 'prata'),
  ],
  rules: [
    { n: '1', text: T('{non} + pronome + verbo: {non lo so}.') },
    { n: '2', text: T('{non} + verbo + {mai}, {più}, {ancora}.') },
    { n: '3', text: T('Palavra negativa antes do verbo: sem {non}.') },
  ],
  notes: [
    { label: T('Mai sem non'), text: T('Em pergunta, {mai} sozinho é «alguma vez»: {sei mai stato a Roma?} «já estiveste em Roma?».') },
  ],
  examples: [
    { text: 'e chiunque vive e crede in me, non morirà mai', gloss: T('E todo o que vive e crê em mim nunca morrerá.') },
    { text: 'Non avete ancora fede?', gloss: T('Ainda não tendes fé?') },
    { text: 'e non ci sarà più la morte', gloss: T('E não haverá mais morte.') },
  ],
  tables: [
    { caption: T('Pares de negação'), head: [T('Par'), T('Sentido'), T('Exemplo')], rows: [['non … mai', T('nunca'), 'non dormo mai'], ['non … più', T('não mais'), 'non dormo più'], ['non … ancora', T('ainda não'), 'non dormo ancora'], ['non … nessuno', T('ninguém'), 'non vedo nessuno']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Não falo mais» é:'), options: [T('Non parlo più'), T('Non parlo mai'), T('Non parlo ancora')], answer: 0, explanation: T('{più} encerra o que antes acontecia. {mai} é «nunca».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Non ho ___ visto Roma» («nunca vi Roma»).'), answer: 'mai', hint: T('Entre o auxiliar e o particípio.'), explanation: T('{non … mai} é «nunca», e {mai} fica no meio do tempo composto.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('Neanch’io voglio'), T('Neanch’io non voglio'), T('Non neanch’io voglio')], answer: 0, explanation: T('Antes do verbo, {neanche} já nega sozinho.') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: 'non dorme mai', b: T('nunca dorme') }, { a: 'non dorme più', b: T('não dorme mais') }, { a: 'non dorme ancora', b: T('ainda não dorme') }], answer: [0, 1, 2], explanation: T('Só a segunda palavra muda, e com ela o sentido.') },
  ],
};
