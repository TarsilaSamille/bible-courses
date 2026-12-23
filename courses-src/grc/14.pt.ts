import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('A terceira declinação'),
  subtitle: T('σάρξ, σαρκός; πνεῦμα, πνεύματος'),
  section: T('O nome e o artigo'),
  bibleRef: ['JHN.1.14', 'JHN.4.24', 'JHN.3.6', 'MAT.28.19'],
  body: C(`A terceira declinação reúne nomes dos três gêneros. O nominativo costuma esconder o radical; o genitivo o mostra.

## Achar o radical

Tire {-ος} do genitivo: {σάρξ}, {σαρκός} dá {σαρκ-} «carne». {πνεῦμα}, {πνεύματος} dá {πνευματ-} «espírito». Por isso o dicionário traz as duas formas.

## Os finais

Depois do radical vêm {-ος}, {-ι}, {-α} no singular e {-ες}, {-ων}, {-σι(ν)}, {-ας} no plural: {σαρκός}, {σαρκί}, {σάρκα}. No dativo plural o {σ} se funde: {σαρκ} + {σίν} dá {σαρξίν}.

## Neutros em {-μα}

São muitos: {ὄνομα} «nome», {σῶμα} «corpo», {αἷμα} «sangue», {θέλημα} «vontade». Nominativo e acusativo são iguais, e o plural é em {-ατα}: {ὀνόματα}.

## Família

{πατήρ} «pai» perde o {ε} em alguns casos: {πατρός}, {πατρί}, mas {πατέρα}. Assim também {μήτηρ} «mãe».

## Nomes como {πόλις}

{πόλις} «cidade» e {πίστις} «fé» têm genitivo em {-εως}: {πόλεως}, {πίστεως}. São femininos.`),
  vocab: [
    V('σάρξ', 'σάρξ', 'carne'),
    V('πνεῦμα', 'πνεῦμα', 'espírito, vento'),
    V('ὄνομα', 'ὄνομα', 'nome'),
    V('σῶμα', 'σῶμα', 'corpo'),
    V('αἷμα', 'αἷμα', 'sangue'),
    V('μήτηρ', 'μήτηρ', 'mãe'),
    V('πόλις', 'πόλις', 'cidade'),
    V('πίστις', 'πίστις', 'fé'),
    V('χάρις', 'χάρις', 'graça'),
    V('ὕδωρ', 'ὕδωρ', 'água'),
    V('νύξ', 'νύξ', 'noite'),
  ],
  rules: [
    { n: '1', text: T('Radical: genitivo singular sem {-ος}.') },
    { n: '2', text: T('Nomes em {-μα}, genitivo {-ματος}, são neutros.') },
    { n: '3', text: T('Nomes em {-ις}, genitivo {-εως}, são quase todos femininos.') },
  ],
  notes: [
    { label: T('Espírito e vento'), text: T('{πνεῦμα} pode ser «espírito» ou «vento». Em João 3:8 a mesma palavra aparece com os dois sentidos. O artigo é {τό}, porque o gênero da palavra é neutro; isso é gramática, não descrição.') },
  ],
  examples: [
    { text: 'καὶ ὁ λόγος σὰρξ ἐγένετο', translit: 'kai ho logos sarx egeneto', gloss: T('E a Palavra se fez carne.') },
    { text: 'πνεῦμα ὁ θεός', translit: 'pneuma ho theos', gloss: T('Deus é espírito.') },
    { text: 'τὸ γεγεννημένον ἐκ τῆς σαρκὸς σάρξ ἐστιν', translit: 'to gegennēmenon ek tēs sarkos sarx estin', gloss: T('O que nasceu da carne é carne.') },
    { text: 'εἰς τὸ ὄνομα τοῦ πατρὸς καὶ τοῦ υἱοῦ καὶ τοῦ ἁγίου πνεύματος', translit: 'eis to onoma tou patros kai tou hyiou kai tou hagiou pneumatos', gloss: T('em nome do Pai e do Filho e do Espírito Santo') },
  ],
  tables: [
    { caption: T('A terceira declinação'), head: [T('Caso'), 'σάρξ', 'πνεῦμα', 'πατήρ', 'πόλις'], rows: [[T('nominativo singular'), 'σάρξ', 'πνεῦμα', 'πατήρ', 'πόλις'], [T('genitivo singular'), 'σαρκός', 'πνεύματος', 'πατρός', 'πόλεως'], [T('dativo singular'), 'σαρκί', 'πνεύματι', 'πατρί', 'πόλει'], [T('acusativo singular'), 'σάρκα', 'πνεῦμα', 'πατέρα', 'πόλιν'], [T('nominativo plural'), 'σάρκες', 'πνεύματα', 'πατέρες', 'πόλεις'], [T('genitivo plural'), 'σαρκῶν', 'πνευμάτων', 'πατέρων', 'πόλεων'], [T('dativo plural'), 'σαρξί(ν)', 'πνεύμασι(ν)', 'πατράσι(ν)', 'πόλεσι(ν)'], [T('acusativo plural'), 'σάρκας', 'πνεύματα', 'πατέρας', 'πόλεις']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que forma mostra o radical de {σάρξ}?'), options: [T('o nominativo {σάρξ}'), T('o dativo plural {σαρξίν}'), T('o genitivo {σαρκός}')], answer: 2, explanation: T('Sem o {-ος} fica {σαρκ-}. No nominativo e no dativo plural o {κ} está fundido com o {σ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Ponha {πατήρ} no genitivo singular: «ὁ υἱὸς τοῦ ___».'), answer: ['πατρός', 'πατρὸς'], hint: T('O {ε} do radical some.'), explanation: T('{πατρ-} + {-ός}: {ὁ υἱὸς τοῦ πατρός} «o filho do pai».') },
    { kind: 'choose', prompt: T('Qual artigo acompanha {ὄνομα} no nominativo?'), options: [T('ἡ'), T('ὁ'), T('τό')], answer: 2, explanation: T('Os nomes em {-μα} com genitivo em {-ματος} são neutros.') },
    { kind: 'match', prompt: T('Ligue o nominativo ao genitivo.'), pairs: [{ a: 'πνεῦμα', b: 'πνεύματος' }, { a: 'σάρξ', b: 'σαρκός' }, { a: 'πόλις', b: 'πόλεως' }, { a: 'μήτηρ', b: 'μητρός' }], answer: [0, 1, 2, 3], explanation: T('O genitivo revela o radical que o nominativo esconde.') },
  ],
};
