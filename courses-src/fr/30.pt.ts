import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Os relativos'),
  subtitle: T('qui, que, dont, où'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.4.14', 'JHN.1.15', 'LUK.15.13', 'JHN.15.3'],
  body: C(`O relativo junta duas frases e evita repetir o nome. A escolha entre {qui} e {que} depende do papel dele na segunda frase, não de ser pessoa ou coisa.

## qui e que

{qui} é o sujeito, e o verbo vem logo depois: {l’homme qui parle} «o homem que fala». {que} é o objeto direto, e depois dele vem outro sujeito: {l’homme que je vois} «o homem que vejo».

{que} vira {qu’} antes de vogal; {qui} nunca perde o {i}. Em português, os dois são «que».

## dont

Substitui {de} + nome: {l’homme dont je parle} «o homem de quem falo», {la femme dont le fils est malade} «a mulher cujo filho está doente».

## où

Serve para lugar e também para tempo: {le pays où il habite} «o país onde ele mora», {le jour où il est né} «o dia em que nasceu».

## Com outras preposições

Pessoa: preposição + {qui}: {l’ami avec qui je parle}. Coisa: {lequel}, {laquelle}: {la maison dans laquelle il entre}.

## O que

{ce qui} é sujeito, {ce que} é objeto: {je crois ce que tu dis} «creio no que dizes».`),
  vocab: [
    V('qui', 'qui', 'que, quem (sujeito)'),
    V('que', 'que', 'que (objeto)'),
    V('dont', 'dont', 'de que, de quem, cujo'),
    V('lequel', 'lequel', 'o qual'),
    V('pays', 'pays', 'país, terra'),
    V('éloigné', 'éloigné', 'distante'),
    V('annoncer', 'annoncer', 'anunciar'),
    V('malade', 'malade', 'doente'),
    V('bien', 'bien', 'bem; bens'),
    V('comprendre', 'comprendre', 'compreender'),
  ],
  rules: [
    { n: '1', text: T('{qui} + verbo; {que} + sujeito + verbo.') },
    { n: '2', text: T('{dont} guarda um {de} escondido.') },
    { n: '3', text: T('{où} para lugar e tempo.') },
  ],
  notes: [
    { label: T('A concordância com que'), text: T('Como {que} é um objeto direto antes do verbo, o particípio com {avoir} concorda: {la parole que je vous ai annoncée} (João 15.3) tem {-e} por causa de {parole}.') },
  ],
  examples: [
    { text: 'celui qui boira de l’eau que je lui donnerai n’aura jamais soif', gloss: T('Aquele que beber da água que eu lhe darei nunca terá sede.') },
    { text: 'C’est celui dont j’ai dit', gloss: T('É aquele de quem eu disse.') },
    { text: 'un pays éloigné, où il dissipa son bien', gloss: T('Um país distante, onde desperdiçou os seus bens.') },
  ],
  tables: [
    { caption: T('Escolher o relativo'), head: [T('Papel'), T('Forma'), T('Exemplo')], rows: [[T('sujeito'), 'qui', 'le berger qui parle'], [T('objeto direto'), 'que', 'le berger que je vois'], [T('com de'), 'dont', 'le berger dont je parle'], [T('lugar, tempo'), 'où', 'le pays où il va'], [T('preposição + pessoa'), 'à qui, avec qui', 'le berger à qui je parle']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «l’homme ___ parle» («o homem que fala»).'), options: [T('qui'), T('que'), T('dont')], answer: 0, explanation: T('O verbo vem logo depois, sem outro sujeito: o relativo é o sujeito.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «le jour ___ il viendra» («o dia em que ele virá»).'), answer: 'où', hint: T('É a mesma palavra que se usa para lugar.'), explanation: T('Para tempo também se usa {où}, com acento. {ou} sem acento é «ou».') },
    { kind: 'choose', prompt: T('«O homem de quem falo» é:'), options: [T('l’homme dont je parle'), T('l’homme que je parle'), T('l’homme où je parle')], answer: 0, explanation: T('Diz-se {parler de quelqu’un}, e {dont} contém esse {de}.') },
    { kind: 'match', prompt: T('Ligue o relativo ao seu papel.'), pairs: [{ a: 'qui', b: T('sujeito') }, { a: 'que', b: T('objeto direto') }, { a: 'dont', b: T('complemento com {de}') }, { a: 'où', b: T('lugar ou tempo') }], answer: [0, 1, 2, 3], explanation: T('Pergunte o que o relativo faz na segunda frase, e a forma aparece.') },
  ],
};
