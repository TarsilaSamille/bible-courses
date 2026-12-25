import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Ser e ter: essere e avere'),
  subtitle: T('sono, sei, è; ho, hai, ha'),
  section: T('O nome e o verbo'),
  bibleRef: ['JHN.8.12', 'JHN.14.2', 'PSA.23.4'],
  body: C(`São os dois verbos mais usados, e os dois são irregulares.

## essere

{sono}, {sei}, {è}, {siamo}, {siete}, {sono}. Ele cobre o nosso «ser» e quase todo o «estar»: {Dio è amore} «Deus é amor», {tu sei con me} «tu estás comigo». {sono} vale para «eu» e «eles»; o contexto resolve.

## avere

{ho}, {hai}, {ha}, {abbiamo}, {avete}, {hanno}. O {h} não se pronuncia. Ele só separa na escrita {ha} «tem» de {a} «a», e {hanno} de {anno} «ano».

## Fome, sede, medo

Como em português, usa-se «ter»: {ho fame} «tenho fome», {ho sete} «tenho sede», {ho paura} «tenho medo». A idade também: {ho vent’anni} «tenho vinte anos».

## C’è e ci sono

«Há» se diz {c’è} no singular e {ci sono} no plural: {c’è luce} «há luz», {ci sono molte dimore} «há muitas moradas».`),
  vocab: [
    V('essere', 'essere', 'ser, estar'),
    V('avere', 'avere', 'ter'),
    V('fame', 'fame', 'fome'),
    V('sete', 'sete', 'sede'),
    V('paura', 'paura', 'medo'),
    V('anno', 'anno', 'ano'),
    V('mondo', 'mondo', 'mundo'),
    V('molto', 'molto', 'muito'),
    V('dimora', 'dimora', 'morada'),
    V('verità', 'verità', 'verdade'),
  ],
  rules: [
    { n: '1', text: T('{essere}: sono, sei, è, siamo, siete, sono.') },
    { n: '2', text: T('{avere}: ho, hai, ha, abbiamo, avete, hanno.') },
    { n: '3', text: T('«Há»: {c’è} + singular, {ci sono} + plural.') },
  ],
  notes: [
    { label: T('è e e'), text: T('Com acento, {è} é o verbo «é». Sem acento, {e} é «e». O acento muda a palavra.') },
  ],
  examples: [
    { text: 'Io sono la luce del mondo', gloss: T('Eu sou a luz do mundo.') },
    { text: 'perché tu sei con me', gloss: T('Porque tu estás comigo.') },
    { text: 'Nella casa del Padre mio ci sono molte dimore', gloss: T('Na casa de meu Pai há muitas moradas.') },
  ],
  tables: [
    { caption: T('essere e avere no presente'), head: [T('Pessoa'), 'essere', 'avere'], rows: [['io', 'sono', 'ho'], ['tu', 'sei', 'hai'], ['lui, lei', 'è', 'ha'], ['noi', 'siamo', 'abbiamo'], ['voi', 'siete', 'avete'], ['loro', 'sono', 'hanno']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eles têm» é:'), options: [T('hanno'), T('anno'), T('ha')], answer: 0, explanation: T('{hanno} leva h. {anno} sem h é «ano».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Noi ___ figli di Dio» (essere, presente).'), answer: 'siamo', hint: T('«Nós somos».'), explanation: T('{siamo} é a forma de «nós» de {essere}.') },
    { kind: 'choose', prompt: T('Como se diz «tenho sede»?'), options: [T('Ho sete'), T('Sono sete'), T('È sete')], answer: 0, explanation: T('Fome, sede, medo e idade usam {avere}.') },
    { kind: 'match', prompt: T('Ligue o italiano ao sentido.'), pairs: [{ a: 'c’è', b: T('há (uma coisa)') }, { a: 'ci sono', b: T('há (várias)') }, { a: 'ho paura', b: T('tenho medo') }, { a: 'è vero', b: T('é verdade') }], answer: [0, 1, 2, 3], explanation: T('{c’è} é {ci} + {è}: o verbo concorda com o que existe.') },
  ],
};
