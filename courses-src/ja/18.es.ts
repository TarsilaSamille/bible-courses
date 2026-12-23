import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Números, horas y días'),
  subtitle: T('一 (ichi), 二 (ni), 三 (san), 九時 (kuji)'),
  section: T('Números y tiempo'),
  bibleRef: ['JHN.1.39', 'MRK.15.25', 'JHN.6.10'],
  body: C(`Los números se montan como bloques. {二十} (nijū) es dos diez, veinte; {二十三} (nijūsan) es veintitrés.

## Números grandes

{百} (hyaku) «cien», {千} (sen) «mil», {万} (man) «diez mil». A partir de ahí se cuenta de diez mil en diez mil: {五万} (goman) es cinco veces diez mil, cincuenta mil.

## Horas

Número + {時} (ji): {一時} (ichiji) «la una». Tres lecturas se salen de lo común: {四時} (yoji) «las cuatro», {七時} (shichiji) «las siete», {九時} (kuji) «las nueve». {午前} (gozen) es «de la mañana» y {午後} (gogo) es «de la tarde»; van antes de la hora.

## Meses y días

El mes es número + {月} (gatsu): {一月} (ichigatsu) «enero». Los días del mes llevan {日}, y los primeros tienen lectura propia: {一日} (tsuitachi), {二日} (futsuka), {三日} (mikka). La fecha va de mayor a menor: año, mes, día.

## Más o menos

{ごろ} (goro) después de la hora es «alrededor de»; {ほど} (hodo) después de la cantidad es «cerca de».`),
  vocab: [
    V('百', '百', 'hyaku, cien'),
    V('千', '千', 'sen, mil'),
    V('万', '万', 'man, diez mil'),
    V('午後', '午後', 'gogo, tarde, después del mediodía'),
    V('朝', '朝', 'asa, mañana (parte del día)'),
    V('夜', '夜', 'yoru, noche'),
    V('日曜日', '日曜日', 'nichiyōbi, domingo'),
    V('安息日', '安息日', 'ansokunichi, sábado, día de descanso'),
    V('数', '数', 'kazu, número'),
  ],
  rules: [
    { n: '1', text: T('Decena: número antes de {十} (jū). {三十} (sanjū) es 30.') },
    { n: '2', text: T('Hora: número + {時} (ji).') },
    { n: '3', text: T('Fecha: año, mes, día.') },
  ],
  notes: [
    { label: T('Las horas de la Biblia'), text: T('En griego, Juan 1:39 dice «hora décima», contada desde la salida del sol. Esta traducción ya la convierte: {午後四時} (gogo yoji) «las cuatro de la tarde».') },
  ],
  examples: [
    { text: '時は午後四時ごろであった', translit: 'Toki wa gogo yoji goro de atta.', gloss: T('Eran alrededor de las cuatro de la tarde.') },
    { text: '朝の九時ごろであった', translit: 'Asa no kuji goro de atta.', gloss: T('Eran alrededor de las nueve de la mañana.') },
    { text: '男の数は五千人ほどであった', translit: 'Otoko no kazu wa gosennin hodo de atta.', gloss: T('El número de hombres era de unos cinco mil.') },
  ],
  tables: [
    { caption: T('De uno a diez'), head: [T('Número'), 'Kanji', T('Lectura')], rows: [['1', '一', 'ichi'], ['2', '二', 'ni'], ['3', '三', 'san'], ['4', '四', 'yon, shi'], ['5', '五', 'go'], ['6', '六', 'roku'], ['7', '七', 'nana, shichi'], ['8', '八', 'hachi'], ['9', '九', 'kyū, ku'], ['10', '十', 'jū']] },
    { caption: T('Los días de la semana'), head: [T('Día'), T('Japonés'), T('Primer kanji')], rows: [[T('domingo'), '日曜日 (nichiyōbi)', T('sol')], [T('lunes'), '月曜日 (getsuyōbi)', T('luna')], [T('martes'), '火曜日 (kayōbi)', T('fuego')], [T('miércoles'), '水曜日 (suiyōbi)', T('agua')], [T('jueves'), '木曜日 (mokuyōbi)', T('árbol, madera')], [T('viernes'), '金曜日 (kin\'yōbi)', T('metal, oro')], [T('sábado'), '土曜日 (doyōbi)', T('tierra')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué hora es {九時} (kuji)?'), options: [T('las nueve'), T('las cuatro'), T('las siete')], answer: 0, explanation: T('{九} (ku) es nueve. Las cuatro es {四時} (yoji) y las siete es {七時} (shichiji).') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «veinte» en kanji, leído nijū: ___'), answer: ['二十', 'にじゅう'], hint: T('Dos kanji: primero cuántas decenas, después la decena.'), explanation: T('{二十} (nijū) es «dos diez».') },
    { kind: 'choose', prompt: T('¿Cuánto es {五万} (goman)?'), options: [T('50000'), T('5000'), T('500')], answer: 0, explanation: T('{万} (man) vale diez mil; cinco veces diez mil son cincuenta mil.') },
    { kind: 'match', prompt: T('Une el día con su nombre.'), pairs: [{ a: '日曜日 (nichiyōbi)', b: T('domingo') }, { a: '月曜日 (getsuyōbi)', b: T('lunes') }, { a: '水曜日 (suiyōbi)', b: T('miércoles') }, { a: '土曜日 (doyōbi)', b: T('sábado') }], answer: [0, 1, 2, 3], explanation: T('El primer kanji da la imagen: sol, luna, agua, tierra.') },
  ],
};
