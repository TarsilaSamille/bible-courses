import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('As frases com «se»'),
  subtitle: T('εἰ, ἐάν, ἄν'),
  section: T('A frase'),
  bibleRef: ['MAT.4.3', 'JHN.8.31', 'JHN.11.21', 'JHN.5.46'],
  body: C(`O grego tem duas palavras para «se» e três modelos principais.

## {εἰ} com indicativo

{εἰ υἱὸς εἶ τοῦ θεοῦ} «se és Filho de Deus». Quem fala toma a condição como ponto de partida do argumento. Isso não quer dizer que ela seja verdadeira, nem que se deva traduzir por «já que».

## {ἐάν} com subjuntivo

{ἐάν} «se» aponta para algo aberto, que pode acontecer: {ἐὰν ὑμεῖς μείνητε} «se vós permanecerdes». O outro verbo pode estar no presente, no futuro ou no imperativo.

## {εἰ} com passado, e {ἄν}

É a condição contrária ao fato. {εἰ} vem com um passado do indicativo, e a outra parte tem em geral {ἄν}, que não se traduz sozinho: {εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν} «se estivesses aqui, não teria morrido». O imperfeito fala muitas vezes do presente, e o aoristo, do passado.

## A não ser

{εἰ μή} é «a não ser, exceto», e {ἐὰν μή}, «se não, a menos que».`),
  vocab: [
    V('εἰ', 'εἰ', 'se'),
    V('ἄν', 'ἄν', 'partícula de condição'),
    V('ἀληθῶς', 'ἀληθῶς', 'verdadeiramente'),
    V('ἀδελφός', 'ἀδελφός', 'irmão'),
    V('λίθος', 'λίθος', 'pedra'),
    V('Μωϋσῆς', 'Μωϋσῆς', 'Moisés'),
    V('ἐμός', 'ἐμός', 'meu'),
    V('μείνητε', 'μένω', 'permaneçais'),
    V('ἀπέθανεν', 'ἀποθνῄσκω', 'morreu'),
  ],
  rules: [
    { n: '1', text: T('{εἰ} + indicativo: condição tomada como base do argumento.') },
    { n: '2', text: T('{ἐάν} + subjuntivo: condição aberta.') },
    { n: '3', text: T('{εἰ} + passado, com {ἄν} na outra parte: contrário ao fato.') },
  ],
  notes: [
    { label: T('A palavra {ἐάν}'), text: T('{ἐάν} nasceu da união de {εἰ} com {ἄν}. Às vezes {ἄν} ou {ἐάν} aparece junto de «quem»: {ὃς ἄν} com subjuntivo é «quem quer que».') },
  ],
  examples: [
    { text: 'εἰ υἱὸς εἶ τοῦ θεοῦ, εἰπὲ ἵνα οἱ λίθοι οὗτοι ἄρτοι γένωνται', translit: 'ei hyios ei tou theou, eipe hina hoi lithoi houtoi artoi genōntai', gloss: T('Se és Filho de Deus, dize que estas pedras se tornem pães.') },
    { text: 'ἐὰν ὑμεῖς μείνητε ἐν τῷ λόγῳ τῷ ἐμῷ, ἀληθῶς μαθηταί μού ἐστε', translit: 'ean hymeis meinēte en tō logō tō emō, alēthōs mathētai mou este', gloss: T('Se permanecerdes na minha palavra, sois verdadeiramente meus discípulos.') },
    { text: 'κύριε, εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν ὁ ἀδελφός μου', translit: 'kyrie, ei ēs hōde, ouk an apethanen ho adelphos mou', gloss: T('Senhor, se estivesses aqui, meu irmão não teria morrido.') },
    { text: 'εἰ γὰρ ἐπιστεύετε Μωϋσεῖ, ἐπιστεύετε ἂν ἐμοί', translit: 'ei gar episteuete Mōysei, episteuete an emoi', gloss: T('Pois, se crêsseis em Moisés, creríeis em mim.') },
  ],
  tables: [
    { caption: T('Três modelos'), head: [T('Com «se»'), T('Outra parte'), T('Sentido')], rows: [[T('εἰ + indicativo'), T('vários tempos e modos'), T('base do argumento')], [T('ἐάν + subjuntivo'), T('presente, futuro, imperativo'), T('condição aberta')], [T('εἰ + passado do indicativo'), T('passado do indicativo, em geral com ἄν'), T('contrário ao fato')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Marta diz {εἰ ἦς ὧδε, οὐκ ἂν ἀπέθανεν}. O que a frase supõe?'), options: [T('Que Jesus estava lá.'), T('Que Jesus não estava lá.'), T('Que o irmão não morreu.')], answer: 1, explanation: T('{εἰ} com passado e {ἄν} na outra parte falam do que não aconteceu.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a palavra para «se» que pede subjuntivo: «___ μείνητε».'), answer: ['ἐάν', 'ἐὰν'], hint: T('Tem três letras.'), explanation: T('{μείνητε} é subjuntivo, com {η}; a condição aberta começa por {ἐάν}.') },
    { kind: 'choose', prompt: T('O que diz {εἰ υἱὸς εἶ τοῦ θεοῦ} sobre a verdade da condição?'), options: [T('Afirma que é falsa.'), T('Toma-a como base, sem provar nada.'), T('Diz que é futura.')], answer: 1, explanation: T('{εἰ} com indicativo presente põe a condição como ponto de partida; o contexto diz o resto.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'ἐὰν πιστεύσῃς', b: T('se creres') }, { a: 'εἰ πιστεύεις', b: T('se crês') }, { a: 'ὃς ἂν πιστεύσῃ', b: T('quem quer que creia') }, { a: 'εἰ μή', b: T('exceto') }], answer: [0, 1, 2, 3], explanation: T('{ἐάν} e {ἄν} acompanham o subjuntivo; {εἰ} acompanha aqui o indicativo.') },
  ],
};
