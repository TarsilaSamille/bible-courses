import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('Adjetivos da terceira e números'),
  subtitle: T('omnis, omne; unus, duo, tres'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['MRK.12.29', 'LUK.15.11', 'MAT.11.30'],
  body: C(`Nem todo adjetivo segue {bonus}. Muitos seguem a terceira declinação.

## Duas formas no nominativo

{omnis} «todo, toda» serve ao masculino e ao feminino, e {omne} ao neutro: {omnis homo}, {omnis civitas}, {omne verbum}. Assim também {fortis} «forte» e {suavis} «suave».

## Uma forma ou três

{potens, potentis} «poderoso» tem uma só forma para os três gêneros. Alguns têm três: {acer}, {acris}, {acre} «agudo».

## Os casos

O ablativo singular costuma terminar em {-i}: {omni}. O neutro plural termina em {-ia}, {omnia}, e o genitivo plural em {-ium}, {omnium}.

## Os números

{unus}, {duo} e {tres} se declinam. {unus} tem três gêneros: {unus}, {una}, {unum}, com genitivo {unius} e dativo {uni}. De quatro a dez não mudam: {quatuor}, {quinque}, {sex}, {septem}, {octo}, {novem}, {decem}.

## Mil

{mille} «mil» não se declina. O plural {milia} «milhares» sim, e pede genitivo: {duo milia hominum}.`),
  vocab: [
    V('omnis', 'omnis', 'todo, cada'),
    V('fortis', 'fortis', 'forte'),
    V('suavis', 'suavis', 'suave, doce'),
    V('humilis', 'humilis', 'humilde'),
    V('potens', 'potens', 'poderoso (gen. potentis)'),
    V('unus', 'unus', 'um'),
    V('duo', 'duo', 'dois'),
    V('tres', 'tres', 'três'),
    V('septem', 'septem', 'sete'),
    V('decem', 'decem', 'dez'),
    V('primus', 'primus', 'primeiro'),
    V('secundus', 'secundus', 'segundo'),
  ],
  rules: [
    { n: '1', text: T('{omnis} para masculino e feminino, {omne} para neutro.') },
    { n: '2', text: T('Adjetivo da terceira: ablativo em {-i}, neutro plural em {-ia}.') },
    { n: '3', text: T('Declinam-se {unus}, {duo}, {tres}; de {quatuor} a {decem}, não.') },
  ],
  notes: [
    { label: T('Finais diferentes, mesma concordância'), text: T('Nome e adjetivo podem ser de declinações diferentes: {in omni terra}, {servus fortis}. O que combina é gênero, número e caso.') },
  ],
  examples: [
    { text: 'Dominus Deus tuus, Deus unus est', gloss: T('O Senhor teu Deus é um só Deus.') },
    { text: 'Homo quidam habuit duos filios', gloss: T('Certo homem teve dois filhos.') },
    { text: 'Jugum enim meum suave est', gloss: T('Pois o meu jugo é suave.') },
  ],
  tables: [
    { caption: T('O adjetivo omnis'), head: [T('Caso'), 'Sing. m., f.', 'Sing. n.', 'Plur. m., f.', 'Plur. n.'], rows: [[T('Nominativo'), 'omnis', 'omne', 'omnes', 'omnia'], [T('Genitivo'), 'omnis', 'omnis', 'omnium', 'omnium'], [T('Dativo'), 'omni', 'omni', 'omnibus', 'omnibus'], [T('Acusativo'), 'omnem', 'omne', 'omnes', 'omnia'], [T('Ablativo'), 'omni', 'omni', 'omnibus', 'omnibus']] },
    { caption: T('Dois e três'), head: [T('Caso'), '2 m.', '2 f.', '2 n.', '3 m., f.', '3 n.'], rows: [[T('Nominativo'), 'duo', 'duæ', 'duo', 'tres', 'tria'], [T('Genitivo'), 'duorum', 'duarum', 'duorum', 'trium', 'trium'], [T('Dativo'), 'duobus', 'duabus', 'duobus', 'tribus', 'tribus'], [T('Acusativo'), 'duos', 'duas', 'duo', 'tres', 'tria'], [T('Ablativo'), 'duobus', 'duabus', 'duobus', 'tribus', 'tribus']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Jugo suave» ({jugum}, neutro) é:'), options: [T('jugum suavis'), T('jugum suavum'), T('jugum suave')], answer: 2, explanation: T('O neutro singular destes adjetivos termina em {-e}. {suavis} é masculino e feminino.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «cum ___ filiis» («com três filhos»; use {tres}).'), answer: 'tribus', hint: T('{cum} pede ablativo, e aqui o número se declina.'), explanation: T('O ablativo de {tres} é {tribus}, como nos nomes da terceira declinação.') },
    { kind: 'choose', prompt: T('Usado sozinho, {omnia} quer dizer:'), options: [T('todas as mulheres'), T('todo homem'), T('todas as coisas')], answer: 2, explanation: T('{omnia} é neutro plural, e o neutro sem nome fala de coisas.') },
    { kind: 'match', prompt: T('Ligue o número ao sentido.'), pairs: [{ a: 'septem', b: T('sete') }, { a: 'novem', b: T('nove') }, { a: 'decem', b: T('dez') }, { a: 'quinque', b: T('cinco') }], answer: [0, 1, 2, 3], explanation: T('De quatro a dez, o número tem uma só forma.') },
  ],
};
