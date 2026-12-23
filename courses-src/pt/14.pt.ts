import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('O plural'),
  subtitle: T('homens, luzes, irmãos, pães, corações'),
  section: T('O substantivo'),
  bibleRef: ['MRK.6.38', 'REV.21.5', 'JHN.1.4', 'PSA.23.2'],
  body: C(`Depois de vogal, basta {-s}: {casa}, {casas}; {rei}, {reis}; {réu}, {réus}. O final {-ão} é um caso à parte. O resto depende da consoante final.

## -r, -z e -s

Ganham {-es}: {pastor}, {pastores}; {luz}, {luzes}; {deus}, {deuses}. Quando a força não cai na última sílaba, o nome em {-s} não muda: {o lápis}, {os lápis}.

## -m

Vira {-ns}: {homem}, {homens}; {jovem}, {jovens}.

## -l

O {-l} vira {-is}: {sinal}, {sinais}; {fiel}, {fiéis}; {sol}, {sóis}. Em {-il} há dois caminhos: {barril}, {barris}, com força no fim; {fácil}, {fáceis}, com força antes.

## -ão

Há três plurais. {-ões} é o mais comum: {coração}, {corações}; {nação}, {nações}. {-ãos} aparece em {mão}, {mãos}; {irmão}, {irmãos}; {cristão}, {cristãos}. {-ães} aparece em {pão}, {pães}; {cão}, {cães}; {capitão}, {capitães}. A diferença vem do latim e se aprende palavra por palavra.`),
  vocab: [
    V('pães', 'pão', 'vários alimentos de farinha'),
    V('peixes', 'peixe', 'animais da água'),
    V('homens', 'homem', 'pessoas; varões'),
    V('sinal', 'sinal', 'marca; milagre que ensina'),
    V('fiéis', 'fiel', 'leais, dignos de fé'),
    V('nação', 'nação', 'povo com terra e lei'),
    V('irmãos', 'irmão', 'filhos dos mesmos pais'),
    V('pastos', 'pasto', 'campos de erva'),
    V('rei', 'rei', 'quem governa um reino'),
    V('palavras', 'palavra', 'o que se diz'),
  ],
  rules: [
    { n: '1', text: T('{-r}, {-z}: + {-es}. {-m}: {-ns}. {-l}: {-is}.') },
    { n: '2', text: T('{-ão} faz {-ões}, {-ãos} ou {-ães}; {-ões} é o mais comum.') },
    { n: '3', text: T('O adjetivo segue as mesmas regras: {fiel}, {fiéis}; {verde}, {verdes}.') },
  ],
  notes: [
    { label: T('Só no plural'), text: T('{trevas} «escuridão» e {núpcias} «casamento» se usam no plural, e o verbo acompanha: {as trevas não a compreenderam}.') },
  ],
  examples: [
    { text: 'Cinco pães e dois peixes.', gloss: T('A comida que havia para a multidão.') },
    { text: 'estas palavras são verdadeiras e fiéis', gloss: T('O que foi dito é certo e digno de confiança.') },
    { text: 'Deitar-me faz em verdes pastos', gloss: T('Ele me faz descansar em campos verdes.') },
  ],
  tables: [
    { caption: T('Do singular ao plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [['-r', 'pastor', 'pastores'], ['-z', 'cruz', 'cruzes'], ['-m', 'homem', 'homens'], ['-al', 'sinal', 'sinais'], ['-el', 'fiel', 'fiéis'], ['-ão', 'nação', 'nações'], ['-ão', 'mão', 'mãos'], ['-ão', 'pão', 'pães']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {luz}?'), options: [T('luces'), T('luzs'), T('luzes')], answer: 2, explanation: T('O {z} fica e ganha {-es}.') },
  exercises: [
    { kind: 'fill', prompt: T('Plural de {irmão}: «os ___».'), answer: 'irmãos', hint: T('Faz o mesmo plural de {mão}.'), explanation: T('{irmão} e {mão} só ganham {-s}.') },
    { kind: 'choose', prompt: T('Qual frase está certa?'), options: [T('os homems fiéis'), T('os homens fiels'), T('os homens fiéis')], answer: 2, explanation: T('{-m} vira {-ns}, e {-el} vira {-éis}.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'pão', b: 'pães' }, { a: 'coração', b: 'corações' }, { a: 'cristão', b: 'cristãos' }, { a: 'sinal', b: 'sinais' }], answer: [0, 1, 2, 3], explanation: T('Os três nomes em {-ão} mostram os três plurais possíveis.') },
  ],
};
