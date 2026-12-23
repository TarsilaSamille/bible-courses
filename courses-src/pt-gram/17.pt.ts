import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Leitura: Salmo 23.1-4, termo a termo'),
  subtitle: T('nada me faltará'),
  section: T('A oração e seus termos'),
  bibleRef: ['PSA.23.1-4'],
  body: C(`Analise sempre na mesma ordem: ache o verbo, depois o sujeito, depois os complementos e, por fim, os adjuntos.

## Versículo 1

{O SENHOR é o meu pastor}. O verbo {é} é de ligação. O sujeito é {o SENHOR}, e {o meu pastor} é predicativo. Em {nada me faltará}, o verbo é {faltará}. O que não faltará? {nada}: esse é o sujeito. {me}, «a mim», é objeto indireto.

## Versículo 2

{Deitar-me faz} é uma construção especial, com infinitivo, e fica fora desta análise. Em {guia-me mansamente a águas tranquilas}, o sujeito é oculto: ele, o SENHOR. {me} é objeto direto. {mansamente} é adjunto adverbial de modo, e {a águas tranquilas}, de lugar.

## Versículo 3

{Refrigera a minha alma}. {a minha alma} é objeto direto de {refrigera}.

## Versículo 4

{não temeria mal algum}. O sujeito oculto é {eu}, e {mal algum} é objeto direto. Em {a tua vara e o teu cajado me consolam}, o sujeito é composto, e o verbo vai ao plural. {me} é objeto direto: quem consola, consola alguém.`),
  vocab: [
    V('análise', 'análise', 'exame das partes'),
    V('nada', 'nada', 'coisa nenhuma'),
    V('faltará', 'faltar', 'não haverá o necessário'),
    V('guia', 'guiar', 'conduz, orienta'),
    V('tranquilas', 'tranquilo', 'calmas'),
    V('refrigera', 'refrigerar', 'refresca, alivia'),
    V('alma', 'alma', 'parte espiritual da pessoa'),
    V('vale', 'vale', 'terra baixa entre montes'),
    V('justiça', 'justiça', 'retidão'),
  ],
  rules: [
    { n: '1', text: T('Ordem da análise: verbo, sujeito, complementos, adjuntos.') },
    { n: '2', text: T('{me} pode ser objeto direto ou indireto: quem decide é o verbo.') },
    { n: '3', text: T('Uma palavra negativa como {nada} pode ser o sujeito.') },
  ],
  notes: [
    { label: T('Como testar {me}'), text: T('Troque {me} pela terceira pessoa. {guia-o}: objeto direto. {nada lhe faltará}: objeto indireto. O português distingue {o} de {lhe}, e isso mostra a função.') },
  ],
  examples: [
    { text: 'O SENHOR é o meu pastor; nada me faltará', gloss: T('Predicativo na primeira oração; «nada» é sujeito na segunda.') },
    { text: 'Refrigera a minha alma', gloss: T('Sujeito oculto, verbo transitivo direto, objeto direto.') },
    { text: 'tu estás comigo', gloss: T('«Comigo» indica companhia: adjunto adverbial.') },
  ],
  tables: [
    { caption: T('Quadro da análise'), head: [T('Oração'), T('Sujeito'), T('Complemento')], rows: [['O SENHOR é o meu pastor', 'o SENHOR', T('o meu pastor, predicativo')], ['nada me faltará', 'nada', T('me, objeto indireto')], ['guia-me', '(ele)', T('me, objeto direto')], ['não temeria mal algum', '(eu)', T('mal algum, objeto direto')], ['a tua vara e o teu cajado me consolam', 'a tua vara e o teu cajado', T('me, objeto direto')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {nada me faltará}, {nada} é:'), options: [T('objeto direto'), T('adjunto adverbial'), T('sujeito')], answer: 2, explanation: T('O que não faltará? {nada}. É com ele que o verbo concorda.') },
  exercises: [
    { kind: 'fill', prompt: T('Se o salmo falasse de «ele», {guia-me} seria «guia-___».'), answer: 'o', hint: T('É o pronome de objeto direto masculino.'), explanation: T('{guiar} é transitivo direto e pede {o}, não {lhe}.') },
    { kind: 'choose', prompt: T('Qual é o sujeito de {Refrigera a minha alma}?'), options: [T('a minha alma'), T('oculto: eu'), T('oculto: ele, o SENHOR')], answer: 2, explanation: T('O verbo está na terceira pessoa e retoma {o SENHOR} do versículo 1. {a minha alma} recebe a ação.') },
    { kind: 'match', prompt: T('Ligue as palavras do salmo à sua função.'), pairs: [{ a: 'o meu pastor', b: T('predicativo do sujeito') }, { a: 'mansamente', b: T('adjunto adverbial de modo') }, { a: 'a tua vara e o teu cajado', b: T('sujeito composto') }, { a: 'mal algum', b: T('objeto direto') }], answer: [0, 1, 2, 3], explanation: T('Volte ao verbo de cada oração e faça a pergunta a partir dele.') },
  ],
};
