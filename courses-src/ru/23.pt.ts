import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Prefixos que mudam o sentido'),
  subtitle: T('писать: описать, подписать, переписать'),
  section: T('O verbo: prefixos e formas derivadas'),
  bibleRef: ['JHN.19.22', 'JHN.5.24', 'MAT.13.3'],
  body: C(`Um prefixo pode apenas dar o par perfectivo, como em {написать}. Muitas vezes ele faz mais: cria um verbo de sentido novo.

## A família de {писать}

{описать} é «descrever», {подписать} é «assinar», {записать} é «anotar», {переписать} é «copiar, reescrever». Todos são perfectivos.

## O novo imperfectivo

Um verbo de sentido novo precisa do seu próprio par. Ele costuma vir de um sufixo, como {-ыва-}: {описать}, {описывать}; {подписать}, {подписывать}; {переписать}, {переписывать}.

## O que os prefixos sugerem

{вы-} para fora: {выйти} «sair». {в-} para dentro: {войти} «entrar». {пере-} para o outro lado, ou de novo: {перейти} «atravessar, passar». {до-} até o fim: {дойти} «chegar até». {от-} para longe: {отойти} «afastar-se». {воз-} ou {вос-} para cima: {воскреснуть} «ressuscitar».

São pistas, não regras fixas: o sentido exato se confirma no dicionário. Mesmo assim, elas ajudam a adivinhar um verbo novo na leitura.`),
  vocab: [
    V('описать', 'описать', 'descrever'),
    V('подписать', 'подписать', 'assinar'),
    V('записать', 'записать', 'anotar'),
    V('переписать', 'переписать', 'copiar, reescrever'),
    V('перейти', 'перейти', 'atravessar, passar'),
    V('дойти', 'дойти', 'chegar até'),
    V('отойти', 'отойти', 'afastar-se'),
    V('сеятель', 'сеятель', 'semeador'),
    V('сеять', 'сеять', 'semear'),
  ],
  rules: [
    { n: '1', text: T('Prefixo num verbo simples: em geral, verbo perfectivo.') },
    { n: '2', text: T('Sentido novo, par novo: {описать}, {описывать}.') },
    { n: '3', text: T('{в-} dentro, {вы-} fora, {пере-} através, {от-} longe.') },
  ],
  notes: [
    { label: T('A família de {идти}'), text: T('Aqui o par imperfectivo não usa {-ыва-}, e sim {-ходить}: {войти}, {входить}; {перейти}, {переходить}.') },
  ],
  examples: [
    { text: 'что я написал, то написал', translit: 'chto ya napisal, to napisal', gloss: T('O que escrevi, escrevi.') },
    { text: 'перешел от смерти в жизнь', translit: 'pereshel ot smerti v zhizn’', gloss: T('Passou da morte para a vida.') },
    { text: 'вот, вышел сеятель сеять', translit: 'vot, vɨshel seyatel’ seyat’', gloss: T('Eis que o semeador saiu a semear.') },
  ],
  tables: [
    { caption: T('A família de писать'), head: [T('Perfectivo'), T('Imperfectivo'), T('Sentido')], rows: [['написать', 'писать', T('escrever')], ['описать', 'описывать', T('descrever')], ['подписать', 'подписывать', T('assinar')], ['записать', 'записывать', T('anotar')], ['переписать', 'переписывать', T('copiar, reescrever')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{описывать} é:'), options: [T('o perfectivo de {писать}'), T('o passado de {описать}'), T('o imperfectivo de {описать}')], answer: 2, explanation: T('O sufixo {-ыва-} forma o par imperfectivo de um verbo com prefixo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o perfectivo «assinar»: «Он хочет ___ письмо» («Ele quer assinar a carta»).'), answer: 'подписать', hint: T('Infinitivo da família de {писать}.'), explanation: T('{под-} é «debaixo»: quem assina escreve embaixo.') },
    { kind: 'choose', prompt: T('Em {перейти}, o prefixo sugere:'), options: [T('sair de dentro'), T('subir'), T('passar para o outro lado')], answer: 2, explanation: T('{пере-} indica travessia. A saída é {вы-}.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'описать', b: T('descrever') }, { a: 'записать', b: T('anotar') }, { a: 'переписать', b: T('copiar') }, { a: 'подписать', b: T('assinar') }], answer: [0, 1, 2, 3], explanation: T('A raiz é a mesma; o prefixo traz o sentido novo.') },
  ],
};
