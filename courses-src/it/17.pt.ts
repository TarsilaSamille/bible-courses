import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('O substantivo: casos especiais'),
  subtitle: T('il poeta, la mano, il re'),
  section: T('A frase e o nome'),
  bibleRef: ['MAT.6.13', 'LUK.1.32'],
  body: C(`A regra {-o} masculino e {-a} feminino tem três grupos que fogem dela.

## Masculinos em -a

Vêm quase todos do grego: {il problema}, {il tema}, {il profeta} «o profeta», {il poeta}. O plural é em {-i}: {i problemi}, {i profeti}.

## Femininos em -o

São poucos: {la mano} «a mão», plural {le mani}. E formas curtas como {la foto} e {la radio}, que não mudam: {le foto}.

## Nomes em -ista

Servem aos dois gêneros: {il pianista}, {la pianista}. No plural se separam: {i pianisti}, {le pianiste}.

## O feminino das pessoas

{-o} vira {-a}: {il figlio}, {la figlia}. {-tore} vira {-trice}: {il pittore}, {la pittrice}. Alguns levam {-essa}: {il profeta}, {la profetessa}.

## Finais que ajudam

{-zione} e {-tà} são sempre femininos: {la benedizione} «a bênção», {la verità}. {-ore} costuma ser masculino: {il Signore} «o Senhor», {l’amore}.`),
  vocab: [
    V('profeta', 'profeta', 'profeta'),
    V('mano', 'mano', 'mão'),
    V('problema', 'problema', 'problema'),
    V('tentazione', 'tentazione', 'tentação'),
    V('benedizione', 'benedizione', 'bênção'),
    V('signore', 'signore', 'senhor'),
    V('figlia', 'figlia', 'filha'),
    V('re', 're', 'rei'),
    V('trono', 'trono', 'trono'),
    V('potenza', 'potenza', 'poder'),
  ],
  rules: [
    { n: '1', text: T('Masculinos em {-a} fazem plural em {-i}.') },
    { n: '2', text: T('{-zione} e {-tà}: femininos.') },
    { n: '3', text: T('{la mano}, {le mani}: feminino em {-o}.') },
  ],
  notes: [
    { label: T('Gênero que não bate'), text: T('Alguns mudam em relação ao português: {il latte} «o leite» é igual, mas {il fiore} «a flor», {il colore} e {il dolore} são masculinos; {la domenica} «o domingo» é feminino.') },
  ],
  examples: [
    { text: 'e non ci esporre alla tentazione', gloss: T('E não nos exponhas à tentação.') },
    { text: 'il Signore Dio gli darà il trono di Davide', gloss: T('O Senhor Deus lhe dará o trono de Davi.') },
    { text: 'Le mani del profeta sono grandi.', gloss: T('As mãos do profeta são grandes.') },
  ],
  tables: [
    { caption: T('O final e o gênero'), head: [T('Final'), T('Gênero'), T('Exemplo')], rows: [['-zione', T('feminino'), 'la tentazione'], ['-tà', T('feminino'), 'la verità'], ['-ore', T('quase sempre masculino'), 'il dolore'], [T('-ma (grego)'), T('masculino'), 'il problema']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {il profeta}?'), options: [T('le profete'), T('i profeta'), T('i profeti')], answer: 2, explanation: T('É masculino, apesar do {-a}, e faz plural em {-i}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo: «___ mano» («a mão»).'), answer: 'la', hint: T('Termina em -o, mas não é masculino.'), explanation: T('{mano} é feminino: {la mano}, {le mani}.') },
    { kind: 'choose', prompt: T('Qual destes é feminino?'), options: [T('problema'), T('dolore'), T('benedizione')], answer: 2, explanation: T('Todo nome em {-zione} é feminino.') },
    { kind: 'match', prompt: T('Ligue o masculino ao feminino.'), pairs: [{ a: 'il figlio', b: 'la figlia' }, { a: 'il pittore', b: 'la pittrice' }, { a: 'il profeta', b: 'la profetessa' }, { a: 'il pianista', b: 'la pianista' }], answer: [0, 1, 2, 3], explanation: T('O artigo é a pista mais segura do gênero.') },
  ],
};
