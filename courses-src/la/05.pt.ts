import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Os verbos essenciais'),
  subtitle: T('eo, venio, habeo, facio, dico, possum, volo'),
  section: T('Os tempos do verbo e os modos'),
  bibleRef: ['JHN.14.28', 'JHN.15.5', 'JHN.4.17'],
  body: C(`O final do verbo latino diz quem age, e por isso o pronome pode faltar: {venio} «venho», {venis} «vens».

## Os finais das pessoas

Eles se repetem em quase todos os verbos: {-o} ou {-m} «eu», {-s} «tu», {-t} «ele, ela», {-mus} «nós», {-tis} «vós», {-nt} «eles, elas».

## Ir e vir

{eo} «vou» é curto e irregular: {eo}, {is}, {it}, {imus}, {itis}, {eunt}. A Vulgata usa muito {vado}, com o mesmo sentido. {venio} é «venho».

## Ter, fazer, dizer

{habeo} «tenho», {facio} «faço», {dico} «digo». O dicionário latino apresenta o verbo por essa forma de «eu», e não pelo infinitivo.

## Poder e querer

{possum} «posso» é parente de {sum}: {potes}, {potest}, {possumus}. {volo} é «quero», {vis} «queres», {vult} «quer». Os dois pedem infinitivo: {venire possum} «posso vir».

## Onde e para onde

{in} + ablativo é lugar: {in terra} «na terra». {in} + acusativo é movimento: {in terram} «para a terra».`),
  vocab: [
    V('eo', 'eo', 'ir (inf. ire)'),
    V('vado', 'vado', 'ir (inf. vadere)'),
    V('venio', 'venio', 'vir (inf. venire)'),
    V('habeo', 'habeo', 'ter (inf. habere)'),
    V('facio', 'facio', 'fazer (inf. facere)'),
    V('dico', 'dico', 'dizer (inf. dicere)'),
    V('possum', 'possum', 'poder (inf. posse)'),
    V('volo', 'volo', 'querer (inf. velle)'),
    V('scio', 'scio', 'saber (inf. scire)'),
    V('nihil', 'nihil', 'nada'),
    V('quo', 'quo', 'para onde'),
  ],
  rules: [
    { n: '1', text: T('Finais: {-o} ou {-m}, {-s}, {-t}, {-mus}, {-tis}, {-nt}.') },
    { n: '2', text: T('{possum} e {volo} + infinitivo.') },
    { n: '3', text: T('{in} + ablativo: onde. {in} + acusativo: para onde.') },
  ],
  notes: [
    { label: T('Venit tem dois tempos'), text: T('{venit} pode ser «vem» ou «veio». A escrita é a mesma, e o contexto decide.') },
  ],
  examples: [
    { text: 'Vado, et venio ad vos.', gloss: T('Vou, e venho a vós.') },
    { text: 'sine me nihil potestis facere', gloss: T('Sem mim nada podeis fazer.') },
    { text: 'Non habeo virum.', gloss: T('Não tenho marido.') },
  ],
  tables: [
    { caption: T('O presente dos verbos essenciais'), head: [T('Verbo'), T('eu'), T('tu'), T('ele, ela'), T('nós'), T('vós'), T('eles')], rows: [[T('ir'), 'eo', 'is', 'it', 'imus', 'itis', 'eunt'], [T('vir'), 'venio', 'venis', 'venit', 'venimus', 'venitis', 'veniunt'], [T('ter'), 'habeo', 'habes', 'habet', 'habemus', 'habetis', 'habent'], [T('fazer'), 'facio', 'facis', 'facit', 'facimus', 'facitis', 'faciunt'], [T('dizer'), 'dico', 'dicis', 'dicit', 'dicimus', 'dicitis', 'dicunt'], [T('poder'), 'possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'], [T('querer'), 'volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Nós podemos» é:'), options: [T('potestis'), T('possunt'), T('possumus')], answer: 2, explanation: T('{-mus} é o final de «nós». Em {possum}, como em {sum}, ele aparece em {-umus}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Servi ad dominum ___» («os servos vêm ao senhor»; use {venio}).'), answer: 'veniunt', hint: T('Presente, terceira pessoa do plural.'), explanation: T('«Eles» termina em {-nt}, e {venio} põe {-u-} antes.') },
    { kind: 'choose', prompt: T('{Servus in terram venit} fala de:'), options: [T('permanência na terra'), T('saída da terra'), T('movimento para a terra')], answer: 2, explanation: T('{in} com o acusativo {terram} mostra para onde se vai.') },
    { kind: 'match', prompt: T('Ligue o latim ao sentido.'), pairs: [{ a: 'eunt', b: T('vão') }, { a: 'dicunt', b: T('dizem') }, { a: 'volunt', b: T('querem') }, { a: 'faciunt', b: T('fazem') }], answer: [0, 1, 2, 3], explanation: T('Todos terminam em {-nt}, «eles». A base mostra o verbo.') },
  ],
};
