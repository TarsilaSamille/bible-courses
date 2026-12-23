import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('El adjetivo y sus grados'),
  subtitle: T('mais forte, tão forte quanto, o melhor, muito bom'),
  section: T('El adjetivo y el adverbio'),
  bibleRef: ['MRK.1.7', 'MAT.12.6', '1CO.13.13', 'GEN.1.31'],
  body: C(`El adjetivo dice cómo es algo y concuerda con el nombre: {roupa nova} «ropa nueva», {céus novos} «cielos nuevos». En general va después del nombre; antes, suena más solemne: {verdes pastos}.

## Comparar

Más: {mais forte do que eu} «más fuerte que yo». Menos: {menos forte do que ele}. Igual: {tão forte quanto ele} o {tão forte como ele} «tan fuerte como él». En {do que}, el {do} puede faltar: {mais forte que eu}.

## Los cuatro irregulares

{bom} hace {melhor} «mejor»; {mau} y {ruim} hacen {pior} «peor»; {grande} hace {maior} «mayor, más grande»; {pequeno} hace {menor} «menor, más pequeño». Son iguales en masculino y femenino: {o maior templo}, {a maior casa}. La norma evita {mais bom} y {mais grande} en la comparación simple, aunque en español «más grande» sea correcto.

## El primero de un grupo

Con artículo: {o filho mais novo} «el hijo menor», {o maior destes} «el mayor de estos», {a melhor roupa} «la mejor ropa». El grupo va con {de}.

## Muy alto grado

{muito bom} «muy bueno», o el final {-íssimo}: {alto}, {altíssimo}; {santo}, {santíssimo}. {o Altíssimo} es un título de Dios. {ótimo} es «muy bueno», y {péssimo} es «muy malo».`),
  vocab: [
    V('forte', 'forte', 'fuerte'),
    V('grande', 'grande', 'grande'),
    V('pequeno', 'pequeno', 'pequeño'),
    V('melhor', 'melhor', 'mejor'),
    V('pior', 'pior', 'peor'),
    V('maior', 'maior', 'mayor'),
    V('menor', 'menor', 'menor'),
    V('novo', 'novo', 'nuevo, joven'),
    V('templo', 'templo', 'templo'),
    V('roupa', 'roupa', 'ropa'),
  ],
  rules: [
    { n: '1', text: T('{mais} o {menos} + adjetivo + {do que}.') },
    { n: '2', text: T('{tão} + adjetivo + {quanto} o {como}.') },
    { n: '3', text: T('Artículo + {mais} + adjetivo + {de}: el primero del grupo.') },
  ],
  notes: [
    { label: T('El lugar cambia el sentido'), text: T('{um homem pobre} no tiene dinero; {um pobre homem} da pena. {um grande homem} es notable; {um homem grande} es alto y corpulento.') },
  ],
  examples: [
    { text: 'aquele que é mais forte do que eu', gloss: T('Aquel que es más fuerte que yo.') },
    { text: 'está aqui quem é maior do que o templo', gloss: T('Aquí está quien es mayor que el templo.') },
    { text: 'mas o maior destes é o amor', gloss: T('Pero el mayor de estos es el amor.') },
    { text: 'eis que era muito bom', gloss: T('He aquí que era muy bueno.') },
  ],
  tables: [
    { caption: T('Los irregulares'), head: [T('Adjetivo'), T('Comparación'), T('En el grupo'), T('Grado muy alto')], rows: [['bom', 'melhor', 'o melhor', 'ótimo'], ['mau, ruim', 'pior', 'o pior', 'péssimo'], ['grande', 'maior', 'o maior', 'enorme'], ['pequeno', 'menor', 'o menor', 'mínimo']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase sigue la norma?'), options: [T('Esta casa é mais maior do que aquela.'), T('Esta casa é maior do que aquela.'), T('Esta casa é maiora do que aquela.')], answer: 1, explanation: T('{maior} ya contiene «más» y no cambia en femenino.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la comparación de {bom}: «O vinho novo é ___ do que o velho».'), answer: 'melhor', hint: T('Es irregular, sin {mais}.'), explanation: T('{bom} hace {melhor}, igual en los dos géneros.') },
    { kind: 'choose', prompt: T('{o filho mais novo} quiere decir que:'), options: [T('los hijos tienen la misma edad'), T('ningún otro hijo de la casa es más joven'), T('el hijo es muy viejo')], answer: 1, explanation: T('El artículo con {mais} pone a alguien en primer lugar en el grupo.') },
    { kind: 'match', prompt: T('Une la frase con el grado.'), pairs: [{ a: 'tão santo quanto ele', b: T('igual') }, { a: 'menos santo do que ele', b: T('menos') }, { a: 'o mais santo de todos', b: T('el primero del grupo') }, { a: 'santíssimo', b: T('grado muy alto, sin comparar') }], answer: [0, 1, 2, 3], explanation: T('Las palabras alrededor del adjetivo muestran el grado.') },
  ],
};
