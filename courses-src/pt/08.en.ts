import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('The imperative'),
  subtitle: T('pede, peça, pedi; não temas'),
  section: T('The moods of the verb'),
  bibleRef: ['MAT.7.7', 'MRK.4.39', 'JHN.21.16', 'LUK.1.30'],
  body: C(`The imperative gives an order or advice, or makes a request. The form depends on who is listening.

## tu and vós

Take the {-s} off the present. {tu amas}, {ama!} "love!"; {tu recebes}, {recebe!} "receive!". {vós amais}, {amai!}; {vós recebeis}, {recebei!}; {vós pedis}, {pedi!} "ask!". This is how the Almeida Bible speaks: {buscai} "seek", {batei} "knock", to several people.

## você and vocês

Use the present subjunctive: {ame!}, {amem!}; {receba!}, {recebam!}; {peça!}, {peçam!}. For "we" too: {oremos!} "let us pray".

## The irregular ones

{ser}: {sê}, {sede}. {ir}: {vai}, {ide}. {vir}: {vem}, {vinde}. {ter}: {tem}, {tende}. {fazer} and {dizer} have {faze} or {faz}, {dize} or {diz}.

## Forbidding

With {não}, every person uses the subjunctive: {não temas} "do not fear" for {tu}, {não temais} for {vós}, {não tema} for {você}.

## In Brazil today

To a group one says {falem} "speak", not {falai}. In conversation many say {fala!} even to someone they call {você}. In careful writing, {você} takes {fale}.`),
  vocab: [
    V('buscai', 'buscar', 'seek (to several)'),
    V('batei', 'bater', 'knock (to several)'),
    V('encontrar', 'encontrar', 'to find'),
    V('temer', 'temer', 'to fear'),
    V('cala-te', 'calar', 'be silent'),
    V('aquieta-te', 'aquietar', 'be still'),
    V('apascenta', 'apascentar', 'feed, tend'),
    V('ovelhas', 'ovelha', 'sheep (plural)'),
    V('vinde', 'vir', 'come (to several)'),
    V('ide', 'ir', 'go (to several)'),
  ],
  rules: [
    { n: '1', text: T('{tu} and {vós}: the present without {-s}.') },
    { n: '2', text: T('{você}, {vocês} and {nós}: subjunctive.') },
    { n: '3', text: T('After {não}, the subjunctive for everyone.') },
  ],
  notes: [
    { label: T('Pedi'), text: T('In Matthew 7:7, {Pedi} is a command to {vós}: "ask". The same form is also "I asked". The context and the neighbours {buscai} and {batei} show that it is a command.') },
  ],
  examples: [
    { text: 'buscai e encontrareis', gloss: T('Seek and you will find.') },
    { text: 'Cala-te, aquieta-te.', gloss: T('Be silent, be still.') },
    { text: 'Apascenta as minhas ovelhas.', gloss: T('Tend my sheep.') },
    { text: 'Maria, não temas', gloss: T('Mary, do not be afraid.') },
  ],
  tables: [
    { caption: T('Commanding and forbidding with falar'), head: [T('To whom'), T('Command'), T('Prohibition')], rows: [['tu', 'fala', 'não fales'], ['você', 'fale', 'não fale'], ['nós', 'falemos', 'não falemos'], ['vós', 'falai', 'não faleis'], ['vocês', 'falem', 'não falem']] },
  ],
  exercise: { kind: 'choose', prompt: T('How do you tell a group to speak in Brazil today?'), options: [T('falai'), T('fala'), T('falem')], answer: 2, explanation: T('{falem} is the {vocês} form. {falai} belongs to {vós}, alive in the Bible.') },
  exercises: [
    { kind: 'fill', prompt: T('Say it to several people, with {vós}: "___ os vossos inimigos" (amar: "love your enemies").'), answer: 'amai', hint: T('It is the present without the {-s}.'), explanation: T('Take the {-s} off {amais}.') },
    { kind: 'choose', prompt: T('Which is the prohibition for {vós}?'), options: [T('não temeis'), T('não temei'), T('não temais')], answer: 2, explanation: T('With {não} the subjunctive is used: {temais}. {temeis} is the present that states a fact.') },
    { kind: 'match', prompt: T('Match the old form with the {vocês} form.'), pairs: [{ a: 'vinde', b: 'venham' }, { a: 'ide', b: 'vão' }, { a: 'pedi', b: 'peçam' }, { a: 'buscai', b: 'busquem' }], answer: [0, 1, 2, 3], explanation: T('On the left is {vós}, on the right {vocês}, for the same group.') },
  ],
};
