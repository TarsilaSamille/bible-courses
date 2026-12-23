import { C, T, V } from '../shared.mts';

export default {
  id: 3,
  title: T('Nombres en -η y -α: la primera declinación'),
  subtitle: T('φωνή, ἡμέρα, δόξα'),
  section: T('El nombre y el artículo'),
  bibleRef: ['JHN.14.6', '1JN.4.8', 'JHN.8.32'],
  body: C(`Una declinación es un grupo de nombres que cambian de caso con las mismas terminaciones. La primera reúne sobre todo femeninos.

## Tres modelos

Lo que cambia es la vocal en singular. {φωνή} (phōnē) «voz» mantiene la {η} hasta el final: {φωνῆς}, {φωνῇ}, {φωνήν}. {ἡμέρα} (hēmera) «día» mantiene la {α}, porque va después de {ε}, {ι} o {ρ}: {ἡμέρας}, {ἡμέρᾳ}, {ἡμέραν}. {δόξα} (doxa) «gloria» mezcla: {δόξα}, {δόξης}, {δόξῃ}, {δόξαν}.

## Un solo plural

Los tres modelos tienen {-αι}, {-ῶν}, {-αις}, {-ας}. El genitivo plural lleva circunflejo al final: {ἡμερῶν} (hēmerōn) «de los días».

## Una forma, dos casos

{ἡμέρας} puede ser «del día» o «días» como objeto. El artículo decide: {τῆς ἡμέρας} (tēs hēmeras) «del día», {τὰς ἡμέρας} (tas hēmeras) «los días».

## Masculinos en {-ης}

Algunos nombres de persona son masculinos: {ὁ προφήτης} (ho prophētēs) «el profeta», {ὁ μαθητής} (ho mathētēs) «el discípulo». Su genitivo singular es en {-ου}: {τοῦ προφήτου}.`),
  vocab: [
    V('φωνή', 'φωνή', 'voz, sonido'),
    V('ἡμέρα', 'ἡμέρα', 'día'),
    V('δόξα', 'δόξα', 'gloria'),
    V('ἀλήθεια', 'ἀλήθεια', 'verdad'),
    V('ἀγάπη', 'ἀγάπη', 'amor'),
    V('γῆ', 'γῆ', 'tierra'),
    V('καρδία', 'καρδία', 'corazón'),
    V('ὥρα', 'ὥρα', 'hora'),
    V('βασιλεία', 'βασιλεία', 'reino, reinado'),
    V('προφήτης', 'προφήτης', 'profeta'),
    V('μαθητής', 'μαθητής', 'discípulo'),
  ],
  rules: [
    { n: '1', text: T('Tras {ε}, {ι} o {ρ}, el singular mantiene la {α}: {ἡμέρα}, {ἡμέρας}.') },
    { n: '2', text: T('Tipo {δόξα}: {η} en genitivo y dativo, {α} en nominativo y acusativo.') },
    { n: '3', text: T('Plural común a todos: {-αι}, {-ῶν}, {-αις}, {-ας}.') },
  ],
  notes: [
    { label: T('Artículo con ideas'), text: T('El griego suele decir {ἡ ἀλήθεια} y {ἡ ἀγάπη}, con artículo, como el español «la verdad» y «el amor».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή', translit: 'egō eimi hē hodos kai hē alētheia kai hē zōē', gloss: T('Yo soy el camino, la verdad y la vida.') },
    { text: 'ὁ θεὸς ἀγάπη ἐστίν', translit: 'ho theos agapē estin', gloss: T('Dios es amor.') },
    { text: 'καὶ γνώσεσθε τὴν ἀλήθειαν', translit: 'kai gnōsesthe tēn alētheian', gloss: T('Y conoceréis la verdad.') },
  ],
  tables: [
    { caption: T('La primera declinación'), head: [T('Caso'), 'φωνή', 'ἡμέρα', 'δόξα', 'προφήτης'], rows: [[T('nominativo singular'), 'φωνή', 'ἡμέρα', 'δόξα', 'προφήτης'], [T('genitivo singular'), 'φωνῆς', 'ἡμέρας', 'δόξης', 'προφήτου'], [T('dativo singular'), 'φωνῇ', 'ἡμέρᾳ', 'δόξῃ', 'προφήτῃ'], [T('acusativo singular'), 'φωνήν', 'ἡμέραν', 'δόξαν', 'προφήτην'], [T('nominativo plural'), 'φωναί', 'ἡμέραι', 'δόξαι', 'προφῆται'], [T('genitivo plural'), 'φωνῶν', 'ἡμερῶν', 'δοξῶν', 'προφητῶν'], [T('dativo plural'), 'φωναῖς', 'ἡμέραις', 'δόξαις', 'προφήταις'], [T('acusativo plural'), 'φωνάς', 'ἡμέρας', 'δόξας', 'προφήτας']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el genitivo singular de {δόξα}?'), options: [T('δόξης'), T('δόξας'), T('δόξῃ')], answer: 0, explanation: T('Tras {ξ}, el genitivo y el dativo tienen {η}. {δόξας} es acusativo plural y {δόξῃ} es dativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {φωνή} en acusativo: «τὴν ___».'), answer: 'φωνήν', hint: T('El acusativo singular añade una letra.'), explanation: T('El acusativo singular de la primera declinación termina en {ν}.') },
    { kind: 'choose', prompt: T('¿Qué quiere decir {τῆς ἡμέρας}?'), options: [T('del día'), T('los días'), T('al día')], answer: 0, explanation: T('{τῆς} es genitivo singular. «Los días» como objeto sería {τὰς ἡμέρας}.') },
    { kind: 'match', prompt: T('Une la forma con el caso.'), pairs: [{ a: 'φωνή', b: T('nominativo singular') }, { a: 'φωνῆς', b: T('genitivo singular') }, { a: 'φωνῇ', b: T('dativo singular') }, { a: 'φωνάς', b: T('acusativo plural') }], answer: [0, 1, 2, 3], explanation: T('La iota debajo de la {η} marca el dativo; {-ας} con este nombre es acusativo plural.') },
  ],
};
