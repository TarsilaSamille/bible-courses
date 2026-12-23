import { C, T, V } from '../shared.mts';

export default {
  id: 7,
  title: T('Descobrir o gênero'),
  subtitle: T('die Freiheit, der Frühling, das Zeugnis'),
  section: T('Os substantivos'),
  bibleRef: ['JHN.11.25', 'GEN.1.5'],
  body: C(`O gênero se aprende com cada nome, mas o final da palavra e o sentido ajudam bastante.

## Femininos

São femininos os nomes em {-ung}, {-heit}, {-keit} e {-schaft}: {die Auferstehung} «a ressurreição», {die Freiheit} «a liberdade», {die Barmherzigkeit} «a misericórdia», {die Freundschaft} «a amizade». Muitos nomes em {-e} também: {die Liebe}, {die Stimme} «a voz».

## Masculinos

São masculinos os dias, os meses e as estações: {der Sonntag}, {der Mai}, {der Frühling} «a primavera». Também quem faz algo, em {-er}: {der Hörer} «o ouvinte».

## Neutros

São neutros os nomes em {-chen} e {-lein} e os verbos usados como nome: {leben} «viver» dá {das Leben} «a vida». Muitos nomes com {Ge-} no começo também: {das Gebet} «a oração».

## Exceções comuns

{der Name} «o nome» e {der Glaube} «a fé» são masculinos; {das Auge} «o olho» e {das Ende} «o fim» são neutros, apesar do {-e}. Os nomes em {-nis} se dividem: {die Finsternis} «as trevas», {das Zeugnis} «o testemunho».`),
  vocab: [
    V('die Auferstehung', 'Auferstehung', 'ressurreição'),
    V('die Freiheit', 'Freiheit', 'liberdade'),
    V('die Barmherzigkeit', 'Barmherzigkeit', 'misericórdia'),
    V('die Stimme', 'Stimme', 'voz'),
    V('der Frühling', 'Frühling', 'primavera'),
    V('das Gebet', 'Gebet', 'oração'),
    V('das Zeugnis', 'Zeugnis', 'testemunho'),
    V('das Auge', 'Auge', 'olho'),
    V('das Ende', 'Ende', 'fim'),
    V('der See', 'See', 'lago'),
    V('die See', 'See', 'mar'),
  ],
  rules: [
    { n: '1', text: T('{-ung}, {-heit}, {-keit}, {-schaft}: feminino.') },
    { n: '2', text: T('Dias, meses e estações: masculino.') },
    { n: '3', text: T('Verbo usado como nome: neutro, com maiúscula: {das Leben}.') },
  ],
  notes: [
    { label: T('O artigo muda o sentido'), text: T('Há pares em que só o gênero separa dois sentidos: {der See} «o lago», {die See} «o mar»; {der Leiter} «o líder», {die Leiter} «a escada de mão».') },
  ],
  examples: [
    { text: 'Ich bin die Auferstehung und das Leben.', gloss: T('Eu sou a ressurreição e a vida.') },
    { text: 'und nannte das Licht Tag und die Finsternis Nacht', gloss: T('E chamou a luz «dia» e as trevas «noite».') },
    { text: 'Der Frühling ist schön.', gloss: T('A primavera é bonita.') },
  ],
  tables: [
    { caption: T('Pistas de gênero'), head: [T('Pista'), T('Gênero'), T('Exemplo')], rows: [['-ung', T('feminino'), 'die Auferstehung'], ['-heit, -keit', T('feminino'), 'die Freiheit'], ['-schaft', T('feminino'), 'die Freundschaft'], [T('dias, meses, estações'), T('masculino'), 'der Frühling'], ['-chen, -lein', T('neutro'), 'das Mädchen'], [T('verbo como nome'), T('neutro'), 'das Leben']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que artigo leva {Hoffnung}?'), options: [T('der'), T('die'), T('das')], answer: 1, explanation: T('Termina em {-ung}, e esses nomes são femininos.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo definido: «Gott gibt uns ___ Freiheit» («Deus nos dá a liberdade»).'), answer: 'die', hint: T('Olhe o final {-heit}.'), explanation: T('{-heit} é feminino, e o objeto direto feminino usa a mesma forma do sujeito.') },
    { kind: 'choose', prompt: T('Qual destes nomes em {-e} é masculino?'), options: [T('Stimme'), T('Glaube'), T('Liebe')], answer: 1, explanation: T('{der Glaube} é uma exceção; {die Stimme} e {die Liebe} seguem a tendência.') },
    { kind: 'match', prompt: T('Ligue o nome ao sentido.'), pairs: [{ a: 'der See', b: T('lago') }, { a: 'die See', b: T('mar') }, { a: 'der Leiter', b: T('líder') }, { a: 'die Leiter', b: T('escada de mão') }], answer: [0, 1, 2, 3], explanation: T('A escrita é igual; só o artigo separa os sentidos.') },
  ],
};
