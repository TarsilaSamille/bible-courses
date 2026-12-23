import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('A quarta e a quinta declinação'),
  subtitle: T('fructus, manus, cornu; dies, fides'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['LUK.23.46', 'PSA.117.24', '1CO.13.13'],
  body: C(`Estas duas declinações têm poucos nomes, mas muito usados.

## A quarta: fructus

O nominativo e o genitivo se escrevem {fructus} «fruto». Quase todos os casos têm {u}: {fructum}, {fructui}, {fructuum}. A maioria é masculina: {spiritus} «espírito», {vultus} «rosto». {manus} «mão» é feminino: {manus mea}.

## Neutros da quarta

São raros: {cornu} «chifre», {genu} «joelho». O plural termina em {-ua}: {cornua}.

## A quinta: dies

{dies} «dia», genitivo {diei}. O {e} aparece em todos os casos. {res} «coisa», {fides} «fé» e {spes} «esperança» são femininos.

## O gênero de dies

{dies} costuma ser masculino. No singular pode também ser feminino, sobretudo para um dia marcado: {in illa die} «naquele dia».

## Domus

{domus} «casa» é feminino e mistura a quarta e a segunda: acusativo {domum}, ablativo {domo}, genitivo {domus}.`),
  vocab: [
    V('fructus', 'fructus', 'fruto (m., gen. fructus)'),
    V('manus', 'manus', 'mão (f., gen. manus)'),
    V('spiritus', 'spiritus', 'espírito, sopro (m., gen. spiritus)'),
    V('cornu', 'cornu', 'chifre (n., gen. cornus)'),
    V('domus', 'domus', 'casa (f., gen. domus)'),
    V('dies', 'dies', 'dia (m. ou f., gen. diei)'),
    V('res', 'res', 'coisa (f., gen. rei)'),
    V('fides', 'fides', 'fé (f., gen. fidei)'),
    V('spes', 'spes', 'esperança (f., gen. spei)'),
    V('caritas', 'caritas', 'amor, caridade (f., gen. caritatis)'),
  ],
  rules: [
    { n: '1', text: T('Quarta: genitivo {-us}, acusativo {-um}, ablativo {-u}.') },
    { n: '2', text: T('Quinta: genitivo {-ei}, acusativo {-em}, ablativo {-e}.') },
    { n: '3', text: T('{manus} e {domus} são femininos, apesar do final {-us}.') },
  ],
  notes: [
    { label: T('Um -us, três declinações'), text: T('{servus} é da segunda, {fructus} da quarta e {corpus} da terceira. O genitivo separa: {servi}, {fructus}, {corporis}.') },
  ],
  examples: [
    { text: 'Pater, in manus tuas commendo spiritum meum.', gloss: T('Pai, nas tuas mãos entrego o meu espírito.') },
    { text: 'Hæc est dies quam fecit Dominus', gloss: T('Este é o dia que o Senhor fez.') },
    { text: 'Nunc autem manent fides, spes, caritas', gloss: T('Agora, porém, permanecem a fé, a esperança e o amor.') },
  ],
  tables: [
    { caption: T('Quarta e quinta declinação'), head: [T('Caso'), 'Sing.', 'Plur.', 'Sing. n.', 'Plur. n.', 'Sing.', 'Plur.'], rows: [[T('Nominativo'), 'fructus', 'fructus', 'cornu', 'cornua', 'dies', 'dies'], [T('Genitivo'), 'fructus', 'fructuum', 'cornus', 'cornuum', 'diei', 'dierum'], [T('Dativo'), 'fructui', 'fructibus', 'cornu', 'cornibus', 'diei', 'diebus'], [T('Acusativo'), 'fructum', 'fructus', 'cornu', 'cornua', 'diem', 'dies'], [T('Ablativo'), 'fructu', 'fructibus', 'cornu', 'cornibus', 'die', 'diebus']] },
  ],
  exercise: { kind: 'choose', prompt: T('«A minha mão» é:'), options: [T('manus meus'), T('manus mea'), T('manus meum')], answer: 1, explanation: T('{manus} é feminino, e o adjetivo concorda com o gênero, não com o som.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Servus in ___ est» («o servo está na casa»; use {domus}).'), answer: 'domo', hint: T('Este caso segue a segunda declinação.'), explanation: T('{in} de lugar pede ablativo, e o de {domus} é {domo}.') },
    { kind: 'choose', prompt: T('Qual é o genitivo singular de {fides}?'), options: [T('fidem'), T('fidei'), T('fidis')], answer: 1, explanation: T('{fides} é da quinta declinação, que faz o genitivo singular em {-ei}.') },
    { kind: 'match', prompt: T('Ligue a forma de {fructus} ao sentido.'), pairs: [{ a: 'fructum', b: T('o fruto (objeto direto)') }, { a: 'fructui', b: T('ao fruto') }, { a: 'fructuum', b: T('dos frutos') }, { a: 'fructibus', b: T('aos frutos') }], answer: [0, 1, 2, 3], explanation: T('{-um} é acusativo singular, e {-uum}, com dois {u}, é genitivo plural.') },
  ],
};
