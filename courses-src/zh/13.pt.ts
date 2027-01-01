import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('Ligar frases: {因为} (yīnwèi), {所以} (suǒyǐ), {但} (dàn), {而} (ér)'),
  subtitle: T('因为 · 所以 · 但 · 却 · 而'),
  section: T('A frase'),
  bibleRef: ['1JN.4.19', 'JHN.4.24', 'LUK.15.24', 'MAT.5.3'],
  body: C(`Em chinês duas frases podem ficar lado a lado só com uma vírgula. Quando se quer mostrar a relação entre elas, usam-se estas palavras.

## Causa e resultado

{因为} (yīnwèi) é «porque» e {所以} (suǒyǐ) é «por isso». Em português se usa só uma das duas; em chinês elas podem vir juntas: {因为他病了，所以他没有来} (yīnwèi tā bìng le, suǒyǐ tā méiyǒu lái) «ele não veio porque adoeceu». Também se pode usar uma só.

A causa pode vir depois, como em 1 João 4.19.

## Contraste

{但} (dàn) e {但是} (dànshì) são «mas» e abrem a segunda frase. {却} (què) é «porém» e tem outro lugar: fica depois do sujeito, junto do verbo. {黑暗却不接受光} (hēi'àn què bù jiēshòu guāng): primeiro «as trevas», depois {却} (què).

## {而} (ér)

{而} (ér) é da língua escrita. Liga verbos ou adjetivos e pode somar ou opor, conforme o sentido. {死而复活} (sǐ ér fùhuó) é «morrer e voltar a viver»: aí há contraste.

## Atenção

{和} (hé) liga nomes. Para ligar frases, não use {和} (hé): use a vírgula ou uma das palavras acima.`),
  vocab: [
    V('因为', '因为', 'porque (yīnwèi)'),
    V('所以', '所以', 'por isso (suǒyǐ)'),
    V('但', '但', 'mas (dàn)'),
    V('但是', '但是', 'mas (dànshì)'),
    V('却', '却', 'porém (què)'),
    V('而', '而', 'e; mas (escrito) (ér)'),
    V('或', '或', 'ou (huò)'),
    V('死', '死', 'morrer (sǐ)'),
    V('复活', '复活', 'ressuscitar (fùhuó)'),
    V('有福', '有福', 'ser feliz, bendito (yǒu fú)'),
    V('虚心', '虚心', 'humilde, sem orgulho (xūxīn)'),
  ],
  rules: [
    { n: '1', text: T('{因为} (yīnwèi) e {所以} (suǒyǐ) podem aparecer juntos na mesma frase.') },
    { n: '2', text: T('{但} (dàn) abre a frase; {却} (què) fica depois do sujeito.') },
    { n: '3', text: T('{和} (hé) liga nomes, não frases.') },
  ],
  notes: [
    { label: T('As bem-aventuranças'), text: T('Em Mateus 5.3-10 cada versículo tem o mesmo molde: «… {有福了} (yǒu fú le) {因为} (yīnwèi)…». Primeiro vem quem é feliz, depois a razão.') },
  ],
  examples: [
    { text: '虚心的人有福了！因为天国是他们的。', translit: 'Xūxīn de rén yǒu fú le! Yīnwèi tiānguó shì tāmen de.', gloss: T('Felizes os humildes, porque o reino dos céus é deles.') },
    { text: '神是个灵…所以拜他的必须用心灵和诚实拜他。', translit: 'Shén shì gè líng… suǒyǐ bài tā de bìxū yòng xīnlíng hé chéngshí bài tā.', gloss: T('Deus é espírito; por isso quem o adora deve adorá-lo em espírito e sinceridade.') },
    { text: '我这个儿子是死而复活，失而又得的。', translit: 'Wǒ zhège érzi shì sǐ ér fùhuó, shī ér yòu dé de.', gloss: T('Este meu filho estava morto e voltou a viver, estava perdido e foi achado.') },
  ],
  tables: [
    { caption: T('Palavras que ligam'), head: [T('Palavra'), T('Sentido'), T('Lugar')], rows: [['因为 (yīnwèi)', T('porque'), T('antes da causa')], ['所以 (suǒyǐ)', T('por isso'), T('antes do resultado')], ['但 (dàn)', T('mas'), T('no começo da segunda frase')], ['却 (què)', T('porém'), T('depois do sujeito')], ['和 (hé)', T('e, com'), T('entre nomes')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Onde fica {却} (què) em «as trevas, porém, não aceitam a luz»?'), options: [T('antes de 黑暗 (hēi\'àn)'), T('depois de 黑暗 (hēi\'àn)'), T('no fim da frase')], answer: 1, explanation: T('{却} (què) é um advérbio: vem depois do sujeito e antes do verbo.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «por isso», a palavra que forma par com {因为} (yīnwèi): «因为他病了，___他没有来。»'), answer: '所以', hint: T('Tem dois caracteres.'), explanation: T('A primeira parte dá a causa com {因为} (yīnwèi); a segunda dá o resultado com {所以} (suǒyǐ).') },
    { kind: 'choose', prompt: T('Qual destas ligações usa bem {和} (hé)?'), options: [T('他来和我去 (tā lái hé wǒ qù)'), T('耶稣和门徒 (Yēsū hé méntú)'), T('他病了和没有来 (tā bìng le hé méiyǒu lái)')], answer: 1, explanation: T('{和} (hé) liga dois nomes. Entre duas frases se usa a vírgula ou outra palavra de ligação.') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '因为 (yīnwèi)', b: T('porque') }, { a: '所以 (suǒyǐ)', b: T('por isso') }, { a: '但是 (dànshì)', b: T('mas') }, { a: '或 (huò)', b: T('ou') }], answer: [0, 1, 2, 3], explanation: T('As duas primeiras mostram causa e resultado; {但是} (dànshì) mostra contraste e {或} (huò) dá uma escolha.') },
  ],
};
