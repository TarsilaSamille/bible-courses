import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('O genitivo absoluto e o infinitivo com artigo'),
  subtitle: T('αὐτοῦ λαλοῦντος; ἐν τῷ σπείρειν'),
  section: T('A frase'),
  bibleRef: ['MRK.5.35', 'MRK.1.32', 'MRK.4.4-6', 'MRK.1.14', 'JHN.17.5'],
  body: C(`O grego tem dois modos compactos de dizer «quando», «enquanto», «porque».

## O genitivo absoluto

São duas palavras no genitivo, um nome ou pronome e um particípio, com sujeito próprio em geral diferente do da frase: {αὐτοῦ λαλοῦντος ἔρχονται} «enquanto ele falava, chegam alguns». Quem fala é um; quem chega são outros.

Com particípio presente o sentido costuma ser «enquanto». Com aoristo, «depois que, quando»: {ὀψίας γενομένης} «quando a tarde chegou».

## O infinitivo com artigo

Com o artigo neutro, o infinitivo vira nome e aceita preposição.

{ἐν τῷ σπείρειν} «ao semear, enquanto semeava». {διὰ τὸ μὴ ἔχειν ῥίζαν} «por não ter raiz». {μετὰ τὸ παραδοθῆναι} «depois de ser entregue». {πρὸ τοῦ εἶναι} «antes de existir». {εἰς τό} com infinitivo diz em geral a finalidade, «para».

## Quem age

O sujeito desse infinitivo vai no acusativo: {μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην} «depois que João foi entregue».`),
  vocab: [
    V('ἔτι', 'ἔτι', 'ainda'),
    V('ὀψία', 'ὀψία', 'tarde, anoitecer'),
    V('σπείρω', 'σπείρω', 'semear'),
    V('ῥίζα', 'ῥίζα', 'raiz'),
    V('ἥλιος', 'ἥλιος', 'sol'),
    V('διά', 'διά', 'por causa de (com acusativo)'),
    V('μετά', 'μετά', 'depois de (com acusativo)'),
    V('πρό', 'πρό', 'antes de (com genitivo)'),
    V('ξηραίνω', 'ξηραίνω', 'secar'),
  ],
  rules: [
    { n: '1', text: T('Genitivo absoluto: nome ou pronome + particípio, os dois no genitivo.') },
    { n: '2', text: T('{ἐν τῷ}: enquanto. {διὰ τό}: porque. {μετὰ τό}: depois. {πρὸ τοῦ}: antes.') },
    { n: '3', text: T('O sujeito do infinitivo vai no acusativo.') },
  ],
  notes: [
    { label: T('Nem sempre tão absoluto'), text: T('A regra clássica pede um sujeito que não apareça no resto da frase. No Novo Testamento isso às vezes não se cumpre: a mesma pessoa do genitivo volta depois em outro caso. Traduza do mesmo jeito.') },
  ],
  examples: [
    { text: 'ἔτι αὐτοῦ λαλοῦντος ἔρχονται ἀπὸ τοῦ ἀρχισυναγώγου', translit: 'eti autou lalountos erchontai apo tou archisynagōgou', gloss: T('Enquanto ele ainda falava, chegam alguns da casa do chefe da sinagoga.') },
    { text: 'Ὀψίας δὲ γενομένης, ὅτε ἔδυ ὁ ἥλιος', translit: 'opsias de genomenēs, hote edy ho hēlios', gloss: T('Quando a tarde chegou, depois que o sol se pôs') },
    { text: 'διὰ τὸ μὴ ἔχειν ῥίζαν ἐξηράνθη', translit: 'dia to mē echein rhizan exēranthē', gloss: T('Por não ter raiz, secou.') },
    { text: 'πρὸ τοῦ τὸν κόσμον εἶναι', translit: 'pro tou ton kosmon einai', gloss: T('antes que o mundo existisse') },
  ],
  tables: [
    { caption: T('Preposição + artigo + infinitivo'), head: [T('Expressão'), T('Sentido'), T('Exemplo')], rows: [['ἐν τῷ', T('enquanto, ao'), 'ἐν τῷ σπείρειν'], ['διὰ τό', T('porque, por'), 'διὰ τὸ μὴ ἔχειν'], ['μετὰ τό', T('depois de'), 'μετὰ τὸ παραδοθῆναι'], ['πρὸ τοῦ', T('antes de'), 'πρὸ τοῦ εἶναι'], ['εἰς τό', T('para'), 'εἰς τὸ σῶσαι']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {ἔτι αὐτοῦ λαλοῦντος ἔρχονται}, quem fala?'), options: [T('a pessoa indicada por {αὐτοῦ}'), T('os que chegam'), T('todos ao mesmo tempo')], answer: 0, explanation: T('O pronome e o particípio estão no genitivo singular e formam um par. Os que chegam são o sujeito de {ἔρχονται}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o artigo: «διὰ ___ μὴ ἔχειν ῥίζαν» («por não ter raiz»).'), answer: ['τό', 'τὸ'], hint: T('O infinitivo conta como nome neutro singular; o caso aqui é acusativo.'), explanation: T('{διά} no sentido de «por causa de» pede acusativo, e o artigo neutro é {τό}.') },
    { kind: 'choose', prompt: T('{μετὰ τὸ παραδοθῆναι τὸν Ἰωάννην} quer dizer:'), options: [T('depois que João foi entregue'), T('antes que João fosse entregue'), T('porque João foi entregue')], answer: 0, explanation: T('{μετά} com acusativo é «depois de», e {τὸν Ἰωάννην} é o sujeito do infinitivo passivo.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'ἐν τῷ λέγειν', b: T('ao dizer') }, { a: 'διὰ τὸ λέγειν', b: T('por dizer') }, { a: 'μετὰ τὸ λέγειν', b: T('depois de dizer') }, { a: 'πρὸ τοῦ λέγειν', b: T('antes de dizer') }], answer: [0, 1, 2, 3], explanation: T('O infinitivo é o mesmo; a preposição e o caso do artigo mudam o sentido.') },
  ],
};
