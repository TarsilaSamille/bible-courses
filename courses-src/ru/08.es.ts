import { C, T, V } from '../shared.mts';

export default {
  id: 8,
  title: T('Los seis casos'),
  subtitle: T('кто? кого? кому? кем? о ком?'),
  section: T('Los casos'),
  bibleRef: ['JHN.14.2', 'MAT.4.4', 'MAT.4.10'],
  body: C(`En español, el orden de las palabras y las preposiciones muestran quién hace qué. En ruso lo muestra el final del nombre. Estas formas se llaman casos, y hay seis. A veces dos casos tienen el mismo final.

## Lo que dice cada uno

El nominativo es el sujeto: {закон свят} (zakon svyat) «la ley es santa». Es la forma del diccionario.

El genitivo es «de»: {слово отца} (slovo ottsa) «la palabra del padre».

El dativo es «a, para» alguien: {слово отцу} (slovo ottsu) «una palabra al padre».

El acusativo es el objeto directo, lo que recibe la acción: {я знаю правду} (ya znayu pravdu) «conozco la verdad».

El instrumental es «con, por medio de»: {словом} (slovom) «con la palabra».

El prepositivo solo aparece tras una preposición, como {в} (v) «en» y {о} (o) «sobre»: {в слове} (v slove) «en la palabra».

## Las preguntas

Los rusos recuerdan los casos con preguntas. {Кто? Что?} (Kto? Chto?) pide el nominativo; {кого? чего?} (kogo? chego?) el genitivo; {кому? чему?} (komu? chemu?) el dativo; {кого? что?} (kogo? chto?) el acusativo; {кем? чем?} (kem? chem?) el instrumental; {о ком? о чём?} (o kom? o chyom?) el prepositivo.`),
  vocab: [
    V('кто', 'кто', 'quién'),
    V('правда', 'правда', 'verdad, justicia'),
    V('знать', 'знать', 'saber, conocer'),
    V('в', 'в', 'en'),
    V('о', 'о', 'sobre, acerca de'),
    V('обитель', 'обитель', 'morada'),
    V('много', 'много', 'mucho, muchos'),
    V('один', 'один', 'uno; solo'),
    V('жить', 'жить', 'vivir'),
    V('Господь', 'Господь', 'Señor'),
  ],
  rules: [
    { n: '1', text: T('El final del nombre muestra su función en la frase.') },
    { n: '2', text: T('El prepositivo aparece solo tras una preposición.') },
    { n: '3', text: T('Femenino en {-а}: el acusativo es {-у}, el instrumental es {-ой}.') },
  ],
  notes: [
    { label: T('El instrumental femenino antiguo'), text: T('La Biblia Sinodal usa también la forma más larga {-ою}: {водою} (vodoyu) en lugar de {водой} (vodoy) «con agua». El sentido es el mismo.') },
  ],
  examples: [
    { text: 'В доме Отца Моего обителей много', translit: 'V dome Ottsa Moyego obiteley mnogo', gloss: T('En la casa de mi Padre hay muchas moradas.') },
    { text: 'не хлебом одним будет жить человек', translit: 'ne khlebom odnim budet zhit’ chelovek', gloss: T('No solo de pan vivirá el hombre.') },
    { text: 'Господу Богу твоему поклоняйся', translit: 'Gospodu Bogu tvoyemu poklonyaysya', gloss: T('Adora al Señor tu Dios.') },
  ],
  tables: [
    { caption: T('Los seis casos en singular'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo'), 'закон', 'вода', 'слово'], [T('genitivo'), 'закона', 'воды', 'слова'], [T('dativo'), 'закону', 'воде', 'слову'], [T('acusativo'), 'закон', 'воду', 'слово'], ['instrumental', 'законом', 'водой', 'словом'], [T('prepositivo'), 'законе', 'воде', 'слове']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {дом отца} «la casa del padre», {отца} está en:'), options: [T('dativo'), T('instrumental'), T('genitivo')], answer: 2, explanation: T('El genitivo dice de quién es la cosa: «del padre».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {слово} en prepositivo: «в ___» («en la palabra»).'), answer: 'слове', hint: T('Cambia solo la última vocal.'), explanation: T('En prepositivo, {закон}, {вода} y {слово} terminan en {-е}.') },
    { kind: 'choose', prompt: T('Completa con el objeto directo: «Я знаю ___» («conozco la verdad»).'), options: [T('правда'), T('правдой'), T('правду')], answer: 2, explanation: T('El objeto directo va en acusativo, y el femenino en {-а} pasa a {-у}.') },
    { kind: 'match', prompt: T('Une el caso con su pregunta.'), pairs: [{ a: T('genitivo'), b: 'чего?' }, { a: T('dativo'), b: 'чему?' }, { a: 'instrumental', b: 'чем?' }, { a: T('prepositivo'), b: 'о чём?' }], answer: [0, 1, 2, 3], explanation: T('Son las preguntas de {что} «qué» en cuatro casos.') },
  ],
};
