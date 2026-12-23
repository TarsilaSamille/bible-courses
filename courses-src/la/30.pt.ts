import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Como ler uma frase longa'),
  subtitle: T('cum, ut, quia, qui: achar o verbo principal'),
  section: T('Pronomes e frases ligadas'),
  bibleRef: ['LUK.15.20', 'JHN.3.16', 'MAT.7.7'],
  body: C(`Uma frase longa é feita de partes curtas. O trabalho é separá-las e achar a que se sustenta sozinha.

## Três tipos

A frase simples tem um verbo conjugado: {Dominus venit}. A coordenada junta duas iguais com {et}, {sed} ou outra ligação: {venit et vidit}. A subordinada depende de outra e começa com uma palavra de aviso: {cum}, {ut}, {quia}, {si}, {qui}.

## O método

Primeiro, marque os verbos conjugados. Depois, marque as palavras de aviso. O verbo que não depende de nenhuma delas é o principal.

## Um exemplo

Em {Cum autem adhuc longe esset, vidit illum pater ipsius}, há dois verbos. {esset} depende de {cum}. O principal é {vidit}, e o sujeito é {pater ipsius}: «quando ainda estava longe, seu pai o viu».

## Palavras de dois usos

{cum} com ablativo é «com», e com verbo é «quando». {quod} pode ser «que, o qual» ou «porque». {ut} pode ser «para que» ou «como». O que vem depois decide.`),
  vocab: [
    V('longe', 'longe', 'longe'),
    V('dum', 'dum', 'enquanto'),
    V('postquam', 'postquam', 'depois que'),
    V('antequam', 'antequam', 'antes que'),
    V('etsi', 'etsi', 'ainda que'),
    V('pereo', 'pereo', 'perecer, perder-se (inf. perire)'),
    V('peto', 'peto', 'pedir (inf. petere)'),
    V('unigenitus', 'unigenitus', 'único, unigênito'),
    V('æternus', 'æternus', 'eterno'),
  ],
  rules: [
    { n: '1', text: T('Ache primeiro os verbos conjugados.') },
    { n: '2', text: T('O verbo principal não depende de {cum}, {ut}, {quia}, {si} nem {qui}.') },
    { n: '3', text: T('Infinitivo e particípio não contam como verbo principal.') },
  ],
  notes: [
    { label: T('Uma frase dentro da outra'), text: T('Em {omnis qui credit in eum, non pereat}, a frase {qui credit in eum} fica no meio. Pule-a e leia o resto: {omnis non pereat}. Depois volte a ela.') },
  ],
  examples: [
    { text: 'Petite, et dabitur vobis', gloss: T('Pedi, e vos será dado.') },
    { text: 'Cum autem adhuc longe esset, vidit illum pater ipsius', gloss: T('Quando ele ainda estava longe, seu pai o viu.') },
    { text: 'ut omnis qui credit in eum, non pereat, sed habeat vitam æternam', gloss: T('Para que todo o que crê nele não pereça, mas tenha a vida eterna.') },
  ],
  tables: [
    { caption: T('Palavras que abrem uma subordinada'), head: [T('Palavra'), T('Sentido'), T('Exemplo')], rows: [['cum', T('quando, já que'), 'cum esset'], ['ut', T('para que'), 'ut habeat'], ['quia', T('porque, que'), 'quia venit'], ['si', T('se'), 'si credis'], ['dum', T('enquanto'), 'dum loquitur'], ['postquam', T('depois que'), 'postquam venit'], ['qui', T('que, quem'), 'qui credit']] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Cum Petrus venisset, Maria surrexit}, qual é o verbo principal?'), options: [T('surrexit'), T('venisset'), T('os dois')], answer: 0, explanation: T('{venisset} depende de {cum}. {surrexit} se sustenta sozinho: «Maria se levantou».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com a palavra de aviso: «Venio ___ te videam» («venho para te ver»).'), answer: 'ut', hint: T('Mostra finalidade e vem com subjuntivo.'), explanation: T('{ut} com o subjuntivo {videam} diz para que se vem.') },
    { kind: 'choose', prompt: T('Em {cum Petro venit}, {cum} é:'), options: [T('com'), T('quando'), T('já que')], answer: 0, explanation: T('Depois dele vem um ablativo, {Petro}. É a preposição.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: 'dum', b: T('enquanto') }, { a: 'postquam', b: T('depois que') }, { a: 'antequam', b: T('antes que') }, { a: 'etsi', b: T('ainda que') }], answer: [0, 1, 2, 3], explanation: T('As três primeiras falam de tempo, e {etsi} fala de algo que não impede o resto.') },
  ],
};
