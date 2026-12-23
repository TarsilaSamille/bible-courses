import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Os números'),
  subtitle: T('dos, doce, cien; primero, tercer día'),
  section: T('Os números e a frase'),
  bibleRef: ['JHN.20.24', 'JHN.20.1', 'LUK.10.35'],
  body: C(`Os cardinais contam: {uno}, {dos}, {tres}. Os ordinais põem em ordem: {primero}, {segundo}, {tercero}.

## De 0 a 29

De {cero} a {quince} cada número tem seu nome. De 16 a 29 se escreve tudo junto: {dieciséis}, {diecisiete}, {veintiuno}, {veintidós}.

## De 30 em diante

As dezenas se unem com {y}: {treinta y uno}, {cuarenta y dos}. O {y} só fica entre dezena e unidade: {ciento cinco} «cento e cinco», {doscientos veinte}.

## Cem e centenas

{cien} vai antes do nome e de {mil}: {cien ovejas}. {ciento} vai antes de número menor: {ciento diez}. As centenas concordam: {doscientas ovejas}. Três são irregulares: {quinientos}, {setecientos}, {novecientos}. {mil} não muda: {dos mil}. {millón} pede {de} antes do nome: {un millón de hombres}.

## uno encurta

{un} antes de masculino: {veintiún días}, {treinta y un días}. No feminino, {veintiuna casas}.

## Os ordinais

Concordam e vão em geral antes do nome: {la segunda vez} «a segunda vez». {primero} e {tercero} encurtam: {el primer día}, {el tercer día}. Depois de {décimo}, no dia a dia, se usa o cardinal: {el capítulo doce}.`),
  vocab: [
    V('dos', 'dos', 'dois'),
    V('diez', 'diez', 'dez'),
    V('ciento', 'ciento', 'cento'),
    V('mil', 'mil', 'mil'),
    V('millón', 'millón', 'milhão'),
    V('primero', 'primero', 'primeiro'),
    V('segundo', 'segundo', 'segundo'),
    V('tercero', 'tercero', 'terceiro'),
    V('semana', 'semana', 'semana'),
    V('capítulo', 'capítulo', 'capítulo'),
  ],
  rules: [
    { n: '1', text: T('16 a 29 em uma palavra; de 31 em diante, dezena + {y} + unidade.') },
    { n: '2', text: T('As centenas concordam: {doscientos hombres}, {doscientas mujeres}.') },
    { n: '3', text: T('{primer} e {tercer} antes de masculino singular.') },
  ],
  notes: [
    { label: T('Datas e reis'), text: T('A data usa o cardinal: {el dos de mayo}; para o dia 1 se diz {el primero de mayo} ou {el uno de mayo}. Com reis, ordinal até dez, {Felipe II} se lê {Felipe segundo}, e depois cardinal, {Alfonso XIII} se lê {Alfonso trece}.') },
  ],
  examples: [
    { text: 'El primer día de la semana', gloss: T('No primeiro dia da semana') },
    { text: 'Pero Tomás, uno de los doce, llamado Dídimo', gloss: T('Mas Tomé, um dos doze, chamado Dídimo') },
    { text: 'sacó dos denarios, y los dio al mesonero', gloss: T('Tirou dois denários e os deu ao hospedeiro.') },
  ],
  tables: [
    { caption: T('Números que pedem atenção'), head: [T('Número'), T('Escrita')], rows: [['11, 12, 13, 14, 15', 'once, doce, trece, catorce, quince'], ['16, 17, 18, 19', 'dieciséis, diecisiete, dieciocho, diecinueve'], ['20, 30, 40, 50', 'veinte, treinta, cuarenta, cincuenta'], ['60, 70, 80, 90', 'sesenta, setenta, ochenta, noventa'], ['500, 700, 900', 'quinientos, setecientos, novecientos']] },
    { caption: T('Os ordinais'), head: [T('Número'), 'Ordinal', T('Número'), 'Ordinal'], rows: [['1', 'primero', '6', 'sexto'], ['2', 'segundo', '7', 'séptimo'], ['3', 'tercero', '8', 'octavo'], ['4', 'cuarto', '9', 'noveno'], ['5', 'quinto', '10', 'décimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se escreve «300 ovelhas»?'), options: [T('trescientos ovejas'), T('trescientas ovejas'), T('tres cien ovejas')], answer: 1, explanation: T('As centenas concordam com o nome, e {oveja} é feminino.') },
  exercises: [
    { kind: 'fill', prompt: T('Escreva por extenso o número 16. «___ años».'), answer: 'dieciséis', hint: T('Uma palavra só, com acento.'), explanation: T('De 16 a 29 os números se escrevem juntos. Este termina em {-s} com força no final, por isso leva acento.') },
    { kind: 'choose', prompt: T('Qual expressão está certa?'), options: [T('el tercero día'), T('el tercer día'), T('el tres día')], answer: 1, explanation: T('{tercero} perde o {-o} antes de nome masculino singular.') },
    { kind: 'match', prompt: T('Ligue o cardinal ao ordinal.'), pairs: [{ a: 'cinco', b: 'quinto' }, { a: 'seis', b: 'sexto' }, { a: 'siete', b: 'séptimo' }, { a: 'ocho', b: 'octavo' }], answer: [0, 1, 2, 3], explanation: T('O ordinal diz o lugar na fila; o cardinal, a quantidade.') },
  ],
};
