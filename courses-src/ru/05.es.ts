import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('El género y la frase sin «ser»'),
  subtitle: T('путь, жизнь, слово, имя'),
  section: T('Género, número y adjetivo'),
  bibleRef: ['MAT.5.14', 'JHN.11.25', '1JN.4.16'],
  body: C(`El nombre ruso puede ser masculino, femenino o neutro. El neutro es un tercer género, que los nombres españoles no tienen.

## El final muestra el género

Consonante o {й} al final: masculino, como {дом} (dom) «casa». {-а} o {-я}: femenino, como {вера} (vera) «fe» y {земля} (zemlya) «tierra». {-о} o {-е}: neutro, como {слово} (slovo) «palabra» y {море} (more) «mar».

Los nombres en {-ь} pueden ser masculinos o femeninos: {путь} (put’) «camino» y {день} (den’) «día» son masculinos; {жизнь} (zhizn’) «vida» y {любовь} (lyubov’) «amor» son femeninos. Los diez nombres en {-мя} son neutros: {имя} (imya) «nombre», {время} (vremya) «tiempo».

## Mi

La palabra que acompaña al nombre cambia con él: {мой дом} (moy dom) «mi casa», {моя вера} (moya vera) «mi fe», {моё слово} (moyo slovo) «mi palabra».

## Sin verbo «ser»

En presente, el ruso suele omitir «es» y «son»: {Он мой отец} (On moy otets) «Él es mi padre». Entre dos nombres se escribe una raya: {Бог — любовь} (Bog — lyubov’) «Dios es amor». La Biblia Sinodal escribe a menudo la forma antigua y solemne: {есть} (yest’) «es» y {есмь} (yesm’) «soy».`),
  vocab: [
    V('дом', 'дом', 'casa'),
    V('отец', 'отец', 'padre'),
    V('мать', 'мать', 'madre'),
    V('день', 'день', 'día'),
    V('любовь', 'любовь', 'amor'),
    V('имя', 'имя', 'nombre'),
    V('время', 'время', 'tiempo'),
    V('истина', 'истина', 'verdad'),
    V('воскресение', 'воскресение', 'resurrección'),
    V('есмь', 'быть', 'soy (forma antigua)'),
  ],
  rules: [
    { n: '1', text: T('Consonante: masculino. {-а}, {-я}: femenino. {-о}, {-е}, {-мя}: neutro.') },
    { n: '2', text: T('Nombre en {-ь}: memoriza el género junto con la palabra.') },
    { n: '3', text: T('«Ser» en presente suele quedar sin palabra.') },
  ],
  notes: [
    { label: T('Hombres en {-а}'), text: T('Algunos nombres en {-а} y {-я} designan a hombres y son masculinos: {мужчина} (muzhchina) «hombre», {судья} (sud’ya) «juez». Se dice {мой судья} (moy sud’ya) «mi juez».') },
  ],
  examples: [
    { text: 'Вы — свет мира', translit: 'Vɨ — svet mira', gloss: T('Vosotros sois la luz del mundo.') },
    { text: 'Я есмь воскресение и жизнь', translit: 'Ya yesm’ voskreseniye i zhizn’', gloss: T('Yo soy la resurrección y la vida.') },
    { text: 'Бог есть любовь', translit: 'Bog yest’ lyubov’', gloss: T('Dios es amor.') },
  ],
  tables: [
    { caption: T('Los tres géneros'), head: [T('Género'), T('Final'), T('Ejemplos')], rows: [[T('masculino'), T('consonante, -й, -ь'), 'дом, путь'], [T('femenino'), '-а, -я, -ь', 'вера, земля, жизнь'], [T('neutro'), '-о, -е, -мя', 'слово, море, имя']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál de estos nombres es neutro?'), options: [T('земля'), T('путь'), T('время')], answer: 2, explanation: T('Los nombres en {-мя} son neutros. {земля} es femenino y {путь} es masculino.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la forma correcta de {мой}: «___ жизнь» («mi vida»).'), answer: 'моя', hint: T('{жизнь} termina en {-ь}: recuerda su género.'), explanation: T('{жизнь} es femenino, por eso pide {моя}.') },
    { kind: 'choose', prompt: T('¿Cómo se dice «Ella es mi madre» en el ruso de hoy?'), options: [T('Она мой мать.'), T('Она есмь моя мать.'), T('Она моя мать.')], answer: 2, explanation: T('El verbo se omite, y {мать} es femenino: {моя}. {есмь} solo servía para «yo».') },
    { kind: 'match', prompt: T('Une el nombre con su género.'), pairs: [{ a: 'дом', b: T('masculino, por terminar en consonante') }, { a: 'вера', b: T('femenino, por terminar en -а') }, { a: 'море', b: T('neutro, por terminar en -е') }, { a: 'имя', b: T('neutro, por terminar en -мя') }], answer: [0, 1, 2, 3], explanation: T('El final de la palabra indica el género en la mayoría de los nombres.') },
  ],
};
