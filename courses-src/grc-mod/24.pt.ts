import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Este, aquele, quem, que'),
  subtitle: T('αυτός ο άνθρωπος, ποιος;, που'),
  section: T('Os pronomes'),
  bibleRef: ['ROM.8.31'],
  body: C(`Aqui estão as palavras que apontam, que perguntam e que ligam uma frase a um nome.

## Apontar

{αυτός}, {αυτή}, {αυτό} «este, esse» e {εκείνος}, {εκείνη}, {εκείνο} «aquele». O nome mantém o artigo: {αυτός ο άνθρωπος} «este homem», {εκείνη η μέρα} «aquele dia». Sozinho, {αυτός} é também «ele».

## Perguntar

{ποιος}, {ποια}, {ποιο} «quem, qual»: {Ποιος είναι;} «Quem é?», {Ποια πόλη;} «Que cidade?». {τι} «o quê» não muda. {πού} «onde», {πότε} «quando», {πώς} «como», {γιατί} «por quê», {πόσος} «quanto».

{ποιος} também tem casos: {Ποιον βλέπεις;} «Quem vês?».

## Ligar

{που} «que, quem» serve para pessoas e coisas, e nunca muda de forma: {ο άνθρωπος που ήρθε} «o homem que veio», {το βιβλίο που διαβάζω} «o livro que leio».

## Um acento decide

{πού}, com acento, pergunta «onde»; {που}, sem acento, é «que». Do mesmo modo {πώς} é «como», e {πως} é «que», depois de «dizer» ou «saber».`),
  vocab: [
    V('αυτός', 'αυτός', 'este, esse; ele'),
    V('εκείνος', 'εκείνος', 'aquele'),
    V('ποιος', 'ποιος', 'quem, qual'),
    V('τι', 'τι', 'o quê'),
    V('πού', 'πού', 'onde?'),
    V('που', 'που', 'que, quem'),
    V('πότε', 'πότε', 'quando?'),
    V('πώς', 'πώς', 'como?'),
    V('γιατί', 'γιατί', 'por quê?; porque'),
    V('πόσος', 'πόσος', 'quanto'),
    V('εναντίον', 'εναντίον', 'contra'),
  ],
  rules: [
    { n: '1', text: T('Demonstrativo + artigo + nome: {αυτό το βιβλίο}.') },
    { n: '2', text: T('{ποιος} muda; {τι} e {που} não.') },
    { n: '3', text: T('{πού} «onde?», {που} «que».') },
  ],
  notes: [
    { label: T('De τίς a ποιος'), text: T('O grego antigo perguntava «quem?» com {τίς}. O neutro {τί} «o quê?» continua vivo em {τι}; para pessoas usa-se {ποιος}.') },
  ],
  examples: [
    { text: 'εἰ ὁ θεὸς ὑπὲρ ἡμῶν, τίς καθ’ ἡμῶν', translit: 'i o theós ipér imón, tis kath imón', gloss: T('Grego antigo: Se Deus é por nós, quem será contra nós?') },
    { text: 'Ποιος είναι εναντίον μας;', translit: 'pyos íne enandíon mas', gloss: T('Quem está contra nós?') },
    { text: 'Αυτή είναι η γυναίκα που βρήκε το νερό.', translit: 'aftí íne i yinéka pu vríke to neró', gloss: T('Esta é a mulher que encontrou a água.') },
  ],
  tables: [
    { caption: T('Perguntas'), head: [T('Palavra'), T('Sentido'), T('Exemplo')], rows: [['ποιος', T('quem'), 'Ποιος ήρθε;'], ['τι', T('o quê'), 'Τι θέλεις;'], ['πού', T('onde'), 'Πού μένεις;'], ['πότε', T('quando'), 'Πότε θα έρθεις;'], ['πώς', T('como'), 'Πώς σε λένε;'], ['γιατί', T('por quê'), 'Γιατί φοβάσαι;']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este livro» é:'), options: [T('αυτό το βιβλίο'), T('αυτό βιβλίο'), T('αυτός το βιβλίο')], answer: 0, explanation: T('O demonstrativo combina com o nome, e o artigo permanece.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com uma palavra só: «Ο φίλος ___ ήρθε χθες είναι εδώ» («o amigo que veio ontem está aqui»).'), answer: 'που', hint: T('Sem acento.'), explanation: T('{που} liga a frase ao nome e não muda.') },
    { kind: 'choose', prompt: T('{Πού είναι ο Πέτρος;} pergunta:'), options: [T('o lugar'), T('o motivo'), T('o tempo')], answer: 0, explanation: T('{πού}, com acento, é «onde».') },
    { kind: 'match', prompt: T('Ligue a pergunta à resposta.'), pairs: [{ a: 'Ποιος ήρθε;', b: 'Ο Παύλος.' }, { a: 'Πού μένεις;', b: 'Στην πόλη.' }, { a: 'Πότε ήρθε;', b: 'Χθες.' }, { a: 'Τι θέλεις;', b: 'Νερό.' }], answer: [0, 1, 2, 3], explanation: T('Cada palavra pede um tipo de resposta: pessoa, lugar, tempo, coisa.') },
  ],
};
