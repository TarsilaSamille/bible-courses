import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Leitura final: Salmo 121'),
  subtitle: T('אֶשָּׂא עֵינַי אֶל־הֶהָרִים'),
  section: T('Leitura final'),
  bibleRef: ['PSA.121.1-8'],
  body: C(`Neste salmo quase tudo já é conhecido. Uma raiz volta seis vezes: {שׁמר} «guardar».

## Versículos 1 e 2

{אֶשָּׂא} (essa) «levanto» é o yiqtol de «eu» de {נָשָׂא} (nasa); o {נ} se fundiu no {שּׂ}. {מֵאַיִן} (meayin) «de onde» junta {מִן} e uma palavra de pergunta. {עֶזְרִי} (ʿezri) é «meu auxílio». {עֹשֵׂה שָׁמַיִם וָאָרֶץ} (ʿose shamayim vaarets) «aquele que fez céus e terra» é um particípio no construto.

## Versículos 3 e 4

{אַל־יִתֵּן} (al yitten) «que ele não deixe», ao pé da letra «não dê», usa o «não» dos desejos. Logo depois vem a certeza, com {לֹא}: {לֹא־יָנוּם וְלֹא יִישָׁן} (lo yanum velo yishan) «não cochila nem dorme».

## Versículos 5 e 6

{שֹׁמְרֶךָ} (shomerekha) «teu guarda» é particípio com sufixo. {יַכֶּכָּה} (yakkekka) «te ferirá» é Hifil de {הִכָּה} (hikka) «ferir», com o sufixo «te».

## Versículos 7 e 8

{יִשְׁמָרְךָ} (yishmorkha) «te guardará» e {יִשְׁמֹר} (yishmor) «guardará» são yiqtol. {צֵאתְךָ וּבוֹאֶךָ} (tsetekha uvoekha) «teu sair e teu entrar» são dois infinitivos com sufixo.`),
  vocab: [
    V('נָשָׂא', 'נָשָׂא', 'levantar, carregar'),
    V('עֵזֶר', 'עֵזֶר', 'auxílio'),
    V('נוּם', 'נוּם', 'cochilar'),
    V('יָשֵׁן', 'יָשֵׁן', 'dormir'),
    V('צֵל', 'צֵל', 'sombra'),
    V('יָמִין', 'יָמִין', 'mão direita, lado direito'),
    V('שֶׁמֶשׁ', 'שֶׁמֶשׁ', 'sol'),
    V('יָרֵחַ', 'יָרֵחַ', 'lua'),
    V('הִכָּה', 'הִכָּה', 'ferir, bater'),
    V('עוֹלָם', 'עוֹלָם', 'eternidade'),
  ],
  rules: [
    { n: '1', text: T('A mesma raiz em formas diferentes: {שֹׁמְרֶךָ} «teu guarda», {יִשְׁמֹר} «guardará».') },
    { n: '2', text: T('{אַל} para o desejo no versículo 3, {לֹא} para a certeza no versículo 4.') },
    { n: '3', text: T('O infinitivo com sufixo diz quem age: {צֵאתְךָ} «teu sair».') },
  ],
  notes: [
    { label: T('Os cânticos das subidas'), text: T('O título {שִׁיר לַמַּעֲלוֹת} (shir lammaʿalot) «cântico para as subidas» abre este salmo. Quinze salmos, do 120 ao 134, têm um título desse tipo. Muitos os ligam às viagens a Jerusalém para as festas.') },
  ],
  examples: [
    { text: 'אֶשָּׂא עֵינַי אֶל־הֶהָרִים מֵאַיִן יָבֹא עֶזְרִי', translit: 'essa ʿenay el heharim meayin yavo ʿezri', gloss: T('Levanto os meus olhos para os montes: de onde virá o meu auxílio?') },
    { text: 'עֶזְרִי מֵעִם יְהוָה עֹשֵׂה שָׁמַיִם וָאָרֶץ', translit: 'ʿezri meʿim Adonai ʿose shamayim vaarets', gloss: T('O meu auxílio vem do Senhor, que fez céus e terra.') },
    { text: 'יְהוָה שֹׁמְרֶךָ יְהוָה צִלְּךָ', translit: 'Adonai shomerekha Adonai tsillekha', gloss: T('O Senhor é o teu guarda, o Senhor é a tua sombra.') },
    { text: 'יְהוָה יִשְׁמָר־צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד־עוֹלָם', translit: 'Adonai yishmor tsetekha uvoekha meʿatta veʿad ʿolam', gloss: T('O Senhor guardará a tua saída e a tua entrada, desde agora e para sempre.') },
  ],
  tables: [
    { caption: T('A raiz de «guardar» no salmo'), head: [T('Versículo'), T('Forma'), T('Que é')], rows: [['3', 'שֹׁמְרֶךָ', T('particípio + «teu»')], ['4', 'שׁוֹמֵר', T('particípio')], ['5', 'שֹׁמְרֶךָ', T('particípio + «teu»')], ['7', 'יִשְׁמָרְךָ', T('yiqtol + «te»')], ['7', 'יִשְׁמֹר', 'yiqtol'], ['8', 'יִשְׁמָר־', 'yiqtol']] },
  ],
  exercise: { kind: 'choose', prompt: T('Que diferença há entre {שֹׁמְרֶךָ} e {יִשְׁמָרְךָ}?'), options: [T('«meu guarda» e «me guardará»'), T('«teu guarda» e «te guardará»'), T('nenhuma, são a mesma forma')], answer: 1, explanation: T('A primeira é um particípio usado como nome; a segunda é um yiqtol, com o prefixo {י}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «meu auxílio»: ___ {מֵעִם יְהוָה}'), answer: 'עֶזְרִי', hint: T('É {עֵזֶר} com o sufixo de «eu».'), explanation: T('O sufixo {־ִי} é «meu», e as vogais da palavra se ajustam.') },
    { kind: 'choose', prompt: T('Por que o versículo 3 diz {אַל־יִתֵּן} e não {לֹא יִתֵּן}?'), options: [T('porque conta o passado'), T('porque exprime um desejo'), T('porque é uma pergunta')], answer: 1, explanation: T('{אַל} acompanha pedidos e desejos: «que ele não deixe».') },
    { kind: 'match', prompt: T('Ligue o hebraico ao sentido.'), pairs: [{ a: 'עֵינַי', b: T('meus olhos') }, { a: 'עֶזְרִי', b: T('meu auxílio') }, { a: 'צִלְּךָ', b: T('tua sombra') }, { a: 'אֶשָּׂא', b: T('levanto') }], answer: [0, 1, 2, 3], explanation: T('Os sufixos dizem de quem é; o {א} na frente do verbo é «eu».') },
  ],
};
