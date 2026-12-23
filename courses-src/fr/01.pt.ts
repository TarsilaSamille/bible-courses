import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letras e sons'),
  subtitle: T('jour, roi, eau, paix'),
  section: T('Sons e escrita'),
  bibleRef: ['GEN.1.5', 'PSA.23.1'],
  body: C(`O francês usa as mesmas 26 letras que o português. O que muda é o som, e várias letras do fim da palavra não se leem.

## O fim da palavra

Em geral, a consoante final é muda: {nuit} «noite» termina em som de {i}. Mas {c}, {f}, {l} e {r} muitas vezes se ouvem: {avec} «com», {ciel} «céu», {mer} «mar».

O {-e} final sem acento também é mudo, mas faz ouvir a consoante antes dele: em {grand} «grande» o {d} não soa; no feminino {grande}, soa.

## Grupos de vogais

{ou} soa como o «u» de «tu»: {jour} «dia». {oi} soa «uá»: {roi} «rei». {eau} e {au} soam «ô»: {eau} «água». {ai} soa em geral «é»: {paix} «paz».

O {u} sozinho é novo: diga «i» com os lábios em posição de «u», como em {lune} «lua».

## Vogais nasais

Vogal + {n} ou {m} no fim da sílaba sai também pelo nariz, e o {n} não se pronuncia à parte: {bon} «bom», {enfant} «criança». Antes de vogal ou de {nn}, a vogal é comum: {bonne} «boa».

## O r e a força

O {r} se faz no fundo da garganta, perto do «r» de «rua» em boa parte do Brasil. A força cai no fim da palavra ou do grupo de palavras.`),
  vocab: [
    V('jour', 'jour', 'dia'),
    V('nuit', 'nuit', 'noite'),
    V('roi', 'roi', 'rei'),
    V('eau', 'eau', 'água'),
    V('paix', 'paix', 'paz'),
    V('ciel', 'ciel', 'céu'),
    V('mer', 'mer', 'mar'),
    V('lune', 'lune', 'lua'),
    V('enfant', 'enfant', 'criança, filho'),
    V('bon', 'bon', 'bom'),
    V('avec', 'avec', 'com'),
  ],
  rules: [
    { n: '1', text: T('Consoante final: em geral muda. {c}, {f}, {l} e {r} soam com frequência.') },
    { n: '2', text: T('{ou}, {oi}, {eau} e {ai} formam um som só ou um grupo fixo: leia o grupo inteiro.') },
    { n: '3', text: T('Vogal + {n} ou {m} no fim da sílaba: vogal nasal.') },
  ],
  notes: [
    { label: T('Uma palavra especial'), text: T('Em {fils} «filho» acontece o contrário do esperado: o {l} é mudo e o {s} final soa.') },
  ],
  examples: [
    { text: 'Dieu appela la lumière jour', gloss: T('Deus chamou a luz de dia.') },
    { text: 'L’Éternel est mon berger', gloss: T('O Eterno é o meu pastor.') },
    { text: 'Le roi est bon.', gloss: T('O rei é bom.') },
  ],
  tables: [
    { caption: T('Grupos de vogais'), head: [T('Escrita'), T('Som'), T('Exemplo')], rows: [['ou', T('«u» de «tu»'), 'jour'], ['oi', T('«uá»'), 'roi'], ['eau, au', T('«ô»'), 'eau'], ['ai', T('«é»'), 'paix'], ['u', T('«i» com lábios de «u»'), 'lune']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que letra de {nuit} não se pronuncia?'), options: [T('o n'), T('o t'), T('o i')], answer: 1, explanation: T('A consoante final é muda em geral, e o {t} é uma das que mais desaparecem na fala.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Le ___ est bon» («o rei é bom»).'), answer: 'roi', hint: T('A vogal soa «uá».'), explanation: T('O som «uá» se escreve {oi}.') },
    { kind: 'choose', prompt: T('Qual destas palavras tem vogal nasal?'), options: [T('bonne'), T('bon'), T('lune')], answer: 1, explanation: T('Em {bon}, o {n} fecha a sílaba. Em {bonne} e {lune}, o {n} se pronuncia e a vogal é comum.') },
    { kind: 'match', prompt: T('Ligue a escrita ao som.'), pairs: [{ a: 'ou', b: T('«u» de «tu»') }, { a: 'oi', b: T('«uá»') }, { a: 'eau', b: T('«ô»') }, { a: 'ai', b: T('«é»') }], answer: [0, 1, 2, 3], explanation: T('Cada grupo de letras se lê de uma vez, como em {jour}, {roi}, {eau} e {paix}.') },
  ],
};
