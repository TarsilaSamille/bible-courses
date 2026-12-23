import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('O plural'),
  subtitle: T('οι άνθρωποι, οι γυναίκες, τα παιδιά'),
  section: T('O nome e o artigo'),
  bibleRef: ['MAT.5.9'],
  body: C(`No plural mudam o artigo e o final do nome. O artigo é {οι} (i) para masculino e feminino, e {τα} (ta) para neutro.

## Masculinos

{-ος} vira {-οι}: {ο άνθρωπος}, {οι άνθρωποι} (i ánthropi) «os homens». {-ας} e {-ης} viram {-ες}: {οι πατέρες} (i patéres) «os pais», {οι μαθητές} (i mathités) «os discípulos».

## Femininos

{-α} e {-η} viram {-ες}: {οι γυναίκες} (i yinékes) «as mulheres», {οι αδελφές} (i adhelfés) «as irmãs».

## Neutros

{-ο} vira {-α}: {τα βιβλία} (ta vivlía) «os livros». {-ι} vira {-ια}: {τα παιδιά} (ta pedhyá) «as crianças». Em {-ιά} o i é tão rápido que soa y, numa sílaba só com o a.

## Atenção ao ouvido

{η} e {οι} soam igual, i. O que distingue {η γυναίκα} de {οι γυναίκες} na fala é o final do nome.

## «É» e «são»

{είναι} serve para «é» e para «são»: {Τα βιβλία είναι εδώ} (ta vivlía íne edhó) «os livros estão aqui». Cobre também «está».`),
  vocab: [
    V('αδελφός', 'αδελφός', 'irmão (adhelfós)'),
    V('αδελφή', 'αδελφή', 'irmã (adhelfí)'),
    V('φίλος', 'φίλος', 'amigo (fílos)'),
    V('άγγελος', 'άγγελος', 'anjo (ángelos)'),
    V('ημέρα', 'ημέρα', 'dia (iméra)'),
    V('δώρο', 'δώρο', 'presente, dom (dhóro)'),
    V('σπίτι', 'σπίτι', 'casa (spíti)'),
    V('ψωμί', 'ψωμί', 'pão (psomí)'),
    V('εδώ', 'εδώ', 'aqui (edhó)'),
    V('εκεί', 'εκεί', 'ali, lá (ekí)'),
  ],
  rules: [
    { n: '1', text: T('Artigo plural: {οι} para masculino e feminino, {τα} para neutro.') },
    { n: '2', text: T('{-ος} vira {-οι}; {-ας}, {-ης}, {-α} e {-η} viram {-ες}.') },
    { n: '3', text: T('Neutros: {-ο} vira {-α}, {-ι} vira {-ια}.') },
  ],
  notes: [
    { label: T('O acento'), text: T('Em geral a sílaba forte fica onde estava: {φίλος}, {φίλοι} (fíli). Nos neutros em {-ί} o acento passa para o a: {παιδί}, {παιδιά}.') },
  ],
  examples: [
    { text: 'Οι μαθητές είναι εδώ.', translit: 'i mathités íne edhó', gloss: T('Os discípulos estão aqui.') },
    { text: 'Τα δώρα είναι εκεί.', translit: 'ta dhóra íne ekí', gloss: T('Os presentes estão ali.') },
    { text: 'μακάριοι οἱ εἰρηνοποιοί', translit: 'makárii i irinopií', gloss: T('Grego antigo, com o mesmo plural em -οι: Bem-aventurados os pacificadores.') },
  ],
  tables: [
    { caption: T('Singular e plural'), head: [T('Final'), 'Singular', 'Plural'], rows: [['-ος, -οι', 'ο άνθρωπος', 'οι άνθρωποι'], ['-ας, -ες', 'ο πατέρας', 'οι πατέρες'], ['-ης, -ες', 'ο μαθητής', 'οι μαθητές'], ['-α, -ες', 'η γυναίκα', 'οι γυναίκες'], ['-η, -ες', 'η αδελφή', 'οι αδελφές'], ['-ο, -α', 'το βιβλίο', 'τα βιβλία'], ['-ι, -ια', 'το παιδί', 'τα παιδιά']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {η ημέρα}?'), options: [T('οι ημέρες'), T('τα ημέρα'), T('οι ημέροι')], answer: 0, explanation: T('Feminino em {-α} faz {-ες}, com o artigo {οι}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva no plural só o nome de {το δώρο}: τα ___'), answer: 'δώρα', hint: T('Neutro em {-ο}.'), explanation: T('Os neutros em {-ο} trocam {-ο} por {-α}.') },
    { kind: 'choose', prompt: T('Na fala, o que mostra que {οι αδελφές} é plural?'), options: [T('o final do nome'), T('o som do artigo'), T('a sílaba forte')], answer: 0, explanation: T('{η} e {οι} soam i, e o acento não muda. Só o final {-ες} se ouve diferente.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'ο φίλος', b: 'οι φίλοι' }, { a: 'το σπίτι', b: 'τα σπίτια' }, { a: 'η μητέρα', b: 'οι μητέρες' }, { a: 'το βιβλίο', b: 'τα βιβλία' }], answer: [0, 1, 2, 3], explanation: T('Cada final do singular tem seu final no plural, e o artigo acompanha.') },
  ],
};
