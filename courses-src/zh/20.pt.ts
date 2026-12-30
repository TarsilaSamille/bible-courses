import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Dias, meses e horas'),
  subtitle: T('年 · 月 · 日 · 今天'),
  section: T('Números e tempo'),
  bibleRef: ['GEN.1.5', 'GEN.1.31', 'JHN.4.40', 'HEB.13.8'],
  body: C(`O chinês conta o tempo do maior para o menor: ano, mês, dia, hora.

## A data

{二〇二六年十二月二十二日} (èr líng èr liù nián shí'èryuè èrshí'èr rì) é 22 de dezembro de 2026. O ano se lê algarismo por algarismo. Os meses são números: {一月} (yīyuè) «janeiro», {二月} (èryuè) «fevereiro», até {十二月} (shí'èryuè).

## A semana

{星期} (xīngqī) é «semana». De segunda a sábado, soma-se de um a seis: {星期一} (xīngqīyī) «segunda-feira». Domingo é {星期日} (xīngqīrì) ou {星期天} (xīngqītiān).

## Dia: {日} (rì) e {天} (tiān)

{日} (rì) aparece nas datas e na Bíblia: {第三日} (dì-sān rì) «o terceiro dia». Na fala, conta-se com {天} (tiān): {两天} (liǎng tiān) «dois dias». {年} (nián) e {天} (tiān) dispensam classificador; {月} (yuè), ao contar, pede {个} (gè): {三个月} (sān gè yuè) «três meses».

## Hora

{三点} (sān diǎn) é «três horas» no relógio. {三个小时} (sān gè xiǎoshí) é a duração de três horas.

## Quando e por quanto tempo

«Quando» vem antes do verbo: {他今天来} (tā jīntiān lái). «Quanto tempo» vem depois: {他住了两天} (tā zhù le liǎng tiān) «ele ficou dois dias».`),
  vocab: [
    V('年', '年', 'ano (nián)'),
    V('月', '月', 'mês (yuè)'),
    V('日', '日', 'dia (escrito) (rì)'),
    V('天', '天', 'dia (falado) (tiān)'),
    V('星期', '星期', 'semana (xīngqī)'),
    V('点', '点', 'hora do relógio (diǎn)'),
    V('小时', '小时', 'hora (duração) (xiǎoshí)'),
    V('昨日', '昨日', 'ontem (literário; na fala, 昨天 zuótiān) (zuórì)'),
    V('明天', '明天', 'amanhã (míngtiān)'),
    V('早晨', '早晨', 'manhã (zǎochen)'),
    V('晚上', '晚上', 'noite, fim do dia (wǎnshang)'),
    V('岁', '岁', 'anos de idade (suì)'),
  ],
  rules: [
    { n: '1', text: T('Do maior para o menor: ano, mês, dia, hora.') },
    { n: '2', text: T('Quando: antes do verbo. Quanto tempo: depois do verbo.') },
    { n: '3', text: T('{三月} (sānyuè) é «março»; {三个月} (sān gè yuè) são «três meses».') },
  ],
  notes: [
    { label: T('A idade'), text: T('A idade se diz com {岁} (suì), sem {是} (shì) nem «ter»: {他三十岁} (tā sānshí suì) «ele tem trinta anos».') },
  ],
  examples: [
    { text: '有晚上，有早晨，这是头一日。', translit: 'Yǒu wǎnshang, yǒu zǎochen, zhè shì tóu yī rì.', gloss: T('Houve tarde e manhã: foi o primeiro dia.') },
    { text: '他便在那里住了两天。', translit: 'Tā biàn zài nàlǐ zhù le liǎng tiān.', gloss: T('E ele ficou ali dois dias.') },
    { text: '耶稣基督昨日、今日、一直到永远，是一样的。', translit: 'Yēsū Jīdū zuórì, jīnrì, yīzhí dào yǒngyuǎn, shì yīyàng de.', gloss: T('Jesus Cristo é o mesmo ontem, hoje e para sempre.') },
  ],
  tables: [
    { caption: T('Ponto no tempo e duração'), head: [T('Quando'), T('Sentido'), T('Quanto tempo'), T('Sentido')], rows: [['三月 (sānyuè)', T('março'), '三个月 (sān gè yuè)', T('três meses')], ['三日 (sān rì)', T('dia três'), '三天 (sān tiān)', T('três dias')], ['三点 (sān diǎn)', T('três horas em ponto'), '三个小时 (sān gè xiǎoshí)', T('três horas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Três meses» (duração) é:'), options: [T('三月 (sānyuè)'), T('月三个 (yuè sān gè)'), T('三个月 (sān gè yuè)')], answer: 2, explanation: T('Para contar meses põe-se {个} (gè); sem ele, {三月} (sānyuè) é o mês de março.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete João 4.40 com a palavra «dia» que se usa para contar: «他便在那里住了两___» («ele ficou ali dois dias»).'), answer: '天', hint: T('O mesmo caractere significa «céu».'), explanation: T('{两天} (liǎng tiān) é a duração, e por isso vem depois do verbo {住} (zhù).') },
    { kind: 'choose', prompt: T('Em que ordem se escreve a data?'), options: [T('dia, mês, ano'), T('mês, dia, ano'), T('ano, mês, dia')], answer: 2, explanation: T('Vai do maior para o menor: {年} (nián), {月} (yuè), {日} (rì).') },
    { kind: 'match', prompt: T('Ligue a palavra ao sentido.'), pairs: [{ a: '今天 (jīntiān)', b: T('hoje') }, { a: '明天 (míngtiān)', b: T('amanhã') }, { a: '昨日 (zuórì)', b: T('ontem') }, { a: '早晨 (zǎochen)', b: T('de manhã cedo') }], answer: [0, 1, 2, 3], explanation: T('{天} (tiān) e {日} (rì) querem dizer «dia» nas três primeiras.') },
  ],
};
