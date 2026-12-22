import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('The noun: special cases'),
  subtitle: T('il poeta, la mano, il re'),
  section: T('Sentence and noun'),
  bibleRef: ['MAT.6.13', 'LUK.1.32'],
  body: C(`The rule {-o} masculine and {-a} feminine has three groups that escape it.

## Masculine nouns in -a

Nearly all come from Greek: {il problema}, {il tema}, {il profeta} "the prophet", {il poeta}. The plural is in {-i}: {i problemi}, {i profeti}.

## Feminine nouns in -o

They are few: {la mano} "the hand", plural {le mani}. And short forms such as {la foto} and {la radio}, which do not change: {le foto}.

## Nouns in -ista

They serve both genders: {il pianista}, {la pianista}. In the plural they part: {i pianisti}, {le pianiste}.

## The feminine of people

{-o} becomes {-a}: {il figlio}, {la figlia}. {-tore} becomes {-trice}: {il pittore}, {la pittrice}. Some take {-essa}: {il profeta}, {la profetessa}.

## Endings that help

{-zione} and {-tà} are always feminine: {la benedizione} "the blessing", {la verità}. {-ore} is usually masculine: {il Signore} "the Lord", {l’amore}.`),
  vocab: [
    V('profeta', 'profeta', 'prophet'),
    V('mano', 'mano', 'hand'),
    V('problema', 'problema', 'problem'),
    V('tentazione', 'tentazione', 'temptation'),
    V('benedizione', 'benedizione', 'blessing'),
    V('signore', 'signore', 'lord, sir'),
    V('figlia', 'figlia', 'daughter'),
    V('re', 're', 'king'),
    V('trono', 'trono', 'throne'),
    V('potenza', 'potenza', 'power'),
  ],
  rules: [
    { n: '1', text: T('Masculines in {-a} make their plural in {-i}.') },
    { n: '2', text: T('{-zione} and {-tà}: feminine.') },
    { n: '3', text: T('{la mano}, {le mani}: feminine in {-o}.') },
  ],
  notes: [
    { label: T('Genders that differ'), text: T('English nouns have no gender, so learn each with its article: {il fiore} "the flower", {il dolore} "the pain", {la domenica} "Sunday".') },
  ],
  examples: [
    { text: 'e non ci esporre alla tentazione', gloss: T('And do not expose us to temptation.') },
    { text: 'il Signore Dio gli darà il trono di Davide', gloss: T('The Lord God will give him the throne of David.') },
    { text: 'Le mani del profeta sono grandi.', gloss: T('The prophet\'s hands are big.') },
  ],
  tables: [
    { caption: T('Ending and gender'), head: [T('Ending'), T('Gender'), T('Example')], rows: [['-zione', T('feminine'), 'la tentazione'], ['-tà', T('feminine'), 'la verità'], ['-ore', T('nearly always masculine'), 'il dolore'], [T('-ma (Greek)'), T('masculine'), 'il problema']] },
  ],
  exercise: { kind: 'choose', prompt: T('What is the plural of {il profeta}?'), options: [T('le profete'), T('i profeta'), T('i profeti')], answer: 2, explanation: T('It is masculine despite the {-a}, and makes its plural in {-i}.') },
  exercises: [
    { kind: 'fill', prompt: T('Add the article: "___ mano" ("the hand").'), answer: 'la', hint: T('It ends in -o but is not masculine.'), explanation: T('{mano} is feminine: {la mano}, {le mani}.') },
    { kind: 'choose', prompt: T('Which of these is feminine?'), options: [T('problema'), T('dolore'), T('benedizione')], answer: 2, explanation: T('Every noun in {-zione} is feminine.') },
    { kind: 'match', prompt: T('Match the masculine with the feminine.'), pairs: [{ a: 'il figlio', b: 'la figlia' }, { a: 'il pittore', b: 'la pittrice' }, { a: 'il profeta', b: 'la profetessa' }, { a: 'il pianista', b: 'la pianista' }], answer: [0, 1, 2, 3], explanation: T('The article is the safest clue to gender.') },
  ],
};
