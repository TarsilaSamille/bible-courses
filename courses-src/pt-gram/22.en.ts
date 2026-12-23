import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Punctuation'),
  subtitle: T('Pai, pequei. Disse: Cala-te.'),
  section: T('The sentence'),
  bibleRef: ['LUK.15.21', 'JHN.14.6', 'MRK.4.39'],
  body: C(`Punctuation shows how the sentence is put together. The comma does not simply mark a pause for breath: it separates parts.

## Where the comma does not go

The subject is not separated from the verb, nor the verb from its object. {Os discípulos seguiram Jesus} "The disciples followed Jesus" has no comma.

## Where it goes

It sets off the vocative, {Pai, pequei} "Father, I have sinned"; it sets off the apposition, {Davi, o rei, cantou} "David, the king, sang"; it separates items in a list, {fé, esperança e amor} "faith, hope and love"; it marks a long adverbial placed first, {naquele dia de festa, ele voltou} "on that feast day he came back"; and it comes before {mas} "but".

## The other marks

The semicolon separates larger parts: {Eu sou a porta; quem entra vive} "I am the door; whoever enters lives". The colon announces speech, a list or an explanation. Quotation marks or a dash mark speech. In the Almeida Bible, speech simply follows a colon, with a capital: {Disse-lhe Jesus: Vem} "Jesus said to him: Come".`),
  vocab: [
    V('pontuação', 'pontuação', 'punctuation'),
    V('ponto', 'ponto', 'full stop'),
    V('aspas', 'aspas', 'quotation marks'),
    V('travessão', 'travessão', 'dash'),
    V('pausa', 'pausa', 'pause'),
    V('céu', 'céu', 'heaven, sky'),
    V('cala-te', 'calar', 'be silent'),
    V('aquieta-te', 'aquietar', 'be still'),
  ],
  rules: [
    { n: '1', text: T('Do not put a comma between subject and verb or between verb and object.') },
    { n: '2', text: T('The vocative and the explanatory apposition are set off by commas.') },
    { n: '3', text: T('The colon announces what follows: speech, a list or an explanation.') },
  ],
  notes: [
    { label: T('The comma changes the meaning'), text: T('In {Pedro, chama João} "Peter, call John", I am speaking to Peter and giving an order: {Pedro} is a vocative. In {Pedro chama João} "Peter calls John", I am speaking about Peter: he is the subject.') },
  ],
  examples: [
    { text: 'Pai, pequei contra o céu e perante ti', gloss: T('Father, I have sinned against heaven and before you. The comma sets off the vocative "Pai".') },
    { text: 'Eu sou o caminho, e a verdade, e a vida', gloss: T('I am the way, and the truth, and the life. The comma before each "e" goes with the repetition and gives weight to each noun.') },
    { text: 'disse ao mar: Cala-te, aquieta-te', gloss: T('He said to the sea: Be silent, be still. The colon announces the speech; the comma separates two commands.') },
  ],
  tables: [
    { caption: T('Uses of the comma'), head: [T('Use'), T('Example')], rows: [[T('vocative'), 'Maria, não temas.'], [T('apposition'), 'João, o profeta, veio.'], [T('list'), 'Viu a luz, o céu e a terra.'], [T('adverbial placed first'), 'No fim da longa noite, veio a luz.'], [T('contrast'), 'Chamou, mas ninguém ouviu.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Someone is speaking to Mary and asks her not to fear. Which punctuation is right?'), options: [T('Maria não temas.'), T('Maria, não temas.'), T('Maria não, temas.')], answer: 1, explanation: T('{Maria} is a vocative and is set off by a comma.') },
  exercises: [
    { kind: 'fill', prompt: T('The mark that sets off {Pai} in {Pai, pequei} is called, in Portuguese, ___.'), answer: 'vírgula', hint: T('A feminine word stressed on the third syllable from the end, with an accent.'), explanation: T('It is the mark that separates the vocative from the rest of the sentence.') },
    { kind: 'choose', prompt: T('In which sentence is the comma wrong?'), options: [T('Pedro, o pescador, seguiu Jesus.'), T('Os discípulos, seguiram Jesus.'), T('Ele chamou, mas ninguém veio.')], answer: 1, explanation: T('It separates the subject from the verb. In the others it sets off an apposition and marks a contrast.') },
    { kind: 'match', prompt: T('Why is there a comma?'), pairs: [{ a: 'Pedro, vem!', b: T('vocative') }, { a: 'Paulo, o apóstolo, escreveu.', b: T('apposition') }, { a: 'Trouxe pão, água e sal.', b: T('list') }, { a: 'No fim daquele longo dia, ele voltou.', b: T('adverbial placed first') }], answer: [0, 1, 2, 3], explanation: T('Ask whether the part calls, explains, adds or gives the circumstance.') },
  ],
};
