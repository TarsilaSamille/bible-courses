import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('O imperfeito'),
  subtitle: T('έγραφα, μιλούσα, ήθελα'),
  section: T('O verbo'),
  bibleRef: ['LUK.18.13'],
  body: C(`O grego tem dois passados simples. {έγραψα} é «escrevi», a ação inteira. {έγραφα} é «escrevia, estava escrevendo», a ação em curso ou de costume. Este segundo se chama imperfeito.

## Verbos como γράφω

Usa-se a raiz do presente com os finais do passado: {έγραφα}, {έγραφες}, {έγραφε}, {γράφαμε}, {γράφατε}, {έγραφαν}. O acento recua como no aoristo.

## Verbos em -άω

Entra {-ούσ-}: {μιλούσα} «falava», {μιλούσες}, {μιλούσε}, {μιλούσαμε}, {μιλούσατε}, {μιλούσαν}. Na conversa há também {μίλαγα}, com o mesmo sentido.

## Formas para guardar

{ήθελα} «queria», {ήξερα} «sabia», {έλεγα} «dizia», {πήγαινα} «ia», {έβλεπα} «via». {ήμουν} e {είχα} já fazem esse papel.

## Os dois juntos

{Διάβαζα όταν ήρθε ο Πέτρος} «eu estava lendo quando Pedro veio». O imperfeito pinta a cena; o aoristo traz o fato.

## Eu queria

{θα} + imperfeito é «faria»: {θα ήθελα νερό} «eu queria água, gostaria de água», um pedido cortês.`),
  vocab: [
    V('ήθελα', 'θέλω', 'queria'),
    V('ήξερα', 'ξέρω', 'sabia'),
    V('έλεγα', 'λέω', 'dizia'),
    V('πήγαινα', 'πηγαίνω', 'ia'),
    V('όταν', 'όταν', 'quando'),
    V('συχνά', 'συχνά', 'muitas vezes'),
    V('χτυπάω', 'χτυπάω', 'bater'),
    V('περπατάω', 'περπατάω', 'andar'),
    V('λίμνη', 'λίμνη', 'lago'),
    V('στήθος', 'στήθος', 'peito'),
  ],
  rules: [
    { n: '1', text: T('Imperfeito: raiz do presente + {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.') },
    { n: '2', text: T('Verbos em {-άω}: {-ούσα}, {-ούσες}, {-ούσε}.') },
    { n: '3', text: T('Cena ou costume: imperfeito. Fato inteiro: aoristo.') },
  ],
  notes: [
    { label: T('A mesma escolha no Novo Testamento'), text: T('Em Lucas 18:13 o cobrador de impostos {ἔτυπτεν τὸ στῆθος αὐτοῦ} «batia no peito», no imperfeito: a ação se prolonga ou se repete. Hoje se diria {χτυπούσε το στήθος του}.') },
  ],
  examples: [
    { text: 'Ο Ιησούς περπατούσε κοντά στη λίμνη.', translit: 'o iisús perpatúse kondá sti límni', gloss: T('Jesus andava perto do lago.') },
    { text: 'ἔτυπτεν τὸ στῆθος αὐτοῦ', translit: 'étipten to stíthos aftú', gloss: T('Grego antigo: Batia no peito.') },
    { text: 'Τα παιδιά έτρωγαν ψωμί όταν ήρθε ο πατέρας.', translit: 'ta pedhyá étroghan psomí ótan írthe o patéras', gloss: T('As crianças comiam pão quando o pai chegou.') },
  ],
  tables: [
    { caption: T('Os dois passados'), head: [T('Pessoa'), T('Aoristo'), T('Imperfeito'), T('Imperfeito em -άω')], rows: [['εγώ', 'έγραψα', 'έγραφα', 'μιλούσα'], ['εσύ', 'έγραψες', 'έγραφες', 'μιλούσες'], [T('ele, ela'), 'έγραψε', 'έγραφε', 'μιλούσε'], ['εμείς', 'γράψαμε', 'γράφαμε', 'μιλούσαμε'], ['εσείς', 'γράψατε', 'γράφατε', 'μιλούσατε'], [T('eles, elas'), 'έγραψαν', 'έγραφαν', 'μιλούσαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Paulo escrevia muitas vezes» é:'), options: [T('Ο Παύλος θα γράψει συχνά.'), T('Ο Παύλος γράφει συχνά.'), T('Ο Παύλος έγραφε συχνά.')], answer: 2, explanation: T('Costume no passado pede o imperfeito, {έγραφε}.') },
  exercises: [
    { kind: 'fill', prompt: T('Imperfeito de {θέλω}: «Εγώ ___ να μάθω» («eu queria aprender»).'), answer: 'ήθελα', hint: T('No lugar do {ε-} aparece {η-}.'), explanation: T('{θέλω} e {ξέρω} levam {η-} no passado.') },
    { kind: 'choose', prompt: T('Em {Διάβαζα όταν ήρθε ο Πέτρος}, qual ação já estava em curso?'), options: [T('vir'), T('nenhuma'), T('ler')], answer: 2, explanation: T('{διάβαζα} é imperfeito, a cena; {ήρθε} é o fato que acontece nela.') },
    { kind: 'match', prompt: T('Ligue o aoristo ao imperfeito do mesmo verbo.'), pairs: [{ a: 'είπα', b: 'έλεγα' }, { a: 'είδα', b: 'έβλεπα' }, { a: 'μίλησα', b: 'μιλούσα' }, { a: 'έφαγα', b: 'έτρωγα' }], answer: [0, 1, 2, 3], explanation: T('O imperfeito parte do presente: {λέω}, {βλέπω}, {μιλάω}, {τρώω}.') },
  ],
};
