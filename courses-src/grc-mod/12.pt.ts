import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('Querer fazer: να'),
  subtitle: T('θέλω να διαβάσω'),
  section: T('O verbo'),
  bibleRef: ['JHN.13.34'],
  body: C(`O grego moderno não tem infinitivo. Onde o português diz «quero ler», o grego diz «quero que eu leia»: {θέλω να διαβάσω}.

## Os dois verbos combinam

Cada verbo mostra a sua pessoa: {θέλω να γράψω} «quero escrever», {θέλεις να γράψεις} «queres escrever». Se a pessoa muda, só o final muda: {θέλω να γράψεις} «quero que escrevas».

## Uma vez ou sempre

Depois de {να} há duas formas. Com a raiz do passado, a ação é vista inteira: {να γράψω}, de {έγραψα}. Com a raiz do presente, ela é habitual ou em curso: {να γράφω}. Os finais são os do presente: {-ω}, {-εις}, {-ει}, {-ουμε}, {-ετε}, {-ουν}.

## Os irregulares

{είπα} dá {να πω}, {είδα} dá {να δω}, {ήρθα} dá {να έρθω}, {έφαγα} dá {να φάω}, {πήρα} dá {να πάρω}, {βρήκα} dá {να βρω}.

## Quem pede να

{μπορώ να} «posso», {πρέπει να} «é preciso, devo», {ελπίζω να} «espero». {πρέπει} não muda com a pessoa: {πρέπει να πάμε} «temos de ir».

## A negação

Com {να} usa-se {μη} ou {μην}, não {δεν}: {να μην πάω} «não ir».`),
  vocab: [
    V('να', 'να', 'partícula que introduz o verbo dependente'),
    V('πρέπει', 'πρέπει', 'é preciso, deve'),
    V('ελπίζω', 'ελπίζω', 'esperar, ter esperança'),
    V('βοηθάω', 'βοηθάω', 'ajudar'),
    V('μαθαίνω', 'μαθαίνω', 'aprender'),
    V('αρχίζω', 'αρχίζω', 'começar'),
    V('γνωρίζω', 'γνωρίζω', 'conhecer'),
    V('προσεύχομαι', 'προσεύχομαι', 'orar'),
    V('μην', 'μην', 'não, com να e ordens'),
    V('πω', 'λέω', 'diga, depois de να'),
    V('δω', 'βλέπω', 'veja, depois de να'),
  ],
  rules: [
    { n: '1', text: T('Verbo + {να} + verbo com final de pessoa: {θέλω να μάθω}.') },
    { n: '2', text: T('Ação inteira: raiz do passado, {να γράψω}. Hábito: raiz do presente, {να γράφω}.') },
    { n: '3', text: T('Depois de {να}, a negação é {μη} ou {μην}.') },
  ],
  notes: [
    { label: T('De onde vem να'), text: T('{να} vem do antigo {ἵνα} «para que, que», muito usado no Novo Testamento. Em João 13:34, {ἵνα ἀγαπᾶτε ἀλλήλους} «que vos ameis uns aos outros» já tem quase a construção de hoje: {να αγαπάτε}.') },
  ],
  examples: [
    { text: 'Θέλω να διαβάσω το βιβλίο.', translit: 'thélo na dhyaváso to vivlío', gloss: T('Quero ler o livro.') },
    { text: 'Πρέπει να πούμε την αλήθεια.', translit: 'prépi na púme tin alíthya', gloss: T('Devemos dizer a verdade.') },
    { text: 'ἵνα ἀγαπᾶτε ἀλλήλους', translit: 'ína aghapáte alílus', gloss: T('Grego antigo: Que vos ameis uns aos outros.') },
  ],
  tables: [
    { caption: T('Do passado para o να'), head: [T('Presente'), T('Passado'), T('Com να')], rows: [['γράφω', 'έγραψα', 'να γράψω'], ['διαβάζω', 'διάβασα', 'να διαβάσω'], ['αγαπάω', 'αγάπησα', 'να αγαπήσω'], ['μαθαίνω', 'έμαθα', 'να μάθω'], ['λέω', 'είπα', 'να πω'], ['βλέπω', 'είδα', 'να δω'], ['έρχομαι', 'ήρθα', 'να έρθω'], ['πάω', 'πήγα', 'να πάω']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Queremos ver o Senhor» é:'), options: [T('Θέλουμε να δούμε τον Κύριο.'), T('Θέλουμε να δω τον Κύριο.'), T('Θέλουμε να είδαμε τον Κύριο.')], answer: 0, explanation: T('Os dois verbos vão para «nós», e {είδα} dá {δω} depois de {να}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {γράφω}, uma ação única: «Θέλω να ___ ένα γράμμα» («quero escrever uma carta»).'), answer: 'γράψω', hint: T('Raiz do passado, final de «eu» do presente.'), explanation: T('De {έγραψα} tira-se o {ε-} e troca-se {-α} por {-ω}.') },
    { kind: 'choose', prompt: T('Que diferença há em {να γράφω} em vez de {να γράψω}?'), options: [T('fala de um hábito'), T('fala do passado'), T('nega a ação')], answer: 0, explanation: T('A raiz do presente mostra a ação repetida ou em curso.') },
    { kind: 'match', prompt: T('Ligue o passado à forma com να.'), pairs: [{ a: 'είπα', b: 'να πω' }, { a: 'είδα', b: 'να δω' }, { a: 'ήρθα', b: 'να έρθω' }, { a: 'πήρα', b: 'να πάρω' }], answer: [0, 1, 2, 3], explanation: T('O passado fornece a raiz, e nos verbos muito usados ela é curta.') },
  ],
};
