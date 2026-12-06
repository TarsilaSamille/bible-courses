import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('El artículo definido'),
  subtitle: T('הַ — el prefijo que precede todo lo determinado'),
  section: T('Alfabeto y artículo definido'),
  body: C(`## Para qué sirve el artículo

El hebreo tiene un único morfema de artículo — la partícula {הַ} — y es **prefijo**, no una palabra suelta como en portugués o español. No existe artículo indefinido: «un caballo» se dice simplemente {סוּס} (igual que «un caballo» en un contexto indefinido), mientras que «el caballo» exige {הַסּוּס}. La consecuencia es que el hebreo es más preciso: justamente lo que carece de {הַ} es aquello que el autor todavía no quiere determinar.

El sustantivo determinado lleva el artículo casi siempre, y el adjetivo suele repetirlo cuando su nombre lo lleva (cap. 4). Por eso, al leer hebreo, el {הַ} es tu señal de tráfico: cada {הַ} apunta a algo que el autor considera individual y conocido.

## La forma estándar: {הַ} + dageš fuerte

La regla es mecánica: el artículo {הַ} (vocal breve *pataj*) provoca un dageš fuerte en la consonante siguiente. El punto dentro de la {ב} de {הַבַּיִת} es ese dageš, y lo mismo ocurre en {הַמֶּלֶךְ}, {הַיּוֹם}, {הַסּוּס}. Memoriza el par como un solo bloque: {הַ} + consonante duplicada.

## Cuándo se alarga el artículo: {הָ}

Ante cuatro de las cinco guturales — {א} {ח} {ע} {ה} — y también ante {ר}, el artículo no puede duplicar la consonante siguiente y suele alargar su vocal a *qamats* ({הָ}): {הָאָרֶץ}, {הָאִשָּׁה}, {הָהָר}, {הָרָאשִׁי}. El motivo es fonético: esas consonantes no toleran bien el dageš fuerte.

Caso importante: ante una {ה} inicial de palabra, el artículo tampoco recibe dageš — se alarga a {הָ} ante {הָר} ({הָהָר} «el monte») o conserva {הַ} con duplicación virtual ante sílabas átonas como {הַהֵיכָל} «el templo». El artículo nunca desaparece por causa de la {ה} inicial.

## El artículo en estado constructo

En estado constructo (cap. 7) el sustantivo regente nunca lleva artículo: {הַמֶּלֶךְ} + {יִשְׂרָאֵל} → {מֶלֶךְ־יִשְׂרָאֵל}, no {הַמֶּלֶךְ־יִשְׂרָאֵל}. Cuando la expresión completa es determinada, el {הַ} aparece solo en el segundo término: {בַּיִת} «casa» → {בֵּית הַמֶּלֶךְ} «la casa del rey» (y {בֵּית־לֶחֶם} «Belén / casa del pan», nombre propio sin artículo).

## Qué hace el artículo (y qué no)

El {הַ} **no** marca el caso: {הַמֶּלֶךְ} es «el rey», {לַמֶּלֶךְ} es «para el rey» (fusión de la preposición {לְ} con el artículo). Tampoco marca el plural: {הַסּוּסִים} es «los caballos» con el mismo {הַ} del singular. En formas con preposición inseparable como {בַּבַּיִת} «en la casa», la preposición {בְּ} sustituye a la {ה} del artículo, pero conserva su vocal y su dageš.

Palabras para fijar: {יוֹם} «día» → {הַיּוֹם} «el día» · {מֶלֶךְ} «rey» → {הַמֶּלֶךְ} «el rey» · {אֶרֶץ} «tierra» → {הָאָרֶץ} «la tierra».`),
  vocab: [
    V('הַ', 'הַ', 'el, la (art. definido)'),
    V('הָ', 'הַ', 'el, la (forma larga, gutural)'),
    V('סוּס', 'סוּס', 'caballo'),
    V('הַסּוּס', 'סוּס', 'el caballo'),
    V('בַּיִת', 'בַּיִת', 'casa'),
    V('הַבַּיִת', 'בַּיִת', 'la casa'),
    V('מֶלֶךְ', 'מֶלֶךְ', 'rey'),
    V('הַמֶּלֶךְ', 'מֶלֶךְ', 'el rey'),
    V('הָאָרֶץ', 'אֶרֶץ', 'la tierra'),
    V('הָהָר', 'הַר', 'el monte (ante gutural)'),
    V('יוֹם', 'יוֹם', 'día'),
    V('הַיּוֹם', 'יוֹם', 'el día'),
    V('כָּל', 'כָּל', 'todo, cada'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('¿Cómo se dice «el rey» en hebreo?'),
    options: [T('מֶלֶךְ'), T('הַמֶּלֶךְ'), T('הָמֶלֶךְ'), T('מַלְכָּה')],
    answer: 1,
    hint: T('{מֶלֶךְ} empieza por {מ}: el artículo lleva {הַ} y la {מ} recibe dageš fuerte.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Escribe el artículo definido correcto (forma larga) para {אֶרֶץ} «tierra».'),
      answer: 'הָאָרֶץ',
      hint: T(
        'La palabra empieza por la gutural {א}: el artículo se alarga a {הָ} (qamats) sin dageš.',
      ),
    },
    {
      kind: 'choose',
      prompt: T('¿Cuál es la forma correcta de «el monte» ({הַר} con el artículo definido)?'),
      options: [
        T('{הַהַר}'),
        T('{הָהָר}'),
        T('{הַר}'),
        T('{מָהָר}'),
      ],
      answer: 1,
      hint: T('Regla §2: ante la gutural {ה}, el artículo rechaza el dageš fuerte y se alarga a {הָ}.'),
    },
    {
      kind: 'match',
      prompt: T('Relaciona cada forma con lo que marca.'),
      pairs: [
        { a: '{הָאָרֶץ}', b: T('artículo largo (gutural)') },
        { a: '{הַמֶּלֶךְ}', b: T('artículo corto + dageš') },
        { a: '{הָהָר}', b: T('artículo ante la gutural {ה}') },
        { a: '{מֶלֶךְ־יִשְׂרָאֵל}', b: T('constructo sin artículo') },
      ],
      answer: [0, 1, 2, 3],
    },
    {
      kind: 'choose',
      prompt: T('¿Cuál de estas formas no puede llevar el artículo {הַ} con dageš fuerte?'),
      options: [T('{הַמֶּלֶךְ}'), T('{הַסּוּס}'), T('{הָאָרֶץ}'), T('{הַיּוֹם}')],
      answer: 2,
      hint: T('Ante las guturales el artículo cambia de vocal: {הָ}, no {הַ}.'),
    },
  ],
  rules: [
    {
      n: '1',
      text: T(
        'El artículo hebreo es {הַ} y se pega al principio de la palabra: {בַּיִת} significa «una casa» (indefinido) y {הַבַּיִת} significa «la casa» (determinado). No existe artículo indefinido.',
      ),
    },
    {
      n: '2',
      text: T(
        'Ante {א} {ח} {ע} {ה} y {ר}, que rechazan el dageš fuerte, el artículo suele adoptar {הָ} (qamats): {הָאָרֶץ}, {הָאִשָּׁה}, {הָרָאשִׁי}.',
      ),
    },
    {
      n: '3',
      text: T(
        'El artículo no marca ni caso ni número: tanto en singular ({הַסּוּס} «el caballo») como en plural ({הַסּוּסִים} «los caballos») se usa el mismo {הַ}, y es la preposición la que indica la relación.',
      ),
    },
    {
      n: '4',
      text: T(
        'Ante {ה} inicial el artículo no desaparece ({הַר} → {הָהָר}); solo se omite en el sustantivo regente del estado constructo ({הַמֶּלֶךְ} + {יִשְׂרָאֵל} → {מֶלֶךְ־יִשְׂרָאֵל}).',
      ),
    },
    {
      n: '5',
      text: T(
        'Las preposiciones inseparables ({בְּ}, {כְּ}, {לְ}) se contraen con el artículo, sustituyendo la {ה} y conservando su vocal y su dageš: {בְּ} + {הַבַּיִת} → {בַּבַּיִת} «en la casa», {לְ} + {הַמֶּלֶךְ} → {לַמֶּלֶךְ} «para el rey».',
      ),
    },
  ],
  notes: [
    {
      label: T('Atención:'),
      text: T(
        'El nombre divino {אֱלֹהִים} aparece a veces como {הָאֱלֹהִים} y a veces sin artículo alguno. La ausencia de artículo suele sugerir naturaleza, origen o divinidad: en Gn 1.1, {בָּרָא} «creó» exige {אֱלֹהִים} sin artículo, porque se trata de Dios como categoría. La decisión es teológica, no gramatical, pero el detalle se aprende leyendo.',
      ),
    },
    {
      label: T('Dato curioso:'),
      text: T(
        'La forma {בֵּית} es el estado constructo de {בַּיִת} «casa» y significa «casa de...» (como en {בֵּית־לֶחֶם} «Casa del Pan»). Como el sustantivo en constructo no lleva {הַ}, la determinación aparece solo en el segundo término: {בֵּית הַמֶּלֶךְ} «la casa del rey».',
      ),
    },
  ],
  examples: [
    { text: '{הַ}', gloss: T('el, la (artículo definido m./f.)') },
    { text: '{הָ}', gloss: T('el, la — forma larga ante gutural o {ר}') },
    { text: '{הַסּוּס}', gloss: T('el caballo ({סוּס} + dageš fuerte)') },
    { text: '{הַבַּיִת}', gloss: T('la casa ({ב} con dageš fuerte)') },
    { text: '{הַמֶּלֶךְ}', gloss: T('el rey — {הַ} + {מ} con dageš fuerte') },
    { text: '{הַיּוֹם}', gloss: T('el día — {הַ} + {י} con dageš fuerte') },
    { text: '{הָאָרֶץ}', gloss: T('la tierra — {הָ} por la gutural {א}') },
    { text: '{הָהָר}', gloss: T('el monte — {הָ} ante la gutural {ה}') },
    { text: '{כָּל־הָעָם}', gloss: T('todo el pueblo — {כָּל} «todo» unido por maqqef a {הָעָם}') },
    { text: '{בֵּית הַמֶּלֶךְ}', gloss: T('la casa del rey — en constructo, el artículo va solo en el segundo término (cap. 7)') },
  ],
  tables: [
    {
      caption: T('Tabla 1 — El artículo según la inicial del sustantivo'),
      head: [T('Inicial'), T('Forma'), T('Ejemplo'), T('Glosa')],
      rows: [
        [T('Consonantes regulares'), T('{הַ} + dageš'), '{הַמֶּלֶךְ}', T('el rey')],
        [T('Guturales {א} {ח} {ע}'), '{הָ}', '{הָאָרֶץ}', T('la tierra')],
        [T('Gutural {ה}'), T('sin dageš ({הָ} o {הַ})'), '{הָהָר}', T('el monte')],
        [T('{ר}'), T('{הָ} (a veces {הַ})'), '{הָרָאשִׁי}', T('el primero')],
        [T('Sustantivo en constructo'), T('sin artículo'), '{מֶלֶךְ־יִשְׂרָאֵל}', T('el rey de Israel')],
      ],
    },
    {
      caption: T('Tabla 2 — Artículo presente y ausente: qué cambia de sentido'),
      head: [T('Sin artículo (indefinido)'), T('Con artículo (determinado)'), T('Lectura')],
      rows: [
        ['{סוּס}', '{הַסּוּס}', T('un caballo / el caballo')],
        ['{מֶלֶךְ}', '{הַמֶּלֶךְ}', T('un rey / el rey')],
        ['{יוֹם}', '{הַיּוֹם}', T('un día / el día')],
        ['{דָּבָר}', '{הַדָּבָר}', T('una palabra / la palabra')],
        ['{אָדָם}', '{הָאָדָם}', T('un ser humano / el hombre, la humanidad')],
      ],
    },
  ],
};
