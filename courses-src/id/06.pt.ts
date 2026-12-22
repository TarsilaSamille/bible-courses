import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('O plural e a repetição'),
  subtitle: T('anak-anak, para murid, tiga anak'),
  section: T('O nome'),
  bibleRef: ['MAT.5.9', 'MAT.28.19'],
  body: C(`O nome não tem plural obrigatório. {murid} pode ser «discípulo» ou «discípulos».

## Repetir o nome

Para deixar claro que são vários, repete-se a palavra inteira, com hífen: {murid-murid} «discípulos», {anak-anak} «crianças, filhos», {buku-buku} «livros». Isso se chama reduplicação.

## Com número, sem repetição

Se um número já diz quantos são, o nome fica simples: {tiga anak} «três filhos», {banyak orang} «muita gente». Repetir nesse caso é erro, e repetir depois de {semua} «todos» soa pesado.

## Grupos de pessoas

{para} antes do nome forma um grupo de pessoas: {para murid} «os discípulos», {para nabi} «os profetas». Só vale para gente, e dispensa a repetição.

## Outras repetições

Com verbos, a repetição mostra ação sem pressa ou sem alvo: {jalan-jalan} «passear», de {jalan}. E há palavras que já nascem dobradas, como {kupu-kupu} «borboleta».`),
  vocab: [
    V('murid', 'murid', 'discípulo, aluno'),
    V('anak', 'anak', 'filho, criança'),
    V('anak-anak', 'anak', 'crianças, filhos'),
    V('orang', 'orang', 'pessoa'),
    V('para', 'para', 'os (grupo de pessoas)'),
    V('semua', 'semua', 'todos'),
    V('banyak', 'banyak', 'muito, muitos'),
    V('tiga', 'tiga', 'três'),
    V('bangsa', 'bangsa', 'povo, nação'),
    V('jalan-jalan', 'jalan', 'passear'),
  ],
  rules: [
    { n: '1', text: T('Plural claro: repita o nome inteiro com hífen.') },
    { n: '2', text: T('Com número ou {banyak}, não repita.') },
    { n: '3', text: T('{para} vale só para pessoas e não se junta à repetição.') },
  ],
  notes: [
    { label: T('Pronomes'), text: T('{mereka} «eles» já é plural, por isso não se repete.') },
  ],
  examples: [
    { text: 'mereka akan disebut anak-anak Allah', gloss: T('Serão chamados filhos de Deus.') },
    { text: 'jadikanlah semua bangsa murid-Ku', gloss: T('Fazei discípulos de todas as nações.') },
    { text: 'Saya punya tiga anak.', gloss: T('Tenho três filhos.') },
  ],
  tables: [
    { caption: T('Como mostrar o plural'), head: [T('Forma'), T('Exemplo'), T('Sentido')], rows: [[T('repetição'), 'buku-buku', T('livros')], [T('número'), 'tiga buku', T('três livros')], ['para', 'para nabi', T('os profetas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «três filhos»?'), options: [T('tiga anak'), T('tiga anak-anak'), T('para tiga anak')], answer: 0, explanation: T('O número já mostra o plural, então {anak} não se repete.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «discípulos» pela repetição de {murid}: ___'), answer: 'murid-murid', hint: T('Use hífen.'), explanation: T('A palavra inteira se repete, com hífen no meio.') },
    { kind: 'choose', prompt: T('Onde {para} está certo?'), options: [T('para nabi'), T('para buku'), T('para rumah')], answer: 0, explanation: T('{para} só forma grupo de pessoas, e livros e casas não são pessoas.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'banyak orang', b: T('muita gente') }, { a: 'semua bangsa', b: T('todas as nações') }, { a: 'para murid', b: T('os discípulos') }], answer: [0, 1, 2], explanation: T('Nas três o nome fica sem repetição.') },
  ],
};
