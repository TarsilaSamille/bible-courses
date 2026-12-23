import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Leitura: o Salmo 23'),
  subtitle: T('O SENHOR é o meu pastor'),
  section: T('Leitura'),
  bibleRef: ['PSA.23.1-6'],
  body: C(`O salmo tem seis versículos e muda de voz no meio. Veja como o verbo mostra isso.

## Versículos 1 a 3: fala-se de Deus

{O SENHOR é o meu pastor; nada me faltará}: um presente e um futuro. {Deitar-me faz} é ordem antiga para «faz-me deitar». {guia-me} e {Refrigera} são presente com sujeito «ele», o Senhor. {guia-me} poderia parecer ordem, mas aqui conta o que o pastor faz.

## Versículo 4: fala-se com Deus

{Ainda que eu andasse} é imperfeito do subjuntivo, e {não temeria} é condicional: um caso imaginado. A razão vem no presente: {porque tu estás comigo}. Agora Deus é {tu}. {a tua vara e o teu cajado me consolam}: dois sujeitos, verbo no plural.

## Versículo 5

{Preparas} e {unges} têm {-s}, a marca de {tu}. {perante mim} é «diante de mim». {transborda} tem como sujeito {o meu cálice}.

## Versículo 6

Volta o futuro: {me seguirão}, plural por causa de {a bondade e a misericórdia}, e {habitarei}, «eu». {por longos dias} é «por muito tempo».`),
  vocab: [
    V('deitar', 'deitar', 'pôr em posição de repouso'),
    V('alma', 'alma', 'vida interior da pessoa'),
    V('veredas', 'vereda', 'caminhos estreitos'),
    V('justiça', 'justiça', 'qualidade do que é justo'),
    V('vara', 'vara', 'bastão fino'),
    V('cajado', 'cajado', 'bastão de pastor'),
    V('perante', 'perante', 'diante de'),
    V('inimigos', 'inimigo', 'os que nos querem mal'),
    V('óleo', 'óleo', 'líquido para ungir'),
    V('cálice', 'cálice', 'copo com pé'),
    V('transborda', 'transbordar', 'passa da borda'),
    V('habitar', 'habitar', 'morar'),
  ],
  rules: [
    { n: '1', text: T('{ele} nos versículos 1 a 3; {tu} nos versículos 4 e 5.') },
    { n: '2', text: T('O {-s} de {Preparas} e {unges} marca {tu}.') },
    { n: '3', text: T('Dois sujeitos ligados por {e} pedem verbo no plural.') },
  ],
  notes: [
    { label: T('Certamente que'), text: T('No versículo 6, o {que} depois de {Certamente} só reforça a certeza. Sem ele, o sentido é o mesmo.') },
  ],
  examples: [
    { text: 'Refrigera a minha alma', gloss: T('Ele me dá novo ânimo.') },
    { text: 'a tua vara e o teu cajado me consolam', gloss: T('Os teus dois bastões me dão conforto.') },
    { text: 'unges a minha cabeça com óleo, o meu cálice transborda', gloss: T('Derramas óleo na minha cabeça, e meu copo passa da borda.') },
    { text: 'habitarei na Casa do SENHOR por longos dias', gloss: T('Vou morar na casa do Senhor por muito tempo.') },
  ],
  tables: [
    { caption: T('Os verbos do salmo'), head: [T('Versículo'), T('Forma'), T('Quem'), T('Tempo')], rows: [['1', 'faltará', 'nada', T('futuro')], ['2', 'guia', T('ele, o Senhor'), T('presente')], ['4', 'andasse', 'eu', T('imperfeito do subjuntivo')], ['4', 'temeria', 'eu', T('condicional')], ['5', 'preparas', 'tu', T('presente')], ['6', 'seguirão', 'a bondade e a misericórdia', T('futuro')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em que versículo o salmista passa a falar com Deus?'), options: [T('no 4'), T('no 2'), T('no 6')], answer: 0, explanation: T('No versículo 4 aparecem {tu}, {tua} e {teu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «A paz e a alegria me ___» (seguir, futuro).'), answer: 'seguirão', hint: T('São dois sujeitos.'), explanation: T('Dois sujeitos pedem plural, como no versículo 6.') },
    { kind: 'choose', prompt: T('Por que {temeria} está no condicional?'), options: [T('porque responde a um caso imaginado'), T('porque conta um fato passado'), T('porque é uma ordem')], answer: 0, explanation: T('{Ainda que eu andasse} imagina a situação, e {temeria} diz o que aconteceria.') },
    { kind: 'match', prompt: T('Ligue o verbo ao seu sujeito no salmo.'), pairs: [{ a: 'consolam', b: 'a tua vara e o teu cajado' }, { a: 'transborda', b: 'o meu cálice' }, { a: 'unges', b: 'tu' }, { a: 'habitarei', b: 'eu' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo e o plural mostram o sujeito de cada um.') },
  ],
};
