import { C, T, V } from '../shared.mts';

export default {
  id: 18,
  title: T('Los pronombres'),
  subtitle: T('I, me, my, mine, myself'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.13.34', 'MAT.22.39', 'JHN.10.27'],
  body: C(`El pronombre cambia de forma según su papel en la frase.

## Sujeto y objeto

{I}, {he}, {she}, {we}, {they} hacen la acción. {me}, {him}, {her}, {us}, {them} reciben la acción o van después de preposición: {he loves them} «él los ama», {with me} «conmigo». {you} e {it} sirven para los dos papeles.

## El posesivo mira al dueño

{his} es «de él», {her} es «de ella», {its} es de cosa o animal. La palabra que sigue no cuenta: {her son} «el hijo de ella», {his mother} «la madre de él». Los posesivos no tienen plural: {my book}, {my books}.

Solo, sin nombre después, se usa {mine}, {yours}, {his}, {hers}, {ours}, {theirs}: {this is mine} «esto es mío».

## Reflexivos

{myself}, {yourself}, {himself}, {herself}, {itself} en singular; {ourselves}, {yourselves}, {themselves} en plural. Dicen que la acción vuelve al sujeto: {he denied himself} «él se negó a sí mismo». Entre varias personas se usa {one another} o {each other}: {love one another} «amaos unos a otros».

## Demostrativos

Cerca: {this} «este», {these} «estos». Lejos: {that} «aquel», {those} «aquellos».`),
  vocab: [
    V('me', 'I', 'me, mí'),
    V('him', 'he', 'lo, le, él'),
    V('them', 'they', 'los, les, ellos'),
    V('his', 'his', 'de él, su'),
    V('her', 'her', 'de ella, su; la, ella'),
    V('mine', 'mine', 'mío, mía'),
    V('himself', 'himself', 'a sí mismo'),
    V('these', 'this', 'estos, estas'),
    V('those', 'that', 'aquellos, aquellas'),
    V('neighbour', 'neighbour', 'prójimo, vecino'),
    V('deny', 'deny', 'negar'),
  ],
  rules: [
    { n: '1', text: T('Antes del verbo, {I, he, she, we, they}; después, {me, him, her, us, them}.') },
    { n: '2', text: T('{his} y {her} concuerdan con el dueño, no con la cosa.') },
    { n: '3', text: T('Reflexivos: {-self} en singular, {-selves} en plural.') },
  ],
  notes: [
    { label: T('its e it\'s'), text: T('{its} es posesivo: {the tree and its fruit} «el árbol y su fruto». {it\'s} es {it is} o {it has}: {it\'s good}.') },
  ],
  examples: [
    { text: 'That ye love one another; as I have loved you', gloss: T('Que os améis unos a otros, como yo os he amado.') },
    { text: 'Thou shalt love thy neighbour as thyself', gloss: T('Amarás a tu prójimo como a ti mismo.') },
    { text: 'and I know them, and they follow me', gloss: T('Y yo las conozco, y me siguen.') },
    { text: 'This book is mine; those books are hers.', gloss: T('Este libro es mío; aquellos libros son de ella.') },
  ],
  tables: [
    { caption: T('Las cinco formas'), head: [T('Sujeto'), T('Objeto'), T('Ante nombre'), T('Solo'), T('Reflexivo')], rows: [['I', 'me', 'my', 'mine', 'myself'], ['you', 'you', 'your', 'yours', 'yourself, yourselves'], ['he', 'him', 'his', 'his', 'himself'], ['she', 'her', 'her', 'hers', 'herself'], ['it', 'it', 'its', T('(raro)'), 'itself'], ['we', 'us', 'our', 'ours', 'ourselves'], ['they', 'them', 'their', 'theirs', 'themselves']] },
  ],
  exercise: { kind: 'choose', prompt: T('«María y el hijo de ella»:'), options: [T('Mary and her son'), T('Mary and his son'), T('Mary and hers son')], answer: 0, explanation: T('La dueña es {Mary}, por eso {her}. {hers} va solo, sin nombre después.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la forma de {they}: «He taught ___» («Él les enseñó»).'), answer: 'them', hint: T('Va después del verbo y recibe la acción.'), explanation: T('Como objeto del verbo, {they} cambia de forma: {them}.') },
    { kind: 'choose', prompt: T('¿Qué frase dice que el libro me pertenece?'), options: [T('The book is mine.'), T('The book is my.'), T('The book is me.')], answer: 0, explanation: T('Sin nombre después, el posesivo es {mine}; {my} pide un nombre.') },
    { kind: 'match', prompt: T('Une el sujeto con el reflexivo.'), pairs: [{ a: 'he', b: 'himself' }, { a: 'she', b: 'herself' }, { a: 'we', b: 'ourselves' }, { a: 'they', b: 'themselves' }], answer: [0, 1, 2, 3], explanation: T('En plural, {-self} pasa a {-selves}.') },
  ],
};
