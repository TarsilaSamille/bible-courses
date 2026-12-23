import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('O futuro e a partícula бы'),
  subtitle: T('буду читать, прочитаю, прочитал бы'),
  section: T('O verbo: tempo, modo e negação'),
  bibleRef: ['PSA.22.1', 'JHN.14.3', 'JHN.11.21'],
  body: C(`O futuro tem duas formas, uma para cada aspecto. A hipótese se faz com uma partícula só.

## Futuro imperfectivo

É {быть} no futuro mais o infinitivo: {я буду читать} «vou ler, estarei lendo». As formas são {буду}, {будешь}, {будет}, {будем}, {будете}, {будут}. Sozinho, {буду} é «serei, estarei».

## Futuro perfectivo

O perfectivo usa os finais do presente: {я прочитаю} «lerei até o fim», {он скажет} «ele dirá». Não se combina com {буду}.

## A partícula {бы}

{бы} com o passado diz o que aconteceria: {он сказал бы} «ele diria», {я хотел бы} «eu gostaria». O verbo tem a forma do passado, mas a frase fala de uma hipótese, que pode ser passada, presente ou futura.

## Se

{если} com presente ou futuro é condição possível: {если он придёт, я скажу} «se ele vier, direi». {если бы} com passado é condição imaginada: {если бы он пришёл, я сказал бы} «se ele viesse, eu diria», ou «se ele tivesse vindo, eu teria dito». O contexto decide.`),
  vocab: [
    V('бы', 'бы', 'partícula da hipótese'),
    V('буду', 'быть', 'serei, estarei'),
    V('нуждаться', 'нуждаться', 'ter necessidade'),
    V('умереть', 'умереть', 'morrer'),
    V('ожить', 'ожить', 'voltar à vida'),
    V('опять', 'опять', 'de novo'),
    V('здесь', 'здесь', 'aqui'),
    V('место', 'место', 'lugar'),
    V('приготовить', 'приготовить', 'preparar'),
    V('если бы', 'если бы', 'se (hipótese imaginada)'),
  ],
  rules: [
    { n: '1', text: T('Imperfectivo: {буду} + infinitivo. Perfectivo: finais do presente.') },
    { n: '2', text: T('{бы} + passado: «faria, teria feito».') },
    { n: '3', text: T('Condição possível: {если}. Condição imaginada: {если бы}.') },
  ],
  notes: [
    { label: T('Futuro depois de {если}'), text: T('Falando do que virá, o russo põe futuro também depois de {если} e {когда}: {когда он придёт} é «quando ele vier», literalmente «quando ele virá».') },
  ],
  examples: [
    { text: 'я ни в чем не буду нуждаться', translit: 'ya ni v chem ne budu nuzhdat’sya', gloss: T('De nada terei necessidade.') },
    { text: 'приду опять и возьму вас к Себе', translit: 'pridu opyat’ i voz’mu vas k Sebe', gloss: T('Virei outra vez e vos tomarei para mim.') },
    { text: 'если бы Ты был здесь, не умер бы брат мой', translit: 'yesli bɨ Tɨ bɨl zdes’, ne umer bɨ brat moy', gloss: T('Se estivesses aqui, meu irmão não teria morrido.') },
  ],
  tables: [
    { caption: T('Os dois futuros'), head: [T('Pessoa'), 'читать', 'прочитать', 'прийти'], rows: [['я', 'буду читать', 'прочитаю', 'приду'], ['ты', 'будешь читать', 'прочитаешь', 'придёшь'], ['он, она', 'будет читать', 'прочитает', 'придёт'], ['мы', 'будем читать', 'прочитаем', 'придём'], ['вы', 'будете читать', 'прочитаете', 'придёте'], ['они', 'будут читать', 'прочитают', 'придут']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Direi» (uma vez, ato completo) é:'), options: [T('я буду сказать'), T('я сказал'), T('я скажу')], answer: 2, explanation: T('{сказать} é perfectivo: o futuro usa os finais do presente, sem {буду}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {быть} no futuro: «мы ___ читать» («nós vamos ler»).'), answer: 'будем', hint: T('Mesmo final de {читаем}.'), explanation: T('«Nós» termina em {-ем}: {будем}.') },
    { kind: 'choose', prompt: T('O que quer dizer {он сказал бы}?'), options: [T('ele disse'), T('ele dirá'), T('ele diria')], answer: 2, explanation: T('{бы} tira a frase dos fatos e a leva para a hipótese.') },
    { kind: 'match', prompt: T('Ligue a forma ao sentido.'), pairs: [{ a: 'я читал', b: T('eu lia') }, { a: 'я читаю', b: T('eu leio') }, { a: 'я прочитаю', b: T('lerei até o fim') }, { a: 'я прочитал бы', b: T('eu leria até o fim') }], answer: [0, 1, 2, 3], explanation: T('O passado tem {-л}; o perfectivo com finais de presente é futuro; {бы} marca a hipótese.') },
  ],
};
