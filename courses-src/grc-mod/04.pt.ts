import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Ser e ter'),
  subtitle: T('είμαι, είσαι, είναι; έχω, έχεις, έχει'),
  section: T('O verbo'),
  bibleRef: ['JHN.14.6'],
  body: C(`São os dois verbos mais usados. O dicionário grego apresenta o verbo na forma de «eu», porque o grego moderno não tem infinitivo como «ser» ou «ter».

## είμαι

{είμαι} (íme) «sou, estou», {είσαι} (íse) «és, estás», {είναι} (íne) «é, está», {είμαστε} (ímaste) «somos», {είστε} (íste) «sois», {είναι} «são».

## έχω

{έχω} (ékho) «tenho», {έχεις} (ékhis), {έχει} (ékhi), {έχουμε} (ékhume), {έχετε} (ékhete), {έχουν} (ékhun).

## O pronome é opcional

O final do verbo já diz quem é. {εγώ} (eghó) «eu», {εσύ} (esí) «tu», {εμείς} (emís) «nós» e {εσείς} (esís) «vós» aparecem para destacar.

## Tratamento respeitoso

Com {εσείς} e o verbo no plural fala-se também a uma só pessoa, com respeito: {Είστε ο δάσκαλος;} (íste o dháskalos) «O senhor é o professor?».

## Negar e perguntar

{δεν} (dhen) «não» vem antes do verbo: {δεν έχω ψωμί} (dhen ékho psomí) «não tenho pão». A pergunta termina em {;}, que é o ponto de interrogação grego.`),
  vocab: [
    V('είμαι', 'είμαι', 'ser, estar (íme)'),
    V('έχω', 'έχω', 'ter (ékho)'),
    V('εγώ', 'εγώ', 'eu (eghó)'),
    V('εσύ', 'εσύ', 'tu, você (esí)'),
    V('εμείς', 'εμείς', 'nós (emís)'),
    V('εσείς', 'εσείς', 'vós, vocês (esís)'),
    V('δεν', 'δεν', 'não (dhen)'),
    V('δάσκαλος', 'δάσκαλος', 'professor, mestre (dháskalos)'),
    V('αλήθεια', 'αλήθεια', 'verdade (alíthya)'),
    V('ελπίδα', 'ελπίδα', 'esperança (elpídha)'),
  ],
  rules: [
    { n: '1', text: T('{είμαι}: είμαι, είσαι, είναι, είμαστε, είστε, είναι.') },
    { n: '2', text: T('{έχω}: έχω, έχεις, έχει, έχουμε, έχετε, έχουν.') },
    { n: '3', text: T('{δεν} fica logo antes do verbo.') },
  ],
  notes: [
    { label: T('Duas formas vivas'), text: T('Para «vós sois» você ouvirá {είστε} e também {είσαστε} (ísaste). Para «eles têm», {έχουν} e, na conversa, {έχουνε} (ékhune). O sentido é o mesmo.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή', translit: 'eghó imi i odhós ke i alíthia ke i zoí', gloss: T('Grego antigo: Eu sou o caminho, a verdade e a vida. Hoje εἰμι se diz είμαι.') },
    { text: 'Εμείς έχουμε ελπίδα.', translit: 'emís ékhume elpídha', gloss: T('Nós temos esperança.') },
    { text: 'Δεν είσαι ο Πέτρος;', translit: 'dhen íse o pétros', gloss: T('Não és Pedro?') },
  ],
  tables: [
    { caption: T('είμαι e έχω no presente'), head: [T('Pessoa'), 'είμαι', 'έχω'], rows: [['εγώ', 'είμαι', 'έχω'], ['εσύ', 'είσαι', 'έχεις'], [T('ele, ela'), 'είναι', 'έχει'], ['εμείς', 'είμαστε', 'έχουμε'], ['εσείς', 'είστε', 'έχετε'], [T('eles, elas'), 'είναι', 'έχουν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós somos discípulos» é:'), options: [T('Είστε μαθητές.'), T('Είμαστε μαθητές.'), T('Είναι μαθητές.')], answer: 1, explanation: T('{είμαστε} é «nós»; {είστε} é «vós», e {είναι} é «ele» ou «eles».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {έχω}: «Εσύ ___ ψωμί» («tu tens pão»).'), answer: 'έχεις', hint: T('Final de «tu».'), explanation: T('A pessoa «tu» termina em {-εις}.') },
    { kind: 'choose', prompt: T('O que indica o sinal {;} no fim da frase grega?'), options: [T('uma pausa'), T('uma pergunta'), T('uma ordem')], answer: 1, explanation: T('O ponto de interrogação grego tem a forma do nosso ponto e vírgula.') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'είμαι', b: 'εγώ' }, { a: 'είσαι', b: 'εσύ' }, { a: 'έχουμε', b: 'εμείς' }, { a: 'έχετε', b: 'εσείς' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo mostra a pessoa, e por isso o pronome pode faltar.') },
  ],
};
