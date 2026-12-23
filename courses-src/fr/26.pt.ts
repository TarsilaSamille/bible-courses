import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('tu e vous'),
  subtitle: T('tu es, vous êtes'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.14.9', 'LUK.1.28', 'MAT.5.13', 'MAT.6.9'],
  body: C(`O francês tem duas maneiras de falar com alguém, e a escolha mostra a relação entre as pessoas.

## tu

É para uma pessoa só: família, amigos, crianças, colegas próximos. O verbo é o de {tu}: {tu viens?} «vens? você vem?».

## vous

Tem dois usos. No plural, serve para qualquer grupo. No singular, é o tratamento de respeito, como «o senhor, a senhora»: {vous venez, madame?}. O verbo é sempre o de {vous}, mesmo para uma pessoa.

O adjetivo, porém, segue a realidade: {vous êtes prêt} para um homem, {vous êtes prête} para uma mulher, {vous êtes prêts} para vários.

## Com um desconhecido

Comece com {vous}. Passa-se a {tu} quando os dois concordam. Os verbos são {tutoyer} «tratar por tu» e {vouvoyer} «tratar por vous».

## Na Bíblia

Na Segond, {vous} é plural: Jesus diz {tu} a uma pessoa e {vous} ao grupo. A Deus também se diz {tu}: {que ton nom soit sanctifié}. Assim o texto francês mostra com quantos se fala.`),
  vocab: [
    V('tu', 'tu', 'tu, você'),
    V('vous', 'vous', 'vós, vocês, o senhor'),
    V('madame', 'madame', 'senhora'),
    V('monsieur', 'monsieur', 'senhor'),
    V('prêt', 'prêt', 'pronto'),
    V('tutoyer', 'tutoyer', 'tratar por tu'),
    V('vouvoyer', 'vouvoyer', 'tratar por vous'),
    V('grâce', 'grâce', 'graça'),
    V('sel', 'sel', 'sal'),
    V('nom', 'nom', 'nome'),
  ],
  rules: [
    { n: '1', text: T('{tu}: uma pessoa próxima, e Deus na oração.') },
    { n: '2', text: T('{vous}: várias pessoas, ou uma só com respeito.') },
    { n: '3', text: T('Com {vous}, o verbo fica no plural e o adjetivo segue a realidade.') },
  ],
  notes: [
    { label: T('Orações antigas'), text: T('Orações mais antigas tratam Deus por {vous}. O Pai-Nosso já foi rezado assim: {Notre Père qui êtes aux cieux}. A Segond diz {Notre Père qui es aux cieux}.') },
  ],
  examples: [
    { text: 'Il y a si longtemps que je suis avec vous, et tu ne m’as pas connu, Philippe!', gloss: T('Há tanto tempo estou convosco, e tu não me conheceste, Filipe!') },
    { text: 'le Seigneur est avec toi', gloss: T('O Senhor está contigo.') },
    { text: 'Vous êtes le sel de la terre', gloss: T('Vós sois o sal da terra.') },
  ],
  tables: [
    { caption: T('Escolher o tratamento'), head: [T('Com quem'), T('Palavra'), T('Exemplo')], rows: [[T('um amigo'), 'tu', 'tu es prêt'], [T('uma senhora desconhecida'), 'vous', 'vous êtes prête'], [T('dois amigos'), 'vous', 'vous êtes prêts'], [T('Deus, na Segond'), 'tu', 'tu es avec moi']] },
  ],
  exercise: { kind: 'choose', prompt: T('A um senhor desconhecido, com respeito, diz-se:'), options: [T('Tu es prêt?'), T('Vous êtes prêts?'), T('Vous êtes prêt?')], answer: 2, explanation: T('O respeito pede {vous}, e o adjetivo fica no singular, porque é uma pessoa só.') },
  exercises: [
    { kind: 'fill', prompt: T('Passe «tu parles» para a forma de respeito: «vous ___».'), answer: 'parlez', hint: T('O verbo vai para a segunda pessoa do plural.'), explanation: T('{vous} leva o final {-ez}, mesmo quando se fala com uma pessoa só.') },
    { kind: 'choose', prompt: T('Em João 14.9, a quem se refere {vous} em {je suis avec vous}?'), options: [T('só a Filipe, com respeito'), T('ao Pai'), T('ao grupo dos discípulos')], answer: 2, explanation: T('A Filipe, Jesus diz {tu} na mesma frase. {vous} é o grupo todo.') },
    { kind: 'match', prompt: T('Ligue a forma de {tu} à de {vous}.'), pairs: [{ a: 'tu as', b: 'vous avez' }, { a: 'tu es', b: 'vous êtes' }, { a: 'tu fais', b: 'vous faites' }, { a: 'tu dis', b: 'vous dites' }], answer: [0, 1, 2, 3], explanation: T('{êtes}, {faites} e {dites} são as formas de {vous} que não terminam em {-ez}.') },
  ],
};
