import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Coordination'),
  subtitle: T('e, mas, ou, portanto, pois'),
  section: T('The sentence'),
  bibleRef: ['MAT.26.41', '1CO.13.7', 'ROM.8.31'],
  body: C(`In a compound sentence, clauses can stand side by side, with neither one being a part of the other. These are coordinate clauses.

## Without a conjunction

A coordinate clause with no conjunction is called {assindética}: {tudo crê, tudo espera} "it believes all things, it hopes all things". One with a conjunction is called {sindética}.

## Five relations

The additive adds: {vigiai e orai} "watch and pray". The adversative opposes: {o espírito está pronto, mas a carne é fraca} "the spirit is ready, but the flesh is weak". The alternative sets a choice or takes turns: {ou fala, ou cala} "either speak or be silent". The conclusive draws a consequence: {creio, portanto falo} "I believe, therefore I speak". The explanatory justifies what was said: {alegrai-vos, porque o Senhor está perto} "rejoice, for the Lord is near".

## The two faces of {pois}

Before the verb, at the start of the clause, {pois} explains: {não temas, pois Deus está contigo} "do not fear, for God is with you". After the verb, set off by a comma, it concludes: {Deus está contigo; não temas, pois} "God is with you; do not fear, then". In the second case it equals {portanto} "therefore".`),
  vocab: [
    V('coordenada', 'coordenada', 'coordinate clause'),
    V('mas', 'mas', 'but'),
    V('ou', 'ou', 'or'),
    V('portanto', 'portanto', 'therefore'),
    V('pois', 'pois', 'for; then'),
    V('espírito', 'espírito', 'spirit'),
    V('carne', 'carne', 'flesh'),
    V('fraca', 'fraco', 'weak'),
    V('suporta', 'suportar', 'endures'),
  ],
  rules: [
    { n: '1', text: T('Coordinate: neither clause is a part of the other.') },
    { n: '2', text: T('{e} adds, {mas} opposes, {ou} alternates, {portanto} concludes, {porque} explains.') },
    { n: '3', text: T('{pois} before the verb explains; after the verb it concludes.') },
  ],
  notes: [
    { label: T('Meaning decides'), text: T('Sometimes {e} has the force of {mas}: {chamei, e ninguém respondeu} "I called, and nobody answered". The form is additive, but the relation is one of contrast.') },
  ],
  examples: [
    { text: 'o espírito está pronto, mas a carne é fraca', gloss: T('The spirit is ready, but the flesh is weak. The second clause is coordinate, with a conjunction, adversative.') },
    { text: 'tudo sofre, tudo crê, tudo espera, tudo suporta', gloss: T('It bears, believes, hopes and endures all things. Four clauses without conjunctions; in each one "tudo" is the direct object.') },
    { text: 'Que diremos, pois, a estas coisas?', gloss: T('What then shall we say to these things? "Pois" comes after the verb and concludes.') },
  ],
  tables: [
    { caption: T('Coordinate clauses with a conjunction'), head: [T('Type'), T('Relation'), T('Conjunctions')], rows: [[T('additive'), T('addition'), 'e, nem'], [T('adversative'), T('contrast'), 'mas, porém, contudo'], [T('alternative'), T('choice'), 'ou, ora… ora'], [T('conclusive'), T('consequence'), 'logo, portanto'], [T('explanatory'), T('justification'), 'porque, que, pois']] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Que diremos, pois, a estas coisas?}, {pois} shows:'), options: [T('conclusion'), T('contrast'), T('explanation')], answer: 0, explanation: T('It comes after the verb, between commas, and equals {portanto}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete with the conjunction that offers a choice: "Ele vem hoje ___ amanhã?" ("Is he coming today or tomorrow?").'), answer: 'ou', hint: T('It has two letters.'), explanation: T('The alternative joins two possibilities with {ou}.') },
    { kind: 'choose', prompt: T('{tudo crê, tudo espera}: what clauses are these?'), options: [T('coordinate, without a conjunction'), T('alternative coordinate'), T('a single clause')], answer: 0, explanation: T('There are two verbs and no conjunction: they are coordinate without a link word.') },
    { kind: 'match', prompt: T('Match the conjunction with the relation.'), pairs: [{ a: 'nem', b: T('addition, in the negative') }, { a: 'porém', b: T('contrast') }, { a: 'ou', b: T('choice') }, { a: 'portanto', b: T('conclusion') }], answer: [0, 1, 2, 3], explanation: T('{nem} equals {e não} "and not"; {porém} equals {mas}.') },
  ],
};
