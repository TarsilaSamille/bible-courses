import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('El régimen'),
  subtitle: T('obedecer ao pai, crer em Deus'),
  section: T('El régimen, la crasis y los pronombres'),
  bibleRef: ['MRK.4.41', 'JHN.1.14', 'GEN.1.28'],
  body: C(`El régimen es la relación entre una palabra y el término que la completa. La pregunta es: ¿con preposición o sin ella? ¿Y cuál?

## El verbo

El intransitivo no pide complemento: {Jesus chorou} «Jesús lloró». El transitivo directo pide objeto sin preposición: {ouvir a voz} «oír la voz». El transitivo indirecto pide preposición: {crer em Deus} «creer en Dios», {obedecer ao pai} «obedecer al padre», {precisar de ajuda} «necesitar ayuda». No siempre coincide con el español: «necesitar» suele ir sin preposición. Algunos piden los dos objetos: {dar o pão aos pobres} «dar el pan a los pobres».

## El pronombre cambia también

El objeto directo de tercera persona es {o}, {a}: {ouço-o} «lo oigo». El indirecto con {a} suele ser {lhe}: {obedeço-lhe} «le obedezco». Con otras preposiciones se usa {ele}: {creio nele} «creo en él», {preciso dele} «lo necesito». La preposición se junta con el pronombre; en la escritura no se usa {em ele}.

## El nombre

Nombres y adjetivos también tienen régimen: {obediência a} «obediencia a», {confiança em} «confianza en», {cheio de} «lleno de», {fiel a} «fiel a». Muchos siguen al verbo de la misma familia: {obedecer a}, {obediência a}.`),
  vocab: [
    V('regência', 'regência', 'régimen'),
    V('obedecer', 'obedecer', 'obedecer'),
    V('crer', 'crer', 'creer'),
    V('precisar', 'precisar', 'necesitar'),
    V('confiança', 'confiança', 'confianza'),
    V('cheio', 'cheio', 'lleno'),
    V('fiel', 'fiel', 'fiel'),
    V('graça', 'graça', 'gracia'),
    V('abençoou', 'abençoar', 'bendijo'),
  ],
  rules: [
    { n: '1', text: T('Transitivo directo: sin preposición, pronombre {o}, {a}.') },
    { n: '2', text: T('Transitivo indirecto con {a}: en general, pronombre {lhe}.') },
    { n: '3', text: T('{em} + {ele} da {nele}; {de} + {ele} da {dele}.') },
  ],
  notes: [
    { label: T('{amar a Deus}'), text: T('{amar} es transitivo directo: {amar o próximo} «amar al prójimo». Con {Deus}, sin embargo, suele aparecer {a}: {amar a Deus} «amar a Dios». El verbo no cambió; es un objeto directo con preposición, usado por reverencia o claridad.') },
  ],
  examples: [
    { text: 'até o vento e o mar lhe obedecem', gloss: T('Hasta el viento y el mar le obedecen. Quien obedece, obedece a alguien: por eso «lhe», objeto indirecto.') },
    { text: 'Deus os abençoou', gloss: T('Dios los bendijo. «Abençoar» es transitivo directo: por eso «os».') },
    { text: 'cheio de graça e de verdade', gloss: T('Lleno de gracia y de verdad. El adjetivo «cheio» pide «de».') },
  ],
  tables: [
    { caption: T('Regímenes frecuentes'), head: [T('Palabra'), T('Preposición'), T('Ejemplo')], rows: [['ouvir', T('ninguna'), 'ouvir a voz'], ['obedecer', 'a', 'obedecer ao Senhor'], ['crer', 'em', 'crer nele'], ['precisar', 'de', 'precisar de paz'], ['cheio', 'de', 'cheio de alegria'], ['fiel', 'a', 'fiel à promessa']] },
  ],
  exercise: { kind: 'choose', prompt: T('Completa: «Os filhos obedecem ___ pais» («Los hijos obedecen a los padres»).'), options: [T('aos'), T('dos'), T('nos')], answer: 0, explanation: T('{obedecer} pide {a}, y {a} + {os} da {aos}.') },
  exercises: [
    { kind: 'fill', prompt: T('Junta {em} + {ele}: «Conheço Jesus e creio ___» («Conozco a Jesús y creo en él»).'), answer: 'nele', hint: T('Es el masculino de {nela}.'), explanation: T('En la escritura, {em} se une al pronombre {ele}.') },
    { kind: 'choose', prompt: T('Completa: «cheio ___ graça» («lleno de gracia»).'), options: [T('de'), T('em'), T('a')], answer: 0, explanation: T('La preposición que pide {cheio} es {de}.') },
    { kind: 'match', prompt: T('Une el verbo con su régimen usual.'), pairs: [{ a: 'ouvir', b: T('sin preposición') }, { a: 'obedecer', b: T('con «a»') }, { a: 'crer', b: T('con «em»') }, { a: 'precisar', b: T('con «de»') }], answer: [0, 1, 2, 3], explanation: T('Cada verbo pide su complemento a su modo; conviene aprender los dos juntos.') },
  ],
};
