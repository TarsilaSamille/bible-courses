import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('O futuro e o condicional'),
  subtitle: T('faltará, vendré, daría'),
  section: T('Os verbos'),
  bibleRef: ['PSA.23.1', 'MAT.22.39', 'JHN.4.10'],
  body: C(`Os dois tempos usam o infinitivo inteiro como base, para as três famílias.

## O futuro

Infinitivo + {-é}, {-ás}, {-á}, {-emos}, {-éis}, {-án}: {hablaré} «falarei», {creerás} «crerás», {vivirán} «viverão». Só «nós» fica sem acento: {hablaremos}.

## O condicional

Infinitivo + {-ía}, {-ías}, {-ía}, {-íamos}, {-íais}, {-ían}: {hablaría} «falaria».

## As bases que mudam

São as mesmas nos dois tempos: {tendré} «terei», {vendré} «virei», {pondré} «porei», {saldré} «sairei», {podré} «poderei», {sabré} «saberei», {haré} «farei», {diré} «direi», {querré} «quererei», {habrá} «haverá».

## Para que servem

O futuro anuncia, promete e, na lei bíblica, manda: {amarás} «amarás». Também levanta uma hipótese: {¿quién será?} «quem será?». O condicional diz o que aconteceria: {te daría agua} «te daria água». Serve ainda para pedir com delicadeza.

## No meio, não

O pronome não entra no verbo como em «dar-te-ei». Fica antes: {te daré}.`),
  vocab: [
    V('faltar', 'faltar', 'faltar'),
    V('prójimo', 'prójimo', 'próximo'),
    V('mismo', 'mismo', 'mesmo'),
    V('preparar', 'preparar', 'preparar'),
    V('resucitar', 'resucitar', 'ressuscitar'),
    V('mañana', 'mañana', 'amanhã'),
    V('quién', 'quién', 'quem'),
    V('responder', 'responder', 'responder'),
    V('ley', 'ley', 'lei'),
    V('reino', 'reino', 'reino'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo + {-é}, {-ás}, {-á}, {-emos}, {-éis}, {-án}.') },
    { n: '2', text: T('Infinitivo + {-ía}, {-ías}, {-ía}, {-íamos}, {-íais}, {-ían}.') },
    { n: '3', text: T('Mesma base nos dois: {tendré}, {tendría}; {haré}, {haría}.') },
  ],
  notes: [
    { label: T('O futuro que manda'), text: T('Nos mandamentos, o futuro é ordem: {No matarás} «não matarás». A forma é de futuro, a força é de lei.') },
  ],
  examples: [
    { text: 'nada me faltará', gloss: T('Nada me faltará.') },
    { text: 'Amarás a tu prójimo como a ti mismo.', gloss: T('Amarás o teu próximo como a ti mesmo.') },
    { text: 'tú le pedirías, y él te daría agua viva', gloss: T('Tu lhe pedirias, e ele te daria água viva.') },
  ],
  tables: [
    { caption: T('Futuro e condicional'), head: [T('Pessoa'), 'amar', 'tener', T('amar (condicional)')], rows: [['yo', 'amaré', 'tendré', 'amaría'], ['tú', 'amarás', 'tendrás', 'amarías'], ['él, ella, usted', 'amará', 'tendrá', 'amaría'], ['nosotros', 'amaremos', 'tendremos', 'amaríamos'], ['vosotros', 'amaréis', 'tendréis', 'amaríais'], ['ellos, ustedes', 'amarán', 'tendrán', 'amarían']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o futuro de {venir} para «eu»?'), options: [T('veniré'), T('vendría'), T('vendré')], answer: 2, explanation: T('A base de {venir} é {vendr-}. {vendría} é o condicional.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ellos ___ en paz» ({vivir}, futuro).'), answer: 'vivirán', hint: T('Infinitivo inteiro e o final de «eles».'), explanation: T('O futuro de «eles» é {-án}, com acento.') },
    { kind: 'choose', prompt: T('{Te daría agua} quer dizer:'), options: [T('dará com certeza'), T('deu ontem'), T('daria, se fosse o caso')], answer: 2, explanation: T('{-ía} sobre o infinitivo é o condicional: depende de uma condição.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao seu futuro.'), pairs: [{ a: 'poder', b: 'podré' }, { a: 'hacer', b: 'haré' }, { a: 'decir', b: 'diré' }, { a: 'salir', b: 'saldré' }], answer: [0, 1, 2, 3], explanation: T('Os finais são regulares; só a base encurta ou ganha {d}.') },
  ],
};
