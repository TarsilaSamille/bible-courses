import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Números, horas e dias'),
  subtitle: T('一 (ichi), 二 (ni), 三 (san), 九時 (kuji)'),
  section: T('Números e tempo'),
  bibleRef: ['JHN.1.39', 'MRK.15.25', 'JHN.6.10'],
  body: C(`Os números se montam como blocos. {二十} (nijū) é dois dez, vinte; {二十三} (nijūsan) é vinte e três.

## Grandes números

{百} (hyaku) «cem», {千} (sen) «mil», {万} (man) «dez mil». A partir daí, conta-se de dez mil em dez mil: {五万} (goman) é cinco vezes dez mil, cinquenta mil.

## Horas

Número + {時} (ji): {一時} (ichiji) «uma hora». Três leituras fogem do comum: {四時} (yoji) «quatro», {七時} (shichiji) «sete», {九時} (kuji) «nove». {午前} (gozen) é «da manhã» e {午後} (gogo) é «da tarde»; vêm antes da hora.

## Meses e dias

O mês é número + {月} (gatsu): {一月} (ichigatsu) «janeiro». Os dias do mês levam {日}, e os primeiros têm leitura própria: {一日} (tsuitachi), {二日} (futsuka), {三日} (mikka). A data vai do maior para o menor: ano, mês, dia.

## Mais ou menos

{ごろ} (goro) depois da hora é «por volta de»; {ほど} (hodo) depois da quantidade é «cerca de».`),
  vocab: [
    V('百', '百', 'hyaku, cem'),
    V('千', '千', 'sen, mil'),
    V('万', '万', 'man, dez mil'),
    V('午後', '午後', 'gogo, tarde, depois do meio-dia'),
    V('朝', '朝', 'asa, manhã'),
    V('夜', '夜', 'yoru, noite'),
    V('日曜日', '日曜日', 'nichiyōbi, domingo'),
    V('安息日', '安息日', 'ansokunichi, sábado, dia de descanso'),
    V('数', '数', 'kazu, número'),
  ],
  rules: [
    { n: '1', text: T('Dezena: número antes de {十} (jū). {三十} (sanjū) é 30.') },
    { n: '2', text: T('Hora: número + {時} (ji).') },
    { n: '3', text: T('Data: ano, mês, dia.') },
  ],
  notes: [
    { label: T('As horas da Bíblia'), text: T('No grego, João 1:39 diz «hora décima», contada desde o nascer do sol. Esta tradução já converte: {午後四時} (gogo yoji) «quatro da tarde».') },
  ],
  examples: [
    { text: '時は午後四時ごろであった', translit: 'Toki wa gogo yoji goro de atta.', gloss: T('Era por volta das quatro da tarde.') },
    { text: '朝の九時ごろであった', translit: 'Asa no kuji goro de atta.', gloss: T('Era por volta das nove da manhã.') },
    { text: '男の数は五千人ほどであった', translit: 'Otoko no kazu wa gosennin hodo de atta.', gloss: T('O número de homens era de cerca de cinco mil.') },
  ],
  tables: [
    { caption: T('De um a dez'), head: [T('Número'), 'Kanji', T('Leitura')], rows: [['1', '一', 'ichi'], ['2', '二', 'ni'], ['3', '三', 'san'], ['4', '四', 'yon, shi'], ['5', '五', 'go'], ['6', '六', 'roku'], ['7', '七', 'nana, shichi'], ['8', '八', 'hachi'], ['9', '九', 'kyū, ku'], ['10', '十', 'jū']] },
    { caption: T('Os dias da semana'), head: [T('Dia'), T('Japonês'), T('Primeiro kanji')], rows: [[T('domingo'), '日曜日 (nichiyōbi)', T('sol')], [T('segunda'), '月曜日 (getsuyōbi)', T('lua')], [T('terça'), '火曜日 (kayōbi)', T('fogo')], [T('quarta'), '水曜日 (suiyōbi)', T('água')], [T('quinta'), '木曜日 (mokuyōbi)', T('árvore, madeira')], [T('sexta'), '金曜日 (kin\'yōbi)', T('metal, ouro')], [T('sábado'), '土曜日 (doyōbi)', T('terra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Que horas são {九時} (kuji)?'), options: [T('nove'), T('quatro'), T('sete')], answer: 0, explanation: T('{九} (ku) é nove. Quatro é {四時} (yoji) e sete é {七時} (shichiji).') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva «vinte» em kanji, lido nijū: ___'), answer: ['二十', 'にじゅう'], hint: T('Dois kanji: primeiro quantas dezenas, depois a dezena.'), explanation: T('{二十} (nijū) é «dois dez».') },
    { kind: 'choose', prompt: T('Quanto é {五万} (goman)?'), options: [T('50000'), T('5000'), T('500')], answer: 0, explanation: T('{万} (man) vale dez mil; cinco vezes dez mil são cinquenta mil.') },
    { kind: 'match', prompt: T('Ligue o dia ao nome.'), pairs: [{ a: '日曜日 (nichiyōbi)', b: T('domingo') }, { a: '月曜日 (getsuyōbi)', b: T('segunda') }, { a: '水曜日 (suiyōbi)', b: T('quarta') }, { a: '土曜日 (doyōbi)', b: T('sábado') }], answer: [0, 1, 2, 3], explanation: T('O primeiro kanji dá a imagem: sol, lua, água, terra.') },
  ],
};
