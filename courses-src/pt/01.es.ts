import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('El artículo, el género y el número'),
  subtitle: T('o livro, a casa, os livros, as casas'),
  section: T('El artículo y el número'),
  bibleRef: ['JHN.1.1', 'JHN.1.5', 'PSA.23.1'],
  body: C(`En portugués todo sustantivo, la palabra que nombra las cosas, es masculino o femenino. El artículo muestra cuál: {o livro} «el libro» es masculino, {a casa} «la casa» es femenino.

## El artículo definido

{o}, {a}, {os}, {as} son «el, la, los, las»: {o Verbo} «el Verbo», {a luz} «la luz», {os céus} «los cielos», {as trevas} «las tinieblas». El artículo concuerda con el nombre en género y número.

## El artículo indefinido

{um}, {uma}, {uns}, {umas} son «un, una, unos, unas»: {um homem} «un hombre», {uma mesa} «una mesa».

## El género y el número

En general, el nombre en {-o} es masculino y el nombre en {-a} es femenino. Con otros finales, aprende el nombre junto con su artículo: {a luz} «la luz», {o pastor} «el pastor», {a carne} «la carne». Tras vocal, el plural añade {-s}: {casa}, {casas}.

## El artículo que se une

El artículo se une a las preposiciones {de}, {em} «en», {a} y {por}: {de} + {o} da {do}, {em} + {o} da {no}, {a} + {o} da {ao}, {por} + {o} da {pelo}. El español solo une «del» y «al». La Biblia empieza así: {No princípio} «en el principio», es decir, {em} + {o} {princípio}. No se escribe separado.`),
  vocab: [
    V('livro', 'livro', 'libro'),
    V('casa', 'casa', 'casa'),
    V('princípio', 'princípio', 'principio'),
    V('verbo', 'verbo', 'palabra; verbo'),
    V('luz', 'luz', 'luz'),
    V('trevas', 'trevas', 'tinieblas'),
    V('pastor', 'pastor', 'pastor'),
    V('mesa', 'mesa', 'mesa'),
    V('céus', 'céu', 'cielos'),
    V('homem', 'homem', 'hombre'),
  ],
  rules: [
    { n: '1', text: T('El artículo concuerda con el nombre: {o livro}, {os livros}, {a casa}, {as casas}.') },
    { n: '2', text: T('Tras vocal, en general, el plural añade {-s}.') },
    { n: '3', text: T('{de}, {em}, {a} y {por} se unen al artículo: {do}, {no}, {ao}, {pelo}.') },
  ],
  notes: [
    { label: T('Nombres masculinos en -a'), text: T('El final ayuda, pero no decide: {o dia} «el día» es masculino y termina en {-a}. El artículo es la guía segura.') },
  ],
  examples: [
    { text: 'No princípio, era o Verbo', gloss: T('En el principio era el Verbo.') },
    { text: 'a luz resplandece nas trevas', gloss: T('La luz resplandece en las tinieblas.') },
    { text: 'O SENHOR é o meu pastor', gloss: T('El SEÑOR es mi pastor.') },
  ],
  tables: [
    { caption: T('Las uniones con el artículo'), head: [T('Preposición'), '+ o', '+ a', '+ os', '+ as'], rows: [['de', 'do', 'da', 'dos', 'das'], ['em', 'no', 'na', 'nos', 'nas'], ['a', 'ao', 'à', 'aos', 'às'], ['por', 'pelo', 'pela', 'pelos', 'pelas']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el plural de {o livro}?'), options: [T('o livros'), T('os livros'), T('as livros')], answer: 1, explanation: T('El artículo y el nombre pasan juntos al plural, y {livro} es masculino.') },
  exercises: [
    { kind: 'fill', prompt: T('Une {em} al artículo: «a luz ___ trevas» («la luz en las tinieblas»).'), answer: 'nas', hint: T('{trevas} es femenino plural.'), explanation: T('{em} + {as} da {nas}.') },
    { kind: 'choose', prompt: T('¿Cómo se sabe que {luz} es femenino?'), options: [T('por la letra z'), T('por el artículo: a luz'), T('por el plural en -s')], answer: 1, explanation: T('La consonante final no muestra el género, pero {a} sí.') },
    { kind: 'match', prompt: T('Une la forma con sus dos partes.'), pairs: [{ a: 'do', b: 'de + o' }, { a: 'na', b: 'em + a' }, { a: 'ao', b: 'a + o' }, { a: 'pela', b: 'por + a' }], answer: [0, 1, 2, 3], explanation: T('La preposición y el artículo forman una sola palabra.') },
  ],
};
