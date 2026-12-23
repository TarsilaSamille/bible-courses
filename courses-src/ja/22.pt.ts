import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Contar o que alguém disse'),
  subtitle: T('と言う (to iu), と思う (to omou)'),
  section: T('A frase'),
  bibleRef: ['GEN.1.3', 'JHN.14.6', 'MAT.9.9'],
  body: C(`Para citar, o japonês põe a partícula {と} (to) logo depois das palavras citadas, e então vem o verbo de dizer.

## Palavras exatas

A fala vai entre {「」}, que são as aspas japonesas: {「光あれ」と言われた} («Hikari are» to iwareta) «disse: haja luz». Primeiro a fala, depois {と}, depois o verbo.

## O sentido, sem aspas

{来ると言った} (kuru to itta) é «disse que vem» ou «disse que viria». O verbo de dentro fica na forma simples e no tempo em que a pessoa falou. Em português mudamos «vem» para «viria»; no japonês {来る} (kuru) não muda.

## Pensar e chamar

{と} serve também para o pensamento: {来ると思う} (kuru to omou) «acho que vem». E para nomes: {ヨハネと呼ぶ} (Yohane to yobu) «chamar de João».

## Um costume da Bíblia

Muitas vezes o verbo vem antes da fala: {イエスは言われた} (Iesu wa iwareta) e em seguida {「…」}. Se a frase não continua depois das aspas, o {と} não aparece.

## Chamado

{という} (to iu) antes de um nome é «chamado»: {マタイという人} (Matai to iu hito) «um homem chamado Mateus».`),
  vocab: [
    V('と', 'と', 'to, marca o que se cita'),
    V('言う', '言う', 'iu, dizer'),
    V('思う', '思う', 'omou, pensar, achar'),
    V('答える', '答える', 'kotaeru, responder'),
    V('聞く', '聞く', 'kiku, ouvir, perguntar'),
    V('書く', '書く', 'kaku, escrever'),
    V('従う', '従う', 'shitagau, seguir'),
    V('真理', '真理', 'shinri, verdade'),
  ],
  rules: [
    { n: '1', text: T('Fala + {と} (to) + verbo de dizer.') },
    { n: '2', text: T('O verbo de dentro fica no tempo da fala original.') },
    { n: '3', text: T('Nome + {という} (to iu) + nome: «chamado».') },
  ],
  notes: [
    { label: T('{だ} (da) antes de {と} (to)'), text: T('Se a frase citada termina num nome, ela guarda o {だ} (da): {水だと思う} (mizu da to omou) «acho que é água».') },
  ],
  examples: [
    { text: '神は「光あれ」と言われた', translit: 'Kami wa "Hikari are" to iwareta.', gloss: T('Deus disse: «Haja luz».') },
    { text: 'イエスは彼に言われた、「わたしは道であり、真理であり、命である…」', translit: 'Iesu wa kare ni iwareta, "Watashi wa michi de ari, shinri de ari, inochi de aru…"', gloss: T('Jesus lhe disse: «Eu sou o caminho, a verdade e a vida».') },
    { text: 'マタイという人', translit: 'Matai to iu hito', gloss: T('Um homem chamado Mateus.') },
  ],
  tables: [
    { caption: T('Verbos com と (to)'), head: [T('Expressão'), T('Leitura'), T('Sentido')], rows: [['と言う', 'to iu', T('dizer que')], ['と思う', 'to omou', T('achar que')], ['と答える', 'to kotaeru', T('responder que')], ['と呼ぶ', 'to yobu', T('chamar de')], ['と書く', 'to kaku', T('escrever que')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Ontem João disse «vou vir». Como se conta isso?'), options: [T('ヨハネは来たと言った (Yohane wa kita to itta)'), T('ヨハネは来ると言った (Yohane wa kuru to itta)'), T('ヨハネは来る言ったと (Yohane wa kuru itta to)')], answer: 1, explanation: T('O verbo citado fica no tempo da fala original: {来る} (kuru). Com {来た} (kita) seria «disse que veio».') },
  exercises: [
    { kind: 'fill', prompt: T('Deus disse «haja luz»: {「光あれ」} («Hikari are») ___ {言われた} (iwareta). Uma letra de hiragana.'), answer: 'と', hint: T('É a partícula que fecha a citação.'), explanation: T('{と} (to) vem logo depois da fala, antes do verbo de dizer.') },
    { kind: 'choose', prompt: T('Como se diz «acho que é água»?'), options: [T('水を思う (mizu o omou)'), T('水だと思う (mizu da to omou)'), T('水だ思うと (mizu da omou to)')], answer: 1, explanation: T('Primeiro o pensamento com {だ} (da), depois {と} (to), depois {思う} (omou).') },
    { kind: 'match', prompt: T('Ligue a expressão ao sentido.'), pairs: [{ a: 'と言う (to iu)', b: T('dizer que') }, { a: 'と思う (to omou)', b: T('achar que') }, { a: 'と呼ぶ (to yobu)', b: T('chamar de') }, { a: 'と答える (to kotaeru)', b: T('responder que') }], answer: [0, 1, 2, 3], explanation: T('Em todas, {と} (to) mostra onde termina o que se diz ou pensa.') },
  ],
};
