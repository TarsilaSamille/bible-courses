import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('O artigo definido'),
  subtitle: T('הַ — o prefixo que precede toda coisa determinada'),
  section: T('Alfabeto e artigo definido'),
  body: C(`## Para que serve o artigo

O hebraico tem um único morfema de artigo — a partícula {הַ} — e ele é prefixado, não uma palavra separada como em português ou espanhol. Não existe artigo indefinido: «um cavalo» simplesmente se diz {סוּס} (o mesmo que «um cavalo» num contexto indefinido), enquanto «o cavalo» exige {הַסּוּס}. Isso significa que o valor do hebraico é mais preciso: o que não tem {הַ} é justamente aquilo que ainda não se quer determinar.

Quem mais usa o artigo é o substantivo determinado, mas o adjetivo, quando o nome tem artigo, costuma repeti-lo (cap. 4). Por isso, ao ler hebraico, o {הַ} é a sua placa de sinalização: cada {הַ} aponta para algo que o autor considera individual e conhecido.

## A forma padrão: {הַ} + dagesh forte

A regra é mecânica: o artigo {הַ} (vogal breve *patah*) provoca um dagesh forte na consoante seguinte. O ponto dentro da letra {ב} de {הַבַּיִת} é o dagesh — e o mesmo vale em {הַמֶּלֶךְ}, {הַיּוֹם}, {הַסּוּס}. Decore o par como um bloco: {הַ} + consoante duplicada.

## Quando o artigo se alonga: {הָ}

Antes de quatro das cinco guturais — {א} {ח} {ע} {ה} — e também antes de {ר}, o artigo não duplica a consoante seguinte e em geral alonga a vogal para *qamats* ({הָ}): {הָאָרֶץ}, {הָאִשָּׁה}, {הָהָר}, {הָרָאשִׁי}. A razão é fonética: essas consoantes não toleram dagesh forte.

Caso importante: antes de palavra iniciada por {ה}, o artigo também não recebe dagesh — ele se alonga para {הָ} diante de {הָר} ({הָהָר} «o monte») ou mantém {הַ} com duplicação virtual diante de letras não acentuadas como {הַהֵיכָל} «o templo». O artigo nunca desaparece por causa da {ה} inicial.

## Artigo em constructo

No estado constructo (cap. 7) o substantivo regente nunca leva artigo: {הַמֶּלֶךְ} + {יִשְׂרָאֵל} → {מֶלֶךְ־יִשְׂרָאֵל}, não {הַמֶּלֶךְ־יִשְׂרָאֵל}. Quando a expressão inteira é definida, o {הַ} aparece apenas no segundo termo: {בַּיִת} «casa» → {בֵּית הַמֶּלֶךְ} «a casa do rei» (e {בֵּית־לֶחֶם} «Belém / casa do pão», nome próprio sem artigo).

## O que o artigo faz (e o que não faz)

O {הַ} **não** indica o caso nem contrai com substantivos: {הַמֶּלֶךְ} é nominativo, {לַמֶּלֶךְ} é «para o rei» (fusão da preposição {לְ} com o artigo). Ele também **não** marca plural: {הַסּוּסִים} é «os cavalos» com o mesmo {הַ} do singular. Em formas com preposição inseparável como {בַּבַּיִת} «na casa», a preposição {בְּ} substitui o {ה} do artigo, mas conserva a vogal e o dagesh dele.

Palavras para fixar: {יוֹם} «dia» → {הַיּוֹם} «o dia» · {מֶלֶךְ} «rei» → {הַמֶּלֶךְ} «o rei» · {אֶרֶץ} «terra» → {הָאָרֶץ} «a terra».`),
  vocab: [
    V('הַ', 'הַ', 'o/a (art. definido)'),
    V('הָ', 'הַ', 'o/a (forma longa, gutural)'),
    V('סוּס', 'סוּס', 'cavalo'),
    V('הַסּוּס', 'סוּס', 'o cavalo'),
    V('בַּיִת', 'בַּיִת', 'casa'),
    V('הַבַּיִת', 'בַּיִת', 'a casa'),
    V('מֶלֶךְ', 'מֶלֶךְ', 'rei'),
    V('הַמֶּלֶךְ', 'מֶלֶךְ', 'o rei'),
    V('הָאָרֶץ', 'אֶרֶץ', 'a terra'),
    V('הָהָר', 'הַר', 'o monte (antes de gutural)'),
    V('יוֹם', 'יוֹם', 'dia'),
    V('הַיּוֹם', 'יוֹם', 'o dia'),
    V('כָּל', 'כָּל', 'todo, cada'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('Como se diz «o rei» em hebraico?'),
    options: [T('מֶלֶךְ'), T('הַמֶּלֶךְ'), T('הָמֶלֶךְ'), T('מַלְכָּה')],
    answer: 1,
    hint: T('{מֶלֶךְ} começa por {מ}: o artigo leva {הַ} e a {מ} recebe dagesh forte.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Escreva o artigo definido correto (forma longa) para {אֶרֶץ} «terra».'),
      answer: 'הָאָרֶץ',
      hint: T('A palavra começa pela gutural {א}: o artigo alonga para {הָ} (qamats) e não leva dagesh.'),
    },
    {
      kind: 'choose',
      prompt: T('Qual é a forma correta de «o monte» ({הַר} com o artigo definido)?'),
      options: [
        T('{הַהַר}'),
        T('{הָהָר}'),
        T('{הַר}'),
        T('{מָהָר}'),
      ],
      answer: 1,
      hint: T('Regra §2: antes da gutural {ה}, o artigo rejeita o dagesh forte e alonga para {הָ}.'),
    },
    {
      kind: 'match',
      prompt: T('Ligue cada forma ao que ela marca.'),
      pairs: [
        { a: '{הָאָרֶץ}', b: T('artigo longo (gutural)') },
        { a: '{הַמֶּלֶךְ}', b: T('artigo curto + dagesh') },
        { a: '{הָהָר}', b: T('artigo antes da gutural {ה}') },
        { a: '{מֶלֶךְ־יִשְׂרָאֵל}', b: T('constructo sem artigo') },
      ],
      answer: [0, 1, 2, 3],
    },
    {
      kind: 'choose',
      prompt: T('Qual das formas NÃO pode levar o artigo {הַ} com dagesh forte?'),
      options: [T('{הַמֶּלֶךְ}'), T('{הַסּוּס}'), T('{הָאָרֶץ}'), T('{הַיּוֹם}')],
      answer: 2,
      hint: T('Antes das guturais o artigo muda de vogal: {הָ}, não {הַ}.'),
    },
  ],
  rules: [
    {
      n: '1',
      text: T(
        'O artigo hebraico é {הַ} e se cola ao início da palavra: {בַּיִת} significa «uma casa» (indefinido) e {הַבַּיִת} significa «a casa» (definido). Não existe artigo indefinido.',
      ),
    },
    {
      n: '2',
      text: T(
        'Antes de {א} {ח} {ע} {ה} e {ר}, que rejeitam dagesh forte, o artigo normalmente assume {הָ} (qamats): {הָאָרֶץ}, {הָאִשָּׁה}, {הָרָאשִׁי}.',
      ),
    },
    {
      n: '3',
      text: T(
        'O artigo não marca caso nem número: tanto no singular ({הַסּוּס} «o cavalo») quanto no plural ({הַסּוּסִים} «os cavalos») usa-se o mesmo {הַ}, e é a preposição que indica a função.',
      ),
    },
    {
      n: '4',
      text: T(
        'Antes de {ה} inicial o artigo não desaparece ({הַר} → {הָהָר}); ele é omitido apenas no substantivo regente do estado constructo ({הַמֶּלֶךְ} + {יִשְׂרָאֵל} → {מֶלֶךְ־יִשְׂרָאֵל}).',
      ),
    },
    {
      n: '5',
      text: T(
        'As preposições inseparáveis ({בְּ}, {כְּ}, {לְ}) contraem com o artigo, substituindo o {ה} e mantendo a vogal e o dagesh dele: {בְּ} + {הַבַּיִת} → {בַּבַּיִת} «na casa», {לְ} + {הַמֶּלֶךְ} → {לַמֶּלֶךְ} «para o rei».',
      ),
    },
  ],
  notes: [
    {
      label: T('Atenção:'),
      text: T(
        'O nome de Deus {אֱלֹהִים} aparece ora com {הָאֱלֹהִים}, ora sem artigo algum. A ausência do artigo costuma sugerir natureza, origem ou divindade: em Gn 1.1, {בָּרָא} «criou» exige {אֱלֹהִים} sem artigo, porque se trata de Deus como categoria. A decisão é de teologia, não de gramática — mas o detalhe se aprende lendo.',
      ),
    },
    {
      label: T('Curiosidade:'),
      text: T(
        'A forma {בֵּית} é o estado constructo de {בַּיִת} «casa» e significa «casa de...» (como em {בֵּית־לֶחֶם} «Casa do Pão»). Como o substantivo em constructo não leva {הַ}, a definitude da expressão aparece apenas no segundo termo: {בֵּית הַמֶּלֶךְ} «a casa do rei».',
      ),
    },
  ],
  examples: [
    { text: '{הַ}', gloss: T('o, a (artigo definido masc./fem.)') },
    { text: '{הָ}', gloss: T('o, a — forma longa antes de gutural ou {ר}') },
    { text: '{הַסּוּס}', gloss: T('o cavalo ({סוּס} + dagesh forte)') },
    { text: '{הַבַּיִת}', gloss: T('a casa ({ב} com dagesh forte)') },
    { text: '{הַמֶּלֶךְ}', gloss: T('o rei — {הַ} + {מ} com dagesh forte') },
    { text: '{הַיּוֹם}', gloss: T('o dia — {הַ} + {י} com dagesh forte') },
    { text: '{הָאָרֶץ}', gloss: T('a terra — {הָ} por causa da gutural {א}') },
    { text: '{הָהָר}', gloss: T('o monte — {הָ} antes da gutural {ה}') },
    { text: '{כָּל־הָעָם}', gloss: T('todo o povo — {כָּל} «todo» ligado por maqqef a {הָעָם}') },
    { text: '{בֵּית הַמֶּלֶךְ}', gloss: T('a casa do rei — no constructo, o artigo vai só no segundo termo (cap. 7)') },
  ],
  tables: [
    {
      caption: T('Tabela 1 — O artigo segundo a inicial do substantivo'),
      head: [T('Inicial'), T('Forma'), T('Exemplo'), T('Glosa')],
      rows: [
        [T('Consoantes regulares'), T('{הַ} + dagesh'), '{הַמֶּלֶךְ}', T('o rei')],
        [T('Guturais {א} {ח} {ע}'), '{הָ}', '{הָאָרֶץ}', T('a terra')],
        [T('Gutural {ה}'), T('sem dagesh ({הָ} ou {הַ})'), '{הָהָר}', T('o monte')],
        [T('{ר}'), T('{הָ} (raramente {הַ})'), '{הָרָאשִׁי}', T('o primeiro')],
        [T('Nome em constructo'), T('sem artigo'), '{מֶלֶךְ־יִשְׂרָאֵל}', T('o rei de Israel')],
      ],
    },
    {
      caption: T('Tabela 2 — Artigo presente e ausente: o que muda de sentido'),
      head: [T('Sem artigo (indefinido)'), T('Com artigo (determinado)'), T('Leitura')],
      rows: [
        ['{סוּס}', '{הַסּוּס}', T('um cavalo / o cavalo')],
        ['{מֶלֶךְ}', '{הַמֶּלֶךְ}', T('um rei / o rei')],
        ['{יוֹם}', '{הַיּוֹם}', T('um dia / o dia')],
        ['{דָּבָר}', '{הַדָּבָר}', T('uma palavra / a palavra')],
        ['{אָדָם}', '{הָאָדָם}', T('um ser humano / o homem, a humanidade')],
      ],
    },
  ],
};
