import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('La voz pasiva'),
  subtitle: T('foi dada, serão consolados, abre-se a porta'),
  section: T('La frase'),
  bibleRef: ['JHN.1.17', 'MAT.5.4', 'MAT.4.4', 'MAT.7.8'],
  body: C(`En la voz activa el sujeto actúa: {Deus fez a terra} «Dios hizo la tierra». En la pasiva, el sujeto recibe la acción: {a terra foi feita por Deus} «la tierra fue hecha por Dios».

## ser + participio

El tiempo queda en {ser}: {é dada} «es dada», {foi dada} «fue dada», {será dada} «será dada». El participio concuerda con el sujeto: {a lei foi dada}, {os céus foram feitos}. Quien actúa va con {por}: {por Moisés}, {pelo profeta}.

## Cómo se forma el participio

{-ar} hace {-ado}: {amado}. {-er} e {-ir} hacen {-ido}: {recebido}, {partido}. Varios son irregulares: {feito} «hecho», {dito} «dicho», {escrito}, {visto}, {aberto} «abierto», {posto} «puesto».

## foi aberta, está aberta

{ser} cuenta la acción: {a porta foi aberta} «la puerta fue abierta». {estar} muestra el resultado: {a porta está aberta} «la puerta está abierta». Por eso la Biblia dice {Está escrito}: el texto está ahí, completo.

## La pasiva con se

Sin decir quién actúa, se usa {se}: {abre-se a porta} «se abre la puerta». En la norma escrita el verbo concuerda con la cosa: {vendem-se casas} «se venden casas». En el habla de Brasil se oye mucho {vende-se casas}.`),
  vocab: [
    V('lei', 'lei', 'ley'),
    V('dada', 'dar', 'dada'),
    V('escrito', 'escrever', 'escrito'),
    V('dito', 'dizer', 'dicho'),
    V('aberta', 'abrir', 'abierta'),
    V('consolados', 'consolar', 'consolados'),
    V('achado', 'achar', 'hallado'),
    V('profeta', 'profeta', 'profeta'),
    V('vender', 'vender', 'vender'),
    V('servo', 'servo', 'siervo'),
  ],
  rules: [
    { n: '1', text: T('{ser} lleva el tiempo; el participio concuerda con el sujeto.') },
    { n: '2', text: T('Quien actúa va con {por}.') },
    { n: '3', text: T('{foi aberta} es acción; {está aberta} es resultado.') },
  ],
  notes: [
    { label: T('Dos participios'), text: T('Algunos verbos tienen dos participios. Con {ser} suele ir el corto: {foi entregue} «fue entregado», {foi aceito} «fue aceptado». Con {ter}, la norma prefiere el largo: {tinha entregado} «había entregado».') },
  ],
  examples: [
    { text: 'a lei foi dada por Moisés', gloss: T('La ley fue dada por Moisés.') },
    { text: 'eles serão consolados', gloss: T('Ellos serán consolados.') },
    { text: 'Está escrito: Nem só de pão viverá o homem', gloss: T('Está escrito: No solo de pan vivirá el hombre.') },
    { text: 'ao que bate, se abre', gloss: T('Al que llama, se le abre.') },
  ],
  tables: [
    { caption: T('De la activa a la pasiva'), head: [T('Tiempo'), T('Activa'), T('Pasiva')], rows: [[T('presente'), 'Deus dá a paz', 'a paz é dada por Deus'], [T('perfecto'), 'Moisés deu a lei', 'a lei foi dada por Moisés'], [T('imperfecto'), 'o servo abria as portas', 'as portas eram abertas pelo servo'], [T('futuro'), 'Deus consolará os tristes', 'os tristes serão consolados por Deus']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la pasiva de {O rei escreveu as cartas}?'), options: [T('As cartas foram escrito pelo rei.'), T('As cartas são escritas pelo rei.'), T('As cartas foram escritas pelo rei.')], answer: 2, explanation: T('El perfecto pasa a {ser}, y {escritas} concuerda con {cartas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «A porta foi ___ pelo servo» (abrir, participio).'), answer: 'aberta', hint: T('Es irregular y femenino.'), explanation: T('{abrir} hace {aberto}, y el femenino concuerda con {a porta}.') },
    { kind: 'choose', prompt: T('¿Qué muestra {a mesa está posta}?'), options: [T('quién puso la mesa'), T('una acción futura'), T('el resultado, la mesa lista')], answer: 2, explanation: T('{estar} + participio muestra el estado que quedó tras la acción.') },
    { kind: 'match', prompt: T('Une el verbo con su participio.'), pairs: [{ a: 'dizer', b: 'dito' }, { a: 'ver', b: 'visto' }, { a: 'pôr', b: 'posto' }, { a: 'crer', b: 'crido' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros son irregulares; {crido} sigue la regla de {-er}.') },
  ],
};
