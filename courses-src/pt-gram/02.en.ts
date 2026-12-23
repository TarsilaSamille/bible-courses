import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('How words are formed'),
  subtitle: T('desfazer, livraria, planalto'),
  section: T('Words and word classes'),
  bibleRef: ['JAS.1.22', 'MAT.5.9'],
  body: C(`Portuguese forms words in two main ways: derivation starts from a single root; compounding joins two or more.

## Derivation with affixes

In prefixal derivation a prefix is added: {fazer} "to do", {desfazer} "to undo". In suffixal derivation a suffix is added: {livro} "book", {livraria} "bookshop". In parasynthetic derivation both come in at once: {rico} "rich", {enriquecer} "to make rich". There is no word with the prefix alone or with the suffix alone.

## Derivation without affixes

In back-formation the verb loses its ending and gives a noun: {pescar} "to fish", {a pesca} "fishing"; {chorar} "to weep", {o choro} "weeping". In conversion the word changes class but not form: {jantar} "to dine" is a verb, {o jantar} "dinner" is a noun.

## Compounding

In juxtaposition the words stay whole: {passatempo} "pastime", {guarda-chuva} "umbrella". In agglutination one of them loses a sound: {planalto} "plateau" comes from {plano} "flat" and {alto} "high"; {aguardente} "spirits" comes from {água} "water" and {ardente} "burning".`),
  vocab: [
    V('derivação', 'derivação', 'derivation'),
    V('composição', 'composição', 'compounding'),
    V('desfazer', 'desfazer', 'to undo'),
    V('enriquecer', 'enriquecer', 'to make rich'),
    V('pesca', 'pesca', 'fishing'),
    V('choro', 'choro', 'weeping'),
    V('cumpridores', 'cumpridor', 'doers'),
    V('ouvintes', 'ouvinte', 'hearers'),
    V('pacificadores', 'pacificador', 'peacemakers'),
  ],
  rules: [
    { n: '1', text: T('One root: derivation. Two or more: compounding.') },
    { n: '2', text: T('Prefix and suffix at once, with no form in between: parasynthetic.') },
    { n: '3', text: T('Whole words: juxtaposition. A lost sound: agglutination.') },
  ],
  notes: [
    { label: T('The hyphen with {anti-}'), text: T('Before {s} and {r} there is no hyphen and the letter doubles: {antissocial} "antisocial". Before {i} and {h} there is a hyphen: {anti-inflamatório} "anti-inflammatory", {anti-higiênico} "unhygienic".') },
  ],
  examples: [
    { text: 'sede cumpridores da palavra e não somente ouvintes', gloss: T('Be doers of the word and not only hearers. "Cumpridor" comes from "cumprir" and "ouvinte" from "ouvir": suffixal derivation.') },
    { text: 'bem-aventurados os pacificadores', gloss: T('Blessed are the peacemakers. "Bem-aventurado" joins "bem" and "aventurado" with no lost sound: juxtaposition.') },
    { text: 'O choro durou uma noite.', gloss: T('The weeping lasted one night. "Choro" comes from the verb "chorar": back-formation.') },
  ],
  tables: [
    { caption: T('Ways of forming words'), head: [T('Process'), T('Example'), T('Source')], rows: [[T('prefixal'), 'desfazer', 'des-, fazer'], [T('suffixal'), 'livraria', 'livro, -aria'], [T('parasynthetic'), 'enriquecer', 'en-, rico, -ecer'], [T('back-formation'), 'a pesca', 'pescar'], [T('conversion'), 'o jantar', 'jantar'], [T('juxtaposition'), 'passatempo', 'passa, tempo'], [T('agglutination'), 'planalto', 'plano, alto']] },
  ],
  exercise: { kind: 'choose', prompt: T('How was {enriquecer} formed?'), options: [T('by compounding'), T('by back-formation'), T('by parasynthetic derivation')], answer: 2, explanation: T('The prefix {en-} and the suffix {-ecer} joined the root of {rico} together.') },
  exercises: [
    { kind: 'fill', prompt: T('Form the noun by back-formation: {pescar}, a ___.'), answer: 'pesca', hint: T('Take off the verb ending; do not add a suffix.'), explanation: T('The verb lost its {-r} and became the name of the action.') },
    { kind: 'choose', prompt: T('Why is {planalto} agglutination?'), options: [T('because it has a suffix'), T('because both words stayed whole'), T('because {plano} lost a sound')], answer: 2, explanation: T('Only {plan-} is left of {plano}. If it had stayed whole, it would be juxtaposition.') },
    { kind: 'match', prompt: T('Match the word with the way it was formed.'), pairs: [{ a: 'desfazer', b: T('prefixal') }, { a: 'livraria', b: T('suffixal') }, { a: 'passatempo', b: T('juxtaposition') }, { a: 'o choro', b: T('back-formation') }], answer: [0, 1, 2, 3], explanation: T('First see how many roots there are; then see what was added or removed.') },
  ],
};
