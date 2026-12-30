import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('As preposições e seus casos'),
  subtitle: T('из дома, с горы, над водою, за нас'),
  section: T('A frase e a tradução'),
  bibleRef: ['JHN.16.28', 'GEN.1.2', 'ROM.8.31', '1CO.15.3'],
  body: C(`Cada preposição pede um caso, e algumas mudam de sentido conforme o caso.

## Onde, para onde, de onde

As preposições andam em trios. Dentro: {в доме} «na casa», {в дом} «para a casa», {из дома} «da casa». Em cima: {на горе} «no monte», {на гору} «para o monte», {с горы} «do monte». Junto de alguém: {у отца} «na casa do pai», {к отцу} «até o pai», {от отца} «da parte do pai».

O {с} que quer dizer «de cima de» pede genitivo; o que quer dizer «com» pede instrumental.

## Posição

{над} «sobre, acima de», {под} «debaixo de», {перед} «diante de» e {между} «entre» pedem o instrumental: {над водой} «acima da água».

## {за}

Com instrumental, {за} é «atrás de»: {за домом} «atrás da casa». Com acusativo, pode ser «por, em favor de»: {за нас} «por nós».

## Outras úteis

Genitivo: {для} «para, em favor de», {после} «depois de», {против} «contra». Dativo: {по} «segundo, por». Acusativo: {про} «sobre, acerca de», mais da fala do dia a dia. Prepositivo: {при} «junto de, no tempo de».`),
  vocab: [
    V('из', 'из', 'de dentro de'),
    V('до', 'до', 'até'),
    V('для', 'для', 'para, em favor de'),
    V('после', 'после', 'depois de'),
    V('против', 'против', 'contra'),
    V('над', 'над', 'acima de'),
    V('под', 'под', 'debaixo de'),
    V('за', 'за', 'atrás de; por'),
    V('по', 'по', 'segundo, por'),
    V('про', 'про', 'sobre, acerca de'),
    V('гора', 'гора', 'monte'),
    V('грех', 'грех', 'pecado'),
  ],
  rules: [
    { n: '1', text: T('Trios: {в}, {в}, {из}; {на}, {на}, {с}; {у}, {к}, {от}.') },
    { n: '2', text: T('Posição com {над}, {под}, {перед}, {между}: instrumental.') },
    { n: '3', text: T('{за} + instrumental: «atrás de». {за} + acusativo: «por».') },
  ],
  notes: [
    { label: T('«Sobre» de dois modos'), text: T('{о Боге} e {про Бога} querem dizer quase o mesmo. O caso é diferente: prepositivo depois de {о}, acusativo depois de {про}.') },
  ],
  examples: [
    { text: 'Я исшел от Отца и пришел в мир', translit: 'Ya isshel ot Ottsa i prishel v mir', gloss: T('Saí do Pai e vim ao mundo.') },
    { text: 'Дух Божий носился над водою', translit: 'Dukh Bozhiy nosilsya nad vodoyu', gloss: T('O Espírito de Deus pairava sobre a água.') },
    { text: 'Если Бог за нас, кто против нас?', translit: 'Yesli Bog za nas, kto protiv nas?', gloss: T('Se Deus é por nós, quem é contra nós?') },
    { text: 'Христос умер за грехи наши', translit: 'Khristos umer za grekhi nashi', gloss: T('Cristo morreu pelos nossos pecados.') },
  ],
  tables: [
    { caption: T('Onde, para onde, de onde'), head: [T('Relação'), T('Onde?'), T('Para onde?'), T('De onde?')], rows: [[T('dentro'), 'в доме', 'в дом', 'из дома'], [T('em cima'), 'на горе', 'на гору', 'с горы'], [T('junto de alguém'), 'у отца', 'к отцу', 'от отца']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele desceu do monte» se diz «Он сошёл ___».'), options: [T('из горы'), T('на гору'), T('с горы')], answer: 2, explanation: T('O par de {на} para a origem é {с} com genitivo. {из горы} seria «de dentro do monte».') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {дом}: «Он вышел из ___» («Ele saiu da casa»).'), answer: ['дома', 'дому'], hint: T('{из} pede o genitivo.'), explanation: T('O genitivo masculino termina em {-а}: {из дома}. Existe também uma variante mais rara, {из дому}.') },
    { kind: 'choose', prompt: T('{за домом} quer dizer:'), options: [T('em favor da casa'), T('dentro da casa'), T('atrás da casa')], answer: 2, explanation: T('{домом} é instrumental: com ele, {за} indica posição.') },
    { kind: 'match', prompt: T('Ligue a preposição ao caso.'), pairs: [{ a: 'для', b: T('genitivo') }, { a: 'к', b: T('dativo') }, { a: 'про', b: T('acusativo') }, { a: 'над', b: 'instrumental' }], answer: [0, 1, 2, 3], explanation: T('Guarde cada preposição com um exemplo: {для нас}, {к отцу}, {про Бога}, {над водой}.') },
  ],
};
