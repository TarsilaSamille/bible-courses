import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('La lengua de la Biblia Sinodal'),
  subtitle: T('Отче, плотию, ибо, глас'),
  section: T('La frase y la traducción'),
  bibleRef: ['JHN.1.14', 'MAT.6.9', 'MAT.3.17'],
  body: C(`La traducción Sinodal, publicada completa en 1876, es la Biblia rusa más conocida. Su lengua guarda formas del eslavo eclesiástico, la antigua lengua de la iglesia.

## Un caso más

Para llamar a alguien usa a veces el vocativo, que el ruso común perdió: {Отче} «¡Padre!», {Господи} «¡Señor!», {Боже} «¡Dios!». {Господи} y {Боже} siguen vivos en la oración y en exclamaciones.

## Finales largos

El instrumental femenino puede tener {-ою}, {-ею} o {-ию}: {водою}, {душею}, {плотию}. Hoy se escribe {водой}, {душой}, {плотью}.

## Palabras solemnes

{ибо} es «porque», {дабы} es «para que», {сей} es «este», {ныне} es «ahora, hoy». Algunas palabras tienen una forma más corta que la común: {глас} por {голос} «voz», {чрез} por {через}, {пред} por {перед}.

## Traducciones de hoy

Las traducciones modernas cambian esas formas por las actuales y a veces explican el sentido. Donde la Sinodal dice {Слово стало плотию} «la Palabra se hizo carne», una traducción reciente dice que Aquel que es la Palabra {стал человеком} «se hizo hombre».`),
  vocab: [
    V('ибо', 'ибо', 'porque (solemne)'),
    V('дабы', 'дабы', 'para que (solemne)'),
    V('сей', 'сей', 'este (antiguo)'),
    V('глас', 'глас', 'voz (solemne)'),
    V('голос', 'голос', 'voz'),
    V('плоть', 'плоть', 'carne'),
    V('стать', 'стать', 'hacerse, llegar a ser'),
    V('потому что', 'потому что', 'porque'),
    V('чрез', 'чрез', 'a través de (solemne)'),
    V('возлюбленный', 'возлюбленный', 'amado'),
  ],
  rules: [
    { n: '1', text: T('Vocativo antiguo: {Отче}, {Господи}, {Боже}.') },
    { n: '2', text: T('{-ою}, {-ею}, {-ию} en el instrumental femenino equivalen a {-ой}, {-ей}, {-ью}.') },
    { n: '3', text: T('{ибо} es {потому что}; {дабы} es {чтобы}; {сей} es {этот}.') },
  ],
  notes: [
    { label: T('{стать} y {быть}'), text: T('En la Sinodal, Juan 1:1 dice {было} «era», y Juan 1:14 dice {стало} «se hizo». El cambio de verbo marca el paso de un estado a un acontecimiento.') },
  ],
  examples: [
    { text: 'И Слово стало плотию', translit: 'I Slovo stalo plotiyu', gloss: T('Y la Palabra se hizo carne.') },
    { text: 'Отче наш, сущий на небесах!', translit: 'Otche nash, sushchiy na nebesakh!', gloss: T('¡Padre nuestro, que estás en los cielos!') },
    { text: 'Отец наш на Небесах!', translit: 'Otets nash na Nebesakh!', gloss: T('¡Padre nuestro en los cielos! (traducción moderna)') },
    { text: 'Сей есть Сын Мой возлюбленный', translit: 'Sey yest’ Sɨn Moy vozlyublennɨy', gloss: T('Este es mi Hijo amado.') },
  ],
  tables: [
    { caption: T('De la Sinodal al ruso de hoy'), head: [T('Sinodal'), T('Hoy'), T('Sentido')], rows: [['ибо', 'потому что', T('porque')], ['дабы', 'чтобы', T('para que')], ['сей', 'этот', T('este')], ['глас', 'голос', T('voz')], ['чрез', 'через', T('a través de')], ['пред', 'перед', T('delante de')], ['плотию', 'плотью', T('carne (instrumental)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En el ruso de hoy, {ибо} se dice de modo común:'), options: [T('чтобы'), T('потому что'), T('через')], answer: 1, explanation: T('{ибо} da la razón, como {потому что}. {чтобы} da la finalidad.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe el vocativo solemne de {отец}: ___'), answer: 'отче', hint: T('Es la primera palabra del Padrenuestro.'), explanation: T('El vocativo cambia {ц} por {ч} y termina en {-е}.') },
    { kind: 'choose', prompt: T('{плотию} es:'), options: [T('acusativo, forma antigua'), T('instrumental, forma antigua'), T('vocativo')], answer: 1, explanation: T('{стать} «hacerse» pide el instrumental; hoy se dice {плотью}.') },
    { kind: 'match', prompt: T('Une la palabra solemne con la común.'), pairs: [{ a: 'глас', b: 'голос' }, { a: 'дабы', b: 'чтобы' }, { a: 'сей', b: 'этот' }, { a: 'пред', b: 'перед' }], answer: [0, 1, 2, 3], explanation: T('Muchas formas cortas vienen del eslavo eclesiástico; las comunes son las rusas.') },
  ],
};
