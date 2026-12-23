import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Verbos que cambian de régimen'),
  subtitle: T('aspirar o ar, aspirar à paz'),
  section: T('El régimen, la crasis y los pronombres'),
  bibleRef: ['MAT.6.12', 'MAT.6.14', 'JHN.14.1'],
  body: C(`Algunos verbos cambian de sentido cuando cambian de preposición. Otros piden una construcción distinta para personas y cosas.

## La preposición cambia el sentido

{aspirar o ar} es «respirar el aire»; {aspirar à paz} es «desear la paz». {assistir ao culto} es «presenciar el culto»; {assistir o doente} es «ayudar al enfermo». {querer o pão} es «desear el pan»; {querer ao filho} es «tener cariño al hijo».

## La persona y la cosa

Con {perdoar} «perdonar», {pagar} «pagar» y {agradecer} «agradecer», la cosa es objeto directo y la persona es objeto indirecto: {perdoar a dívida ao devedor} «perdonar la deuda al deudor». Por eso, {perdoar-lhe} «perdonarle».

## {preferir}

Pide dos objetos, con {a}: {prefiro a paz à guerra} «prefiero la paz a la guerra». En la norma no se usa {mais} ni {do que}.

## {ir} y {chegar}

Con lugar, la escritura usa {a}: {ir à cidade} «ir a la ciudad», {chegar ao templo} «llegar al templo».

## El habla de Brasil

En la conversación son comunes {assistir o culto} y {chegar em casa} «llegar a casa». En un texto formal, sigue el régimen de la norma.`),
  vocab: [
    V('aspirar', 'aspirar', 'aspirar'),
    V('assistir', 'assistir', 'presenciar; asistir'),
    V('perdoar', 'perdoar', 'perdonar'),
    V('pagar', 'pagar', 'pagar'),
    V('preferir', 'preferir', 'preferir'),
    V('dívidas', 'dívida', 'deudas'),
    V('ofensas', 'ofensa', 'ofensas'),
    V('guerra', 'guerra', 'guerra'),
    V('chegar', 'chegar', 'llegar'),
  ],
  rules: [
    { n: '1', text: T('{perdoar}, {pagar}, {agradecer}: cosa sin preposición, persona con {a}.') },
    { n: '2', text: T('{preferir} una cosa {a} otra.') },
    { n: '3', text: T('{assistir a} es presenciar; {aspirar a} es desear.') },
  ],
  notes: [
    { label: T('{esquecer} y {esquecer-se}'), text: T('Sin pronombre, sin preposición: {esqueci a promessa} «olvidé la promesa». Con pronombre, con {de}: {esqueci-me da promessa} «me olvidé de la promesa». {lembrar} «recordar» funciona igual: {lembro a promessa}, {lembro-me da promessa}.') },
  ],
  examples: [
    { text: 'Perdoa-nos as nossas dívidas', gloss: T('Perdónanos nuestras deudas. «As nossas dívidas» es objeto directo; «nos», la persona, es objeto indirecto.') },
    { text: 'se perdoardes aos homens as suas ofensas', gloss: T('Si perdonáis a los hombres sus ofensas. «Aos homens» es objeto indirecto; «as suas ofensas», objeto directo.') },
    { text: 'credes em Deus, crede também em mim', gloss: T('Creéis en Dios, creed también en mí. «Crer» repite la preposición «em» en las dos oraciones.') },
  ],
  tables: [
    { caption: T('Un verbo, dos sentidos'), head: [T('Construcción'), T('Sentido')], rows: [['aspirar o perfume', T('respirar')], ['aspirar ao Reino', T('desear')], ['assistir ao culto', T('presenciar')], ['assistir os pobres', T('ayudar')], ['querer a paz', T('desear')], ['querer aos pais', T('tener cariño')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa según la norma: «Prefiro a paz ___ guerra» («Prefiero la paz a la guerra»).'), options: [T('do que a'), T('à'), T('que a')], answer: 1, explanation: T('{preferir} pide {a}, que se funde con el artículo de {guerra}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa según la norma, con el sentido de presenciar: «Assistimos ___ culto» («Presenciamos el culto»).'), answer: 'ao', hint: T('La preposición se une al artículo {o}.'), explanation: T('En ese sentido, {assistir} pide la preposición {a}.') },
    { kind: 'choose', prompt: T('En {Perdoa-nos as nossas dívidas}, {nos} es:'), options: [T('objeto directo'), T('objeto indirecto'), T('sujeto')], answer: 1, explanation: T('Se perdona la deuda a alguien: la persona es el objeto indirecto.') },
    { kind: 'match', prompt: T('Une la construcción con su sentido.'), pairs: [{ a: 'aspirar o ar', b: T('respirar') }, { a: 'aspirar à paz', b: T('desear') }, { a: 'assistir ao culto', b: T('presenciar') }, { a: 'assistir o doente', b: T('ayudar') }], answer: [0, 1, 2, 3], explanation: T('La preposición {a} separa los dos sentidos de cada verbo.') },
  ],
};
