import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('O gênero pela terminação'),
  subtitle: T('la vérité, le commandement'),
  section: T('O nome'),
  bibleRef: ['JHN.13.34', '1CO.13.13', 'JHN.10.16'],
  body: C(`Quando o nome fala de coisas, o gênero não tem lógica visível. Mas o final da palavra dá boas pistas.

## Finais femininos

{-tion} e {-sion}: {la nation} «a nação». {-té}: {la vérité}. {-ance} e {-ence}: {l’espérance} «a esperança». {-esse}: {la sagesse} «a sabedoria». {-ure}: {la nourriture} «o alimento».

## Finais masculinos

{-ment}: {le commandement} «o mandamento». {-age}: {le village} «a aldeia». {-eau}: {le troupeau} «o rebanho». {-ier}: {le sentier}.

## As exceções

São pistas, não leis. {le silence} é masculino. {l’eau}, {l’image} e {la page} são femininos.

## O final em -e não decide

Há muitos masculinos em {-e}: {le livre} «o livro», {le temple} «o templo». E femininos: {la table} «a mesa».

## Não confie no português

{la mer} «o mar» e {la dent} «o dente» são femininos em francês. {l’arbre} «a árvore» é masculino. Aprenda cada nome com {un} ou {une}, que mostram o gênero até antes de vogal: {un arbre}, {une image}.`),
  vocab: [
    V('nation', 'nation', 'nação'),
    V('espérance', 'espérance', 'esperança'),
    V('sagesse', 'sagesse', 'sabedoria'),
    V('commandement', 'commandement', 'mandamento'),
    V('village', 'village', 'aldeia'),
    V('troupeau', 'troupeau', 'rebanho'),
    V('livre', 'livre', 'livro'),
    V('table', 'table', 'mesa'),
    V('arbre', 'arbre', 'árvore'),
    V('dent', 'dent', 'dente'),
    V('charité', 'charité', 'caridade, amor'),
  ],
  rules: [
    { n: '1', text: T('Femininos em geral: {-tion}, {-sion}, {-té}, {-ance}, {-ence}, {-esse}, {-ure}.') },
    { n: '2', text: T('Masculinos em geral: {-ment}, {-age}, {-eau}, {-ier}.') },
    { n: '3', text: T('Antes de vogal, {l’} esconde o gênero: aprenda com {un} ou {une}.') },
  ],
  notes: [
    { label: T('Nomes em -eur'), text: T('Os que falam de sentimentos ou qualidades costumam ser femininos: {la douleur} «a dor», {la peur} «o medo». Mas {le bonheur} «a felicidade» e {l’honneur} «a honra» são masculinos.') },
  ],
  examples: [
    { text: 'la foi, l’espérance, la charité', gloss: T('A fé, a esperança, o amor.') },
    { text: 'Je vous donne un commandement nouveau', gloss: T('Dou-vos um mandamento novo.') },
    { text: 'il y aura un seul troupeau, un seul berger', gloss: T('Haverá um só rebanho, um só pastor.') },
  ],
  tables: [
    { caption: T('Pistas de gênero'), head: [T('Final'), T('Gênero'), T('Exemplo')], rows: [['-tion', T('feminino'), 'la nation'], ['-té', T('feminino'), 'la vérité'], ['-ance, -ence', T('feminino'), 'l’espérance'], ['-ment', T('masculino'), 'le commandement'], ['-age', T('masculino'), 'le village'], ['-eau', T('masculino'), 'le troupeau']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual destes nomes é feminino?'), options: [T('nation'), T('village'), T('commandement')], answer: 0, explanation: T('{-tion} é final feminino; {-age} e {-ment} são em geral masculinos.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «um» ou «uma» em francês: «___ troupeau».'), answer: 'un', hint: T('Olhe o final {-eau}.'), explanation: T('{troupeau} é masculino, como a maioria dos nomes em {-eau}.') },
    { kind: 'choose', prompt: T('Qual destes nomes foge à pista e é masculino?'), options: [T('silence'), T('espérance'), T('patience')], answer: 0, explanation: T('{-ance} e {-ence} são finais femininos em geral, mas se diz {le silence}.') },
    { kind: 'match', prompt: T('Ligue o nome ao sentido.'), pairs: [{ a: 'l’espérance', b: T('a esperança') }, { a: 'la dent', b: T('o dente') }, { a: 'le troupeau', b: T('o rebanho') }, { a: 'la sagesse', b: T('a sabedoria') }], answer: [0, 1, 2, 3], explanation: T('O gênero vem com a palavra francesa, não com a tradução: {la dent} é feminino.') },
  ],
};
