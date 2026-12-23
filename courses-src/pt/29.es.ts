import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Verbos que piden preposición'),
  subtitle: T('crer em, obedecer a, lembrar-se de'),
  section: T('La frase'),
  bibleRef: ['ACT.5.29', 'JHN.14.1', 'MAT.26.75', 'MAT.21.3'],
  body: C(`Algunos verbos se unen directamente al nombre: {vejo a casa} «veo la casa». Otros piden una preposición fija. Eso se llama régimen, y conviene aprender el verbo ya con ella.

## Con em

{crer em} «creer en», {confiar em} «confiar en», {pensar em} «pensar en»: {credes em Deus, crede também em mim} «creéis en Dios, creed también en mí». Recuerda las uniones: {nele} «en él», {no Senhor} «en el Señor».

## Con a

{obedecer a}, {servir a}: {obedecer a Deus} «obedecer a Dios». Con pronombre, {lhe}: {até o vento e o mar lhe obedecem}. {perdoar} separa la ofensa y la persona: {perdoar a dívida} «perdonar la deuda», {perdoar ao devedor} «perdonar al deudor».

## Con de

{precisar de} «necesitar», {gostar de} «gustar», {lembrar-se de} «acordarse de», {esquecer-se de} «olvidarse de»: {o Senhor precisa deles} «el Señor los necesita». Sin {se}, {lembrar} y {esquecer} van directos: {esqueci o livro} «olvidé el libro».

## Con com

{concordar com} «estar de acuerdo con», {falar com} «hablar con», {sonhar com} «soñar con».

## amar a Deus

{amar} es directo, sin «a» aunque sea una persona: {amo meu pai} «amo a mi padre». Pero con {Deus} la tradición pone {a}: {amar a Deus}.

## En el relativo

La preposición va antes de {que} o {quem}: {o Deus em quem creio} «el Dios en quien creo», {o pão de que preciso} «el pan que necesito». El habla muchas veces la omite; la norma la conserva.`),
  vocab: [
    V('obedecer', 'obedecer', 'obedecer'),
    V('confiar', 'confiar', 'confiar'),
    V('pensar', 'pensar', 'pensar'),
    V('precisar', 'precisar', 'necesitar'),
    V('gostar', 'gostar', 'gustar'),
    V('lembrar-se', 'lembrar', 'acordarse'),
    V('esquecer', 'esquecer', 'olvidar'),
    V('concordar', 'concordar', 'estar de acuerdo'),
    V('sonhar', 'sonhar', 'soñar'),
    V('devedor', 'devedor', 'deudor'),
  ],
  rules: [
    { n: '1', text: T('{crer}, {confiar}, {pensar} + {em}.') },
    { n: '2', text: T('{precisar}, {gostar}, {lembrar-se}, {esquecer-se} + {de}.') },
    { n: '3', text: T('{obedecer} + {a}; con pronombre, {lhe}.') },
  ],
  notes: [
    { label: T('El verbo gostar'), text: T('Quien siente es el sujeto, al revés que en «me gusta el pan»: {eu gosto de pão} «me gusta el pan», {gosto dele} «me gusta él».') },
  ],
  examples: [
    { text: 'Mais importa obedecer a Deus do que aos homens.', gloss: T('Más importa obedecer a Dios que a los hombres.') },
    { text: 'credes em Deus, crede também em mim', gloss: T('Creéis en Dios, creed también en mí.') },
    { text: 'E lembrou-se Pedro das palavras de Jesus', gloss: T('Y Pedro se acordó de las palabras de Jesús.') },
    { text: 'o Senhor precisa deles', gloss: T('El Señor los necesita.') },
  ],
  tables: [
    { caption: T('Verbo y preposición'), head: [T('Verbo'), T('Preposición'), T('Ejemplo')], rows: [['crer', 'em', 'Creio em Deus.'], ['confiar', 'em', 'Confio nele.'], ['obedecer', 'a', 'Obedeço ao pai.'], ['precisar', 'de', 'Preciso de pão.'], ['lembrar-se', 'de', 'Lembrou-se da palavra.'], ['concordar', 'com', 'Concordo contigo.']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase sigue la norma?'), options: [T('Confio em ele.'), T('Confio dele.'), T('Confio nele.')], answer: 2, explanation: T('{confiar} pide {em}, y {em} + {ele} se unen.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la preposición: «Nós precisamos ___ ti» («te necesitamos»).'), answer: 'de', hint: T('Es la misma de {gostar}.'), explanation: T('{precisar} pide {de} ante lo que falta.') },
    { kind: 'choose', prompt: T('{o Deus em quem creio} lleva {em} porque:'), options: [T('Deus pide em'), T('quem es plural'), T('crer pide em')], answer: 2, explanation: T('La preposición del verbo pasa delante del relativo.') },
    { kind: 'match', prompt: T('Une el verbo con su complemento.'), pairs: [{ a: 'Eu creio', b: 'em ti' }, { a: 'Eu me esqueci', b: 'da porta aberta' }, { a: 'Eu concordo', b: 'com ele' }, { a: 'Eu obedeço', b: 'à lei' }], answer: [0, 1, 2, 3], explanation: T('Cada verbo pide su preposición: {em}, {de}, {com}, {a}.') },
  ],
};
