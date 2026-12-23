import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Verbos em -μαι e a passiva'),
  subtitle: T('έρχομαι, φοβάμαι, γεννήθηκε'),
  section: T('O verbo'),
  bibleRef: ['LUK.15.24'],
  body: C(`Muitos verbos gregos têm outro jogo de finais, em {-μαι}. Uns são assim por natureza; outros são a passiva de um verbo comum.

## Dois modelos

{έρχομαι} «venho», {έρχεσαι}, {έρχεται}, {ερχόμαστε}, {έρχεστε}, {έρχονται}.

{φοβάμαι} «tenho medo», {φοβάσαι}, {φοβάται}, {φοβόμαστε}, {φοβάστε}, {φοβούνται}. Assim vão {κοιμάμαι} «durmo» e {θυμάμαι} «lembro».

## A passiva

De {γράφω} vem {γράφομαι}: {Το γράμμα γράφεται} «a carta é escrita». Quem faz a ação vem com {από}: {από τον Παύλο} «por Paulo».

## O passado em -θηκα

{φοβήθηκα} «tive medo», {κοιμήθηκα} «dormi», {γεννήθηκα} «nasci», {χάθηκα} «perdi-me», {βρέθηκα} «fui encontrado». Os finais são os do passado comum: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}. Alguns verbos trazem {-τηκα}: {γράφτηκε} «foi escrito». {έρχομαι} é exceção, com {ήρθα}.

## Uns aos outros

No plural, a forma pode ser recíproca: {αγαπιούνται} «eles se amam».`),
  vocab: [
    V('φοβάμαι', 'φοβάμαι', 'ter medo'),
    V('κοιμάμαι', 'κοιμάμαι', 'dormir'),
    V('θυμάμαι', 'θυμάμαι', 'lembrar'),
    V('κάθομαι', 'κάθομαι', 'sentar-se, estar sentado'),
    V('σηκώνομαι', 'σηκώνομαι', 'levantar-se'),
    V('γεννιέμαι', 'γεννιέμαι', 'nascer'),
    V('χάνομαι', 'χάνομαι', 'perder-se'),
    V('βρίσκομαι', 'βρίσκομαι', 'encontrar-se, estar'),
    V('από', 'από', 'de, por'),
    V('Βηθλεέμ', 'Βηθλεέμ', 'Belém'),
  ],
  rules: [
    { n: '1', text: T('Presente: {-ομαι}, {-εσαι}, {-εται}, {-όμαστε}, {-εστε}, {-ονται}.') },
    { n: '2', text: T('Passado: em geral {-θηκα} ou {-τηκα}, com os finais comuns do passado.') },
    { n: '3', text: T('Quem age na passiva: {από} + acusativo.') },
  ],
  notes: [
    { label: T('Depois de να e θα'), text: T('Esses verbos trocam {-ηκα} por {-ώ}: {φοβήθηκα}, {να φοβηθώ}; {γεννήθηκε}, {θα γεννηθεί} «nascerá». Os finais são os de {μπορώ}.') },
  ],
  examples: [
    { text: 'Ο Ιησούς γεννήθηκε στη Βηθλεέμ.', translit: 'o iisús yeníthike sti vithleém', gloss: T('Jesus nasceu em Belém.') },
    { text: 'ἦν ἀπολωλὼς καὶ εὑρέθη', translit: 'in apololós ke evréthi', gloss: T('Grego antigo: Estava perdido e foi encontrado.') },
    { text: 'Ο γιος μου χάθηκε και βρέθηκε.', translit: 'o yos mu kháthike ke vréthike', gloss: T('Meu filho se perdeu e foi encontrado.') },
  ],
  tables: [
    { caption: T('Presente em -μαι'), head: [T('Pessoa'), 'έρχομαι', 'φοβάμαι'], rows: [['εγώ', 'έρχομαι', 'φοβάμαι'], ['εσύ', 'έρχεσαι', 'φοβάσαι'], [T('ele, ela'), 'έρχεται', 'φοβάται'], ['εμείς', 'ερχόμαστε', 'φοβόμαστε'], ['εσείς', 'έρχεστε', 'φοβάστε'], [T('eles, elas'), 'έρχονται', 'φοβούνται']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Os discípulos têm medo» é:'), options: [T('Οι μαθητές φοβάται.'), T('Οι μαθητές φοβούνται.'), T('Οι μαθητές φοβάσαι.')], answer: 1, explanation: T('«Eles» nos verbos como {φοβάμαι} termina em {-ούνται}.') },
  exercises: [
    { kind: 'fill', prompt: T('Quem escreveu? «Το γράμμα γράφτηκε ___ τον Παύλο» («por Paulo»).'), answer: 'από', hint: T('A preposição que também significa «de».'), explanation: T('Na passiva, quem age vem depois de {από}, no acusativo.') },
    { kind: 'choose', prompt: T('Que forma é o passado de {κοιμάμαι}?'), options: [T('κοιμάται'), T('κοιμήθηκα'), T('θα κοιμηθώ')], answer: 1, explanation: T('{-θηκα} marca o passado; {κοιμάται} é presente e {θα κοιμηθώ} é futuro.') },
    { kind: 'match', prompt: T('Ligue o presente ao passado.'), pairs: [{ a: 'έρχομαι', b: 'ήρθα' }, { a: 'φοβάμαι', b: 'φοβήθηκα' }, { a: 'χάνομαι', b: 'χάθηκα' }, { a: 'βρίσκομαι', b: 'βρέθηκα' }], answer: [0, 1, 2, 3], explanation: T('Três seguem {-θηκα}; {έρχομαι} tem passado próprio.') },
  ],
};
