import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Leitura: João 1:1-5'),
  subtitle: T('Ἐν ἀρχῇ ἦν ὁ λόγος · Στην αρχή ήταν ο Λόγος'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1-5'],
  body: C(`Abra João 1:1-5 em grego antigo e compare com o que você já sabe. As frases modernas daqui foram escritas para esta lição.

## No princípio

{Ἐν ἀρχῇ ἦν ὁ λόγος} «no princípio era a Palavra». Hoje: {Στην αρχή ήταν ο Λόγος}. O antigo {ἐν} pedia o dativo, um caso que o grego moderno perdeu. No lugar dele está {σε} com acusativo, aqui {στην αρχή}. O verbo {ἦν} «era» é hoje {ήταν}.

## Os acentos

O texto antigo se escreve com vários sinais: {ἦ}, {ὁ}, {ῇ}. A escrita moderna guarda um acento só. A leitura não muda por causa disso.

## Quem é o sujeito

Em {θεὸς ἦν ὁ λόγος} a palavra {θεός} vem primeiro, mas o sujeito é {ὁ λόγος}, que tem o artigo. {θεός}, sem artigo, diz o que a Palavra era: {Ο Λόγος ήταν Θεός}.

## A luz

No verso 5, {τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει} «a luz brilha nas trevas» traz o verbo no presente. Hoje se diz {λάμπει}: {Το φως λάμπει στο σκοτάδι}.

## Falsos amigos

O verbo {φαίνομαι} existe hoje, mas quer dizer «parecer, aparecer». Palavra igual nem sempre tem o mesmo sentido.`),
  vocab: [
    V('αρχή', 'αρχή', 'princípio, começo'),
    V('σκοτάδι', 'σκοτάδι', 'escuridão'),
    V('λάμπω', 'λάμπω', 'brilhar'),
    V('φαίνομαι', 'φαίνομαι', 'parecer, aparecer'),
    V('με', 'με', 'com'),
    V('γίνομαι', 'γίνομαι', 'tornar-se, acontecer'),
    V('χωρίς', 'χωρίς', 'sem'),
    V('όλα', 'όλος', 'tudo, todas as coisas'),
    V('αρχαίος', 'αρχαίος', 'antigo'),
  ],
  rules: [
    { n: '1', text: T('Antigo {ἐν} + dativo; hoje {σε} + acusativo.') },
    { n: '2', text: T('Em {θεὸς ἦν ὁ λόγος}, o artigo aponta o sujeito.') },
    { n: '3', text: T('{ἦν} é hoje {ήταν}.') },
  ],
  notes: [
    { label: T('O que você já lê'), text: T('Em João 1:4, {τὸ φῶς τῶν ἀνθρώπων} «a luz dos homens» tem as mesmas palavras que hoje: {το φως των ανθρώπων}. O final {-ων} é «dos, das», no plural.') },
  ],
  examples: [
    { text: 'Ἐν ἀρχῇ ἦν ὁ λόγος', translit: 'en arkhí in o lóghos', gloss: T('Grego antigo: No princípio era a Palavra.') },
    { text: 'Στην αρχή ήταν ο Λόγος.', translit: 'stin arkhí ítan o lóghos', gloss: T('Grego de hoje: No princípio era a Palavra.') },
    { text: 'τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει', translit: 'to fos en ti skotía féni', gloss: T('Grego antigo: A luz brilha nas trevas.') },
    { text: 'Το φως λάμπει στο σκοτάδι.', translit: 'to fos lámbi sto skotádhi', gloss: T('Grego de hoje: A luz brilha na escuridão.') },
  ],
  tables: [
    { caption: T('Antigo e moderno'), head: [T('João 1'), T('Grego de hoje'), T('Sentido')], rows: [['ἐν ἀρχῇ', 'στην αρχή', T('no princípio')], ['ἦν', 'ήταν', T('era')], ['ζωή', 'ζωή', T('vida')], ['ἐν τῇ σκοτίᾳ', 'στο σκοτάδι', T('na escuridão')], ['φαίνει', 'λάμπει', T('brilha')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que o grego moderno usa no lugar de {ἐν} + dativo?'), options: [T('{σε} + nominativo'), T('{με} + dativo'), T('{σε} + acusativo')], answer: 2, explanation: T('O dativo saiu do uso comum, e {σε} com acusativo assumiu o seu lugar.') },
  exercises: [
    { kind: 'fill', prompt: T('Diga {ἦν} em grego de hoje: «Στην αρχή ___ ο Λόγος».'), answer: 'ήταν', hint: T('Passado de {είμαι}, com «ele».'), explanation: T('{ήταν} é «era», para uma ou várias pessoas.') },
    { kind: 'choose', prompt: T('Em {θεὸς ἦν ὁ λόγος}, por que o sujeito é {λόγος}?'), options: [T('porque vem primeiro'), T('porque está no acusativo'), T('porque tem o artigo')], answer: 2, explanation: T('Os dois nomes estão no nominativo; o que leva artigo é aquele de quem se fala.') },
    { kind: 'match', prompt: T('Ligue o antigo ao moderno.'), pairs: [{ a: 'ἦν', b: 'ήταν' }, { a: 'φαίνει', b: 'λάμπει' }, { a: 'ἐν ἀρχῇ', b: 'στην αρχή' }, { a: 'σκοτία', b: 'σκοτάδι' }], answer: [0, 1, 2, 3], explanation: T('Umas palavras mudaram pouco, outras foram trocadas.') },
  ],
};
