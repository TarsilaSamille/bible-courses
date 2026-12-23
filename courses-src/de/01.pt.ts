import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letras e sons'),
  subtitle: T('das Licht, die Liebe, schön'),
  section: T('Primeiros passos'),
  bibleRef: ['JHN.8.12', 'JHN.1.1'],
  body: C(`O alemão usa o nosso alfabeto e mais quatro letras: {ä}, {ö}, {ü} e {ß}. A escrita é bem regular: aprendidos os sons, dá para ler quase tudo.

## Consoantes que enganam

O {w} soa «v»: {Wort} «palavra». O {v} costuma soar «f»: {Vater} «pai». O {z} soa «ts»: {Zeit} «tempo». O {j} soa como o «i» de «iate»: {ja} «sim». Antes de vogal, o {s} soa «z»: {Sohn} «filho».

## Vogais em dupla

{ei} soa «ai»: {mein} «meu». {ie} é um «i» longo: {Liebe} «amor». {eu} e {äu} soam «ói»: {neu} «novo».

## Vogais com trema

{ä} é um «é» aberto. Para o {ö} de {schön} «bonito», diga «ê» com os lábios arredondados. Para o {ü} de {Tür} «porta», diga «i» com os lábios arredondados.

## ch, sch, st, sp

Depois de {a}, {o}, {u}, o {ch} raspa no fundo da garganta: {Nacht} «noite». Depois de {e} e {i}, é suave, na frente da boca: {ich} «eu», {Licht} «luz». O {sch} soa como o nosso «ch». No começo da palavra, {st} e {sp} soam «cht» e «chp»: {Stern} «estrela».`),
  vocab: [
    V('das Wort', 'Wort', 'palavra'),
    V('der Vater', 'Vater', 'pai'),
    V('die Zeit', 'Zeit', 'tempo'),
    V('der Sohn', 'Sohn', 'filho'),
    V('die Liebe', 'Liebe', 'amor'),
    V('das Licht', 'Licht', 'luz'),
    V('die Nacht', 'Nacht', 'noite'),
    V('die Tür', 'Tür', 'porta'),
    V('der Stern', 'Stern', 'estrela'),
    V('schön', 'schön', 'bonito'),
    V('neu', 'neu', 'novo'),
  ],
  rules: [
    { n: '1', text: T('{w} soa «v», {v} costuma soar «f», {z} soa «ts».') },
    { n: '2', text: T('{ei} soa «ai» e {ie} soa «i» longo.') },
    { n: '3', text: T('No fim da palavra, {b}, {d}, {g} soam «p», «t», «k»: {und} «e», {Tag} «dia». Exceções: em {-ng} não se ouve «k», e {-ig} costuma soar como em {ich}.') },
  ],
  notes: [
    { label: T('Onde cai a força'), text: T('Em palavras alemãs simples, a força costuma cair na primeira sílaba: VAter, HIMmel «céu». Palavras vindas de outras línguas podem fugir disso: MuSIK «música».') },
  ],
  examples: [
    { text: 'Ich bin das Licht der Welt', gloss: T('Eu sou a luz do mundo.') },
    { text: 'Im Anfang war das Wort', gloss: T('No princípio era a Palavra.') },
    { text: 'Die Nacht ist schön.', gloss: T('A noite é bonita.') },
  ],
  tables: [
    { caption: T('Letras e sons'), head: [T('Escrita'), T('Som aproximado'), T('Exemplo')], rows: [['w', T('v'), 'Wort'], ['v', 'f', 'Vater'], ['z', 'ts', 'Zeit'], ['ei', T('ai'), 'mein'], ['ie', T('i longo'), 'Liebe'], ['eu, äu', T('ói'), 'neu'], ['sch', T('ch de «chave»'), 'schön'], ['ß', T('s de «sol»'), 'groß']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que som tem o {w} de {Wort}?'), options: [T('u de «quase»'), T('v de «vida»'), T('f de «fé»')], answer: 1, explanation: T('O {w} alemão soa «v». Quem costuma soar «f» é o {v}, como em {Vater}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ich bin das ___ der Welt» («Eu sou a luz do mundo»).'), answer: 'Licht', hint: T('Tem o {ch} suave, como em {ich}.'), explanation: T('{Licht} é «luz». O {ch} vem depois de {i}, por isso é suave.') },
    { kind: 'choose', prompt: T('Em qual palavra o {ch} raspa no fundo da garganta?'), options: [T('Licht'), T('Nacht'), T('ich')], answer: 1, explanation: T('Depois de {a}, {o}, {u}, o {ch} é de garganta; depois de {i}, é suave.') },
    { kind: 'match', prompt: T('Ligue a escrita ao som.'), pairs: [{ a: 'ei', b: T('«ai» de «pai»') }, { a: 'ie', b: T('«i» longo') }, { a: 'eu', b: T('«ói» de «dói»') }, { a: 'z', b: T('«ts»') }], answer: [0, 1, 2, 3], explanation: T('Em {ei} e {ie} ajuda olhar a segunda letra: {ei} termina em som de «i», {ie} é só um «i» comprido.') },
  ],
};
