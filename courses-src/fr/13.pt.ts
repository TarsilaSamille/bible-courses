import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('O presente e o «não»'),
  subtitle: T('je parle, je finis, je rends; ne … pas'),
  section: T('Os verbos'),
  bibleRef: ['MAT.7.8', '1CO.13.7', '1JN.4.8', 'PSA.23.2'],
  body: C(`O infinitivo mostra a família do verbo: {parler} «falar», {finir} «terminar», {rendre} «devolver».

## Verbos em -er

São a grande maioria: {je parle}, {tu parles}, {il parle}, {nous parlons}, {vous parlez}, {ils parlent}. {parle}, {parles} e {parlent} soam igual, pois {-es} e {-ent} são mudos.

## Verbos em -ir

Muitos ganham {-iss-} no plural: {je finis}, {tu finis}, {il finit}, {nous finissons}, {vous finissez}, {ils finissent}. Outros não: {dormir} «dormir» faz {je dors}, {nous dormons}.

## Verbos em -re

{je rends}, {tu rends}, {il rend}, {nous rendons}, {vous rendez}, {ils rendent}.

## Um presente só

{je parle} é «falo» e também «estou falando».

## A negação

São duas palavras em volta do verbo: {je ne parle pas} «não falo», {il n’aime pas} «ele não ama». A Bíblia Segond usa também {point} no lugar de {pas}, com o mesmo sentido.`),
  vocab: [
    V('parler', 'parler', 'falar'),
    V('finir', 'finir', 'terminar'),
    V('rendre', 'rendre', 'devolver, render'),
    V('aimer', 'aimer', 'amar, gostar de'),
    V('chercher', 'chercher', 'buscar, procurar'),
    V('trouver', 'trouver', 'achar'),
    V('demander', 'demander', 'pedir, perguntar'),
    V('croire', 'croire', 'crer'),
    V('espérer', 'espérer', 'esperar, ter esperança'),
    V('supporter', 'supporter', 'suportar'),
    V('dormir', 'dormir', 'dormir'),
  ],
  rules: [
    { n: '1', text: T('{-er}: -e, -es, -e, -ons, -ez, -ent.') },
    { n: '2', text: T('{nous} termina em {-ons} e {vous} em {-ez} em quase todos os verbos.') },
    { n: '3', text: T('{ne} + verbo + {pas}; {n’} antes de vogal.') },
  ],
  notes: [
    { label: T('Pequenos ajustes na escrita'), text: T('Para manter o som, escreve-se {nous mangeons} «comemos» e {nous commençons} «começamos». Em {espérer}, o acento muda: {j’espère}, {nous espérons}.') },
  ],
  examples: [
    { text: 'celui qui cherche trouve', gloss: T('Aquele que busca acha.') },
    { text: 'elle croit tout, elle espère tout, elle supporte tout', gloss: T('Ele tudo crê, tudo espera, tudo suporta.') },
    { text: 'Celui qui n’aime pas n’a pas connu Dieu', gloss: T('Aquele que não ama não conheceu a Deus.') },
  ],
  tables: [
    { caption: T('Presente das três famílias'), head: [T('Pessoa'), 'parler', 'finir', 'rendre'], rows: [['je', 'parle', 'finis', 'rends'], ['tu', 'parles', 'finis', 'rends'], ['il, elle', 'parle', 'finit', 'rend'], ['nous', 'parlons', 'finissons', 'rendons'], ['vous', 'parlez', 'finissez', 'rendez'], ['ils, elles', 'parlent', 'finissent', 'rendent']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós terminamos» é:'), options: [T('nous finons'), T('nous finissons'), T('nous finissez')], answer: 1, explanation: T('{finir} ganha {-iss-} no plural, e «nós» termina em {-ons}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Ils ___ le Seigneur» (aimer, presente).'), answer: 'aiment', hint: T('O final não se ouve, mas se escreve.'), explanation: T('Nos verbos em {-er}, a forma de {ils} termina em {-ent}.') },
    { kind: 'choose', prompt: T('«Eu não falo» é:'), options: [T('Je parle ne pas'), T('Je ne parle pas'), T('Je ne pas parle')], answer: 1, explanation: T('{ne} vem antes do verbo conjugado e {pas} depois.') },
    { kind: 'match', prompt: T('Ligue a forma à pessoa.'), pairs: [{ a: 'finis', b: 'je' }, { a: 'parlons', b: 'nous' }, { a: 'finissez', b: 'vous' }, { a: 'rendent', b: 'ils' }], answer: [0, 1, 2, 3], explanation: T('{-ons}, {-ez} e {-ent} são os finais do plural; {finis} serve para {je} e {tu}.') },
  ],
};
