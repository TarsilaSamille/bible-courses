import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('O presente: duas conjugações'),
  subtitle: T('читаю, читаешь; говорю, говоришь'),
  section: T('O verbo: presente e aspecto'),
  bibleRef: ['JHN.21.16', 'MAT.7.8', '1CO.13.5'],
  body: C(`O infinitivo russo costuma terminar em {-ть}: {читать} «ler», {говорить} «falar». No presente, o final diz a pessoa, e há dois modelos.

## Primeira conjugação

A vogal é {е}: {я читаю}, {ты читаешь}, {он читает}, {мы читаем}, {вы читаете}, {они читают}. Com acento no final, {е} vira {ё}: {он живёт} «ele vive», {он даёт} «ele dá».

## Segunda conjugação

A vogal é {и}: {я говорю}, {ты говоришь}, {он говорит}, {мы говорим}, {вы говорите}, {они говорят}. «Eles» tem {-ят} ou {-ат}, e não {-ют}.

## A consoante que muda

Na segunda, alguns verbos mudam a consoante só em «eu»: {любить}, {я люблю}, {ты любишь}; {видеть}, {я вижу}, {ты видишь}; {просить} «pedir», {я прошу}, {ты просишь}. Na primeira, {писать} «escrever» muda em todas as pessoas: {я пишу}, {ты пишешь}.

## Um presente só

{я читаю} vale por «leio» e por «estou lendo». O pronome costuma aparecer, mas pode faltar quando o final basta.`),
  vocab: [
    V('говорить', 'говорить', 'falar, dizer'),
    V('писать', 'писать', 'escrever'),
    V('просить', 'просить', 'pedir'),
    V('искать', 'искать', 'procurar'),
    V('получать', 'получать', 'receber'),
    V('слышать', 'слышать', 'ouvir'),
    V('делать', 'делать', 'fazer'),
    V('понимать', 'понимать', 'entender'),
    V('думать', 'думать', 'pensar'),
    V('так', 'так', 'assim; sim (antigo)'),
  ],
  rules: [
    { n: '1', text: T('Primeira: {-ешь}, {-ет}, {-ем}, {-ете}, {-ют} ou {-ут}.') },
    { n: '2', text: T('Segunda: {-ишь}, {-ит}, {-им}, {-ите}, {-ят} ou {-ат}.') },
    { n: '3', text: T('«Eu» termina em {-ю} ou {-у} nas duas.') },
  ],
  notes: [
    { label: T('O infinitivo não basta'), text: T('Muitos verbos em {-ить} são da segunda, mas o infinitivo pode enganar: {жить} «viver» faz {живу}, {живёшь}. Decore cada verbo com «eu» e «tu».') },
  ],
  examples: [
    { text: 'Ты знаешь, что я люблю Тебя', translit: 'Tɨ znayesh’, chto ya lyublyu Tebya', gloss: T('Tu sabes que eu te amo.') },
    { text: 'всякий просящий получает, и ищущий находит', translit: 'vsyakiy prosyashchiy poluchayet, i ishchushchiy nakhodit', gloss: T('Todo o que pede recebe, e o que procura encontra.') },
    { text: 'не ищет своего', translit: 'ne ishchet svoyego', gloss: T('Não busca o que é seu.') },
  ],
  tables: [
    { caption: T('O presente'), head: [T('Pessoa'), 'читать', 'жить', 'говорить', 'любить'], rows: [['я', 'читаю', 'живу', 'говорю', 'люблю'], ['ты', 'читаешь', 'живёшь', 'говоришь', 'любишь'], ['он, она', 'читает', 'живёт', 'говорит', 'любит'], ['мы', 'читаем', 'живём', 'говорим', 'любим'], ['вы', 'читаете', 'живёте', 'говорите', 'любите'], ['они', 'читают', 'живут', 'говорят', 'любят']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós lemos» é:'), options: [T('мы читаем'), T('мы читаете'), T('мы читают')], answer: 0, explanation: T('«Nós» termina em {-ем} na primeira conjugação.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {говорить}: «они ___» («eles falam»).'), answer: 'говорят', hint: T('Segunda conjugação.'), explanation: T('Na segunda, «eles» termina em {-ят}.') },
    { kind: 'choose', prompt: T('«Eu vejo» é:'), options: [T('я вижу'), T('я видю'), T('я видит')], answer: 0, explanation: T('{видеть} troca {д} por {ж} só em «eu».') },
    { kind: 'match', prompt: T('Ligue o verbo à pessoa.'), pairs: [{ a: 'знаю', b: 'я' }, { a: 'знаешь', b: 'ты' }, { a: 'знает', b: 'он' }, { a: 'знают', b: 'они' }], answer: [0, 1, 2, 3], explanation: T('O final do verbo mostra quem age.') },
  ],
};
