import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Ligar uma frase dentro de outra'),
  subtitle: T('que, porque, quando, embora, para que, antes que'),
  section: T('As palavras de ligação'),
  bibleRef: ['JHN.20.31', 'JHN.11.25', 'MAT.26.34', 'ACT.13.28'],
  body: C(`As conjunções subordinativas põem uma frase a serviço de outra. Muitas delas decidem o modo do verbo.

## que

Depois de {saber}, {dizer}, {ver} e {crer}, {que} apresenta um fato, no indicativo: {sei que ele vive}. Depois de {querer} e {pedir}, apresenta um desejo, no subjuntivo: {quero que ele viva}.

## Causa

{porque} pede indicativo. {como} no começo da frase também é causa: {Como era tarde, ficaram}.

## Finalidade

{para que} e {a fim de que} pedem subjuntivo: {para que creiais}.

## Concessão

{embora} e {ainda que} apresentam um obstáculo que não impede o resto. Pedem subjuntivo: {ainda que esteja morto, viverá}.

## Tempo

{quando} e {logo que} pedem indicativo no passado e futuro do subjuntivo no futuro: {quando veio}, {quando vier}. {antes que} pede subjuntivo: {antes que o galo cante}.

## Consequência

{tão} … {que} e {de tal maneira que} levam indicativo quando contam o resultado: {de tal maneira que deu}.`),
  vocab: [
    V('embora', 'embora', 'ainda que'),
    V('antes que', 'antes que', 'em tempo anterior a'),
    V('logo que', 'logo que', 'assim que'),
    V('enquanto', 'enquanto', 'durante o tempo em que'),
    V('como', 'como', 'porque; do modo que'),
    V('tão', 'tão', 'em tal grau'),
    V('morto', 'morto', 'sem vida'),
    V('viver', 'viver', 'ter vida'),
    V('cantar', 'cantar', 'emitir som musical'),
    V('fim', 'fim', 'finalidade; término'),
  ],
  rules: [
    { n: '1', text: T('{para que}, {embora}, {ainda que}, {antes que}: subjuntivo.') },
    { n: '2', text: T('{porque}: indicativo.') },
    { n: '3', text: T('{quando}: indicativo no passado, futuro do subjuntivo no futuro.') },
  ],
  notes: [
    { label: T('Embora sozinho'), text: T('Depois de {ir} ou {mandar}, {embora} é advérbio e quer dizer «para longe daqui»: {ele foi embora} «partiu». Sem outra frase, não é conjunção.') },
  ],
  examples: [
    { text: 'para que creiais que Jesus é o Cristo', gloss: T('Com o fim de que vocês creiam que Jesus é o Cristo.') },
    { text: 'quem crê em mim, ainda que esteja morto, viverá', gloss: T('Mesmo morto, quem crê em mim terá vida.') },
    { text: 'antes que o galo cante, três vezes me negarás', gloss: T('Dirás três vezes que não me conheces, e só depois o galo cantará.') },
    { text: 'embora não achassem alguma causa de morte', gloss: T('Apesar de não encontrarem motivo para a morte.') },
  ],
  tables: [
    { caption: T('A conjunção e o modo'), head: [T('Relação'), T('Conjunção'), T('Modo')], rows: [[T('causa'), 'porque, como', T('indicativo')], [T('finalidade'), 'para que', T('subjuntivo')], [T('concessão'), 'embora, ainda que', T('subjuntivo')], [T('tempo anterior'), 'antes que', T('subjuntivo')], [T('resultado'), 'tão … que', T('indicativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual frase está na norma?'), options: [T('Embora seja tarde, fico.'), T('Embora é tarde, fico.'), T('Embora será tarde, fico.')], answer: 0, explanation: T('{embora} pede subjuntivo: {seja}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ele fala para que todos ___» (ouvir).'), answer: ['ouçam', 'oiçam'], hint: T('Parta de {ouço}.'), explanation: T('{para que} pede subjuntivo, e {ouço} dá {ouça}, {ouçam}.') },
    { kind: 'choose', prompt: T('Em {Como chovia, ficamos em casa}, {como} mostra:'), options: [T('causa'), T('comparação'), T('finalidade')], answer: 0, explanation: T('No começo da frase, {como} pode valer «porque»: a chuva é a razão de ficar.') },
    { kind: 'match', prompt: T('Ligue a conjunção à relação.'), pairs: [{ a: 'porque', b: T('causa') }, { a: 'a fim de que', b: T('finalidade') }, { a: 'embora', b: T('obstáculo que não impede') }, { a: 'logo que', b: T('tempo') }], answer: [0, 1, 2, 3], explanation: T('Conhecer a relação ajuda a escolher o modo do verbo.') },
  ],
};
