import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Seven essential verbs'),
  subtitle: T('sou, estou, tenho, vou, venho, faço, digo'),
  section: T('The verb: form and tense'),
  bibleRef: ['JHN.14.5-6', 'PSA.23.4', 'MRK.4.40'],
  body: C(`{ser} "be", {estar} "be", {ter} "have", {ir} "go", {vir} "come", {fazer} "do" and {dizer} "say" are irregular and appear on almost every page.

## The persons

The verb changes with the one who acts: {eu} "I", {tu} "you", {ele} "he", {nós} "we", {vós} "you" plural, {eles} "they". The Almeida Bible uses {tu} to one person and {vós} to several, like "thou" and "ye" in old English. In Brazil today, {você} and {vocês} are more common, with the verb form of {ele} and {eles}: {vós sois} says the same as {vocês são} "you are".

## ser and estar

Both are "to be". {ser} says what someone is: {Deus é amor} "God is love". {estar} says where or in what state: {tu estás comigo} "you are with me", {ele está triste} "he is sad".

## ter, ir, vir

{tenho fé} "I have faith". {vou} is movement away, {venho} is movement towards here: {ninguém vem ao Pai} "no one comes to the Father".

## The accent that shows the plural

{ele tem}, {eles têm}; {ele vem}, {eles vêm}. In Brazil they usually sound the same, and only writing marks the plural with a circumflex.

## The pronoun may be left out

The ending already shows the person: {sou} "I am", {tens} "you have", {fazemos} "we do". So {eu} and {tu} may be left out.`),
  vocab: [
    V('ser', 'ser', 'to be (what one is)'),
    V('estar', 'estar', 'to be (where, how)'),
    V('ter', 'ter', 'to have'),
    V('ir', 'ir', 'to go'),
    V('vir', 'vir', 'to come'),
    V('fazer', 'fazer', 'to do, to make'),
    V('dizer', 'dizer', 'to say'),
    V('caminho', 'caminho', 'way'),
    V('verdade', 'verdade', 'truth'),
    V('fé', 'fé', 'faith'),
  ],
  rules: [
    { n: '1', text: T('{ser} for what one is; {estar} for a state and for where someone is at the moment.') },
    { n: '2', text: T('{você} takes the form of {ele}; {vocês}, that of {eles}.') },
    { n: '3', text: T('{tem}, {vem} in the singular; {têm}, {vêm} in the plural.') },
  ],
  notes: [
    { label: T('Two kinds of vimos'), text: T('{vimos} is the "we" form of {vir} in the present. The same form is the past of {ver}: in John 1:14, {vimos a sua glória} is "we saw his glory".') },
  ],
  examples: [
    { text: 'Eu sou o caminho, e a verdade, e a vida.', gloss: T('I am the way, and the truth, and the life.') },
    { text: 'porque tu estás comigo', gloss: T('For you are with me.') },
    { text: 'Ainda não tendes fé?', gloss: T('Do you still have no faith?') },
    { text: 'nós não sabemos para onde vais', gloss: T('We do not know where you are going.') },
  ],
  tables: [
    { caption: T('The present of the seven verbs'), head: [T('Verb'), 'eu', 'tu', 'ele, você', 'nós', 'vós', 'eles, vocês'], rows: [['ser', 'sou', 'és', 'é', 'somos', 'sois', 'são'], ['estar', 'estou', 'estás', 'está', 'estamos', 'estais', 'estão'], ['ter', 'tenho', 'tens', 'tem', 'temos', 'tendes', 'têm'], ['ir', 'vou', 'vais', 'vai', 'vamos', 'ides', 'vão'], ['vir', 'venho', 'vens', 'vem', 'vimos', 'vindes', 'vêm'], ['fazer', 'faço', 'fazes', 'faz', 'fazemos', 'fazeis', 'fazem'], ['dizer', 'digo', 'dizes', 'diz', 'dizemos', 'dizeis', 'dizem']] },
  ],
  exercise: { kind: 'choose', prompt: T('{vós tendes} says the same as:'), options: [T('você tem'), T('nós temos'), T('vocês têm')], answer: 2, explanation: T('{vós} speaks to several people, and today that is said with {vocês}.') },
  exercises: [
    { kind: 'fill', prompt: T('Fill in: "Nós ___ filhos de Deus" (ser, present).'), answer: 'somos', hint: T('The person is "we".'), explanation: T('{somos} is the {nós} form of {ser}.') },
    { kind: 'choose', prompt: T('Which sentence says where someone is now?'), options: [T('Ele é pastor.'), T('Ele é bom.'), T('Ele está no barco.')], answer: 2, explanation: T('A person\'s place takes {estar}; the other sentences say what he is.') },
    { kind: 'match', prompt: T('Match the verb with its person.'), pairs: [{ a: 'venho', b: 'eu' }, { a: 'dizes', b: 'tu' }, { a: 'vêm', b: 'eles' }, { a: 'ides', b: 'vós' }], answer: [0, 1, 2, 3], explanation: T('The ending shows who acts, even without a pronoun.') },
  ],
};
