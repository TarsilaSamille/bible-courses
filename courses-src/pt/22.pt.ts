import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('O adjetivo e seus graus'),
  subtitle: T('mais forte, tão forte quanto, o melhor, muito bom'),
  section: T('O adjetivo e o advérbio'),
  bibleRef: ['MRK.1.7', 'MAT.12.6', '1CO.13.13', 'GEN.1.31'],
  body: C(`O adjetivo diz como algo é e combina com o nome: {roupa nova}, {céus novos}. Em geral vem depois do nome; antes, soa mais solene: {verdes pastos}.

## Comparar

Mais: {mais forte do que eu}. Menos: {menos forte do que ele}. Igual: {tão forte quanto ele} ou {tão forte como ele}. Em {do que}, o {do} pode faltar: {mais forte que eu}.

## Os quatro irregulares

{bom} faz {melhor}; {mau} e {ruim} fazem {pior}; {grande} faz {maior}; {pequeno} faz {menor}. São iguais no masculino e no feminino: {o maior templo}, {a maior casa}. A norma evita {mais bom} e {mais grande} na comparação simples.

## O primeiro de um grupo

Com artigo: {o filho mais novo}, {o maior destes}, {a melhor roupa}. O grupo vem com {de}.

## Muito alto grau

{muito bom}, ou o final {-íssimo}: {alto}, {altíssimo}; {santo}, {santíssimo}. {o Altíssimo} é um título de Deus. {ótimo} é «muito bom», e {péssimo} é «muito ruim».`),
  vocab: [
    V('forte', 'forte', 'que tem força'),
    V('grande', 'grande', 'de tamanho elevado'),
    V('pequeno', 'pequeno', 'de tamanho reduzido'),
    V('melhor', 'melhor', 'mais bom'),
    V('pior', 'pior', 'mais ruim'),
    V('maior', 'maior', 'mais elevado em tamanho ou valor'),
    V('menor', 'menor', 'mais reduzido'),
    V('novo', 'novo', 'que existe há pouco'),
    V('templo', 'templo', 'casa de culto'),
    V('roupa', 'roupa', 'o que se veste'),
  ],
  rules: [
    { n: '1', text: T('{mais} ou {menos} + adjetivo + {do que}.') },
    { n: '2', text: T('{tão} + adjetivo + {quanto} ou {como}.') },
    { n: '3', text: T('Artigo + {mais} + adjetivo + {de}: o primeiro do grupo.') },
  ],
  notes: [
    { label: T('O lugar muda o sentido'), text: T('{um homem pobre} não tem dinheiro; {um pobre homem} inspira pena. {um grande homem} é notável; {um homem grande} é alto e forte.') },
  ],
  examples: [
    { text: 'aquele que é mais forte do que eu', gloss: T('Alguém que tem mais força que eu.') },
    { text: 'está aqui quem é maior do que o templo', gloss: T('Aqui está alguém acima do templo.') },
    { text: 'mas o maior destes é o amor', gloss: T('Dos três, o amor está acima.') },
    { text: 'eis que era muito bom', gloss: T('Vejam: tudo era ótimo.') },
  ],
  tables: [
    { caption: T('Os irregulares'), head: [T('Adjetivo'), T('Comparação'), T('No grupo'), T('Grau muito alto')], rows: [['bom', 'melhor', 'o melhor', 'ótimo'], ['mau, ruim', 'pior', 'o pior', 'péssimo'], ['grande', 'maior', 'o maior', 'enorme'], ['pequeno', 'menor', 'o menor', 'mínimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está na norma?'), options: [T('Esta casa é mais maior do que aquela.'), T('Esta casa é maior do que aquela.'), T('Esta casa é maiora do que aquela.')], answer: 1, explanation: T('{maior} já contém «mais» e não muda no feminino.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a comparação de {bom}: «O vinho novo é ___ do que o velho».'), answer: 'melhor', hint: T('É irregular, sem {mais}.'), explanation: T('{bom} faz {melhor}, igual nos dois gêneros.') },
    { kind: 'choose', prompt: T('{o filho mais novo} quer dizer que:'), options: [T('os filhos têm a mesma idade'), T('nenhum outro filho da casa é mais novo'), T('o filho é muito velho')], answer: 1, explanation: T('O artigo com {mais} põe alguém em primeiro lugar no grupo.') },
    { kind: 'match', prompt: T('Ligue a frase ao grau.'), pairs: [{ a: 'tão santo quanto ele', b: T('igual') }, { a: 'menos santo do que ele', b: T('menos') }, { a: 'o mais santo de todos', b: T('o primeiro do grupo') }, { a: 'santíssimo', b: T('grau muito alto, sem comparar') }], answer: [0, 1, 2, 3], explanation: T('As palavras em volta do adjetivo mostram o grau.') },
  ],
};
