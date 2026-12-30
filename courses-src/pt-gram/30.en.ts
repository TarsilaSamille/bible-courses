import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Adverbial clauses: reading John 3:16'),
  subtitle: T('de tal maneira que deu, para que tenha'),
  section: T('Meaning and subordinate clauses'),
  bibleRef: ['JHN.3.16', 'PSA.23.4', 'MAT.6.6'],
  body: C(`The adverbial clause plays the role of an adverbial: it gives the circumstance in which the main clause takes place.

## The connector shows the value

{porque} "because" shows cause; {se} "if", condition; {quando} "when", time; {para que} "so that", purpose; {ainda que} "even if, even though", concession, that is, an obstacle that does not prevent. {tal… que} "such… that" and {tanto… que} "so much… that" show result.

## John 3:16

The main clause is {Deus amou o mundo de tal maneira} "God loved the world in such a way". The {porque} at the start links it to what came before.

{que deu o seu Filho unigênito} "that he gave his only Son" is a result clause: {de tal maneira} announces the result.

{para que todo aquele … não pereça} "so that everyone … may not perish" is a purpose clause: it says to what end.

{que nele crê} "who believes in him" sits inside the previous one. It is a restrictive relative clause and refers to {todo aquele}.

{mas tenha a vida eterna} "but may have eternal life" is coordinated with {não pereça} and has the same value of purpose. That is why both verbs are in the subjunctive.`),
  vocab: [
    V('causa', 'causa', 'cause'),
    V('condição', 'condição', 'condition'),
    V('finalidade', 'finalidade', 'purpose'),
    V('concessão', 'concessão', 'concession'),
    V('maneira', 'maneira', 'way, manner'),
    V('unigênito', 'unigênito', 'only-begotten'),
    V('pereça', 'perecer', 'may perish'),
    V('eterna', 'eterno', 'eternal'),
    V('aposento', 'aposento', 'room'),
  ],
  rules: [
    { n: '1', text: T('Ask what circumstance the clause gives to the main one; then check the connector.') },
    { n: '2', text: T('{para que} and {ainda que} take the subjunctive.') },
    { n: '3', text: T('{tal} or {tanto} in the main clause announces a result clause with {que}.') },
  ],
  notes: [
    { label: T('{porque}: cause or explanation?'), text: T('If it gives the reason for the event, it is causal: {chorou porque perdeu o filho} "he wept because he lost his son". If it justifies an order or an opinion, it is explanatory and coordinate: {vem, porque te chamam} "come, for they are calling you". In some cases both readings are possible.') },
  ],
  examples: [
    { text: 'Deus amou o mundo de tal maneira que deu o seu Filho unigênito', gloss: T('God loved the world in such a way that he gave his only Son. Main clause and result clause: "de tal maneira… que".') },
    { text: 'Ainda que eu andasse pelo vale da sombra da morte, não temeria', gloss: T('Even if I walked through the valley of the shadow of death, I would not fear. Concession: the valley is there, but it brings no fear.') },
    { text: 'quando orares, entra no teu aposento', gloss: T('When you pray, go into your room. Time clause, with the future subjunctive.') },
  ],
  tables: [
    { caption: T('The nine adverbial clauses'), head: [T('Type'), T('Connector'), T('Example')], rows: [[T('cause'), 'porque', 'Chorou porque o filho partiu.'], [T('condition'), 'se', 'Se pedires, receberás.'], [T('time'), 'quando', 'Quando chegou, dormiam.'], [T('purpose'), 'para que', 'Fala para que ouçam.'], [T('concession'), 'ainda que', 'Ainda que chova, irei.'], [T('result'), 'tanto… que', 'Chorou tanto que adoeceu.'], [T('comparison'), 'como', 'Brilhou como brilha o sol.'], [T('accordance'), 'conforme', 'Fez conforme prometeu.'], [T('proportion'), 'à medida que', 'Crescia à medida que ouvia.']] },
  ],
  exercise: { kind: 'choose', prompt: T('In John 3:16, {que deu o seu Filho unigênito} is:'), options: [T('a result clause'), T('a purpose clause'), T('a relative clause')], answer: 0, explanation: T('{de tal maneira}, in the main clause, announces the result that {que} introduces.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete with the conjunction of condition: "___ me amardes, guardareis os meus mandamentos" ("If you love me, you will keep my commandments").'), answer: 'Se', hint: T('Two letters; here it takes the future subjunctive.'), explanation: T('Keeping the commandments depends on loving: it is a condition.') },
    { kind: 'choose', prompt: T('In {para que todo aquele que nele crê não pereça}, {para que} shows:'), options: [T('purpose'), T('cause'), T('time')], answer: 0, explanation: T('It says for what purpose the Son was given, and it takes the subjunctive.') },
    { kind: 'match', prompt: T('Match the connector with its value.'), pairs: [{ a: 'quando', b: T('time') }, { a: 'ainda que', b: T('concession') }, { a: 'para que', b: T('purpose') }, { a: 'se', b: T('condition') }], answer: [0, 1, 2, 3], explanation: T('Each connector opens a circumstance for the main clause.') },
  ],
};
