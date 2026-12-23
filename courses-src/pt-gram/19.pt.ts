import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbos que mudam de regência'),
  subtitle: T('aspirar o ar, aspirar à paz'),
  section: T('A regência, a crase e os pronomes'),
  bibleRef: ['MAT.6.12', 'MAT.6.14', 'JHN.14.1'],
  body: C(`Alguns verbos mudam de sentido quando mudam de preposição. Outros pedem uma construção diferente para pessoas e coisas.

## A preposição muda o sentido

{aspirar o ar} é respirar; {aspirar à paz} é desejar. {assistir ao culto} é ver, estar presente; {assistir o doente} é ajudar. {querer o pão} é desejar; {querer ao filho} é ter afeto por ele.

## A pessoa e a coisa

Com {perdoar}, {pagar} e {agradecer}, a coisa é objeto direto e a pessoa é objeto indireto: {perdoar a dívida ao devedor}. Por isso, {perdoar-lhe}.

## {preferir}

Pede dois objetos, com {a}: {prefiro a paz à guerra}. Na norma não se usa {mais} nem {do que}.

## {ir} e {chegar}

Com lugar, a escrita usa {a}: {ir à cidade}, {chegar ao templo}.

## A fala do Brasil

Na conversa é comum {assistir o culto} e {chegar em casa}. Em texto formal, siga a regência da norma.`),
  vocab: [
    V('aspirar', 'aspirar', 'respirar; desejar muito'),
    V('assistir', 'assistir', 'ver, presenciar; ajudar'),
    V('perdoar', 'perdoar', 'não cobrar uma falta'),
    V('pagar', 'pagar', 'dar o que se deve'),
    V('preferir', 'preferir', 'gostar mais de'),
    V('dívidas', 'dívida', 'o que se deve'),
    V('ofensas', 'ofensa', 'faltas contra alguém'),
    V('guerra', 'guerra', 'luta armada'),
    V('chegar', 'chegar', 'alcançar um lugar'),
  ],
  rules: [
    { n: '1', text: T('{perdoar}, {pagar}, {agradecer}: coisa sem preposição, pessoa com {a}.') },
    { n: '2', text: T('{preferir} uma coisa {a} outra.') },
    { n: '3', text: T('{assistir a} é ver; {aspirar a} é desejar.') },
  ],
  notes: [
    { label: T('{esquecer} e {esquecer-se}'), text: T('Sem pronome, sem preposição: {esqueci a promessa}. Com pronome, com {de}: {esqueci-me da promessa}. {lembrar} funciona do mesmo modo: {lembro a promessa}, {lembro-me da promessa}.') },
  ],
  examples: [
    { text: 'Perdoa-nos as nossas dívidas', gloss: T('«As nossas dívidas» é objeto direto; «nos», a pessoa, é objeto indireto.') },
    { text: 'se perdoardes aos homens as suas ofensas', gloss: T('«Aos homens» é objeto indireto; «as suas ofensas», objeto direto.') },
    { text: 'credes em Deus, crede também em mim', gloss: T('«Crer» repete a preposição «em» nas duas orações.') },
  ],
  tables: [
    { caption: T('Um verbo, dois sentidos'), head: [T('Construção'), T('Sentido')], rows: [['aspirar o perfume', T('respirar')], ['aspirar ao Reino', T('desejar')], ['assistir ao culto', T('ver, presenciar')], ['assistir os pobres', T('ajudar')], ['querer a paz', T('desejar')], ['querer aos pais', T('ter afeto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete segundo a norma: «Prefiro a paz ___ guerra.»'), options: [T('do que a'), T('à'), T('que a')], answer: 1, explanation: T('{preferir} pede {a}, que se funde com o artigo de {guerra}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete segundo a norma, no sentido de ver: «Assistimos ___ culto.»'), answer: 'ao', hint: T('A preposição se junta ao artigo {o}.'), explanation: T('Nesse sentido, {assistir} pede a preposição {a}.') },
    { kind: 'choose', prompt: T('Em {Perdoa-nos as nossas dívidas}, {nos} é:'), options: [T('objeto direto'), T('objeto indireto'), T('sujeito')], answer: 1, explanation: T('Perdoa-se a dívida a alguém: a pessoa é o objeto indireto.') },
    { kind: 'match', prompt: T('Ligue a construção ao sentido.'), pairs: [{ a: 'aspirar o ar', b: T('respirar') }, { a: 'aspirar à paz', b: T('desejar') }, { a: 'assistir ao culto', b: T('presenciar') }, { a: 'assistir o doente', b: T('ajudar') }], answer: [0, 1, 2, 3], explanation: T('A preposição {a} separa os dois sentidos de cada verbo.') },
  ],
};
