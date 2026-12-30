import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('Os infinitivos'),
  subtitle: T('לִשְׁמֹר, לַעֲשׂוֹת, זָכוֹר'),
  section: T('Outras formas do verbo e guturais'),
  bibleRef: ['GEN.2.17', 'EXO.20.8', 'ECC.3.7', '1KI.3.9'],
  body: C(`O hebraico tem dois infinitivos. O mais comum se chama construto e corresponde ao nosso «escrever, fazer, ir».

## O construto com לְ

Ele aparece muito com {לְ} «para»: {לִשְׁמֹר} (lishmor) «guardar, para guardar», {לִכְתֹּב} (likhtov) «escrever». Verbos fracos têm formas próprias: {לַעֲשׂוֹת} (laʿasot) «fazer», {לָלֶכֶת} (lalekhet) «ir», {לָתֵת} (latet) «dar», {לִהְיוֹת} (lihyot) «ser». Quem termina em {ה} no qatal faz {־וֹת} no infinitivo.

## Com «quando»

Depois de {בְּ}, e com sufixo para dizer quem age, o infinitivo indica o momento: {בְּקוּמֶךָ} (bequmekha), forma usada em pausa, é «ao te levantares».

## O absoluto

O outro infinitivo, como {זָכוֹר} (zakhor) «lembrar», não leva prefixo {לְ} nem sufixo. Posto ao lado do mesmo verbo, ele reforça a ideia: {מוֹת תָּמוּת} (mot tamut), ao pé da letra «morrer morrerás», quer dizer «certamente morrerás». Sozinho, pode valer como ordem: {זָכוֹר} «lembra-te».`),
  vocab: [
    V('זָכַר', 'זָכַר', 'lembrar'),
    V('מֵת', 'מוּת', 'morrer'),
    V('שָׁפַט', 'שָׁפַט', 'julgar, governar'),
    V('בָּכָה', 'בָּכָה', 'chorar'),
    V('עֵת', 'עֵת', 'tempo, momento'),
    V('בִּקֵּשׁ', 'בִּקֵּשׁ', 'buscar'),
    V('שַׁבָּת', 'שַׁבָּת', 'sábado'),
    V('מִצְוָה', 'מִצְוָה', 'mandamento'),
    V('שָׁכַב', 'שָׁכַב', 'deitar-se'),
  ],
  rules: [
    { n: '1', text: T('Infinitivo construto + {לְ} = «para fazer», «fazer».') },
    { n: '2', text: T('Verbos em {־ָה} fazem o infinitivo construto em {־וֹת}: {עָשָׂה}, {לַעֲשׂוֹת}.') },
    { n: '3', text: T('Infinitivo absoluto junto do mesmo verbo = reforço.') },
  ],
  notes: [
    { label: T('As aspas do hebraico'), text: T('{לֵאמֹר} (lemor) é o infinitivo de {אָמַר} com {לְ}. Na narração ele abre a fala direta e funciona como dois-pontos e aspas: «dizendo:».') },
  ],
  examples: [
    { text: 'מוֹת תָּמוּת', translit: 'mot tamut', gloss: T('Certamente morrerás.') },
    { text: 'זָכוֹר אֶת־יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ', translit: 'zakhor et yom hashshabbat leqaddesho', gloss: T('Lembra-te do dia de sábado para o santificar.') },
    { text: 'עֵת לַחֲשׁוֹת וְעֵת לְדַבֵּר', translit: 'ʿet laḥashot veʿet ledabber', gloss: T('Tempo de calar e tempo de falar.') },
    { text: 'לִשְׁפֹּט אֶת־עַמְּךָ', translit: 'lishpot et ʿammekha', gloss: T('Para julgar o teu povo.') },
  ],
  tables: [
    { caption: T('Infinitivos construtos com {לְ}'), head: [T('Verbo'), T('Infinitivo'), T('Sentido')], rows: [['שָׁמַר', 'לִשְׁמֹר', T('guardar')], ['עָשָׂה', 'לַעֲשׂוֹת', T('fazer')], ['הָלַךְ', 'לָלֶכֶת', T('ir')], ['נָתַן', 'לָתֵת', T('dar')], ['בָּא', 'לָבוֹא', T('vir')], ['דִּבֶּר', 'לְדַבֵּר', T('falar')]] },
  ],
  exercise: { kind: 'choose', prompt: T('O que quer dizer {מוֹת תָּמוּת}?'), options: [T('não morrerás'), T('certamente morrerás'), T('morreste')], answer: 1, explanation: T('O infinitivo absoluto ao lado do mesmo verbo reforça a afirmação.') },
  exercises: [
    { kind: 'fill', prompt: T('Forme «para guardar», de {שָׁמַר}, com o prefixo {לְ}: ___'), answer: ['לִשְׁמֹר', 'לִשְׁמוֹר'], hint: T('O prefixo se cola às três letras da raiz.'), explanation: T('Antes de sheva, {לְ} vira {לִ}: lishmor.') },
    { kind: 'choose', prompt: T('De que verbo vem {לָתֵת}?'), options: [T('מֵת'), T('נָתַן'), T('הָיָה')], answer: 1, explanation: T('É «dar»: os dois {נ} de {נָתַן} não aparecem no infinitivo.') },
    { kind: 'match', prompt: T('Ligue o infinitivo ao sentido.'), pairs: [{ a: 'לַעֲשׂוֹת', b: T('fazer') }, { a: 'לָלֶכֶת', b: T('ir') }, { a: 'לִהְיוֹת', b: T('ser') }, { a: 'לְדַבֵּר', b: T('falar') }], answer: [0, 1, 2, 3], explanation: T('{לַעֲשׂוֹת} e {לִהְיוֹת} têm {־וֹת} porque vêm de verbos em {ה}.') },
  ],
};
