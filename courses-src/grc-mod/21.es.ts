import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Los casos: de quién y a quién se llama'),
  subtitle: T('του κόσμου, της ζωής, Κύριε!'),
  section: T('Los casos'),
  bibleRef: ['JHN.8.12'],
  body: C(`El griego de hoy tiene cuatro casos. Ya vimos dos: el nominativo, de quien actúa, y el acusativo, del objeto y de las preposiciones. Faltan dos.

## El genitivo: de quién

El artículo es {του}, {της}, {του} en singular y {των} en plural. El masculino en {-ος} y el neutro en {-ο} hacen {-ου}: {του κόσμου} «del mundo», {του βιβλίου} «del libro». El femenino gana {-ς}: {της ζωής} «de la vida», {της εκκλησίας}. Los masculinos en {-ας} y {-ης} pierden la {-ς}: {του πατέρα}, {του μαθητή}. El neutro en {-ί} hace {-ιού}: {του παιδιού}.

En plural el final es {-ων}: {των μαθητών} «de los discípulos», {των παιδιών}.

## El acento se mueve

En muchos nombres con acento en la antepenúltima sílaba avanza: {ο άνθρωπος}, {του ανθρώπου}, {των ανθρώπων}.

## El vocativo: llamar

{-ος} por lo general pasa a {-ε}: {Κύριε!} «¡Señor!», {Πέτρε!}, {φίλε!}. Los otros masculinos solo pierden la {-ς}: {Πατέρα!}. Femeninos y neutros no cambian: {Μαρία!}

## A quién se da

«A alguien» se dice con {σε} y acusativo: {Δίνω το ψωμί στον Πέτρο} «doy el pan a Pedro».`),
  vocab: [
    V('φωνή', 'φωνή', 'voz'),
    V('βασιλεία', 'βασιλεία', 'reino'),
    V('πόδι', 'πόδι', 'pie'),
    V('λόγια', 'λόγος', 'palabras'),
    V('αρνί', 'αρνί', 'cordero'),
    V('Χριστός', 'Χριστός', 'Cristo'),
    V('μέλλον', 'μέλλον', 'futuro'),
    V('δόξα', 'δόξα', 'gloria'),
    V('εντάξει', 'εντάξει', 'está bien'),
    V('Κύριε', 'κύριος', '¡Señor!, al llamar'),
  ],
  rules: [
    { n: '1', text: T('Genitivo singular: {-ου} para el masculino en {-ος} y el neutro en {-ο}; una {-ς} más en el femenino; sin {-ς} para {-ας} y {-ης}.') },
    { n: '2', text: T('Genitivo plural: {των} + {-ων}.') },
    { n: '3', text: T('Para llamar: {-ος} por lo general pasa a {-ε}, {Κύριε!}.') },
  ],
  notes: [
    { label: T('Lo que quedó del dativo'), text: T('El dativo antiguo vive en expresiones hechas: {εντάξει} «está bien», literalmente «en orden», y {δόξα τω Θεώ} «gloria a Dios, gracias a Dios».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ φῶς τοῦ κόσμου', translit: 'eghó imi to fos tu kózmu', gloss: T('Griego antiguo: Yo soy la luz del mundo.') },
    { text: 'Εγώ είμαι το φως του κόσμου.', translit: 'eghó íme to fos tu kózmu', gloss: T('Griego de hoy, con el mismo genitivo: Yo soy la luz del mundo.') },
    { text: 'Κύριε, ακούμε τη φωνή σου.', translit: 'kírie, akúme ti foní su', gloss: T('Señor, oímos tu voz.') },
  ],
  tables: [
    { caption: T('Los cuatro casos en singular'), head: [T('Caso'), 'φίλος', 'πατέρας', 'ζωή', 'παιδί'], rows: [[T('nominativo'), 'ο φίλος', 'ο πατέρας', 'η ζωή', 'το παιδί'], [T('genitivo'), 'του φίλου', 'του πατέρα', 'της ζωής', 'του παιδιού'], [T('acusativo'), 'τον φίλο', 'τον πατέρα', 'τη ζωή', 'το παιδί'], [T('vocativo'), 'φίλε', 'πατέρα', 'ζωή', 'παιδί']] },
  ],
  exercise: { kind: 'choose', prompt: T('«El libro del discípulo» es:'), options: [T('το βιβλίο του μαθητή'), T('το βιβλίο ο μαθητής'), T('το βιβλίο τον μαθητή')], answer: 0, explanation: T('El dueño va en genitivo: {του}, y el nombre en {-ης} pierde la {-ς}.') },
  exercises: [
    { kind: 'fill', prompt: T('Genitivo de {η αγάπη}: «ο Θεός της ___» («el Dios del amor»).'), answer: 'αγάπης', hint: T('El femenino gana una letra.'), explanation: T('Femenino en genitivo: {της} y {-ς} al final.') },
    { kind: 'choose', prompt: T('Para llamar a {ο Παύλος}, se dice:'), options: [T('Παύλε!'), T('Παύλος!'), T('Παύλου!')], answer: 0, explanation: T('En vocativo {-ος} pasa a {-ε}, y el artículo desaparece.') },
    { kind: 'match', prompt: T('Une el nominativo con el genitivo.'), pairs: [{ a: 'ο κόσμος', b: 'του κόσμου' }, { a: 'η εκκλησία', b: 'της εκκλησίας' }, { a: 'το παιδί', b: 'του παιδιού' }, { a: 'οι άνθρωποι', b: 'των ανθρώπων' }], answer: [0, 1, 2, 3], explanation: T('El artículo ya dice el género y el número: {του}, {της} o {των}.') },
  ],
};
