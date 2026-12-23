import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('A voz passiva'),
  subtitle: T('foi dada, serão consolados, abre-se a porta'),
  section: T('A frase'),
  bibleRef: ['JHN.1.17', 'MAT.5.4', 'MAT.4.4', 'MAT.7.8'],
  body: C(`Na voz ativa, o sujeito age: {Deus fez a terra}. Na passiva, o sujeito recebe a ação: {a terra foi feita por Deus}.

## ser + particípio

O tempo fica em {ser}: {é dada}, {foi dada}, {será dada}. O particípio combina com o sujeito: {a lei foi dada}, {os céus foram feitos}. Quem age vem com {por}: {por Moisés}, {pelo profeta}.

## Como se forma o particípio

{-ar} faz {-ado}: {amado}. {-er} e {-ir} fazem {-ido}: {recebido}, {partido}. Vários são irregulares: {feito}, {dito}, {escrito}, {visto}, {aberto}, {posto}.

## foi aberta, está aberta

{ser} conta a ação: {a porta foi aberta}. {estar} mostra o resultado: {a porta está aberta}. Por isso a Bíblia diz {Está escrito}: o texto está ali, pronto.

## A passiva com se

Sem dizer quem age, usa-se {se}: {abre-se a porta} «a porta é aberta». Na norma escrita, o verbo combina com a coisa: {vendem-se casas} «casas são vendidas». Na fala do Brasil ouve-se muito {vende-se casas}.`),
  vocab: [
    V('lei', 'lei', 'norma, mandamento'),
    V('dada', 'dar', 'entregue'),
    V('escrito', 'escrever', 'posto em letras'),
    V('dito', 'dizer', 'falado'),
    V('aberta', 'abrir', 'não fechada'),
    V('consolados', 'consolar', 'confortados'),
    V('achado', 'achar', 'encontrado'),
    V('profeta', 'profeta', 'quem fala em nome de Deus'),
    V('vender', 'vender', 'dar em troca de dinheiro'),
    V('servo', 'servo', 'quem serve'),
  ],
  rules: [
    { n: '1', text: T('{ser} leva o tempo; o particípio combina com o sujeito.') },
    { n: '2', text: T('Quem age vem com {por}.') },
    { n: '3', text: T('{foi aberta} é ação; {está aberta} é resultado.') },
  ],
  notes: [
    { label: T('Dois particípios'), text: T('Alguns verbos têm dois particípios. Com {ser} costuma ir o curto: {foi entregue}, {foi aceito}. Com {ter}, a norma prefere o longo: {tinha entregado}.') },
  ],
  examples: [
    { text: 'a lei foi dada por Moisés', gloss: T('Moisés deu a lei.') },
    { text: 'eles serão consolados', gloss: T('Eles receberão consolo.') },
    { text: 'Está escrito: Nem só de pão viverá o homem', gloss: T('O texto diz: o homem não viverá apenas de pão.') },
    { text: 'ao que bate, se abre', gloss: T('Para quem bate, a porta é aberta.') },
  ],
  tables: [
    { caption: T('Da ativa à passiva'), head: [T('Tempo'), T('Ativa'), T('Passiva')], rows: [[T('presente'), 'Deus dá a paz', 'a paz é dada por Deus'], [T('perfeito'), 'Moisés deu a lei', 'a lei foi dada por Moisés'], [T('imperfeito'), 'o servo abria as portas', 'as portas eram abertas pelo servo'], [T('futuro'), 'Deus consolará os tristes', 'os tristes serão consolados por Deus']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é a passiva de {O rei escreveu as cartas}?'), options: [T('As cartas foram escrito pelo rei.'), T('As cartas são escritas pelo rei.'), T('As cartas foram escritas pelo rei.')], answer: 2, explanation: T('O perfeito passa para {ser}, e {escritas} combina com {cartas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «A porta foi ___ pelo servo» (abrir, particípio).'), answer: 'aberta', hint: T('É irregular e feminino.'), explanation: T('{abrir} faz {aberto}, e o feminino combina com {a porta}.') },
    { kind: 'choose', prompt: T('O que {a mesa está posta} mostra?'), options: [T('quem arrumou a mesa'), T('uma ação futura'), T('o resultado, a mesa pronta')], answer: 2, explanation: T('{estar} + particípio mostra o estado que ficou depois da ação.') },
    { kind: 'match', prompt: T('Ligue o verbo ao seu particípio.'), pairs: [{ a: 'dizer', b: 'dito' }, { a: 'ver', b: 'visto' }, { a: 'pôr', b: 'posto' }, { a: 'crer', b: 'crido' }], answer: [0, 1, 2, 3], explanation: T('Os três primeiros são irregulares; {crido} segue a regra de {-er}.') },
  ],
};
