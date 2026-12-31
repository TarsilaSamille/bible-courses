import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Pronomes e demonstrativos'),
  subtitle: T('我 · 你 · 他 · 这 · 那'),
  section: T('Pronomes e perguntas'),
  bibleRef: ['JHN.8.12', 'JHN.1.2', 'MAT.5.13'],
  body: C(`Os pronomes são poucos e não mudam de forma. {我} (wǒ) serve para «eu» e para «me»; {他} (tā) serve para «ele» e «o».

## As pessoas

{我} (wǒ) «eu», {你} (nǐ) «tu, você», {他} (tā) «ele», {她} (tā) «ela», {它} (tā) «isso» (coisa ou animal). Os três últimos soam igual e só se distinguem na escrita. {您} (nín) é o «você» de respeito na fala moderna.

## O plural

Junta-se {们} (men): {我们} (wǒmen) «nós», {你们} (nǐmen) «vós, vocês», {他们} (tāmen) «eles». Depois de um nome, {们} (men) vai com pessoas, não com coisas, e não se usa junto de número: {两个人} (liǎng gè rén), sem {们} (men).

## Este e aquele

{这} (zhè) é «este» e {那} (nà) é «aquele». Vêm antes do classificador, e o classificador antes do nome: {这个人} (zhège rén) «esta pessoa», {那本书} (nà běn shū) «aquele livro». Com {些} (xiē) vira plural: {这些人} (zhèxiē rén) «estas pessoas».

Na Bíblia o classificador pode faltar: {这道} (zhè dào) «esta Palavra», {那光} (nà guāng) «aquela luz».

## Aqui e lá

{这里} (zhèlǐ) é «aqui» e {那里} (nàlǐ) é «ali, lá».`),
  vocab: [
    V('我', '我', 'eu, me (wǒ)'),
    V('你', '你', 'tu, você (nǐ)'),
    V('他', '他', 'ele, o (tā)'),
    V('她', '她', 'ela, a (tā)'),
    V('我们', '我们', 'nós (wǒmen)'),
    V('你们', '你们', 'vós, vocês (nǐmen)'),
    V('他们', '他们', 'eles (tāmen)'),
    V('她们', '她们', 'elas (tāmen)'),
    V('自己', '自己', 'si mesmo (zìjǐ)'),
    V('这', '这', 'este, esta (zhè)'),
    V('那', '那', 'aquele, aquela (nà)'),
    V('这里', '这里', 'aqui (zhèlǐ)'),
    V('光', '光', 'luz (guāng)'),
  ],
  rules: [
    { n: '1', text: T('O pronome tem a mesma forma como sujeito e como objeto.') },
    { n: '2', text: T('{这} (zhè) ou {那} (nà) + classificador + nome.') },
    { n: '3', text: T('{们} (men) marca o plural de pronomes e de pessoas, sem número junto.') },
  ],
  notes: [
    { label: T('Deus e os animais'), text: T('A versão União, em caracteres simplificados, usa {他} (tā) também para Deus. Para animais, esta edição escreve {牠} (tā), que se lê do mesmo jeito.') },
  ],
  examples: [
    { text: '这道太初与神同在。', translit: 'Zhè Dào tàichū yǔ Shén tóng zài.', gloss: T('Esta Palavra, no princípio, estava com Deus.') },
    { text: '我是世界的光。', translit: 'Wǒ shì shìjiè de guāng.', gloss: T('Eu sou a luz do mundo.') },
    { text: '你们是世上的盐。', translit: 'Nǐmen shì shìshàng de yán.', gloss: T('Vós sois o sal da terra.') },
    { text: '我爱这本书。', translit: 'Wǒ ài zhè běn shū.', gloss: T('Eu amo este livro.') },
  ],
  tables: [
    { caption: T('Pronomes pessoais'), head: [T('Pessoa'), 'Singular', 'Plural'], rows: [[T('1.ª'), '我 (wǒ)', '我们 (wǒmen)'], [T('2.ª'), '你 (nǐ)', '你们 (nǐmen)'], [T('3.ª, masculino ou misto'), '他 (tā)', '他们 (tāmen)'], [T('3.ª, feminino'), '她 (tā)', '她们 (tāmen)']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Este livro» é:'), options: [T('这本书 (zhè běn shū)'), T('书这本 (shū zhè běn)'), T('这书本 (zhè shū běn)')], answer: 0, explanation: T('O demonstrativo vem primeiro, depois o classificador, depois o nome.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete Mateus 5.14 com «vós»: «___是世上的光。»'), answer: ['你们', '你們'], hint: T('Dois caracteres; o segundo marca o plural.'), explanation: T('Jesus fala a várias pessoas, por isso o pronome leva {们} (men).') },
    { kind: 'choose', prompt: T('Como se distinguem {他} (tā) e {她} (tā)?'), options: [T('só na escrita'), T('pelo tom'), T('pela posição na frase')], answer: 0, explanation: T('As duas se leem do mesmo jeito. {她} (tā) tem {女} (nǚ) «mulher» à esquerda.') },
    { kind: 'match', prompt: T('Ligue o pronome ao sentido.'), pairs: [{ a: '我们 (wǒmen)', b: T('nós') }, { a: '他们 (tāmen)', b: T('eles') }, { a: '这里 (zhèlǐ)', b: T('aqui') }, { a: '自己 (zìjǐ)', b: T('si mesmo') }], answer: [0, 1, 2, 3], explanation: T('{们} (men) aparece nos dois plurais, e {这} (zhè) «este» aparece em «aqui».') },
  ],
};
