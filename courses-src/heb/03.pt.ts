import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Nomes: gênero e número'),
  subtitle: T('סוּס, סוּסִים; תּוֹרָה, תּוֹרוֹת'),
  section: T('Nomes, adjetivos e pronomes'),
  bibleRef: ['GEN.1.27', 'GEN.5.4', 'GEN.27.22'],
  body: C(`Todo nome hebraico é masculino ou feminino. Há singular, plural e, para algumas palavras, o dual, que indica um par.

## O feminino

O masculino singular não tem marca. O feminino termina muitas vezes em {־ָה} ou em {־ת}: {תּוֹרָה} (tora) «ensino», {בַּת} (bat) «filha», {בְּרִית} (berit) «aliança».

## O plural

O final comum do masculino é {־ִים}: {סוּס} (sus) «cavalo», {סוּסִים} (susim) «cavalos». O do feminino é {־וֹת}: {תּוֹרוֹת} (torot) «ensinos, leis».

## O dual

O final {־ַיִם} aparece no que vem aos pares: {יָד} (yad) «mão», {יָדַיִם} (yadayim) «duas mãos, mãos». Também está em {יוֹמַיִם} (yomayim) «dois dias».

## O final engana

O final do plural nem sempre mostra o gênero. {אָב} (av) «pai» é masculino e faz {אָבוֹת} (avot). {עִיר} (ʿir) «cidade» é feminino e faz {עָרִים} (ʿarim). {אִשָּׁה} (ishsha) «mulher» faz {נָשִׁים} (nashim).

## Femininos sem marca

{אֶרֶץ} (erets) «terra» e {רוּחַ} (ruaḥ) «espírito», em geral, são femininos. As partes do corpo que vêm aos pares também costumam ser femininas, como {יָד} e {עַיִן} (ʿayin) «olho».`),
  vocab: [
    V('סוּס', 'סוּס', 'cavalo'),
    V('בֵּן', 'בֵּן', 'filho'),
    V('בַּת', 'בַּת', 'filha'),
    V('אִשָּׁה', 'אִשָּׁה', 'mulher'),
    V('יָד', 'יָד', 'mão'),
    V('עַיִן', 'עַיִן', 'olho'),
    V('דָּבָר', 'דָּבָר', 'palavra, coisa'),
    V('זָכָר', 'זָכָר', 'macho'),
    V('נְקֵבָה', 'נְקֵבָה', 'fêmea'),
    V('יֶלֶד', 'יֶלֶד', 'menino'),
  ],
  rules: [
    { n: '1', text: T('Plural: {־ִים} em geral para o masculino, {־וֹת} em geral para o feminino.') },
    { n: '2', text: T('O dual {־ַיִם} indica um par.') },
    { n: '3', text: T('Aprenda o gênero e o plural junto com a palavra: {אָב}, {אָבוֹת}, masculino.') },
  ],
  notes: [
    { label: T('Plural na forma'), text: T('{אֱלֹהִים} (elohim) tem final de plural. Quando é o Deus de Israel, o verbo costuma ficar no singular: «Deus criou». Quando são deuses, o verbo vai para o plural. {שָׁמַיִם} (shamayim) «céus» e {מַיִם} (mayim) «água» não têm singular em uso.') },
  ],
  examples: [
    { text: 'זָכָר וּנְקֵבָה', translit: 'zakhar uneqeva', gloss: T('Macho e fêmea.') },
    { text: 'וַיּוֹלֶד בָּנִים וּבָנוֹת', translit: 'vayyoled banim uvanot', gloss: T('E gerou filhos e filhas.') },
    { text: 'וְהַיָּדַיִם יְדֵי עֵשָׂו', translit: 'vehayyadayim yede ʿesav', gloss: T('Mas as mãos são as mãos de Esaú.') },
  ],
  tables: [
    { caption: T('Singular e plural'), head: [T('Sentido'), 'Singular', 'Plural', T('Gênero')], rows: [[T('cavalo'), 'סוּס', 'סוּסִים', T('masculino')], [T('palavra'), 'דָּבָר', 'דְּבָרִים', T('masculino')], [T('filho'), 'בֵּן', 'בָּנִים', T('masculino')], [T('filha'), 'בַּת', 'בָּנוֹת', T('feminino')], [T('pai'), 'אָב', 'אָבוֹת', T('masculino')], [T('mulher'), 'אִשָּׁה', 'נָשִׁים', T('feminino')], [T('cidade'), 'עִיר', 'עָרִים', T('feminino')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Qual é o plural de {אָב}?'), options: [T('אָבוֹת'), T('אָבִים'), T('אָבַיִם')], answer: 0, explanation: T('{אָב} é masculino, mas faz o plural em {־וֹת}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva o plural de {סוּס}: ___ «cavalos».'), answer: 'סוּסִים', hint: T('É o final mais comum do masculino.'), explanation: T('O final {־ִים} se junta à palavra, que não muda.') },
    { kind: 'choose', prompt: T('O que indica o final de {יָדַיִם}?'), options: [T('um par'), T('uma só coisa'), T('uma pergunta')], answer: 0, explanation: T('{־ַיִם} é o dual, o número do que vem em dois.') },
    { kind: 'match', prompt: T('Ligue o singular ao plural.'), pairs: [{ a: 'בֵּן', b: 'בָּנִים' }, { a: 'בַּת', b: 'בָּנוֹת' }, { a: 'אִשָּׁה', b: 'נָשִׁים' }, { a: 'עִיר', b: 'עָרִים' }], answer: [0, 1, 2, 3], explanation: T('Esses plurais são irregulares: aprenda-os junto com o singular.') },
  ],
};
