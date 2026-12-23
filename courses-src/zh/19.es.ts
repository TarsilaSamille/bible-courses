import { C, T, V } from '../shared.mts';

export default {
  id: 19,
  title: T('Futuro, deber y poder'),
  subtitle: T('要 · 必 · 能 · 可以 · 应当'),
  section: T('El verbo'),
  bibleRef: ['LUK.1.31', 'MRK.10.27', '1JN.4.7'],
  body: C(`Para hablar de futuro, deber o posibilidad, se pone una palabra antes del verbo principal. El verbo sigue igual.

## Futuro y voluntad

{要} (yào) es «querer» y también «ir a hacer»: {我要去} (wǒ yào qù) «quiero ir» o «voy a ir». {会} (huì) indica lo que es probable, en el habla de hoy: {他会来} (tā huì lái) «él vendrá». {必} (bì) es «ciertamente» y aparece mucho en las promesas bíblicas: {必得安慰} (bì dé ānwèi) «serán consolados».

## Poder

{能} (néng) es tener capacidad o condiciones: {神凡事都能} (Shén fánshì dōu néng) «Dios todo lo puede». {可以} (kěyǐ) es tener permiso o ser posible: {你可以去} (nǐ kěyǐ qù) «puedes ir». {会} (huì) es también «saber hacer», algo aprendido: {他会念} (tā huì niàn) «él sabe leer».

## Deber

{应当} (yīngdāng) es «deber, convenir»: {我们应当彼此相爱} (wǒmen yīngdāng bǐcǐ xiāng'ài) «debemos amarnos unos a otros». La forma corta es {当} (dāng). {必须} (bìxū) es más fuerte: «es necesario, tener que».

## Negar

Se pone {不} (bù) antes: {不能} (bù néng) «no poder», {不要} (bùyào) «no hagas», {不可以} (bù kěyǐ) «no está permitido».`),
  vocab: [
    V('要', '要', 'querer; ir a hacer (yào)'),
    V('会', '会', 'saber hacer; es probable (huì)'),
    V('必', '必', 'ciertamente (bì)'),
    V('能', '能', 'poder, ser capaz (néng)'),
    V('可以', '可以', 'poder (permiso) (kěyǐ)'),
    V('应当', '应当', 'deber (yīngdāng)'),
    V('当', '当', 'deber (corto) (dāng)'),
    V('必须', '必须', 'tener que (bìxū)'),
    V('安慰', '安慰', 'consolar, consuelo (ānwèi)'),
    V('彼此', '彼此', 'uno a otro (bǐcǐ)'),
  ],
  rules: [
    { n: '1', text: T('Palabra de futuro, deber o poder + verbo sin cambio.') },
    { n: '2', text: T('{能} (néng): capacidad. {可以} (kěyǐ): permiso. {会} (huì): cosa aprendida.') },
    { n: '3', text: T('{必} (bì) en las promesas: «ciertamente».') },
  ],
  notes: [
    { label: T('El deseo {愿} (yuàn)'), text: T('Para un deseo u oración, la Biblia usa {愿} (yuàn): {愿你的国降临} (yuàn nǐ de guó jiànglín) «venga tu reino». Va al comienzo de la frase.') },
  ],
  examples: [
    { text: '你要怀孕生子', translit: 'Nǐ yào huáiyùn shēng zǐ', gloss: T('Quedarás encinta y tendrás un hijo.') },
    { text: '因为神凡事都能。', translit: 'Yīnwèi Shén fánshì dōu néng.', gloss: T('Porque Dios todo lo puede.') },
    { text: '我们应当彼此相爱，因为爱是从神来的。', translit: 'Wǒmen yīngdāng bǐcǐ xiāng\'ài, yīnwèi ài shì cóng Shén lái de.', gloss: T('Debemos amarnos unos a otros, porque el amor viene de Dios.') },
    { text: '哀恸的人有福了！因为他们必得安慰。', translit: 'Āitòng de rén yǒu fú le! Yīnwèi tāmen bì dé ānwèi.', gloss: T('Dichosos los que lloran, porque serán consolados.') },
  ],
  tables: [
    { caption: T('Antes del verbo'), head: [T('Palabra'), T('Idea'), T('Ejemplo')], rows: [['要 (yào)', T('voluntad, futuro'), '我要去 (wǒ yào qù)'], ['会 (huì)', T('probabilidad, saber hacer'), '他会来 (tā huì lái)'], ['能 (néng)', T('capacidad'), '我不能去 (wǒ bù néng qù)'], ['可以 (kěyǐ)', T('permiso'), '你可以去 (nǐ kěyǐ qù)'], ['应当 (yīngdāng)', T('deber'), '你应当去 (nǐ yīngdāng qù)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué palabra da permiso?'), options: [T('应当 (yīngdāng)'), T('可以 (kěyǐ)'), T('必须 (bìxū)')], answer: 1, explanation: T('{可以} (kěyǐ) es «está permitido». Las otras dos hablan de deber.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con «ciertamente», un carácter: «他们___得安慰» («ellos serán consolados»).'), answer: '必', hint: T('Común en las promesas; parece «corazón» cortado por un trazo.'), explanation: T('{必} (bì) da certeza a la promesa de Mateo 5:4.') },
    { kind: 'choose', prompt: T('{我们应当彼此相爱} (wǒmen yīngdāng bǐcǐ xiāng\'ài) expresa:'), options: [T('un permiso'), T('un deber'), T('un hecho pasado')], answer: 1, explanation: T('{应当} (yīngdāng) dice lo que conviene hacer.') },
    { kind: 'match', prompt: T('Une la frase con su sentido.'), pairs: [{ a: '我不能去 (wǒ bù néng qù)', b: T('no me es posible ir') }, { a: '你可以去 (nǐ kěyǐ qù)', b: T('tienes permiso para ir') }, { a: '你必须去 (nǐ bìxū qù)', b: T('tienes que ir') }, { a: '不要去 (bùyào qù)', b: T('no vayas') }], answer: [0, 1, 2, 3], explanation: T('La palabra antes de {去} (qù) cambia el sentido; el verbo queda igual.') },
  ],
};
