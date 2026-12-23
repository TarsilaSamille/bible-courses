import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Verbos que pedem preposição'),
  subtitle: T('crer em, obedecer a, lembrar-se de'),
  section: T('A frase'),
  bibleRef: ['ACT.5.29', 'JHN.14.1', 'MAT.26.75', 'MAT.21.3'],
  body: C(`Alguns verbos se ligam direto ao nome: {vejo a casa}. Outros pedem uma preposição fixa. Isso se chama regência, e convém aprender o verbo já com ela.

## Com em

{crer em}, {confiar em}, {pensar em}: {credes em Deus, crede também em mim}. Lembre as uniões: {nele}, {no Senhor}.

## Com a

{obedecer a}, {servir a} «trabalhar para»: {obedecer a Deus}. Com pronome, {lhe}: {até o vento e o mar lhe obedecem}. {perdoar} separa a ofensa e a pessoa: {perdoar a dívida}, {perdoar ao devedor}.

## Com de

{precisar de}, {gostar de}, {lembrar-se de}, {esquecer-se de}: {o Senhor precisa deles}. Sem {se}, {lembrar} e {esquecer} ficam diretos: {esqueci o livro}.

## Com com

{concordar com}, {falar com}, {sonhar com}.

## amar a Deus

{amar} é direto: {amo meu pai}. Mas com {Deus} a tradição põe {a}: {amar a Deus}.

## No relativo

A preposição vai antes de {que} ou {quem}: {o Deus em quem creio}, {o pão de que preciso}. A fala muitas vezes a deixa cair; a norma a conserva.`),
  vocab: [
    V('obedecer', 'obedecer', 'cumprir a ordem'),
    V('confiar', 'confiar', 'ter confiança'),
    V('pensar', 'pensar', 'formar ideias'),
    V('precisar', 'precisar', 'ter necessidade'),
    V('gostar', 'gostar', 'achar bom'),
    V('lembrar-se', 'lembrar', 'ter na memória'),
    V('esquecer', 'esquecer', 'perder da memória'),
    V('concordar', 'concordar', 'ter a mesma opinião'),
    V('sonhar', 'sonhar', 'ter sonhos'),
    V('devedor', 'devedor', 'quem deve'),
  ],
  rules: [
    { n: '1', text: T('{crer}, {confiar}, {pensar} + {em}.') },
    { n: '2', text: T('{precisar}, {gostar}, {lembrar-se}, {esquecer-se} + {de}.') },
    { n: '3', text: T('{obedecer} + {a}; com pronome, {lhe}.') },
  ],
  notes: [
    { label: T('O verbo gostar'), text: T('Quem sente é o sujeito, e o que agrada vem com {de}: {eu gosto de pão}, {gosto dele}.') },
  ],
  examples: [
    { text: 'Mais importa obedecer a Deus do que aos homens.', gloss: T('É mais importante cumprir a ordem de Deus que a dos homens.') },
    { text: 'credes em Deus, crede também em mim', gloss: T('Vocês têm fé em Deus; tenham fé em mim também.') },
    { text: 'E lembrou-se Pedro das palavras de Jesus', gloss: T('As palavras de Jesus voltaram à memória de Pedro.') },
    { text: 'o Senhor precisa deles', gloss: T('Eles são necessários ao Senhor.') },
  ],
  tables: [
    { caption: T('Verbo e preposição'), head: [T('Verbo'), T('Preposição'), T('Exemplo')], rows: [['crer', 'em', 'Creio em Deus.'], ['confiar', 'em', 'Confio nele.'], ['obedecer', 'a', 'Obedeço ao pai.'], ['precisar', 'de', 'Preciso de pão.'], ['lembrar-se', 'de', 'Lembrou-se da palavra.'], ['concordar', 'com', 'Concordo contigo.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está na norma?'), options: [T('Confio em ele.'), T('Confio dele.'), T('Confio nele.')], answer: 2, explanation: T('{confiar} pede {em}, e {em} + {ele} se juntam.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a preposição: «Nós precisamos ___ ti».'), answer: 'de', hint: T('É a mesma de {gostar}.'), explanation: T('{precisar} pede {de} antes do que falta.') },
    { kind: 'choose', prompt: T('{o Deus em quem creio} leva {em} porque:'), options: [T('Deus pede em'), T('quem é plural'), T('crer pede em')], answer: 2, explanation: T('A preposição do verbo passa para antes do relativo.') },
    { kind: 'match', prompt: T('Ligue o verbo ao complemento.'), pairs: [{ a: 'Eu creio', b: 'em ti' }, { a: 'Eu me esqueci', b: 'da porta aberta' }, { a: 'Eu concordo', b: 'com ele' }, { a: 'Eu obedeço', b: 'à lei' }], answer: [0, 1, 2, 3], explanation: T('Cada verbo pede sua preposição: {em}, {de}, {com}, {a}.') },
  ],
};
