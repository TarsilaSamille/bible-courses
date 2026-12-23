import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('La partícula の (no) y los contadores'),
  subtitle: T('神の子 (Kami no ko), 三人 (sannin)'),
  section: T('El nombre'),
  bibleRef: ['JHN.6.9', 'JHN.8.12', 'LUK.15.11'],
  body: C(`El nombre japonés no tiene género ni artículo, y en general no cambia en plural. {人} (hito) puede ser «persona», «la persona» o «personas».

## {の} (no) une dos nombres

{の} (no) funciona como «de», pero en orden inverso al nuestro: primero el dueño, después la cosa. {神の子} (Kami no ko) es «hijo de Dios»; {世の光} (yo no hikari) es «luz del mundo».

## Plural de personas

Cuando hace falta, se añade {たち} (tachi) a personas: {弟子たち} (deshitachi) «discípulos».

## Contar pide contador

Para contar, el número lleva un contador, una palabrita que dice qué tipo de cosa se cuenta. Las personas usan {人} (nin), con dos excepciones: {一人} (hitori) «una persona» y {二人} (futari) «dos personas». Después viene {三人} (sannin) «tres personas». Los animales pequeños usan {匹} (hiki).

## El contador general

De uno a nueve, las cosas en general llevan {つ} (tsu): {一つ} (hitotsu), {二つ} (futatsu), {三つ} (mittsu).

## Dónde va

El número puede ir después del nombre: {パン五つ} (pan itsutsu) «cinco panes».`),
  vocab: [
    V('の', 'の', 'no, de'),
    V('世', '世', 'yo, mundo'),
    V('弟子', '弟子', 'deshi, discípulo'),
    V('子供', '子供', 'kodomo, niño'),
    V('本', '本', 'hon, libro'),
    V('先生', '先生', 'sensei, maestro'),
    V('一人', '一人', 'hitori, una persona'),
    V('二人', '二人', 'futari, dos personas'),
    V('魚', '魚', 'sakana, pez'),
  ],
  rules: [
    { n: '1', text: T('Dueño + {の} (no) + cosa: {神の子} (Kami no ko).') },
    { n: '2', text: T('El nombre en general no cambia en plural.') },
    { n: '3', text: T('Para contar: número + contador.') },
  ],
  notes: [
    { label: T('El sonido del contador cambia'), text: T('{匹} (hiki) se adapta al número: {一匹} (ippiki), {二匹} (nihiki), {三匹} (sanbiki). Aprende el par entero.') },
  ],
  examples: [
    { text: 'パン五つと、さかな二ひき', translit: 'Pan itsutsu to, sakana nihiki.', gloss: T('Cinco panes y dos peces.') },
    { text: 'わたしは世の光である', translit: 'Watashi wa yo no hikari de aru.', gloss: T('Yo soy la luz del mundo.') },
    { text: '先生の本', translit: 'Sensei no hon.', gloss: T('El libro del maestro.') },
  ],
  tables: [
    { caption: T('Contar personas, cosas y animales'), head: [T('Número'), T('Personas'), T('Cosas'), T('Animales pequeños')], rows: [['1', '一人 (hitori)', '一つ (hitotsu)', '一匹 (ippiki)'], ['2', '二人 (futari)', '二つ (futatsu)', '二匹 (nihiki)'], ['3', '三人 (sannin)', '三つ (mittsu)', '三匹 (sanbiki)'], ['5', '五人 (gonin)', '五つ (itsutsu)', '五匹 (gohiki)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «el libro del maestro»?'), options: [T('本の先生 (hon no sensei)'), T('先生本の (sensei hon no)'), T('先生の本 (sensei no hon)')], answer: 2, explanation: T('El dueño va primero, después {の} (no), después la cosa.') },
  exercises: [
    { kind: 'fill', prompt: T('«Hijo de Dios»: {神} (kami) ___ {子} (ko). Una letra de hiragana.'), answer: 'の', hint: T('Es la partícula que une dos nombres.'), explanation: T('{の} (no) une el dueño, {神} (kami), con la palabra siguiente, {子} (ko).') },
    { kind: 'choose', prompt: T('¿Cómo se dice «dos personas»?'), options: [T('二つ (futatsu)'), T('二匹 (nihiki)'), T('二人 (futari)')], answer: 2, explanation: T('{二つ} (futatsu) cuenta cosas y {二匹} (nihiki) cuenta animales pequeños.') },
    { kind: 'match', prompt: T('Une la cuenta con lo que se cuenta.'), pairs: [{ a: '三人 (sannin)', b: T('tres personas') }, { a: '三つ (mittsu)', b: T('tres cosas') }, { a: '三匹 (sanbiki)', b: T('tres animales pequeños') }], answer: [0, 1, 2], explanation: T('El contador dice qué tipo de cosa se cuenta.') },
  ],
};
