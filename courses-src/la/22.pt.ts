import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Comparativo e superlativo'),
  subtitle: T('fortis, fortior, fortissimus'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['JHN.14.28', '1CO.13.13', '1CO.15.9'],
  body: C(`O latim costuma marcar a comparação no próprio adjetivo, sem palavra separada para «mais».

## O comparativo

À base juntam-se {-ior} para masculino e feminino, e {-ius} para o neutro: {fortis}, {fortior} «mais forte», {fortius}. Ele segue a terceira declinação: {fortiorem}, {fortiores}. Mas o ablativo é em {-e} e o neutro plural em {-a}: {fortiore}, {fortiora}.

## Do que

Há dois modos. Com {quam}, o segundo termo fica no mesmo caso do primeiro: {Petrus fortior est quam Paulus}. Sem {quam}, vai no ablativo: {Petrus fortior est Paulo}. A Vulgata usa às vezes {super} com acusativo.

## O superlativo

{-issimus} é «o mais» ou «muito»: {fortissimus} «o mais forte, fortíssimo». Adjetivos em {-er} fazem {-errimus}: {pulcher}, {pulcherrimus} «belíssimo». Alguns em {-ilis} fazem {-illimus}: {facilis}, {facillimus} «facílimo».

## Os irregulares

São os mais usados: {bonus}, {melior}, {optimus}; {malus}, {pejor}, {pessimus}; {magnus}, {major}, {maximus}; {parvus}, {minor}, {minimus}.

## O melhor de todos

O grupo comparado vai no genitivo: {minimus Apostolorum} «o menor dos apóstolos».`),
  vocab: [
    V('quam', 'quam', 'do que'),
    V('fortior', 'fortis', 'mais forte'),
    V('melior', 'bonus', 'melhor'),
    V('major', 'magnus', 'maior'),
    V('minor', 'parvus', 'menor'),
    V('pejor', 'malus', 'pior'),
    V('parvus', 'parvus', 'pequeno'),
    V('pulcher', 'pulcher', 'belo'),
    V('facilis', 'facilis', 'fácil'),
    V('misericordia', 'misericordia', 'misericórdia (f.)'),
  ],
  rules: [
    { n: '1', text: T('Comparativo: {-ior} para masculino e feminino, {-ius} para neutro.') },
    { n: '2', text: T('«Do que»: {quam}, ou o ablativo sozinho.') },
    { n: '3', text: T('Superlativo: {-issimus}, {-errimus}, {-illimus}.') },
  ],
  notes: [
    { label: T('Comparativo por superlativo'), text: T('Em 1 Coríntios 13:13 a Vulgata usa {major} com genitivo para três coisas: {major autem horum est caritas}. O sentido é «a maior delas».') },
  ],
  examples: [
    { text: 'quia Pater major me est', gloss: T('Porque o Pai é maior do que eu.') },
    { text: 'Quoniam melior est misericordia tua super vitas', gloss: T('Pois a tua misericórdia é melhor do que as vidas.') },
    { text: 'Ego enim sum minimus Apostolorum', gloss: T('Pois eu sou o menor dos apóstolos.') },
  ],
  tables: [
    { caption: T('Os graus do adjetivo'), head: [T('Adjetivo'), T('Comparativo'), T('Superlativo'), T('Sentido')], rows: [['fortis', 'fortior, fortius', 'fortissimus', T('forte')], ['altus', 'altior, altius', 'altissimus', T('alto')], ['pulcher', 'pulchrior, pulchrius', 'pulcherrimus', T('belo')], ['facilis', 'facilior, facilius', 'facillimus', T('fácil')], ['bonus', 'melior, melius', 'optimus', T('bom')], ['malus', 'pejor, pejus', 'pessimus', T('mau')], ['magnus', 'major, majus', 'maximus', T('grande')], ['parvus', 'minor, minus', 'minimus', T('pequeno')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Pater major me est}, por que {me}?'), options: [T('é objeto direto'), T('é ablativo, «do que eu»'), T('é sujeito de {est}')], answer: 1, explanation: T('Sem {quam}, o segundo termo da comparação vai no ablativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Petrus ___ est quam servus» («Pedro é mais forte do que o servo»; use {fortis}).'), answer: 'fortior', hint: T('Comparativo masculino, nominativo.'), explanation: T('À base {fort-} junta-se o final do comparativo masculino e feminino.') },
    { kind: 'choose', prompt: T('«Uma palavra mais forte» ({verbum}, neutro) é:'), options: [T('verbum fortior'), T('verbum fortius'), T('verbum fortissimum')], answer: 1, explanation: T('O comparativo neutro termina em {-ius}. {fortissimum} é superlativo.') },
    { kind: 'match', prompt: T('Ligue o adjetivo ao comparativo.'), pairs: [{ a: 'bonus', b: 'melior' }, { a: 'malus', b: 'pejor' }, { a: 'magnus', b: 'major' }, { a: 'parvus', b: 'minor' }], answer: [0, 1, 2, 3], explanation: T('Estes quatro mudam de base, como «bom» e «melhor».') },
  ],
};
