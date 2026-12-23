import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('Contar o que se disse, e perguntar'),
  subtitle: T('λέγει ὅτι…; τίς; ποῦ; πῶς;'),
  section: T('A frase'),
  bibleRef: ['JHN.4.19', 'MRK.8.29', 'MRK.4.38', '1CO.12.29', 'JHN.4.1'],
  body: C(`Há dois modos de contar o que alguém disse ou pensou.

## Com {ὅτι}

{θεωρῶ ὅτι προφήτης εἶ σύ} «vejo que és profeta». O grego conserva o tempo da fala original. João 4:1 diz que os fariseus {ἤκουσαν… ὅτι Ἰησοῦς… βαπτίζει}: o verbo é presente, mas dizemos «ouviram que Jesus batizava».

{ὅτι} também pode abrir uma citação direta. Nesse caso equivale a dois-pontos e aspas, e não se traduz.

## Com infinitivo

{τίνα με λέγετε εἶναι;} «quem dizeis que eu sou?». O sujeito do infinitivo é {με}, acusativo, e {τίνα} acompanha o caso.

## Palavras de pergunta

{τίς} «quem?», {τί} «o quê? por quê?», {ποῦ} «onde?», {πῶς} «como?», {πότε} «quando?», {πόθεν} «de onde?».

## Que resposta se espera?

Com {οὐ}, a pergunta espera «sim»: {οὐ μέλει σοι;} «não te importas?». Com {μή}, espera «não»: {μὴ πάντες ἀπόστολοι;} «serão todos apóstolos?».`),
  vocab: [
    V('τίς', 'τίς', 'quem? qual?'),
    V('ποῦ', 'ποῦ', 'onde?'),
    V('πῶς', 'πῶς', 'como?'),
    V('πότε', 'πότε', 'quando?'),
    V('πόθεν', 'πόθεν', 'de onde?'),
    V('θεωρέω', 'θεωρέω', 'ver, perceber'),
    V('μέλει', 'μέλει', 'importa'),
    V('ἀπόστολος', 'ἀπόστολος', 'apóstolo, enviado'),
    V('διδάσκαλος', 'διδάσκαλος', 'mestre'),
    V('ἀπόλλυμι', 'ἀπόλλυμι', 'destruir; perecer'),
  ],
  rules: [
    { n: '1', text: T('Depois de {ὅτι}, o grego guarda o tempo da fala original.') },
    { n: '2', text: T('Pergunta com {οὐ}: espera «sim». Com {μή}: espera «não».') },
    { n: '3', text: T('{τίς} com acento agudo pergunta; {τις} sem acento é «alguém, algum».') },
  ],
  notes: [
    { label: T('{Μήτι}, a pergunta hesitante'), text: T('{μήτι} espera em geral «não», mas pode mostrar dúvida. A samaritana diz em João 4:29: {μήτι οὗτός ἐστιν ὁ Χριστός;} «será este o Cristo?». O tom é de quem começa a considerar a ideia.') },
  ],
  examples: [
    { text: 'κύριε, θεωρῶ ὅτι προφήτης εἶ σύ', translit: 'kyrie, theōrō hoti prophētēs ei sy', gloss: T('Senhor, vejo que és profeta.') },
    { text: 'ὑμεῖς δὲ τίνα με λέγετε εἶναι;', translit: 'hymeis de tina me legete einai?', gloss: T('E vós, quem dizeis que eu sou?') },
    { text: 'διδάσκαλε, οὐ μέλει σοι ὅτι ἀπολλύμεθα;', translit: 'didaskale, ou melei soi hoti apollymetha?', gloss: T('Mestre, não te importa que estejamos perecendo?') },
    { text: 'μὴ πάντες ἀπόστολοι;', translit: 'mē pantes apostoloi?', gloss: T('Serão todos apóstolos?') },
  ],
  tables: [
    { caption: T('τίς, τί: quem? o quê?'), head: [T('Caso'), T('Masculino e feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'τίς', 'τί'], [T('genitivo singular'), 'τίνος', 'τίνος'], [T('dativo singular'), 'τίνι', 'τίνι'], [T('acusativo singular'), 'τίνα', 'τί'], [T('nominativo plural'), 'τίνες', 'τίνα'], [T('genitivo plural'), 'τίνων', 'τίνων'], [T('dativo plural'), 'τίσι(ν)', 'τίσι(ν)'], [T('acusativo plural'), 'τίνας', 'τίνα']] },
  ],
  exercise: { kind: 'choose', prompt: T('{μὴ πάντες προφῆται;} espera qual resposta?'), options: [T('sim'), T('o nome de alguém'), T('não')], answer: 2, explanation: T('Pergunta com {μή} espera «não»: nem todos são profetas.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «onde?»: «___ ἐστιν ὁ βασιλεύς;» («onde está o rei?»).'), answer: 'ποῦ', hint: T('Começa por {π} e tem circunflexo.'), explanation: T('{ποῦ} pergunta o lugar; {πῶς} pergunta o modo.') },
    { kind: 'choose', prompt: T('Em {τίνα με λέγετε εἶναι;}, por que {με} é acusativo?'), options: [T('É o sujeito de {λέγετε}.'), T('Indica posse.'), T('É o sujeito do infinitivo {εἶναι}.')], answer: 2, explanation: T('O sujeito do infinitivo vai no acusativo: «que eu sou». O sujeito de {λέγετε} é «vós».') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'τίς', b: T('quem?') }, { a: 'πῶς', b: T('como?') }, { a: 'πόθεν', b: T('de onde?') }, { a: 'πότε', b: T('quando?') }], answer: [0, 1, 2, 3], explanation: T('Três delas começam por {π}; o final ajuda a separá-las: {-θεν} indica origem.') },
  ],
};
