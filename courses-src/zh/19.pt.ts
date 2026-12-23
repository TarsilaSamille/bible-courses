import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Futuro, dever e poder'),
  subtitle: T('要 · 必 · 能 · 可以 · 应当'),
  section: T('O verbo'),
  bibleRef: ['LUK.1.31', 'MRK.10.27', '1JN.4.7'],
  body: C(`Para falar de futuro, dever ou possibilidade, põe-se uma palavra antes do verbo principal. O verbo continua igual.

## Futuro e vontade

{要} (yào) é «querer» e também «ir fazer»: {我要去} (wǒ yào qù) «quero ir» ou «vou ir». {会} (huì) indica o que é provável, na fala de hoje: {他会来} (tā huì lái) «ele virá». {必} (bì) é «certamente» e aparece muito nas promessas bíblicas: {必得安慰} (bì dé ānwèi) «serão consolados».

## Poder

{能} (néng) é ter capacidade ou condição: {神凡事都能} (Shén fánshì dōu néng) «Deus pode tudo». {可以} (kěyǐ) é ter permissão ou ser possível: {你可以去} (nǐ kěyǐ qù) «podes ir». {会} (huì) também é «saber fazer», algo que se aprendeu: {他会念} (tā huì niàn) «ele sabe ler».

## Dever

{应当} (yīngdāng) é «dever, convém»: {我们应当彼此相爱} (wǒmen yīngdāng bǐcǐ xiāng'ài) «devemos amar uns aos outros». A forma curta é {当} (dāng). {必须} (bìxū) é mais forte: «é preciso, tem de».

## Negar

Põe-se {不} (bù) antes: {不能} (bù néng) «não poder», {不要} (bùyào) «não faças», {不可以} (bù kěyǐ) «não é permitido».`),
  vocab: [
    V('要', '要', 'querer; ir fazer (yào)'),
    V('会', '会', 'saber fazer; é provável (huì)'),
    V('必', '必', 'certamente (bì)'),
    V('能', '能', 'poder, ser capaz (néng)'),
    V('可以', '可以', 'poder (permissão) (kěyǐ)'),
    V('应当', '应当', 'dever (yīngdāng)'),
    V('当', '当', 'dever (curto) (dāng)'),
    V('必须', '必须', 'ter de (bìxū)'),
    V('安慰', '安慰', 'consolar, consolo (ānwèi)'),
    V('彼此', '彼此', 'um ao outro (bǐcǐ)'),
  ],
  rules: [
    { n: '1', text: T('Palavra de futuro, dever ou poder + verbo sem mudança.') },
    { n: '2', text: T('{能} (néng): capacidade. {可以} (kěyǐ): permissão. {会} (huì): coisa aprendida.') },
    { n: '3', text: T('{必} (bì) nas promessas: «certamente».') },
  ],
  notes: [
    { label: T('O pedido {愿} (yuàn)'), text: T('Para um desejo ou oração, a Bíblia usa {愿} (yuàn): {愿你的国降临} (yuàn nǐ de guó jiànglín) «venha o teu reino». Fica no começo da frase.') },
  ],
  examples: [
    { text: '你要怀孕生子', translit: 'Nǐ yào huáiyùn shēng zǐ', gloss: T('Ficarás grávida e terás um filho.') },
    { text: '因为神凡事都能。', translit: 'Yīnwèi Shén fánshì dōu néng.', gloss: T('Porque Deus pode tudo.') },
    { text: '我们应当彼此相爱，因为爱是从神来的。', translit: 'Wǒmen yīngdāng bǐcǐ xiāng\'ài, yīnwèi ài shì cóng Shén lái de.', gloss: T('Devemos amar uns aos outros, porque o amor vem de Deus.') },
    { text: '哀恸的人有福了！因为他们必得安慰。', translit: 'Āitòng de rén yǒu fú le! Yīnwèi tāmen bì dé ānwèi.', gloss: T('Felizes os que choram, porque serão consolados.') },
  ],
  tables: [
    { caption: T('Antes do verbo'), head: [T('Palavra'), T('Ideia'), T('Exemplo')], rows: [['要 (yào)', T('vontade, futuro'), '我要去 (wǒ yào qù)'], ['会 (huì)', T('probabilidade, saber fazer'), '他会来 (tā huì lái)'], ['能 (néng)', T('capacidade'), '我不能去 (wǒ bù néng qù)'], ['可以 (kěyǐ)', T('permissão'), '你可以去 (nǐ kěyǐ qù)'], ['应当 (yīngdāng)', T('dever'), '你应当去 (nǐ yīngdāng qù)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual palavra dá permissão?'), options: [T('应当 (yīngdāng)'), T('可以 (kěyǐ)'), T('必须 (bìxū)')], answer: 1, explanation: T('{可以} (kěyǐ) é «é permitido». As outras duas falam de dever.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «certamente», um caractere: «他们___得安慰» («eles serão consolados»).'), answer: '必', hint: T('Comum nas promessas; lembra «coração» cortado por um traço.'), explanation: T('{必} (bì) dá certeza à promessa de Mateus 5.4.') },
    { kind: 'choose', prompt: T('{我们应当彼此相爱} (wǒmen yīngdāng bǐcǐ xiāng\'ài) expressa:'), options: [T('uma permissão'), T('um dever'), T('um fato passado')], answer: 1, explanation: T('{应当} (yīngdāng) diz o que convém fazer.') },
    { kind: 'match', prompt: T('Ligue a frase ao sentido.'), pairs: [{ a: '我不能去 (wǒ bù néng qù)', b: T('não consigo ir') }, { a: '你可以去 (nǐ kěyǐ qù)', b: T('tens permissão para ir') }, { a: '你必须去 (nǐ bìxū qù)', b: T('tens de ir') }, { a: '不要去 (bùyào qù)', b: T('não vás') }], answer: [0, 1, 2, 3], explanation: T('A palavra antes de {去} (qù) muda o sentido; o verbo fica igual.') },
  ],
};
