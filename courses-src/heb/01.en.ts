import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('The definite article'),
  subtitle: T('הַ — the prefix that marks every determinate thing'),
  section: T('Alphabet and the definite article'),
  body: C(`## What the article is for

Hebrew has a single article morpheme — the particle {הַ} — and it is prefixed, not a standalone word as in Portuguese or English. There is no indefinite article: «a horse» is simply {סוּס} (the same shape as «one horse» in an indefinite context), while «the horse» requires {הַסּוּס}. The upshot is that Hebrew is more precise: whatever lacks {הַ} is exactly what the author does not want to determine.

The definite noun takes the article most of the time, but an adjective usually repeats it when its noun carries one (ch. 4). So when you read Hebrew, the {הַ} is your signpost: every {הַ} points at something the author treats as individual and known.

## The standard shape: {הַ} + strong dagesh

The rule is mechanical: the article {הַ} (short vowel *patah*) triggers a strong dagesh in the following consonant. The dot inside the {ב} of {הַבַּיִת} is that dagesh — and the same holds in {הַמֶּלֶךְ}, {הַיּוֹם}, {הַסּוּס}. Memorize the pair as one block: {הַ} + doubled consonant.

## When the article lengthens: {הָ}

Before four of the five gutturals — {א} {ח} {ע} {ה} — and also before {ר}, the article cannot double the following consonant and usually lengthens to *qamats* ({הָ}): {הָאָרֶץ}, {הָאִשָּׁה}, {הָהָר}, {הָרָאשִׁי}. The reason is phonetic: those consonants do not tolerate a strong dagesh.

Important case: before a word beginning with {ה}, the article also rejects dagesh — it lengthens to {הָ} before {הָר} ({הָהָר} «the mountain») or keeps {הַ} with virtual doubling before unaccented syllables like {הַהֵיכָל} «the temple». The article never drops because of initial {ה}.

## The article in the construct state

In the construct state (ch. 7) the governing noun never takes the article: {הַמֶּלֶךְ} + {יִשְׂרָאֵל} → {מֶלֶךְ־יִשְׂרָאֵל}, not {הַמֶּלֶךְ־יִשְׂרָאֵל}. When the whole chain is definite, the {הַ} stands only on the second term: {בַּיִת} «house» → {בֵּית הַמֶּלֶךְ} «the king's house» (while {בֵּית־לֶחֶם} «Bethlehem / house of bread» is a proper name without the article).

## What the article does (and does not do)

The {הַ} does **not** mark case: {הַמֶּלֶךְ} is «the king», {לַמֶּלֶךְ} is «to the king» (contraction of the preposition {לְ} with the article). It also does **not** mark plural: {הַסּוּסִים} is «the horses» with the same {הַ} as the singular. In forms with inseparable prepositions such as {בַּבַּיִת} «in the house», the preposition {בְּ} replaces the {ה} of the article while preserving its vowel and dagesh.

Words to fix: {יוֹם} «day» → {הַיּוֹם} «the day» · {מֶלֶךְ} «king» → {הַמֶּלֶךְ} «the king» · {אֶרֶץ} «earth» → {הָאָרֶץ} «the land».`),
  vocab: [
    V('הַ', 'הַ', 'the (def. art.)'),
    V('הָ', 'הַ', 'the (long form, guttural)'),
    V('סוּס', 'סוּס', 'horse'),
    V('הַסּוּס', 'סוּס', 'the horse'),
    V('בַּיִת', 'בַּיִת', 'house'),
    V('הַבַּיִת', 'בַּיִת', 'the house'),
    V('מֶלֶךְ', 'מֶלֶךְ', 'king'),
    V('הַמֶּלֶךְ', 'מֶלֶךְ', 'the king'),
    V('הָאָרֶץ', 'אֶרֶץ', 'the land'),
    V('הָהָר', 'הַר', 'the mountain (before guttural)'),
    V('יוֹם', 'יוֹם', 'day'),
    V('הַיּוֹם', 'יוֹם', 'the day'),
    V('כָּל', 'כָּל', 'all, every'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('How do you say «the king» in Hebrew?'),
    options: [T('מֶלֶךְ'), T('הַמֶּלֶךְ'), T('הָמֶלֶךְ'), T('מַלְכָּה')],
    answer: 1,
    hint: T('{מֶלֶךְ} starts with {מ}: the article takes {הַ} and the {מ} takes a strong dagesh.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Write the correct definite article (long form) for {אֶרֶץ} «land».'),
      answer: 'הָאָרֶץ',
      hint: T(
        'The word begins with the guttural {א}: the article lengthens to {הָ} (qamats) with no dagesh.',
      ),
    },
    {
      kind: 'choose',
      prompt: T('What is the correct form for «the mountain» ({הַר} with the definite article)?'),
      options: [
        T('{הַהַר}'),
        T('{הָהָר}'),
        T('{הַר}'),
        T('{מָהָר}'),
      ],
      answer: 1,
      hint: T('Rule §2: before the guttural {ה}, the article rejects strong dagesh and lengthens to {הָ}.'),
    },
    {
      kind: 'match',
      prompt: T('Match each form to what it marks.'),
      pairs: [
        { a: '{הָאָרֶץ}', b: T('long article (guttural)') },
        { a: '{הַמֶּלֶךְ}', b: T('short article + dagesh') },
        { a: '{הָהָר}', b: T('article before guttural {ה}') },
        { a: '{מֶלֶךְ־יִשְׂרָאֵל}', b: T('construct without article') },
      ],
      answer: [0, 1, 2, 3],
    },
    {
      kind: 'choose',
      prompt: T('Which of the following cannot take the article {הַ} with a strong dagesh?'),
      options: [T('{הַמֶּלֶךְ}'), T('{הַסּוּס}'), T('{הָאָרֶץ}'), T('{הַיּוֹם}')],
      answer: 2,
      hint: T('Before gutturals the article changes its vowel: {הָ}, not {הַ}.'),
    },
  ],
  rules: [
    {
      n: '1',
      text: T(
        'The Hebrew article is {הַ} and attaches to the front of the word: {בַּיִת} means «a house» (indefinite) and {הַבַּיִת} means «the house» (definite). There is no indefinite article.',
      ),
    },
    {
      n: '2',
      text: T(
        'Before {א} {ח} {ע} {ה} and {ר}, which reject strong dagesh, the article usually takes {הָ} (qamats): {הָאָרֶץ}, {הָאִשָּׁה}, {הָרָאשִׁי}.',
      ),
    },
    {
      n: '3',
      text: T(
        'The article marks neither case nor number: both singular ({הַסּוּס} «the horse») and plural ({הַסּוּסִים} «the horses») take the same {הַ}, and prepositions express grammatical relations.',
      ),
    },
    {
      n: '4',
      text: T(
        'Before initial {ה} the article does not drop ({הַר} → {הָהָר}); it is omitted only on the governing noun of a construct chain ({הַמֶּלֶךְ} + {יִשְׂרָאֵל} → {מֶלֶךְ־יִשְׂרָאֵל}).',
      ),
    },
    {
      n: '5',
      text: T(
        'Inseparable prepositions ({בְּ}, {כְּ}, {לְ}) contract with the article, replacing the {ה} while preserving its vowel and dagesh: {בְּ} + {הַבַּיִת} → {בַּבַּיִת} «in the house», {לְ} + {הַמֶּלֶךְ} → {לַמֶּלֶךְ} «to the king».',
      ),
    },
  ],
  notes: [
    {
      label: T('Caution:'),
      text: T(
        'The divine name {אֱלֹהִים} appears sometimes as {הָאֱלֹהִים} and sometimes with no article at all. The absence of the article usually suggests nature, origin or deity: in Gen 1:1, {בָּרָא} «created» requires {אֱלֹהִים} without the article, because God is being treated as a category. The choice is theological, not grammatical — but you learn it by reading.',
      ),
    },
    {
      label: T('Note:'),
      text: T(
        "The form {בֵּית} is the construct state of {בַּיִת} «house» and means «house of...» (as in {בֵּית־לֶחֶם} «House of Bread»). Because a construct noun does not carry {הַ}, definiteness is marked only on the following noun: {בֵּית הַמֶּלֶךְ} «the king's house».",
      ),
    },
  ],
  examples: [
    { text: '{הַ}', gloss: T('the (definite article, m./f.)') },
    { text: '{הָ}', gloss: T('the — long form before a guttural or {ר}') },
    { text: '{הַסּוּס}', gloss: T('the horse ({סוּס} + strong dagesh)') },
    { text: '{הַבַּיִת}', gloss: T('the house ({ב} with strong dagesh)') },
    { text: '{הַמֶּלֶךְ}', gloss: T('the king — {הַ} + {מ} with strong dagesh') },
    { text: '{הַיּוֹם}', gloss: T('the day — {הַ} + {י} with strong dagesh') },
    { text: '{הָאָרֶץ}', gloss: T('the land — {הָ} because of the guttural {א}') },
    { text: '{הָהָר}', gloss: T('the mountain — {הָ} before the guttural {ה}') },
    { text: '{כָּל־הָעָם}', gloss: T('all the people — {כָּל} «all» joined by maqqef to {הָעָם}') },
    { text: '{בֵּית הַמֶּלֶךְ}', gloss: T('the house of the king — in construct, the article goes only on the second noun (ch. 7)') },
  ],
  tables: [
    {
      caption: T("Table 1 — The article according to the noun's first letter"),
      head: [T('Initial'), T('Form'), T('Example'), T('Gloss')],
      rows: [
        [T('Regular consonants'), T('{הַ} + dagesh'), '{הַמֶּלֶךְ}', T('the king')],
        [T('Gutturals {א} {ח} {ע}'), '{הָ}', '{הָאָרֶץ}', T('the land')],
        [T('Guttural {ה}'), T('no dagesh ({הָ} or {הַ})'), '{הָהָר}', T('the mountain')],
        [T('{ר}'), T('{הָ} (rarely {הַ})'), '{הָרָאשִׁי}', T('the first')],
        [T('Construct noun'), T('no article'), '{מֶלֶךְ־יִשְׂרָאֵל}', T('the king of Israel')],
      ],
    },
    {
      caption: T('Table 2 — Article present and absent: what changes in meaning'),
      head: [T('Without article (indefinite)'), T('With article (definite)'), T('Reading')],
      rows: [
        ['{סוּס}', '{הַסּוּס}', T('a horse / the horse')],
        ['{מֶלֶךְ}', '{הַמֶּלֶךְ}', T('a king / the king')],
        ['{יוֹם}', '{הַיּוֹם}', T('a day / the day')],
        ['{דָּבָר}', '{הַדָּבָר}', T('a word / the word')],
        ['{אָדָם}', '{הָאָדָם}', T('a human being / humanity, humankind')],
      ],
    },
  ],
};
