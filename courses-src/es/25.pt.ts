import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Os possessivos'),
  subtitle: T('mi Padre, Padre nuestro, lo tuyo'),
  section: T('Os pronomes'),
  bibleRef: ['MAT.6.9', 'JHN.20.28', 'JHN.20.17', 'MAT.6.13'],
  body: C(`O possessivo diz a quem algo pertence. O espanhol tem uma série curta, antes do nome, e uma longa, depois dele ou sozinha.

## Antes do nome

{mi}, {tu}, {su}, {nuestro}, {vuestro}, {su}: {mi casa} «minha casa». {mi}, {tu}, {su} só mudam no plural: {mis hijos}. {nuestro} e {vuestro} mudam também no gênero: {nuestra fe}.

## Sem artigo

O português diz «a minha casa»; o espanhol, só {mi casa}. O artigo não entra antes da forma curta.

## Depois do nome

{mío}, {tuyo}, {suyo}, {nuestro}, {vuestro}: {hijo mío} «filho meu», {Padre nuestro} «Pai nosso». Essa ordem dá solenidade ou afeto. Depois de {ser}, também se usa a longa: {tuyo es el reino} «teu é o reino».

## Sozinho

Com artigo, fica no lugar do nome: {el mío} «o meu», {la tuya} «a tua», {los suyos} «os seus».

## De quem é su?

{su casa} pode ser dele, dela, deles, delas ou de {usted}. {suyo} tem a mesma dúvida. Para esclarecer, diz-se {la casa de él}, {la casa de ella}.`),
  vocab: [
    V('mi', 'mi', 'meu, minha'),
    V('tu', 'tu', 'teu, tua'),
    V('su', 'su', 'seu, sua, dele, dela'),
    V('nuestro', 'nuestro', 'nosso'),
    V('vuestro', 'vuestro', 'vosso'),
    V('mío', 'mío', 'meu'),
    V('tuyo', 'tuyo', 'teu'),
    V('suyo', 'suyo', 'seu, dele, dela'),
    V('gloria', 'gloria', 'glória'),
    V('dueño', 'dueño', 'dono'),
  ],
  rules: [
    { n: '1', text: T('Antes do nome, forma curta e sem artigo: {mi casa}.') },
    { n: '2', text: T('Depois do nome, forma longa: {hijo mío}.') },
    { n: '3', text: T('O possessivo concorda com a coisa possuída: {sus hijos}.') },
  ],
  notes: [
    { label: T('Partes do corpo'), text: T('Com o corpo e a roupa, prefere-se o artigo quando o dono está claro: {me lavo las manos} «lavo as mãos».') },
  ],
  examples: [
    { text: '¡Señor mío, y Dios mío!', gloss: T('Senhor meu e Deus meu!') },
    { text: 'Subo a mi Padre y a vuestro Padre', gloss: T('Subo para meu Pai e vosso Pai.') },
    { text: 'porque tuyo es el reino', gloss: T('Porque teu é o reino.') },
  ],
  tables: [
    { caption: T('Os possessivos'), head: [T('Dono'), T('Curto'), T('Longo')], rows: [['yo', 'mi, mis', 'mío, mía, míos, mías'], ['tú', 'tu, tus', 'tuyo, tuya, tuyos, tuyas'], ['él, ella, usted', 'su, sus', 'suyo, suya, suyos, suyas'], ['nosotros', 'nuestro, nuestra, nuestros, nuestras', 'nuestro, nuestra, nuestros, nuestras'], ['vosotros', 'vuestro, vuestra, vuestros, vuestras', 'vuestro, vuestra, vuestros, vuestras'], ['ellos, ustedes', 'su, sus', 'suyo, suya, suyos, suyas']] },
  ],
  exercise: { kind: 'choose', prompt: T('Como se diz «a minha casa»?'), options: [T('la mi casa'), T('mi casa'), T('mía casa')], answer: 1, explanation: T('A forma curta vai antes do nome, sem artigo. {mía} iria depois: {casa mía}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o possessivo de {nosotros}: «___ madre».'), answer: 'nuestra', hint: T('Olhe o gênero de {madre}.'), explanation: T('Este possessivo muda no gênero, e {madre} é feminino.') },
    { kind: 'choose', prompt: T('Qual expressão diz, sem dúvida, que a casa é de uma mulher?'), options: [T('su casa'), T('la casa de ella'), T('la casa suya')], answer: 1, explanation: T('{su} e {suya} servem a vários donos. {casa} é feminino, mas isso nada diz do dono.') },
    { kind: 'match', prompt: T('Ligue a forma curta à longa.'), pairs: [{ a: 'mi hijo', b: 'hijo mío' }, { a: 'tu hijo', b: 'hijo tuyo' }, { a: 'su hijo', b: 'hijo suyo' }, { a: 'nuestro hijo', b: 'hijo nuestro' }], answer: [0, 1, 2, 3], explanation: T('Muda o lugar e, nas três primeiras, também a forma.') },
  ],
};
