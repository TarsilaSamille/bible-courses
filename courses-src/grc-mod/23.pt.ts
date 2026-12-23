import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Pronomes do objeto: me, te, o, lhe'),
  subtitle: T('με βλέπει, μου μιλάει, σ’ αγαπώ'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.21.17'],
  body: C(`O grego tem pronomes curtos que ficam colados ao verbo, em geral antes dele.

## A quem se vê

São formas do acusativo: {με} «me», {σε} «te», {τον} «o», {την} «a», {το} «o», neutro; {μας} «nos», {σας} «vos», {τους}, {τις}, {τα} «os, as». {Ο Θεός με βλέπει} «Deus me vê». {Τον ξέρω} «eu o conheço».

## A quem se diz ou se dá

São formas do genitivo, iguais aos possessivos: {μου} «me, a mim», {σου}, {του} «lhe, a ele», {της} «lhe, a ela», {μας}, {σας}, {τους}. {Μου μιλάει} «ele me fala». {Του δίνω νερό} «dou-lhe água».

## Os dois juntos

A pessoa vem primeiro, a coisa depois: {Μου το δίνει} «ele me dá isso».

## O lugar

Com {δεν}, {θα} e {να}, o pronome fica entre eles e o verbo: {δεν τον ξέρω}, {θα σε δω}, {θέλω να σου πω}. Depois de ordem afirmativa ele vai atrás: {Δώσε μου νερό!}

## Formas fortes

{εμένα} «a mim» e {εσένα} «a ti» servem para destacar e para depois de preposição: {για εσένα} «para ti».`),
  vocab: [
    V('με', 'εγώ', 'me'),
    V('σε', 'εσύ', 'te'),
    V('τον', 'αυτός', 'o, ele'),
    V('εμένα', 'εγώ', 'a mim, mim'),
    V('εσένα', 'εσύ', 'a ti, ti'),
    V('για', 'για', 'para, por, sobre'),
    V('αρέσω', 'αρέσω', 'agradar'),
    V('στέλνω', 'στέλνω', 'enviar'),
    V('ψαλμός', 'ψαλμός', 'salmo'),
    V('δείχνω', 'δείχνω', 'mostrar'),
  ],
  rules: [
    { n: '1', text: T('Pronome curto antes do verbo: {τον βλέπω}.') },
    { n: '2', text: T('Pessoa antes da coisa: {μου το δίνει}.') },
    { n: '3', text: T('{δεν}, {θα}, {να} + pronome + verbo.') },
  ],
  notes: [
    { label: T('Gostar'), text: T('Em grego a coisa agrada à pessoa: {Μου αρέσει το βιβλίο} «gosto do livro», {Μου αρέσουν οι ψαλμοί} «gosto dos salmos». O verbo combina com a coisa.') },
  ],
  examples: [
    { text: 'σὺ γινώσκεις ὅτι φιλῶ σε', translit: 'si yinóskis óti filó se', gloss: T('Grego antigo, com o pronome depois do verbo: Tu sabes que te amo.') },
    { text: 'Ξέρεις ότι σ’ αγαπώ.', translit: 'kséris óti saghapó', gloss: T('Grego de hoje, com o pronome antes: Sabes que te amo.') },
    { text: 'Ο δάσκαλος μας έδειξε το βιβλίο.', translit: 'o dháskalos mas édhikse to vivlío', gloss: T('O professor nos mostrou o livro.') },
  ],
  tables: [
    { caption: T('Os pronomes curtos'), head: [T('Pessoa'), T('Vê'), T('Fala a')], rows: [[T('eu'), 'με βλέπει', 'μου μιλάει'], [T('tu'), 'σε βλέπει', 'σου μιλάει'], [T('ele'), 'τον βλέπει', 'του μιλάει'], [T('ela'), 'τη βλέπει', 'της μιλάει'], [T('nós'), 'μας βλέπει', 'μας μιλάει'], [T('vós'), 'σας βλέπει', 'σας μιλάει'], [T('eles'), 'τους βλέπει', 'τους μιλάει']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu não o conheço» é:'), options: [T('Τον δεν ξέρω.'), T('Δεν ξέρω τον.'), T('Δεν τον ξέρω.')], answer: 2, explanation: T('O pronome curto fica entre {δεν} e o verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Η μητέρα ___ δίνει ψωμί» («a mãe me dá pão»).'), answer: 'μου', hint: T('«A mim», igual ao possessivo «meu».'), explanation: T('Quem recebe vai para o genitivo: {μου}, não {με}.') },
    { kind: 'choose', prompt: T('{Θα της το πω} quer dizer:'), options: [T('Direi isso a ele'), T('Ela me dirá isso'), T('Direi isso a ela')], answer: 2, explanation: T('{της} é «a ela», {το} é «isso», e {πω} é «eu».') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: 'Με ακούει.', b: T('Ele me ouve.') }, { a: 'Σε ακούει.', b: T('Ele te ouve.') }, { a: 'Τους ακούει.', b: T('Ele os ouve.') }, { a: 'Μας ακούει.', b: T('Ele nos ouve.') }], answer: [0, 1, 2, 3], explanation: T('O verbo é o mesmo; o pronome diz quem é ouvido.') },
  ],
};
