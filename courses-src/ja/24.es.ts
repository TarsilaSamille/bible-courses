import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Las Biblias en japonés'),
  subtitle: T('聖書 (seisho), 旧約 (kyūyaku), 新約 (shin\'yaku)'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1', '1JN.4.7'],
  body: C(`Quien abre una Biblia japonesa encuentra una de varias traducciones. Saber cuál es ayuda a entender el estilo.

## La más antigua que aún se lee

La Biblia en {文語} (bungo), la lengua literaria, reúne el Antiguo Testamento de 1887 y el Nuevo Testamento revisado en 1917. Su tono es solemne.

## La coloquial

La {口語訳} (Kōgoyaku), «traducción coloquial», salió completa en 1955. Coloquial aquí quiere decir lengua moderna, no jerga. El estilo es el de un texto escrito, con {である} (de aru).

## Las más recientes

La {新改訳} (Shinkaiyaku), «nueva traducción revisada», es de 1970, muy usada entre evangélicos, y se revisó a fondo en 2017. La {新共同訳} (Shin Kyōdōyaku), «nueva traducción conjunta», de 1987, fue hecha por católicos y protestantes. Su sucesora salió en 2018.

## Cómo hallar un versículo

{章} (shō) es «capítulo» y {節} (setsu) es «versículo»: {三章十六節} (sanshō jūrokusetsu) «capítulo 3, versículo 16». El Evangelio de Juan se llama {ヨハネによる福音書} (Yohane ni yoru fukuinsho) «evangelio según Juan».`),
  vocab: [
    V('聖書', '聖書', 'seisho, Biblia'),
    V('旧約', '旧約', 'kyūyaku, Antiguo Testamento'),
    V('新約', '新約', 'shin\'yaku, Nuevo Testamento'),
    V('訳', '訳', 'yaku, traducción'),
    V('口語', '口語', 'kōgo, lengua hablada, moderna'),
    V('章', '章', 'shō, capítulo'),
    V('節', '節', 'setsu, versículo'),
    V('福音書', '福音書', 'fukuinsho, evangelio (libro)'),
    V('詩篇', '詩篇', 'shihen, Salmos'),
  ],
  rules: [
    { n: '1', text: T('{旧} (kyū) es «antiguo», {新} (shin) es «nuevo», {約} (yaku) es «alianza».') },
    { n: '2', text: T('{訳} (yaku) al final del título quiere decir «traducción».') },
    { n: '3', text: T('Número + {章} (shō), número + {節} (setsu).') },
  ],
  notes: [
    { label: T('Un kanji leído de otro modo'), text: T('En Juan 1:1 el kanji {言} viene con la lectura {ことば} (kotoba) «palabra». La escritura común es {言葉} (kotoba).') },
  ],
  examples: [
    { text: '初めに言があった。言は神と共にあった', translit: 'Hajime ni kotoba ga atta. Kotoba wa Kami to tomo ni atta.', gloss: T('En el principio existía la Palabra. La Palabra estaba con Dios.') },
    { text: '愛は、神から出たものなのである', translit: 'Ai wa, Kami kara deta mono na no de aru.', gloss: T('El amor es algo que viene de Dios.') },
    { text: 'ヨハネによる福音書三章十六節', translit: 'Yohane ni yoru fukuinsho sanshō jūrokusetsu', gloss: T('Evangelio según Juan, capítulo 3, versículo 16.') },
  ],
  tables: [
    { caption: T('Cuatro traducciones'), head: [T('Nombre'), T('Lectura'), T('Año'), T('Rasgo')], rows: [['文語訳', 'Bungoyaku', '1887, 1917', T('lengua literaria')], ['口語訳', 'Kōgoyaku', '1955', T('lengua moderna, estilo escrito')], ['新改訳', 'Shinkaiyaku', '1970, 2017', T('común entre evangélicos')], ['新共同訳', 'Shin Kyōdōyaku', '1987', T('católicos y protestantes')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué quiere decir {口語訳} (Kōgoyaku)?'), options: [T('traducción coloquial'), T('traducción literaria antigua'), T('Nuevo Testamento')], answer: 0, explanation: T('{口語} (kōgo) es la lengua moderna y {訳} (yaku) es «traducción».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «Biblia» en dos kanji, leídos seisho: ___'), answer: ['聖書', 'せいしょ'], hint: T('En kanji: primero «santo», después «escrito».'), explanation: T('{聖} (sei) es «santo» y {書} (sho) es «escrito»: {聖書} (seisho).') },
    { kind: 'choose', prompt: T('{三章十六節} (sanshō jūrokusetsu) es:'), options: [T('capítulo 3, versículo 16'), T('capítulo 16, versículo 3'), T('capítulo 3, versículo 6')], answer: 0, explanation: T('{章} (shō) marca el capítulo y {節} (setsu) el versículo. {十六} (jūroku) es diez y seis.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: '旧約 (kyūyaku)', b: T('Antiguo Testamento') }, { a: '新約 (shin\'yaku)', b: T('Nuevo Testamento') }, { a: '章 (shō)', b: T('capítulo') }, { a: '節 (setsu)', b: T('versículo') }], answer: [0, 1, 2, 3], explanation: T('El primer kanji separa los testamentos: {旧} (kyū) «antiguo» y {新} (shin) «nuevo».') },
  ],
};
