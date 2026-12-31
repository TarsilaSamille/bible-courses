import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('O aoristo segundo'),
  subtitle: T('ἦλθεν, ἔλαβον, εἶδον, ἔγνω'),
  section: T('O verbo'),
  bibleRef: ['JHN.1.10-11', 'MAT.2.2', 'JHN.12.21', 'MRK.2.17'],
  body: C(`Alguns dos verbos mais usados fazem o aoristo sem {σ}. Eles mudam o radical, como «trago» e «trouxe».

## A forma

{λαμβάνω} «recebo» tem {ἔλαβον} «recebi». Há aumento, um radical novo e finais iguais aos do imperfeito: {ἔλαβον}, {ἔλαβες}, {ἔλαβεν}. O que separa os dois é o radical: {ἐλάμβανον} «recebia», {ἔλαβον} «recebi».

## O sentido é o mesmo

«Primeiro» e «segundo» são dois jeitos de formar, não dois significados.

## Radicais bem diferentes

{ἔρχομαι}, {ἦλθον} «vim»; {ὁράω}, {εἶδον} «vi»; {λέγω}, {εἶπον} «disse»; {ἐσθίω}, {ἔφαγον} «comi».

## Fora do indicativo

O aumento cai: {λαβεῖν} «receber», {ἐλθεῖν} «vir», {ἰδεῖν} «ver», {εἰπεῖν} «dizer», em que o {ε} é do radical {εἰπ-}. O infinitivo leva circunflexo no fim.

## {ἔγνων}

{γινώσκω} tem {ἔγνων}, {ἔγνως}, {ἔγνω}, {ἔγνωμεν}, {ἔγνωτε}, {ἔγνωσαν}, com vogal longa em todas as pessoas.`),
  vocab: [
    V('ἔλαβον', 'λαμβάνω', 'recebi, receberam'),
    V('εἶδον', 'ὁράω', 'vi, viram'),
    V('εἶπον', 'λέγω', 'disse, disseram'),
    V('ἔσχον', 'ἔχω', 'tive, tiveram'),
    V('παραλαμβάνω', 'παραλαμβάνω', 'receber, acolher'),
    V('εὑρίσκω', 'εὑρίσκω', 'achar'),
    V('πίπτω', 'πίπτω', 'cair'),
    V('ἀποθνῄσκω', 'ἀποθνῄσκω', 'morrer'),
    V('προσκυνέω', 'προσκυνέω', 'prostrar-se, adorar'),
    V('ἴδιος', 'ἴδιος', 'próprio'),
    V('ἁμαρτωλός', 'ἁμαρτωλός', 'pecador'),
  ],
  rules: [
    { n: '1', text: T('Aoristo segundo: aumento + radical próprio + {-ον}, {-ες}, {-ε(ν)}.') },
    { n: '2', text: T('Os finais são os do imperfeito; o radical decide.') },
    { n: '3', text: T('Infinitivo do aoristo segundo ativo: {-εῖν}, sem aumento.') },
  ],
  notes: [
    { label: T('Finais misturados'), text: T('No Novo Testamento, o aoristo segundo às vezes recebe finais com {α}: {εἶπαν} «disseram» ao lado de {εἶπον}. {φέρω} «levar» tem {ἤνεγκα}, com {α}, e {ἤνεγκαν} «levaram». O sentido não muda.') },
  ],
  examples: [
    { text: 'εἰς τὰ ἴδια ἦλθεν, καὶ οἱ ἴδιοι αὐτὸν οὐ παρέλαβον', translit: 'eis ta idia ēlthen, kai hoi idioi auton ou parelabon', gloss: T('Veio para o que era seu, e os seus não o receberam.') },
    { text: 'ὁ κόσμος αὐτὸν οὐκ ἔγνω', translit: 'ho kosmos auton ouk egnō', gloss: T('O mundo não o conheceu.') },
    { text: 'ἤλθομεν προσκυνῆσαι αὐτῷ', translit: 'ēlthomen proskynēsai autō', gloss: T('Viemos adorá-lo.') },
    { text: 'θέλομεν τὸν Ἰησοῦν ἰδεῖν', translit: 'thelomen ton Iēsoun idein', gloss: T('Queremos ver Jesus.') },
  ],
  tables: [
    { caption: T('Aoristos segundos frequentes'), head: [T('Presente'), T('Aoristo'), T('Infinitivo aoristo'), T('Sentido')], rows: [['λαμβάνω', 'ἔλαβον', 'λαβεῖν', T('receber')], ['ἔρχομαι', 'ἦλθον', 'ἐλθεῖν', T('vir')], ['ὁράω', 'εἶδον', 'ἰδεῖν', T('ver')], ['λέγω', 'εἶπον', 'εἰπεῖν', T('dizer')], ['ἔχω', 'ἔσχον', 'σχεῖν', T('ter')], ['ἐσθίω', 'ἔφαγον', 'φαγεῖν', T('comer')], ['εὑρίσκω', 'εὗρον', 'εὑρεῖν', T('achar')], ['πίπτω', 'ἔπεσον', 'πεσεῖν', T('cair')], ['ἀποθνῄσκω', 'ἀπέθανον', 'ἀποθανεῖν', T('morrer')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual forma é aoristo, «ele recebeu»?'), options: [T('ἐλάμβανεν'), T('ἔλαβεν'), T('λαμβάνει')], answer: 1, explanation: T('O radical do aoristo é {λαβ-}. {λαμβαν-} é o do presente e do imperfeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {ἔρχομαι} no infinitivo aoristo: «θέλω ___» («quero vir»).'), answer: 'ἐλθεῖν', hint: T('Parte de {ἦλθον}, sem o aumento.'), explanation: T('Sem aumento, o radical é {ἐλθ-}; o final é {-εῖν}.') },
    { kind: 'choose', prompt: T('A diferença entre aoristo primeiro e segundo está:'), options: [T('no sentido'), T('na forma'), T('no tempo: um é mais antigo')], answer: 1, explanation: T('São dois modos de formar o mesmo tempo, como «took» e «walked» em inglês.') },
    { kind: 'match', prompt: T('Ligue o presente ao aoristo.'), pairs: [{ a: 'ὁράω', b: 'εἶδον' }, { a: 'λέγω', b: 'εἶπον' }, { a: 'ἐσθίω', b: 'ἔφαγον' }, { a: 'πίπτω', b: 'ἔπεσον' }], answer: [0, 1, 2, 3], explanation: T('São radicais que não se adivinham a partir do presente; aprenda o par.') },
  ],
};
