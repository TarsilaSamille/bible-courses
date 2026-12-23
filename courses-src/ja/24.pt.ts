import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('As Bíblias em japonês'),
  subtitle: T('聖書 (seisho), 旧約 (kyūyaku), 新約 (shin\'yaku)'),
  section: T('Leituras'),
  bibleRef: ['JHN.1.1', '1JN.4.7'],
  body: C(`Quem abre uma Bíblia japonesa encontra uma de várias traduções. Saber qual é ajuda a entender o estilo.

## A mais antiga ainda lida

A Bíblia em {文語} (bungo), a língua literária, junta o Antigo Testamento de 1887 e o Novo Testamento revisto em 1917. O tom é solene.

## A coloquial

A {口語訳} (Kōgoyaku), «tradução coloquial», saiu completa em 1955. Coloquial aqui quer dizer língua moderna, não gíria. O estilo é o de texto escrito, com {である} (de aru).

## As mais recentes

A {新改訳} (Shinkaiyaku), «nova tradução revista», é de 1970, muito usada entre evangélicos, e foi revista a fundo em 2017. A {新共同訳} (Shin Kyōdōyaku), «nova tradução conjunta», de 1987, foi feita por católicos e protestantes. Sua sucessora saiu em 2018.

## Como achar um versículo

{章} (shō) é «capítulo» e {節} (setsu) é «versículo»: {三章十六節} (sanshō jūrokusetsu) «capítulo 3, versículo 16». O Evangelho de João se chama {ヨハネによる福音書} (Yohane ni yoru fukuinsho) «evangelho segundo João».`),
  vocab: [
    V('聖書', '聖書', 'seisho, Bíblia'),
    V('旧約', '旧約', 'kyūyaku, Antigo Testamento'),
    V('新約', '新約', 'shin\'yaku, Novo Testamento'),
    V('訳', '訳', 'yaku, tradução'),
    V('口語', '口語', 'kōgo, língua falada, moderna'),
    V('章', '章', 'shō, capítulo'),
    V('節', '節', 'setsu, versículo'),
    V('福音書', '福音書', 'fukuinsho, evangelho (livro)'),
    V('詩篇', '詩篇', 'shihen, Salmos'),
  ],
  rules: [
    { n: '1', text: T('{旧} (kyū) é «antigo», {新} (shin) é «novo», {約} (yaku) é «aliança».') },
    { n: '2', text: T('{訳} (yaku) no fim do título quer dizer «tradução».') },
    { n: '3', text: T('Número + {章} (shō), número + {節} (setsu).') },
  ],
  notes: [
    { label: T('Um kanji lido de outro modo'), text: T('Em João 1:1 o kanji {言} vem com a leitura {ことば} (kotoba) «palavra». A escrita comum é {言葉} (kotoba).') },
  ],
  examples: [
    { text: '初めに言があった。言は神と共にあった', translit: 'Hajime ni kotoba ga atta. Kotoba wa Kami to tomo ni atta.', gloss: T('No princípio havia a Palavra. A Palavra estava com Deus.') },
    { text: '愛は、神から出たものなのである', translit: 'Ai wa, Kami kara deta mono na no de aru.', gloss: T('O amor é algo que vem de Deus.') },
    { text: 'ヨハネによる福音書三章十六節', translit: 'Yohane ni yoru fukuinsho sanshō jūrokusetsu', gloss: T('Evangelho segundo João, capítulo 3, versículo 16.') },
  ],
  tables: [
    { caption: T('Quatro traduções'), head: [T('Nome'), T('Leitura'), T('Ano'), T('Traço')], rows: [['文語訳', 'Bungoyaku', '1887, 1917', T('língua literária')], ['口語訳', 'Kōgoyaku', '1955', T('língua moderna, estilo escrito')], ['新改訳', 'Shinkaiyaku', '1970, 2017', T('comum entre evangélicos')], ['新共同訳', 'Shin Kyōdōyaku', '1987', T('católicos e protestantes')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {口語訳} (Kōgoyaku)?'), options: [T('tradução coloquial'), T('tradução literária antiga'), T('Novo Testamento')], answer: 0, explanation: T('{口語} (kōgo) é a língua moderna e {訳} (yaku) é «tradução».') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «Bíblia» em dois kanji, lidos seisho: ___'), answer: ['聖書', 'せいしょ'], hint: T('Em kanji: primeiro «santo», depois «escrito».'), explanation: T('{聖} (sei) é «santo» e {書} (sho) é «escrito»: {聖書} (seisho).') },
    { kind: 'choose', prompt: T('{三章十六節} (sanshō jūrokusetsu) é:'), options: [T('capítulo 3, versículo 16'), T('capítulo 16, versículo 3'), T('capítulo 3, versículo 6')], answer: 0, explanation: T('{章} (shō) marca o capítulo e {節} (setsu) o versículo. {十六} (jūroku) é dez e seis.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '旧約 (kyūyaku)', b: T('Antigo Testamento') }, { a: '新約 (shin\'yaku)', b: T('Novo Testamento') }, { a: '章 (shō)', b: T('capítulo') }, { a: '節 (setsu)', b: T('versículo') }], answer: [0, 1, 2, 3], explanation: T('O primeiro kanji separa os testamentos: {旧} (kyū) «antigo» e {新} (shin) «novo».') },
  ],
};
