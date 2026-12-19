import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  section: T('Lectura'),
  title: T('Lectura: Filipenses 2'),
  subtitle: T('el himno de Cristo: verbos que bajan y suben'),
  body: C(`## Un himno en prosa

{Filipenses 2:6-11} es uno de los pasajes más conocidos del Nuevo Testamento: Cristo, que estaba en forma de Dios, baja hasta la muerte en la cruz, y Dios lo exalta por encima de todo nombre. La TB traduce el pasaje en prosa corrida, pero el movimiento del himno sigue ahí, y quienes lo llevan son los verbos.

Lea el pasaje en su Biblia en tres pasadas. Primera: subraye los verbos con {meN-} y {-kan}. Segunda: marque las palabras de enlace ({yang}, {walaupun}, {melainkan}, {sebagai}, {supaya}). Tercera: busque el {-Nya} con mayúscula.

## Cuatro verbos con meN-…-kan

El sufijo {-kan} sobre una raíz de adjetivo o de sustantivo quiere decir «hacer que quede así». El himno usa cuatro verbos de este tipo, y dibujan la bajada y la subida:

- {mengosongkan} viene de {kosong} «vacío»: «vaciar». En {mengosongkan diri-Nya sendiri}, Cristo se vacía a sí mismo (v. 7).
- {merendahkan} viene de {rendah} «bajo»: «bajar, humillar». En {merendahkan diri-Nya}, se humilla (v. 8).
- {meninggikan} viene de {tinggi} «alto»: «elevar, exaltar». En {Allah sangat meninggikan Dia}, Dios lo exalta en gran manera (v. 9).
- {mengaruniakan} viene de {karunia} «don, gracia»: «conceder». Dios le concede {nama di atas segala nama} (v. 9).

Fíjese en que el prefijo cambia según la primera letra de la raíz: {meng-} ante vocal y ante k (que cae: {kosong} → {mengosongkan}), {me-} ante r ({merendahkan}), {men-} ante t (que cae: {tinggi} → {meninggikan}). Es la misma regla de la lección 2.

## El -Nya con mayúscula

{-Nya} es el pronombre «él, de él» pegado a la palabra. La TB lo escribe con mayúscula cuando se refiere a Dios o a Cristo: {diri-Nya}, {kepada-Nya}. Es solo una convención de respeto; la gramática es la misma del {-nya} minúsculo.

{diri-Nya sendiri} es el reflexivo: {diri} «el propio ser» + {-Nya} «de él» + {sendiri} «mismo». Cuando la acción recae sobre quien la hace, el indonesio usa {diri}.

## Las palabras de enlace

El pasaje es una frase larga cosida con pocas palabras:

- {yang} abre el v. 6 y retoma «Cristo Jesús» del v. 5: «el cual».
- {walaupun} «aunque»: {walaupun dalam rupa Allah}.
- {melainkan} «sino», después de una negación: no se aferró, {melainkan} se vació.
- {sebagai} «como, en condición de», siempre ante un sustantivo: {dalam keadaan sebagai manusia}.
- {sampai} «hasta»: {taat sampai mati}.
- {itulah sebabnya} «por eso» (v. 9): {itu} + {-lah} de énfasis + {sebab} «causa» + {-nya}.
- {supaya} «para que» (v. 10).

## telah y el tiempo

El indonesio no marca tiempo en el verbo. {telah} es la versión escrita y formal de {sudah}: dice que la acción está terminada. En {telah mengosongkan}, la TB marca el vaciamiento como hecho cumplido. El español elige el pretérito por el contexto; el indonesio solo necesita {telah}.`),
  vocab: [
    V('mengosongkan', 'kosong', 'vaciar'),
    V('merendahkan', 'rendah', 'humillar, bajar'),
    V('meninggikan', 'tinggi', 'exaltar, elevar'),
    V('mengaruniakan', 'karunia', 'conceder'),
    V('diri', 'diri', 'sí mismo, el propio ser'),
    V('sendiri', 'sendiri', 'mismo, propio'),
    V('rupa', 'rupa', 'forma, apariencia'),
    V('hamba', 'hamba', 'siervo'),
    V('walaupun', 'walaupun', 'aunque'),
    V('melainkan', 'melainkan', 'sino (después de negación)'),
    V('sebagai', 'sebagai', 'como, en condición de'),
    V('taat', 'taat', 'obediente'),
    V('sampai', 'sampai', 'hasta'),
    V('salib', 'salib', 'cruz'),
    V('segala', 'segala', 'todo, todos'),
    V('supaya', 'supaya', 'para que'),
    V('telah', 'telah', 'ya (acción terminada, formal)'),
    V('Tuhan', 'Tuhan', 'Señor'),
  ],
  rules: [
    {
      n: '1',
      text: T('{meN-} + raíz de adjetivo o sustantivo + {-kan} = «hacer que quede así»: {kosong} → {mengosongkan}, {tinggi} → {meninggikan}.'),
    },
    {
      n: '2',
      text: T('El prefijo se ajusta a la primera letra de la raíz: k y t caen ({mengosongkan}, {meninggikan}); ante r queda {me-} ({merendahkan}).'),
    },
    {
      n: '3',
      text: T('{-Nya} con mayúscula se refiere a Dios o a Cristo; {diri-Nya sendiri} = «a sí mismo».'),
    },
    {
      n: '4',
      text: T('{sebagai} va siempre antes de un sustantivo: «como, en condición de».'),
    },
    {
      n: '5',
      text: T('{telah} es la forma escrita de {sudah}: marca acción terminada, no tiempo pasado.'),
    },
  ],
  notes: [
    {
      label: T('Ediciones de la TB'),
      text: T('La redacción de la TB puede variar un poco entre ediciones. Si su copia trae otra palabra en un punto aislado, los verbos y los enlaces estudiados aquí siguen siendo los mismos.'),
    },
    {
      label: T('Cuidado'),
      text: T('{meninggikan} no es «ponerse alto»; es «hacer alto» a alguien o algo. Quien está alto es sujeto de {tinggi}, sin afijo.'),
    },
  ],
  examples: [
    { text: 'Ia mengosongkan diri-Nya sendiri.', gloss: T('Él se vació a sí mismo.') },
    { text: 'Ia merendahkan diri-Nya.', gloss: T('Él se humilló.') },
    { text: 'Allah meninggikan Dia.', gloss: T('Dios lo exaltó.') },
    { text: 'Gelas itu kosong.', gloss: T('El vaso está vacío.') },
    { text: 'Saya mengosongkan gelas itu.', gloss: T('Vacié el vaso.') },
    { text: 'Dia datang sebagai hamba.', gloss: T('Vino como siervo.') },
    { text: 'Walaupun hujan, mereka pergi.', gloss: T('Aunque llovía, se fueron.') },
    { text: 'Ia taat sampai mati.', gloss: T('Fue obediente hasta la muerte.') },
    { text: 'Surat itu telah ditulis.', gloss: T('La carta ya fue escrita.') },
    { text: 'Yesus Kristus adalah Tuhan.', gloss: T('Jesucristo es Señor.') },
  ],
  tables: [
    {
      caption: T('Raíz y verbo con meN-…-kan'),
      head: [T('Raíz'), T('Sentido'), T('Verbo'), T('Sentido del verbo')],
      rows: [
        ['kosong', T('vacío'), 'mengosongkan', T('vaciar')],
        ['rendah', T('bajo'), 'merendahkan', T('humillar, bajar')],
        ['tinggi', T('alto'), 'meninggikan', T('exaltar, elevar')],
        ['karunia', T('don, gracia'), 'mengaruniakan', T('conceder')],
      ],
    },
    {
      caption: T('Palabras de enlace del pasaje'),
      head: [T('Palabra'), T('Sentido'), T('Dónde')],
      rows: [
        ['yang', T('el cual, que'), T('v. 6')],
        ['walaupun', T('aunque'), T('v. 6')],
        ['melainkan', T('sino'), T('v. 7')],
        ['sebagai', T('como, en condición de'), T('v. 6 y 8')],
        ['itulah sebabnya', T('por eso'), T('v. 9')],
        ['supaya', T('para que'), T('v. 10')],
      ],
    },
  ],
  exercise: {
    kind: 'choose',
    prompt: T('En {mengosongkan diri-Nya sendiri}, ¿de qué raíz viene el verbo?'),
    options: [T('kosong «vacío»'), T('sendiri «mismo»'), T('diri «sí mismo»'), T('tinggi «alto»')],
    answer: 0,
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Complete: «Dios lo exaltó» = Allah ___ Dia.'),
      answer: 'meninggikan',
      hint: T('meN- + tinggi + -kan, con la t que cae.'),
    },
    {
      kind: 'choose',
      prompt: T('¿Qué palabra va siempre antes de un sustantivo y quiere decir «como, en condición de»?'),
      options: [T('sebagai'), T('walaupun'), T('telah'), T('supaya')],
      answer: 0,
    },
    {
      kind: 'match',
      prompt: T('Una el verbo con su sentido'),
      pairs: [
        { a: T('{mengosongkan}'), b: T('vaciar') },
        { a: T('{merendahkan}'), b: T('humillar') },
        { a: T('{meninggikan}'), b: T('exaltar') },
        { a: T('{mengaruniakan}'), b: T('conceder') },
      ],
      answer: [0, 1, 2, 3],
    },
  ],
};
