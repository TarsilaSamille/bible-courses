import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('O adjetivo e o verbo sum'),
  subtitle: T('bonus, bona, bonum; sum, es, est'),
  section: T('Declinações e o verbo sum'),
  bibleRef: ['MAT.5.14', 'JHN.10.11', 'GEN.1.31'],
  body: C(`O adjetivo descreve o nome e concorda com ele em gênero, número e caso.

## Três formas

{bonus} é masculino, {bona} é feminino, {bonum} é neutro: «bom, boa». {bonus} e {bonum} seguem a segunda declinação, e {bona} segue a primeira: {servus bonus}, {via bona}, {verbum bonum}.

## Concordar não é rimar

{propheta} termina em {-a}, mas é masculino. Por isso se diz {propheta bonus}. O que conta é o gênero, e não o som do final.

## O verbo sum

{sum} é «sou» e também «estou»: {servus sum} «sou servo», {in via sum} «estou no caminho». O passado é {eram} «era, estava», e o futuro é {ero} «serei, estarei».

## O predicado

O que se diz do sujeito com {sum} vai para o nominativo: {Deus bonus est} «Deus é bom». O verbo pode faltar quando o sentido é claro.

## O adjetivo sozinho

Ele pode virar nome: {bonum} «o bem», {bona} «os bens», {boni} «os bons».`),
  vocab: [
    V('sum', 'sum', 'ser, estar (inf. esse)'),
    V('bonus', 'bonus', 'bom'),
    V('malus', 'malus', 'mau'),
    V('magnus', 'magnus', 'grande'),
    V('multus', 'multus', 'muito'),
    V('sanctus', 'sanctus', 'santo'),
    V('verus', 'verus', 'verdadeiro'),
    V('beatus', 'beatus', 'feliz, bem-aventurado'),
    V('meus', 'meus', 'meu'),
    V('tuus', 'tuus', 'teu'),
    V('non', 'non', 'não'),
  ],
  rules: [
    { n: '1', text: T('O adjetivo copia gênero, número e caso do nome.') },
    { n: '2', text: T('Com {sum}, o predicado vai no nominativo.') },
    { n: '3', text: T('{sum}, {es}, {est}, {sumus}, {estis}, {sunt}.') },
  ],
  notes: [
    { label: T('Meu, teu, nosso'), text: T('{meus}, {tuus}, {noster} «nosso» e {vester} «vosso» são adjetivos: {via mea}, {verbum tuum}, {Pater noster}. Eles concordam com a coisa possuída.') },
  ],
  examples: [
    { text: 'Ego sum pastor bonus.', gloss: T('Eu sou o bom pastor.') },
    { text: 'Vos estis lux mundi.', gloss: T('Vós sois a luz do mundo.') },
    { text: 'et erant valde bona', gloss: T('E eram muito boas.') },
  ],
  tables: [
    { caption: T('O verbo sum'), head: [T('Pessoa'), T('Presente'), T('Passado'), T('Futuro')], rows: [[T('eu'), 'sum', 'eram', 'ero'], [T('tu'), 'es', 'eras', 'eris'], [T('ele, ela'), 'est', 'erat', 'erit'], [T('nós'), 'sumus', 'eramus', 'erimus'], [T('vós, vocês'), 'estis', 'eratis', 'eritis'], [T('eles, elas'), 'sunt', 'erant', 'erunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Bom profeta» é:'), options: [T('propheta bona'), T('propheta bonus'), T('propheta bonum')], answer: 1, explanation: T('{propheta} é masculino, embora termine em {-a}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Nos servi Domini ___» («nós somos servos do Senhor»).'), answer: 'sumus', hint: T('Presente, primeira pessoa do plural.'), explanation: T('O presente de {sum} em «nós» é {sumus}.') },
    { kind: 'choose', prompt: T('{erit} é:'), options: [T('era'), T('será'), T('é')], answer: 1, explanation: T('O futuro tem {i}: {eris}, {erit}. O passado tem {a}: {eras}, {erat}.') },
    { kind: 'match', prompt: T('Ligue o nome ao adjetivo que concorda.'), pairs: [{ a: 'servus', b: 'bonus' }, { a: 'via', b: 'bona' }, { a: 'verbum', b: 'bonum' }, { a: 'servos', b: 'bonos' }], answer: [0, 1, 2, 3], explanation: T('{servus} é masculino, {via} feminino, {verbum} neutro, e {servos} é acusativo plural masculino.') },
  ],
};
