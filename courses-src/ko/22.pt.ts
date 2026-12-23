import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Onde vai o espaço'),
  subtitle: T('아버지가 방에 들어가세요'),
  section: T('A escrita'),
  bibleRef: ['MAT.5.14', 'JHN.13.34'],
  body: C(`O coreano separa as palavras com espaço, mas a partícula fica presa ao nome. Saber isso ajuda a achar onde cada palavra começa.

## O que fica junto

Partícula e nome: {집에서} (jibeseo). Terminação e radical: {읽었어요} (ilgeosseoyo). O verbo «ser» e o nome: {책입니다} (chaegimnida). Podem se juntar duas partículas: {집에서도} (jibeseodo) «também em casa».

## O que fica separado

Uma palavra da outra: {좋은 책} (joeun chaek). O número do contador: {세 권} (se gwon). A negação do verbo: {안 가요} (an gayo). Palavras curtas que dependem da anterior, como {것} (geot) «coisa»: {읽는 것} (ingneun geot) «ler, o ato de ler».

## Um espaço muda o sentido

{아버지가 방에 들어가세요} (abeojiga bange deureogaseyo) é «meu pai entra no quarto». Mudando o espaço, {아버지 가방에 들어가세요} (abeoji gabange deureogaseyo) vira «entra na bolsa do meu pai». {방} (bang) é «quarto» e {가방} (gabang) é «bolsa».

## Números

Números escritos por extenso se separam de dez mil em dez mil. Abaixo disso, ficam juntos: {이십오} (isibo) «vinte e cinco».`),
  vocab: [
    V('방', '방', 'quarto'),
    V('가방', '가방', 'bolsa'),
    V('들어가다', '들어가다', 'entrar'),
    V('것', '것', 'coisa'),
    V('위', '위', 'parte de cima'),
    V('동네', '동네', 'povoado, bairro'),
    V('계명', '계명', 'mandamento'),
    V('띄어쓰기', '띄어쓰기', 'espaço entre palavras'),
    V('단어', '단어', 'palavra (vocábulo)'),
    V('문장', '문장', 'frase'),
  ],
  rules: [
    { n: '1', text: T('Partículas, terminações e {이다} ficam coladas.') },
    { n: '2', text: T('Contadores, {안}, {못} e {것} ficam separados.') },
    { n: '3', text: T('Procure a partícula: ela marca o fim da palavra.') },
  ],
  notes: [
    { label: T('O espaço na KRV'), text: T('O texto de 1961 nem sempre segue a norma atual. Em Mateus 5.14 está {산위에} (sanwie), que hoje se escreve {산 위에} (san wie) «sobre um monte». Em João 13.34 está {사랑한것 같이} (saranghangeot gachi), que hoje é {사랑한 것 같이} (saranghan geot gachi) ou {사랑한 것같이} (saranghan geotgachi).') },
  ],
  examples: [
    { text: '산위에 있는 동네가', translit: 'sanwie inneun dongnega', gloss: T('A cidade que está sobre um monte.') },
    { text: '새 계명을 너희에게 주노니', translit: 'sae gyemyeongeul neohuiege junoni', gloss: T('Dou-vos um novo mandamento.') },
    { text: '가방이 방에 있어요.', translit: 'gabangi bange isseoyo.', gloss: T('A bolsa está no quarto.') },
  ],
  tables: [
    { caption: T('Junto ou separado'), head: [T('Peças'), T('Escrita'), T('Regra')], rows: [['책 + 을', '책을 (chaegeul)', T('partícula: junto')], ['책 + 입니다', '책입니다 (chaegimnida)', T('«ser»: junto')], ['책 + 두 + 권', '책 두 권 (chaek du gwon)', T('contador: separado')], ['안 + 가요', '안 가요 (an gayo)', T('negação: separado')], ['읽는 + 것', '읽는 것 (ingneun geot)', T('{것}: separado')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual escrita está certa para «dois livros»?'), options: [T('책두 권'), T('책 두 권'), T('책두권')], answer: 1, explanation: T('Nome, número e contador são três palavras separadas.') },
  exercises: [
    { kind: 'fill', prompt: T('Junte numa só palavra «Deus» e a partícula de tema: ___ 사랑이에요. («Deus é amor.»)'), answer: ['하나님은', '하느님은'], hint: T('O nome termina em {ㅁ} (m), e não há espaço.'), explanation: T('Depois de consoante, a partícula de tema é {은} (eun), colada ao nome: {하나님은} (hananimeun).') },
    { kind: 'choose', prompt: T('Em {아버지가 방에 들어가세요} (abeojiga bange deureogaseyo), quem entra?'), options: [T('a bolsa'), T('o pai'), T('o quarto')], answer: 1, explanation: T('{가} está colado a {아버지} (abeoji) e o marca como sujeito.') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '방에', b: T('no quarto') }, { a: '가방에', b: T('na bolsa') }, { a: '산 위에', b: T('sobre o monte') }, { a: '집에', b: T('em casa') }], answer: [0, 1, 2, 3], explanation: T('{에} (e) fica colado ao nome e mostra o lugar.') },
  ],
};
