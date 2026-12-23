import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Comparar'),
  subtitle: T('más grande que, tan fuerte como, el mayor'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['1CO.13.13', 'JHN.15.13', 'JHN.10.29'],
  body: C(`Para comparar, o espanhol usa {más}, {menos} e {tan}.

## Mais e menos

{más} ou {menos} + adjetivo + {que}: {más fuerte que él} «mais forte do que ele». Antes de um nome ou pronome basta {que}, onde nós dizemos «do que».

## Igualdade

{tan} + adjetivo + {como}: {tan fuerte como él} «tão forte quanto ele». Com um nome, {tanto} concorda: {tanta fe como él} «tanta fé quanto ele».

## Quatro irregulares

{bueno} faz {mejor} «melhor»; {malo}, {peor} «pior»; {grande}, {mayor} «maior»; {pequeño}, {menor} «menor». Com pessoas, {mayor} e {menor} falam de idade: {el hijo menor} «o filho mais novo». Para o tamanho físico também se diz {más grande} e {más pequeño}.

## Antes de número

Quantidade se diz com {de}: {más de veinte ovejas} «mais de vinte ovelhas».

## O mais de todos

Põe-se o artigo, e o grupo vem com {de}: {la ciudad más grande del país} «a maior cidade do país». Sem comparar com ninguém, usa-se {-ísimo}: {santo}, {santísimo}; {grande}, {grandísimo}.`),
  vocab: [
    V('más', 'más', 'mais'),
    V('menos', 'menos', 'menos'),
    V('mejor', 'mejor', 'melhor'),
    V('peor', 'peor', 'pior'),
    V('mayor', 'mayor', 'maior; mais velho'),
    V('menor', 'menor', 'menor; mais novo'),
    V('pequeño', 'pequeño', 'pequeno'),
    V('ciudad', 'ciudad', 'cidade'),
    V('fe', 'fe', 'fé'),
    V('oveja', 'oveja', 'ovelha'),
  ],
  rules: [
    { n: '1', text: T('{más} ou {menos} … {que}; {tan} … {como}.') },
    { n: '2', text: T('{mejor}, {peor}, {mayor}, {menor} não levam {más}.') },
    { n: '3', text: T('Quantidade: {más de} + número.') },
  ],
  notes: [
    { label: T('Altísimo'), text: T('Na Bíblia, {el Altísimo} é um nome de Deus. Vem de {alto} «alto» + {-ísimo}: «o que está acima de tudo».') },
  ],
  examples: [
    { text: 'pero el mayor de ellos es el amor', gloss: T('Mas o maior deles é o amor.') },
    { text: 'Nadie tiene mayor amor que este', gloss: T('Ninguém tem amor maior do que este.') },
    { text: 'Este hombre es tan fuerte como su padre.', gloss: T('Este homem é tão forte quanto o pai.') },
  ],
  tables: [
    { caption: T('Adjetivo e comparativo'), head: [T('Adjetivo'), T('Comparativo'), T('O mais de todos')], rows: [['bueno', 'mejor', 'el mejor'], ['malo', 'peor', 'el peor'], ['grande', 'mayor', 'el mayor'], ['pequeño', 'menor', 'el menor'], ['fuerte', 'más fuerte', 'el más fuerte']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: {Pedro es tan alto ___ su padre}.'), options: [T('que'), T('de'), T('como')], answer: 2, explanation: T('A igualdade se faz com {tan} … {como}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Este pan es bueno, pero ese es ___» (comparativo de {bueno}).'), answer: 'mejor', hint: T('É um dos quatro irregulares.'), explanation: T('O comparativo de {bueno} é {mejor}, sem {más}.') },
    { kind: 'choose', prompt: T('Qual quer dizer que há 21 ovelhas ou mais?'), options: [T('menos de veinte ovejas'), T('unas veinte ovejas'), T('más de veinte ovejas')], answer: 2, explanation: T('{más de} + número indica quantidade superior. {unas veinte} seria «umas vinte», aproximado.') },
    { kind: 'match', prompt: T('Ligue os contrários.'), pairs: [{ a: 'más', b: 'menos' }, { a: 'mejor', b: 'peor' }, { a: 'mayor', b: 'menor' }, { a: 'alto', b: 'bajo' }], answer: [0, 1, 2, 3], explanation: T('{mejor} e {peor} falam de qualidade; {mayor} e {menor}, de tamanho ou idade.') },
  ],
};
