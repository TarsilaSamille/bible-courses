import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('El plural'),
  subtitle: T('закон — законы, слово — слова'),
  section: T('Género, número y adjetivo'),
  bibleRef: ['1CO.13.8', 'JHN.15.5', 'MAT.24.35'],
  body: C(`El plural se hace cambiando el final de la palabra. El español añade -s; el ruso cambia o añade una vocal.

## Masculinos y femeninos

El final es {-ы} tras consonante dura y {-и} tras consonante blanda: {закон} (zakon) «ley», {законы} (zakonɨ); {вода} (voda) «agua», {воды} (vodɨ); {земля} (zemlya) «tierra», {земли} (zemli); {путь} (put’) «camino», {пути} (puti).

## Regla de escritura

Tras {г}, {к}, {х}, {ж}, {ш}, {щ}, {ч} se escribe {и}, y no {ы}: {книга} (kniga) «libro», {книги} (knigi); {враг} (vrag) «enemigo», {враги} (vragi).

## Neutros

{-о} pasa a {-а} y {-е} pasa a {-я}: {слово} (slovo) «palabra», {слова} (slova); {море} (more) «mar», {моря} (morya). {имя} (imya) «nombre» hace {имена} (imena). Tras {ц} queda {-а}: {сердце} (serdtse) «corazón», {сердца} (serdtsa).

## Plurales para memorizar

{человек} (chelovek) «persona» hace {люди} (lyudi); {сын} (sɨn) «hijo» hace {сыновья} (sɨnov’ya); {брат} (brat) «hermano» hace {братья} (brat’ya); {небо} (nebo) «cielo» hace {небеса} (nebesa). {мать} (mat’) «madre» hace {матери} (materi). Algunos masculinos terminan en {-а} con acento: {дом} (dom) «casa», {дома́} (domá).`),
  vocab: [
    V('закон', 'закон', 'ley'),
    V('книга', 'книга', 'libro'),
    V('враг', 'враг', 'enemigo'),
    V('человек', 'человек', 'persona, ser humano'),
    V('люди', 'человек', 'personas, gente'),
    V('брат', 'брат', 'hermano'),
    V('ученик', 'ученик', 'discípulo, alumno'),
    V('язык', 'язык', 'lengua'),
    V('ветвь', 'ветвь', 'rama'),
    V('лоза', 'лоза', 'vid'),
  ],
  rules: [
    { n: '1', text: T('Masculino y femenino: {-ы} tras dura, {-и} tras blanda.') },
    { n: '2', text: T('Neutro: {-о} → {-а}, {-е} → {-я}.') },
    { n: '3', text: T('Tras {г}, {к}, {х}, {ж}, {ш}, {щ}, {ч}: {и}, no {ы}.') },
  ],
  notes: [
    { label: T('La vocal que desaparece'), text: T('Algunos masculinos pierden la {е} o la {о} de la última sílaba cuando reciben un final: {отец} (otets) «padre», {отцы} (ottsɨ); {день} (den’) «día», {дни} (dni).') },
  ],
  examples: [
    { text: 'и языки умолкнут', translit: 'i yazɨki umolknut', gloss: T('Y las lenguas callarán.') },
    { text: 'Я есмь лоза, а вы ветви', translit: 'Ya yesm’ loza, a vɨ vetvi', gloss: T('Yo soy la vid, y vosotros las ramas.') },
    { text: 'Мои братья там.', translit: 'Moi brat’ya tam.', gloss: T('Mis hermanos están allí.') },
  ],
  tables: [
    { caption: T('Singular y plural'), head: ['Singular', 'Plural', T('Sentido')], rows: [['закон', 'законы', T('ley')], ['царь', 'цари', T('rey')], ['книга', 'книги', T('libro')], ['жизнь', 'жизни', T('vida')], ['слово', 'слова', T('palabra')], ['море', 'моря', T('mar')], ['человек', 'люди', T('persona')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {слово}?'), options: [T('слова'), T('словы'), T('словя')], answer: 0, explanation: T('El neutro en {-о} hace el plural en {-а}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {ученик} en plural: ___'), answer: 'ученики', hint: T('¿Qué vocal se escribe tras {к}?'), explanation: T('Tras {к} no se escribe {ы}: {ученики}.') },
    { kind: 'choose', prompt: T('{люди} es el plural de:'), options: [T('человек'), T('любовь'), T('народ')], answer: 0, explanation: T('{люди} y {человек} tienen raíces distintas, pero forman un par.') },
    { kind: 'match', prompt: T('Une el singular con el plural.'), pairs: [{ a: 'день', b: 'дни' }, { a: 'сын', b: 'сыновья' }, { a: 'небо', b: 'небеса' }, { a: 'имя', b: 'имена' }], answer: [0, 1, 2, 3], explanation: T('Son plurales que se memorizan uno por uno.') },
  ],
};
