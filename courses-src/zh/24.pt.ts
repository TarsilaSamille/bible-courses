import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('O sujeito que some e as fórmulas da Bíblia'),
  subtitle: T('看哪！ · 阿们 · 直到永远'),
  section: T('A frase'),
  bibleRef: ['LUK.15.20', 'MAT.7.7', 'JHN.1.29'],
  body: C(`Em chinês o sujeito pode faltar quando já se sabe quem é. O verbo não dá pista, porque não muda; quem ajuda é o contexto.

## A mesma pessoa continua

Em Lucas 15.20 lemos {于是起来，往他父亲那里去} (yúshì qǐlái, wǎng tā fùqīn nàlǐ qù): «então se levantou e foi para o pai». Dois verbos e nenhum sujeito. É o filho mais novo, que falava no versículo anterior. Quando a pessoa muda, ela costuma ser nomeada: logo depois aparece {他父亲} (tā fùqīn).

## Nas ordens e nos conselhos

O sujeito pode faltar: {不要怕} (bùyào pà). Mas também pode ficar: {你们祈求} (nǐmen qíqiú) «pedi».

## Fórmulas

{看哪} (kàn na) «eis, vejam» chama a atenção. {有福了} (yǒu fú le) «feliz, bendito» fecha a primeira parte de cada bem-aventurança. {愿你们平安} (yuàn nǐmen píng'ān) «paz seja convosco» saúda. {直到永远} (zhídào yǒngyuǎn) «para sempre» encerra salmos e orações. {阿们} (āmen) «amém» só copia o som.

## {吧} (ba)

No fim da frase, {吧} (ba) deixa a ordem mais branda: {走吧} (zǒu ba) «vai, anda».`),
  vocab: [
    V('于是', '于是', 'então, e assim (yúshì)'),
    V('起来', '起来', 'levantar-se (qǐlái)'),
    V('往', '往', 'para, em direção a (wǎng)'),
    V('看哪', '看哪', 'eis, vejam (kàn na)'),
    V('阿们', '阿们', 'amém (āmen)'),
    V('永远', '永远', 'para sempre (yǒngyuǎn)'),
    V('直到', '直到', 'até (zhídào)'),
    V('祈求', '祈求', 'pedir (em oração) (qíqiú)'),
    V('寻找', '寻找', 'procurar (xúnzhǎo)'),
    V('叩门', '叩门', 'bater à porta (kòu mén)'),
    V('吧', '吧', 'suaviza a ordem (ba)'),
  ],
  rules: [
    { n: '1', text: T('Se a pessoa é a mesma da frase anterior, o sujeito pode faltar.') },
    { n: '2', text: T('Se a pessoa muda, em geral ela é nomeada.') },
    { n: '3', text: T('O verbo sozinho não diz quem age: volte ao último nome citado.') },
  ],
  notes: [
    { label: T('A leitura de {哪} (nǎ)'), text: T('Em {看哪} (kàn na), o segundo caractere é uma exclamação curta, na. É o mesmo desenho de {哪里} (nǎlǐ) «onde?», com outro papel.') },
  ],
  examples: [
    { text: '于是起来，往他父亲那里去。', translit: 'Yúshì qǐlái, wǎng tā fùqīn nàlǐ qù.', gloss: T('Então se levantou e foi para o seu pai.') },
    { text: '你们祈求，就给你们；寻找，就寻见；叩门，就给你们开门。', translit: 'Nǐmen qíqiú, jiù gěi nǐmen; xúnzhǎo, jiù xúnjiàn; kòu mén, jiù gěi nǐmen kāi mén.', gloss: T('Pedi e vos será dado; buscai e achareis; batei e a porta vos será aberta.') },
    { text: '看哪，神的羔羊，除去…世人罪孽的！', translit: 'Kàn na, Shén de gāoyáng, chúqù… shìrén zuìniè de!', gloss: T('Eis o Cordeiro de Deus, que tira o pecado do mundo!') },
  ],
  tables: [
    { caption: T('Fórmulas da Bíblia'), head: [T('Fórmula'), T('Sentido'), T('Onde aparece')], rows: [['看哪 (kàn na)', T('eis'), T('João 1.29')], ['有福了 (yǒu fú le)', T('feliz'), T('Mateus 5.3')], ['愿你们平安 (yuàn nǐmen píng\'ān)', T('paz seja convosco'), T('João 20.19')], ['直到永远 (zhídào yǒngyuǎn)', T('para sempre'), T('Salmo 23.6')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {于是起来，往他父亲那里去} (yúshì qǐlái, wǎng tā fùqīn nàlǐ qù), quem se levanta?'), options: [T('o filho mais novo, citado antes'), T('o pai'), T('os criados')], answer: 0, explanation: T('O sujeito falta porque continua a mesma pessoa que falava. O pai é o destino.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com «amém», em dois caracteres: «直到永远。___！»'), answer: ['阿们', '阿們', '阿门', '阿門'], hint: T('Os caracteres só imitam o som; o segundo é o do plural «nós».'), explanation: T('{阿们} (āmen) vem do hebraico pelo som, e o sentido dos caracteres não conta.') },
    { kind: 'choose', prompt: T('O que {吧} (ba) faz em {走吧} (zǒu ba)?'), options: [T('suaviza a ordem'), T('nega a ordem'), T('põe o verbo no passado')], answer: 0, explanation: T('{吧} (ba) no fim soa como convite ou incentivo.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido, como em Mateus 7.7.'), pairs: [{ a: '祈求 (qíqiú)', b: T('pedir') }, { a: '寻找 (xúnzhǎo)', b: T('buscar') }, { a: '叩门 (kòu mén)', b: T('bater à porta') }], answer: [0, 1, 2], explanation: T('Depois de cada verbo vem {就} (jiù) e o resultado.') },
  ],
};
