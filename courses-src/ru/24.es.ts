import { C, T, V } from '../shared.mts';

export default {
  id: 24,
  title: T('Participios y gerundios'),
  subtitle: T('верующий, сказанный, говоря, сказав'),
  section: T('El verbo: prefijos y formas derivadas'),
  bibleRef: ['JHN.5.24', 'MAT.4.4', 'MAT.26.75', 'JHN.20.22'],
  body: C(`El participio es un verbo en forma de adjetivo. El gerundio es un verbo en forma de adverbio. La Biblia Sinodal usa mucho los dos.

## Quien hace

El participio activo de presente tiene {-щий}: {читающий} «que lee», {верующий} «que cree». El de pasado tiene {-вший}: {читавший} «que leía». Cambian como adjetivos y equivalen a {который}: {верующий} es {который верует}.

## Lo que se hizo

El participio pasivo de pasado tiene {-нный} o {-тый}: {сказанный} «dicho», {написанный} «escrito», {взятый} «tomado». Quien hizo la acción va en instrumental: {слово, сказанное Иисусом} «la palabra dicha por Jesús».

La forma corta tiene una sola {н} y sirve de predicado: {написано} «está escrito».

## El gerundio

Su forma no cambia y habla de otra acción del mismo sujeto. El imperfectivo, en {-я} o {-а}, es simultáneo: {говоря} «diciendo». El perfectivo, en {-в}, en general es anterior: {сказав} «habiendo dicho».`),
  vocab: [
    V('верующий', 'веровать', 'que cree; creyente'),
    V('веровать', 'веровать', 'creer, tener fe'),
    V('слушающий', 'слушать', 'que escucha'),
    V('сказанный', 'сказать', 'dicho'),
    V('написано', 'написать', 'está escrito'),
    V('говоря', 'говорить', 'diciendo'),
    V('сказав', 'сказать', 'habiendo dicho'),
    V('вспомнить', 'вспомнить', 'recordar'),
    V('вечный', 'вечный', 'eterno'),
    V('дунуть', 'дунуть', 'soplar'),
  ],
  rules: [
    { n: '1', text: T('{-щий}: quien hace. {-вший}: quien hacía o hizo. {-нный}, {-тый}: lo que se hizo.') },
    { n: '2', text: T('El participio concuerda con el nombre en género, número y caso.') },
    { n: '3', text: T('El gerundio no cambia y tiene el mismo sujeto que el verbo principal.') },
  ],
  notes: [
    { label: T('De qué verbo viene'), text: T('{сказанный} viene del perfectivo {сказать}, y no de {говорить}. El participio en {-нный} suele venir de verbos perfectivos.') },
  ],
  examples: [
    { text: 'слушающий слово Мое и верующий в Пославшего Меня имеет жизнь вечную', translit: 'slushayushchiy slovo Moye i veruyushchiy v Poslavshego Menya imeyet zhizn’ vechnuyu', gloss: T('El que oye mi palabra y cree en el que me envió tiene vida eterna.') },
    { text: 'написано: не хлебом одним будет жить человек', translit: 'napisano: ne khlebom odnim budet zhit’ chelovek', gloss: T('Está escrito: no solo de pan vivirá el hombre.') },
    { text: 'И вспомнил Петр слово, сказанное ему Иисусом', translit: 'I vspomnil Petr slovo, skazannoye yemu Iisusom', gloss: T('Y Pedro recordó la palabra que Jesús le había dicho.') },
    { text: 'Сказав это, дунул', translit: 'Skazav eto, dunul', gloss: T('Habiendo dicho esto, sopló.') },
  ],
  tables: [
    { caption: T('Las formas derivadas'), head: [T('Forma'), T('Ejemplo'), T('Sentido')], rows: [[T('activo presente'), 'читающий', T('que lee')], [T('activo pasado'), 'читавший', T('que leía')], [T('pasivo pasado'), 'прочитанный', T('leído')], [T('gerundio imperfectivo'), 'читая', T('leyendo')], [T('gerundio perfectivo'), 'прочитав', T('habiendo leído')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{человек, который читает} puede pasar a:'), options: [T('читающий человек'), T('прочитанный человек'), T('читавший человек')], answer: 0, explanation: T('Acción presente hecha por la persona: participio activo de presente, {-щий}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el gerundio imperfectivo de {говорить}, «diciendo, hablando»: ___'), answer: 'говоря', hint: T('Quita el final de {говорят} y pon la vocal del gerundio.'), explanation: T('El imperfectivo forma el gerundio en {-я}.') },
    { kind: 'choose', prompt: T('En {слово, сказанное Иисусом}, ¿quién habló?'), options: [T('Jesús, en instrumental'), T('Jesús, en genitivo'), T('otra persona, a Jesús')], answer: 0, explanation: T('Con el pasivo, el autor de la acción va en instrumental: {Иисусом}.') },
    { kind: 'match', prompt: T('Une la forma con su sentido.'), pairs: [{ a: 'верующий', b: T('que cree') }, { a: 'написанный', b: T('escrito') }, { a: 'говоря', b: T('diciendo') }, { a: 'сказав', b: T('habiendo dicho') }], answer: [0, 1, 2, 3], explanation: T('{-щий} es quien hace, {-нный} lo que se hizo; {-я} acompaña y {-в} antecede.') },
  ],
};
