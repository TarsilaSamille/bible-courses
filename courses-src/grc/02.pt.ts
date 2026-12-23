import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('O artigo e os casos'),
  subtitle: T('ὁ, ἡ, τό'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.1.1-5', 'JHN.8.12'],
  body: C(`O artigo grego acompanha o nome e mostra três coisas: gênero, número e caso.

## Três gêneros

{ὁ} (ho) é masculino: {ὁ λόγος} (ho logos) «a palavra». {ἡ} (hē) é feminino: {ἡ ζωή} (hē zōē) «a vida». {τό} (to) é neutro: {τὸ φῶς} (to phōs) «a luz». O gênero é da palavra grega e pode ser outro em português.

## O que é um caso

Caso é a forma que a palavra toma conforme o papel na frase. O nominativo marca o sujeito: {ὁ κόσμος} (ho kosmos) «o mundo». O genitivo responde a «de quem, de quê»: {τοῦ κόσμου} (tou kosmou) «do mundo». O dativo responde a «a quem, em quê»: {τῷ κόσμῳ} (tō kosmō) «ao mundo». O acusativo marca o objeto: {τὸν κόσμον} (ton kosmon).

## A ordem é livre

Como a forma já diz o papel, o sujeito pode vir no fim. Em {θεὸς ἦν ὁ λόγος} (theos ēn ho logos), o artigo está com {λόγος}: ele é o sujeito. A frase diz «a Palavra era Deus».

## Não há «um»

O grego não tem artigo indefinido. {ἄνθρωπος} (anthrōpos) sozinho pode ser «homem» ou «um homem».`),
  vocab: [
    V('ὁ', 'ὁ', 'o, a'),
    V('κόσμος', 'κόσμος', 'mundo'),
    V('ζωή', 'ζωή', 'vida'),
    V('φῶς', 'φῶς', 'luz'),
    V('ἄνθρωπος', 'ἄνθρωπος', 'ser humano, homem'),
    V('σκοτία', 'σκοτία', 'escuridão, trevas'),
    V('ἦν', 'εἰμί', 'era, estava'),
    V('ἐν', 'ἐν', 'em (com dativo)'),
    V('ἐγώ', 'ἐγώ', 'eu'),
  ],
  rules: [
    { n: '1', text: T('O artigo concorda com o nome em gênero, número e caso.') },
    { n: '2', text: T('Nominativo: sujeito. Genitivo: «de». Dativo: «a, em». Acusativo: objeto.') },
    { n: '3', text: T('No neutro, o nominativo e o acusativo são iguais: {τό}, {τά}.') },
  ],
  notes: [
    { label: T('Artigo com nomes de pessoa'), text: T('O grego costuma pôr artigo diante de nomes próprios: {ὁ Ἰησοῦς} (ho Iēsous). Em português o uso do artigo com nome de pessoa varia de região para região, e nas traduções da Bíblia ele em geral não aparece.') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου', translit: 'egō eimi to phōs tou kosmou', gloss: T('Eu sou a luz do mundo.') },
    { text: 'καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', translit: 'kai to phōs en tē skotia phainei', gloss: T('E a luz brilha na escuridão.') },
    { text: 'καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων', translit: 'kai hē zōē ēn to phōs tōn anthrōpōn', gloss: T('E a vida era a luz dos seres humanos.') },
  ],
  tables: [
    { caption: T('O artigo definido'), head: [T('Caso'), T('Masculino'), T('Feminino'), T('Neutro')], rows: [[T('nominativo singular'), 'ὁ', 'ἡ', 'τό'], [T('genitivo singular'), 'τοῦ', 'τῆς', 'τοῦ'], [T('dativo singular'), 'τῷ', 'τῇ', 'τῷ'], [T('acusativo singular'), 'τόν', 'τήν', 'τό'], [T('nominativo plural'), 'οἱ', 'αἱ', 'τά'], [T('genitivo plural'), 'τῶν', 'τῶν', 'τῶν'], [T('dativo plural'), 'τοῖς', 'ταῖς', 'τοῖς'], [T('acusativo plural'), 'τούς', 'τάς', 'τά']] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {τοῦ κόσμου}?'), options: [T('ao mundo'), T('os mundos'), T('do mundo')], answer: 2, explanation: T('{τοῦ} é genitivo singular, o caso de «de».') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha o artigo no dativo: «ἐν ___ σκοτίᾳ» («na escuridão»).'), answer: 'τῇ', hint: T('{σκοτία} é feminino, aqui no singular.'), explanation: T('O dativo feminino singular do artigo é {τῇ}, com iota embaixo.') },
    { kind: 'choose', prompt: T('Qual é o sujeito de {θεὸς ἦν ὁ λόγος}?'), options: [T('θεός'), T('ἦν'), T('ὁ λόγος')], answer: 2, explanation: T('O artigo {ὁ} aponta o sujeito, mesmo no fim: «a Palavra era Deus».') },
    { kind: 'match', prompt: T('Ligue o artigo à sua descrição.'), pairs: [{ a: 'ὁ', b: T('sujeito, masculino singular') }, { a: 'τήν', b: T('objeto, feminino singular') }, { a: 'τῶν', b: T('genitivo plural') }, { a: 'ταῖς', b: T('dativo, feminino plural') }], answer: [0, 1, 2, 3], explanation: T('{τῶν} serve aos três gêneros; os outros três mostram também o gênero.') },
  ],
};
