import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Comparar'),
  subtitle: T('größer als, am größten, so groß wie'),
  section: T('Adjetivos e advérbios'),
  bibleRef: ['1CO.13.13', 'MAT.6.25', 'JHN.15.13'],
  body: C(`O alemão compara com terminações, e não com uma palavra como «mais».

## Mais

Junta-se {-er} ao adjetivo: {klein} dá {kleiner} «menor», {schön} dá {schöner} «mais bonito». «Do que» é {als}: {Er ist kleiner als du} «ele é menor do que tu».

## O mais

Junta-se {-st}. Depois do verbo usa-se {am … -sten}: {Dieses Haus ist am schönsten} «esta casa é a mais bonita». Antes do nome vai o artigo: {das schönste Haus} «a casa mais bonita». O artigo serve também quando o nome fica subentendido: {die größte} «a maior».

## O trema

Vários adjetivos curtos ganham trema: {alt}, {älter}, {am ältesten}; {groß}, {größer}, {am größten}; {jung}, {jünger}, {am jüngsten}.

## Irregulares

{gut}, {besser}, {am besten} «bom, melhor, o melhor»; {viel}, {mehr}, {am meisten} «muito, mais, o que mais»; {hoch}, {höher}, {am höchsten} «alto, mais alto, o mais alto».

## Igual

{so … wie} é «tão … quanto»: {Er ist so groß wie sein Vater} «ele é tão alto quanto o pai».

Antes do nome, o comparativo recebe também as terminações comuns: {ein größeres Haus} «uma casa maior».`),
  vocab: [
    V('als', 'als', 'do que'),
    V('wie', 'wie', 'como, quanto'),
    V('besser', 'gut', 'melhor'),
    V('viel', 'viel', 'muito'),
    V('mehr', 'viel', 'mais'),
    V('hoch', 'hoch', 'alto'),
    V('dieser', 'dieser', 'este'),
    V('die Speise', 'Speise', 'comida, alimento'),
    V('der Freund', 'Freund', 'amigo'),
    V('der Berg', 'Berg', 'monte, montanha'),
  ],
  rules: [
    { n: '1', text: T('«Mais»: adjetivo + {-er}, e «do que» é {als}.') },
    { n: '2', text: T('«O mais»: {am … -sten} depois do verbo; {der}, {die}, {das} + {-ste} antes do nome.') },
    { n: '3', text: T('{gut}, {besser}, {am besten}; {viel}, {mehr}, {am meisten}.') },
  ],
  notes: [
    { label: T('denn no lugar de als'), text: T('A Bíblia de 1912 usa {denn} para «do que»: {größere Liebe denn die} «amor maior do que este». Hoje seria {als}.') },
  ],
  examples: [
    { text: 'aber die Liebe ist die größte unter ihnen', gloss: T('Mas o amor é o maior entre eles.') },
    { text: 'Ist nicht das Leben mehr denn Speise?', gloss: T('Não é a vida mais do que comida?') },
    { text: 'Niemand hat größere Liebe denn die', gloss: T('Ninguém tem amor maior do que este.') },
    { text: 'Der Berg ist höher als das Haus.', gloss: T('O monte é mais alto do que a casa.') },
  ],
  tables: [
    { caption: T('Três graus'), head: [T('Base'), T('Mais'), T('O mais')], rows: [['klein', 'kleiner', 'am kleinsten'], ['alt', 'älter', 'am ältesten'], ['groß', 'größer', 'am größten'], ['gut', 'besser', 'am besten'], ['viel', 'mehr', 'am meisten'], ['hoch', 'höher', 'am höchsten']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele é mais velho do que eu» é:'), options: [T('Er ist älter als ich.'), T('Er ist mehr alt als ich.'), T('Er ist am ältesten als ich.')], answer: 0, explanation: T('O comparativo se faz com {-er}, e {alt} ganha trema.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {gut}: «Dein Weg ist ___ als mein Weg» («O teu caminho é melhor do que o meu»).'), answer: 'besser', hint: T('Comparativo irregular.'), explanation: T('{gut} muda de raiz: {besser}, {am besten}.') },
    { kind: 'choose', prompt: T('«Tão grande quanto» é:'), options: [T('so groß wie'), T('so größer wie'), T('so groß als')], answer: 0, explanation: T('Na igualdade o adjetivo fica na base, e a segunda parte é {wie}.') },
    { kind: 'match', prompt: T('Ligue a base ao comparativo.'), pairs: [{ a: 'viel', b: 'mehr' }, { a: 'gut', b: 'besser' }, { a: 'hoch', b: 'höher' }, { a: 'jung', b: 'jünger' }], answer: [0, 1, 2, 3], explanation: T('{hoch} perde o {c} no comparativo: {höher}.') },
  ],
};
