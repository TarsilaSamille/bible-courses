import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Ocho verbos irregulares'),
  subtitle: T('aller, venir, faire, dire, pouvoir, vouloir, devoir, savoir'),
  section: T('Los verbos'),
  bibleRef: ['JHN.14.2', 'JHN.14.5-6', 'JHN.15.5'],
  body: C(`Estos verbos aparecen en cada página. Conviene memorizar el presente.

## Ir y venir

{je vais} «voy», {je viens} «vengo». Con otro verbo, los dos cambian el tiempo de la frase:

{aller} + infinitivo habla del futuro próximo: {je vais parler} «voy a hablar». {venir de} + infinitivo habla de lo que acaba de pasar: {je viens de parler} «acabo de hablar».

## Hacer y decir

{je fais} «hago», {je dis} «digo». Atención a {vous}: {vous faites}, {vous dites}, sin {-ez}.

## Poder, querer, deber

{je peux} «puedo», {je veux} «quiero», {je dois} «debo». El infinitivo va directo: {je veux lire} «quiero leer». Con {nous} y {vous} la vocal cambia: {nous pouvons}, {nous voulons}, {nous devons}. Con {ils} no: {ils peuvent}, {ils veulent}, {ils doivent}.

## Saber y conocer

{je sais} «sé» viene de {savoir}: saber un hecho o saber hacer. {je connais} «conozco» viene de {connaître}: conocer a alguien o un lugar. {je sais lire} «sé leer»; {je connais Marie} «conozco a María».`),
  vocab: [
    V('aller', 'aller', 'ir'),
    V('venir', 'venir', 'venir'),
    V('faire', 'faire', 'hacer'),
    V('dire', 'dire', 'decir'),
    V('pouvoir', 'pouvoir', 'poder'),
    V('vouloir', 'vouloir', 'querer'),
    V('devoir', 'devoir', 'deber'),
    V('savoir', 'savoir', 'saber'),
    V('connaître', 'connaître', 'conocer'),
    V('lire', 'lire', 'leer'),
    V('place', 'place', 'lugar'),
  ],
  rules: [
    { n: '1', text: T('{aller} + infinitivo: futuro próximo. {venir de} + infinitivo: pasado reciente.') },
    { n: '2', text: T('{pouvoir}, {vouloir}, {devoir}, {savoir} + infinitivo, sin preposición.') },
    { n: '3', text: T('{savoir} para hechos; {connaître} para personas y lugares.') },
  ],
  notes: [
    { label: T('ne solo'), text: T('En el estilo literario, {savoir} y {pouvoir} pueden negarse solo con {ne}. Tomás dice {nous ne savons où tu vas} «no sabemos adónde vas», sin {pas}.') },
  ],
  examples: [
    { text: 'Je vais vous préparer une place', gloss: T('Voy a prepararos un lugar.') },
    { text: 'Nul ne vient au Père que par moi', gloss: T('Nadie viene al Padre sino por mí.') },
    { text: 'sans moi vous ne pouvez rien faire', gloss: T('Sin mí no podéis hacer nada.') },
  ],
  tables: [
    { caption: T('Presente de los irregulares'), head: [T('Verbo'), 'je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles'], rows: [['aller', 'vais', 'vas', 'va', 'allons', 'allez', 'vont'], ['venir', 'viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], ['faire', 'fais', 'fais', 'fait', 'faisons', 'faites', 'font'], ['dire', 'dis', 'dis', 'dit', 'disons', 'dites', 'disent'], ['pouvoir', 'peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], ['vouloir', 'veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], ['devoir', 'dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], ['savoir', 'sais', 'sais', 'sait', 'savons', 'savez', 'savent']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Il vient de parler} quiere decir:'), options: [T('él va a hablar'), T('él quiere hablar'), T('él acaba de hablar')], answer: 2, explanation: T('{venir de} + infinitivo es un pasado muy reciente.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Vous ___ la vérité» (dire, presente).'), answer: 'dites', hint: T('La forma es irregular, como en {faire}.'), explanation: T('{vous dites}, {vous faites} y {vous êtes} no terminan en {-ez}.') },
    { kind: 'choose', prompt: T('«Conozco a Pedro» es:'), options: [T('Je sais Pierre'), T('Je peux Pierre'), T('Je connais Pierre')], answer: 2, explanation: T('Para personas se usa {connaître}. {savoir} es para hechos.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'vais', b: 'aller' }, { a: 'font', b: 'faire' }, { a: 'peux', b: 'pouvoir' }, { a: 'veulent', b: 'vouloir' }], answer: [0, 1, 2, 3], explanation: T('{aller}, {faire}, {pouvoir} y {vouloir} cambian la vocal o la raíz según la persona.') },
  ],
};
