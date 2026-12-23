import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('A frase antes do nome'),
  subtitle: T('信じる者 (shinjiru mono), 来た人 (kita hito)'),
  section: T('O verbo'),
  bibleRef: ['JHN.3.16', 'MAT.5.14', 'ROM.8.28', 'PSA.121.2'],
  body: C(`Em «a pessoa que veio», o português põe a descrição depois do nome e a liga com «que». O japonês põe a frase inteira antes do nome, sem palavra de ligação.

## Como funciona

{来た} (kita) é «veio». Diante de {人} (hito) «pessoa», temos {来た人} (kita hito) «a pessoa que veio». Do mesmo modo, {信じる者} (shinjiru mono) é «aquele que crê».

## Com mais peças

A frase da frente pode ter partículas: {水を飲む人} (mizu o nomu hito) «a pessoa que bebe água». O verbo fica em geral na forma simples, mesmo num texto educado.

## Verbo que vira nome

{こと} (koto) «fato, coisa» transforma a ação em nome: {信じること} (shinjiru koto) «crer, o ato de crer».

## Poder fazer

Com {こと} se diz também o que é possível: {見ることができる} (miru koto ga dekiru) «poder ver». A negativa é {見ることができない} (miru koto ga dekinai).

## Como ler

Se depois de um verbo simples vem um nome, a frase até ali descreve esse nome. Leia primeiro o nome, depois volte.`),
  vocab: [
    V('者', '者', 'mono, aquele que, pessoa'),
    V('こと', 'こと', 'koto, fato, coisa'),
    V('できる', 'できる', 'dekiru, poder, ser possível'),
    V('御子', '御子', 'miko, o Filho (de Deus)'),
    V('隠れる', '隠れる', 'kakureru, esconder-se'),
    V('愛する', '愛する', 'aisuru, amar'),
    V('造る', '造る', 'tsukuru, fazer, criar'),
    V('助け', '助け', 'tasuke, socorro'),
  ],
  rules: [
    { n: '1', text: T('Frase + nome: a frase descreve o nome.') },
    { n: '2', text: T('Verbo + {こと} (koto): a ação vira nome.') },
    { n: '3', text: T('Verbo + {ことができる} (koto ga dekiru): poder fazer.') },
  ],
  notes: [
    { label: T('{が} (ga) ou {の} (no) dentro da frase'), text: T('Na frase que descreve, quem age leva {が} (ga), e às vezes {の} (no): {神が造った人} (Kami ga tsukutta hito) e {神の造った人} (Kami no tsukutta hito) são os dois «a pessoa que Deus fez».') },
  ],
  examples: [
    { text: '御子を信じる者', translit: 'miko o shinjiru mono', gloss: T('Aquele que crê no Filho.') },
    { text: '山の上にある町は隠れることができない', translit: 'Yama no ue ni aru machi wa kakureru koto ga dekinai.', gloss: T('Uma cidade que está em cima de um monte não pode se esconder.') },
    { text: '神を愛する者たち', translit: 'Kami o aisuru monotachi', gloss: T('Os que amam a Deus.') },
    { text: '天と地を造られた主から来る', translit: 'Ten to chi o tsukurareta Shu kara kuru.', gloss: T('Vem do Senhor, que fez o céu e a terra.') },
  ],
  tables: [
    { caption: T('A descrição vem antes'), head: [T('Japonês'), T('Leitura'), T('Sentido')], rows: [['来る人', 'kuru hito', T('a pessoa que vem')], ['来ない人', 'konai hito', T('a pessoa que não vem')], ['来た人', 'kita hito', T('a pessoa que veio')], ['パンを食べる子供', 'pan o taberu kodomo', T('a criança que come pão')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «a pessoa que veio»?'), options: [T('人が来た (hito ga kita)'), T('来る人 (kuru hito)'), T('来た人 (kita hito)')], answer: 2, explanation: T('O verbo no passado vai antes do nome. {人が来た} (hito ga kita) é a frase completa «uma pessoa veio».') },
  exercises: [
    { kind: 'fill', prompt: T('«A pessoa que bebe água»: {水} (mizu) {を} (o) {飲む} (nomu) ___. O kanji de «pessoa», lido hito.'), answer: ['人', 'ひと'], hint: T('Um kanji só, de dois traços.'), explanation: T('O nome descrito fica no fim, depois da frase que o descreve.') },
    { kind: 'choose', prompt: T('{見ることができない} (miru koto ga dekinai) quer dizer:'), options: [T('não querer ver'), T('poder ver'), T('não poder ver')], answer: 2, explanation: T('{できない} (dekinai) é a negativa de {できる} (dekiru) «ser possível».') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: '信じる者 (shinjiru mono)', b: T('quem crê') }, { a: '信じない者 (shinjinai mono)', b: T('quem não crê') }, { a: '信じた者 (shinjita mono)', b: T('quem creu') }, { a: '信じること (shinjiru koto)', b: T('o ato de crer') }], answer: [0, 1, 2, 3], explanation: T('{者} (mono) é a pessoa; {こと} (koto) é a ação.') },
  ],
};
