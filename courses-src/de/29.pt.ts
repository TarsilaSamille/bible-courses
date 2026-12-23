import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('O imperativo'),
  subtitle: T('Komm! Kommt! Kommen Sie!'),
  section: T('Os verbos'),
  bibleRef: ['LUK.1.30', 'PHP.4.4', 'MAT.11.28', 'JHN.4.7'],
  body: C(`A ordem muda conforme a pessoa com quem se fala.

## A um só, com du

Usa-se a raiz, sem {-st} e sem pronome: {Komm!} «vem!», {Geh!} «vai!». Os verbos que trocam {e} por {i} ou {ie} mantêm a troca: {Gib!} «dá!», {Sprich!} «fala!», {Lies!} «lê!». Os que trocam {a} por {ä} não a mantêm: {Schlaf!} «dorme!». Raiz em {-t} ou {-d} leva {-e}: {Arbeite!}. Muitos outros verbos também o admitem, sobretudo na Bíblia: {Führe!} «guia!».

## A vários, com ihr

É a forma do presente sem o pronome: {Kommt!} «vinde!», {Gebt!} «dai!».

## Ao senhor, à senhora

Infinitivo mais {Sie}: {Kommen Sie!} «venha!».

## A nós mesmos

{Gehen wir!} «vamos!» ou {Lasst uns gehen!}.

## sein

{Sei still!} «fica quieto!», {Seid still!}, {Seien Sie still!}.

## Proibir

Basta {nicht}: {Fürchte dich nicht!} «não temas!». Os verbos que se separam soltam a partícula: {Steh auf!} «levanta-te!».`),
  vocab: [
    V('sich fürchten', 'fürchten', 'temer'),
    V('sich freuen', 'freuen', 'alegrar-se'),
    V('still', 'still', 'quieto, calado'),
    V('lassen', 'lassen', 'deixar'),
    V('her', 'her', 'para cá'),
    V('mühselig', 'mühselig', 'cansado, fatigado'),
    V('beladen', 'beladen', 'carregado'),
    V('allewege', 'allewege', 'sempre (antigo)'),
    V('fröhlich', 'fröhlich', 'alegre'),
  ],
  rules: [
    { n: '1', text: T('{du}: raiz sem {-st}, com {e} para {i}: {Gib!}') },
    { n: '2', text: T('{ihr}: forma do presente sem o pronome: {Gebt!}') },
    { n: '3', text: T('{Sie}: infinitivo + {Sie}: {Geben Sie!}') },
  ],
  notes: [
    { label: T('Kommet, freuet'), text: T('A Bíblia de 1912 guarda um {e} no plural: {Kommet}, {Freuet euch}. Hoje se diz {Kommt}, {Freut euch}. O pronome {euch} fica porque o verbo é {sich freuen}.') },
  ],
  examples: [
    { text: 'Fürchte dich nicht, Maria!', gloss: T('Não temas, Maria!') },
    { text: 'Freuet euch in dem HERRN allewege!', gloss: T('Alegrai-vos sempre no Senhor!') },
    { text: 'Kommet her zu mir alle, die ihr mühselig und beladen seid', gloss: T('Vinde a mim todos os que estais cansados e carregados.') },
    { text: 'Gib mir zu trinken!', gloss: T('Dá-me de beber!') },
  ],
  tables: [
    { caption: T('O imperativo'), head: [T('Verbo'), 'du', 'ihr', 'Sie'], rows: [['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'], ['geben', 'Gib!', 'Gebt!', 'Geben Sie!'], ['schlafen', 'Schlaf!', 'Schlaft!', 'Schlafen Sie!'], ['arbeiten', 'Arbeite!', 'Arbeitet!', 'Arbeiten Sie!'], ['sein', 'Sei!', 'Seid!', 'Seien Sie!'], ['aufstehen', 'Steh auf!', 'Steht auf!', 'Stehen Sie auf!']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase se diz a um só amigo?'), options: [T('Gebt mir Brot!'), T('Geben Sie mir Brot!'), T('Gib mir Brot!')], answer: 2, explanation: T('{Gib} é a forma de {du}; {Gebt} fala a vários; {Geben Sie} é formal.') },
  exercises: [
    { kind: 'fill', prompt: T('Diga a várias crianças, com {sein}: «___ fröhlich!» («Alegrai-vos», ao pé da letra «sede alegres»).'), answer: 'Seid', hint: T('É igual à forma do presente com {ihr}.'), explanation: T('Com {ihr}, o imperativo é o presente sem pronome.') },
    { kind: 'choose', prompt: T('«Fürchte dich nicht!» se dirige a:'), options: [T('várias pessoas, com {ihr}'), T('alguém tratado por {Sie}'), T('uma pessoa, com {du}')], answer: 2, explanation: T('O pronome {dich} é o de {du}. A vários seria {Fürchtet euch nicht!}') },
    { kind: 'match', prompt: T('Ligue a ordem a quem a ouve.'), pairs: [{ a: 'Geh!', b: T('um amigo') }, { a: 'Geht!', b: T('vários amigos') }, { a: 'Gehen Sie!', b: T('tratamento formal') }, { a: 'Gehen wir!', b: T('nós') }], answer: [0, 1, 2, 3], explanation: T('Só as formas com {Sie} e {wir} levam pronome.') },
  ],
};
