import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('O presente'),
  subtitle: T('amo, creo, vivo'),
  section: T('Os verbos'),
  bibleRef: ['JHN.11.26', 'MAT.6.12', '1JN.4.7'],
  body: C(`Os verbos espanhóis se dividem em três famílias, pelo final do infinitivo, que é a forma do dicionário: {-ar}, {-er}, {-ir}. Tira-se esse final e põe-se o da pessoa.

## Os finais

«Eu» termina em {-o} nas três: {amo} «amo», {creo} «creio», {vivo} «vivo». «Tu» termina em {-s}: {amas}, {crees}, {vives}. «Eles» termina em {-n}: {aman}, {creen}, {viven}. As famílias {-er} e {-ir} só se separam em «nós» e «vós»: {creemos}, {vivimos}; {creéis}, {vivís}.

## O pronome é opcional

O final já diz quem age. {yo} e {tú} aparecem para dar destaque ou contraste: {yo creo} «eu, sim, creio».

## O que ele expressa

O que se faz sempre, {ama a Dios} «ama a Deus»; o que acontece agora, {¿lloras?} «choras?»; e às vezes o futuro próximo: {mañana canto} «amanhã canto».

## Negar

Basta pôr {no} antes do verbo: {no creo} «não creio».`),
  vocab: [
    V('amar', 'amar', 'amar'),
    V('creer', 'creer', 'crer'),
    V('vivir', 'vivir', 'viver'),
    V('hablar', 'hablar', 'falar'),
    V('comer', 'comer', 'comer'),
    V('escribir', 'escribir', 'escrever'),
    V('llorar', 'llorar', 'chorar'),
    V('leer', 'leer', 'ler'),
    V('perdonar', 'perdonar', 'perdoar'),
    V('deuda', 'deuda', 'dívida'),
  ],
  rules: [
    { n: '1', text: T('«Eu» em {-o}, «tu» em {-s}, «nós» em {-mos}, «eles» em {-n}.') },
    { n: '2', text: T('{-ar} mantém {a}; {-er} e {-ir} usam {e} em «tu, ele, eles».') },
    { n: '3', text: T('A negação é {no} antes do verbo.') },
  ],
  notes: [
    { label: T('vosotros e ustedes'), text: T('{vosotros amáis} «vós amais» é usado na Espanha e na Reina-Valera 1960. Na América se diz {ustedes aman} «vocês amam», com a forma de «eles».') },
  ],
  examples: [
    { text: '¿Crees esto?', gloss: T('Crês isto?') },
    { text: 'como también nosotros perdonamos a nuestros deudores', gloss: T('Como também nós perdoamos aos nossos devedores') },
    { text: 'Todo aquel que ama, es nacido de Dios', gloss: T('Todo aquele que ama é nascido de Deus.') },
  ],
  tables: [
    { caption: T('O presente regular'), head: [T('Pessoa'), 'amar', 'creer', 'vivir'], rows: [['yo', 'amo', 'creo', 'vivo'], ['tú', 'amas', 'crees', 'vives'], ['él, ella, usted', 'ama', 'cree', 'vive'], ['nosotros', 'amamos', 'creemos', 'vivimos'], ['vosotros', 'amáis', 'creéis', 'vivís'], ['ellos, ustedes', 'aman', 'creen', 'viven']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós escrevemos» ({escribir}) é:'), options: [T('escribemos'), T('escribimos'), T('escriben')], answer: 1, explanation: T('Os verbos em {-ir} fazem «nós» em {-imos}. {-emos} é dos verbos em {-er}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ellos ___ en Dios» ({creer}, presente).'), answer: 'creen', hint: T('Terceira pessoa do plural.'), explanation: T('«Eles» termina em {-n}: {cre-} + {-en}.') },
    { kind: 'choose', prompt: T('Quem age em {hablas}?'), options: [T('yo'), T('tú'), T('ellos')], answer: 1, explanation: T('O {-s} final é a marca de {tú}.') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'vivo', b: 'yo' }, { a: 'vivimos', b: 'nosotros' }, { a: 'vivís', b: 'vosotros' }, { a: 'viven', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo basta para reconhecer a pessoa.') },
  ],
};
