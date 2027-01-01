import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Os pronomes pessoais'),
  subtitle: T('ἐγώ, σύ, αὐτός'),
  section: T('Os pronomes'),
  bibleRef: ['JHN 15:16', '1CO 12:5', '1TH 4:16', 'JHN 1:5', '1JN 4:19'],
  body: C(`Os pronomes também têm casos.

## Eu e tu

{ἐγώ} «eu» tem {μου} «meu, de mim», {μοι} «a mim», {με} «me». {σύ} «tu» tem {σου}, {σοι}, {σε}. As formas {ἐμοῦ}, {ἐμοί}, {ἐμέ}, e também {σοῦ}, {σοί}, {σέ} com acento, dão mais força e são comuns depois de preposição.

## Nós e vós

{ἡμεῖς} «nós» e {ὑμεῖς} «vós» só diferem na primeira letra. {η} é «nós», {υ} é «vós»: {ἡμῶν} «nosso», {ὑμῶν} «vosso».

## O possessivo

Para «meu pai» o grego diz «o pai de mim»: {ὁ πατήρ μου}.

## Os três usos de {αὐτός}

Sozinho, fora do nominativo, {αὐτός} é o nosso «ele, ela»: {αὐτόν} «o», {αὐτῇ} «a ela», {αὐτοῦ} «dele». Junto de um nome, mas sem artigo logo antes, é «mesmo, em pessoa»: {αὐτὸς ὁ κύριος} «o próprio Senhor». Logo depois do artigo, é «o mesmo»: {ὁ αὐτὸς κύριος} «o mesmo Senhor».

## O gênero segue a palavra

{αὐτό} em João 1:5 retoma {τὸ φῶς}, neutro, embora em português se diga «ela», a luz.`),
  vocab: [
    V('ἡμεῖς', 'ἡμεῖς', 'nós'),
    V('ὑμεῖς', 'ὑμεῖς', 'vós, vocês'),
    V('αὐτός', 'αὐτός', 'ele; mesmo'),
    V('μου', 'ἐγώ', 'meu, de mim'),
    V('σε', 'σύ', 'te'),
    V('ἐκλέγομαι', 'ἐκλέγομαι', 'escolher'),
    V('καταλαμβάνω', 'καταλαμβάνω', 'alcançar, dominar'),
    V('οὕτως', 'οὕτως', 'assim'),
    V('πρός', 'πρός', 'para, junto de (com acusativo)'),
  ],
  rules: [
    { n: '1', text: T('{ἡμ-} é «nós»; {ὑμ-} é «vós».') },
    { n: '2', text: T('Pronome sujeito aparece para destacar ou contrastar.') },
    { n: '3', text: T('{αὐτὸς ὁ}: «o próprio». {ὁ αὐτός}: «o mesmo».') },
  ],
  notes: [
    { label: T('{Αὐτός} como sujeito'), text: T('No nominativo e sem nome, {αὐτός} dá destaque: «ele mesmo» ou apenas «ele», com força. Em 1 João 4:19, {αὐτὸς πρῶτος ἠγάπησεν ἡμᾶς} é «ele nos amou primeiro».') },
  ],
  examples: [
    { text: 'οὐχ ὑμεῖς με ἐξελέξασθε, ἀλλ’ ἐγὼ ἐξελεξάμην ὑμᾶς', translit: 'ouch hymeis me exelexasthe, all’ egō exelexamēn hymas', gloss: T('Não fostes vós que me escolhestes; fui eu que vos escolhi.') },
    { text: 'ὁ αὐτὸς κύριος', translit: 'ho autos kyrios', gloss: T('o mesmo Senhor') },
    { text: 'αὐτὸς ὁ κύριος … καταβήσεται ἀπ’ οὐρανοῦ', translit: 'autos ho kyrios … katabēsetai ap’ ouranou', gloss: T('O próprio Senhor descerá do céu.') },
    { text: 'ἡ σκοτία αὐτὸ οὐ κατέλαβεν', translit: 'hē skotia auto ou katelaben', gloss: T('A escuridão não a dominou.') },
  ],
  tables: [
    { caption: T('Os pronomes pessoais'), head: [T('Caso'), T('eu'), T('tu'), T('nós'), T('vós')], rows: [[T('nominativo'), 'ἐγώ', 'σύ', 'ἡμεῖς', 'ὑμεῖς'], [T('genitivo'), 'ἐμοῦ, μου', 'σοῦ, σου', 'ἡμῶν', 'ὑμῶν'], [T('dativo'), 'ἐμοί, μοι', 'σοί, σοι', 'ἡμῖν', 'ὑμῖν'], [T('acusativo'), 'ἐμέ, με', 'σέ, σε', 'ἡμᾶς', 'ὑμᾶς']] },
    { caption: T('αὐτός: ele, ela, isso'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'αὐτός', 'αὐτή', 'αὐτό'], [T('genitivo singular'), 'αὐτοῦ', 'αὐτῆς', 'αὐτοῦ'], [T('dativo singular'), 'αὐτῷ', 'αὐτῇ', 'αὐτῷ'], [T('acusativo singular'), 'αὐτόν', 'αὐτήν', 'αὐτό'], [T('nominativo plural'), 'αὐτοί', 'αὐταί', 'αὐτά'], [T('genitivo plural'), 'αὐτῶν', 'αὐτῶν', 'αὐτῶν'], [T('dativo plural'), 'αὐτοῖς', 'αὐταῖς', 'αὐτοῖς'], [T('acusativo plural'), 'αὐτούς', 'αὐτάς', 'αὐτά']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ὁ αὐτὸς λόγος} quer dizer:'), options: [T('a mesma palavra'), T('a palavra dele'), T('a própria palavra, em si')], answer: 0, explanation: T('Logo depois do artigo, {αὐτός} é «o mesmo». «A palavra em si» seria {αὐτὸς ὁ λόγος}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «nosso», genitivo de {ἡμεῖς}: «ὁ πατὴρ ___».'), answer: 'ἡμῶν', hint: T('O final é o do genitivo plural.'), explanation: T('{ἡμῶν} é «de nós». Com {υ}, {ὑμῶν}, seria «de vós».') },
    { kind: 'choose', prompt: T('Em {ἡ σκοτία αὐτὸ οὐ κατέλαβεν}, {αὐτό} retoma:'), options: [T('τὸ φῶς'), T('ἡ σκοτία'), T('ὁ λόγος')], answer: 0, explanation: T('{αὐτό} é neutro, e o único nome neutro entre os três é {φῶς}.') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido.'), pairs: [{ a: 'μοι', b: T('a mim') }, { a: 'ἡμῖν', b: T('a nós') }, { a: 'ὑμῖν', b: T('a vós') }, { a: 'αὐτῇ', b: T('a ela') }], answer: [0, 1, 2, 3], explanation: T('Todos são dativos, o caso de «a quem».') },
  ],
};
