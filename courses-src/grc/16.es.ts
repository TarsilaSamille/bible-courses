import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('El perfecto'),
  subtitle: T('πεπίστευκα, γέγραπται, τετέλεσται'),
  section: T('El verbo'),
  bibleRef: ['JHN.11.27', 'JHN.19.30', '2TI.4.7', 'JHN.20.18', 'MAT.4.4'],
  body: C(`El perfecto mira a un estado presente que resulta de algo anterior.

## La forma

La primera consonante se repite con {ε}, y en el activo entra una {κ}: {λύω}, {λέλυκα}; {πιστεύω}, {πεπίστευκα} «he creído y creo». Esa repetición se llama reduplicación. Las consonantes {φ}, {θ}, {χ} se repiten como {π}, {τ}, {κ}: {φανερόω}, {πεφανέρωκα}. El verbo que empieza por vocal la alarga.

## El sentido

{γέγραπται} es «está escrito»: fue escrito, y el texto está ahí. {τετέλεσται} es «está cumplido». La traducción varía: «he creído», «creo», «está escrito». Elige por el contexto.

## Perfecto y aoristo

El aoristo {ἔγραψα} cuenta el hecho: «escribí». El perfecto {γέγραφα} pone la atención en el resultado.

## Perfectos sin {κ}

Algunos no tienen {κ}: {γέγονα} de {γίνομαι}, {ἀκήκοα} «he oído» de {ἀκούω}. {ἑώρακα} «he visto» viene de {ὁράω}.`),
  vocab: [
    V('τελέω', 'τελέω', 'terminar, cumplir'),
    V('ὁράω', 'ὁράω', 'ver'),
    V('τηρέω', 'τηρέω', 'guardar'),
    V('φανερόω', 'φανερόω', 'manifestar'),
    V('δρόμος', 'δρόμος', 'carrera'),
    V('Χριστός', 'Χριστός', 'Cristo, ungido'),
    V('γέγραπται', 'γράφω', 'está escrito'),
    V('γέγονα', 'γίνομαι', 'he llegado a ser'),
    V('ἀκήκοα', 'ἀκούω', 'he oído'),
  ],
  rules: [
    { n: '1', text: T('Perfecto activo: reduplicación con {ε} + raíz + {-κα}.') },
    { n: '2', text: T('El aoristo cuenta el hecho; el perfecto muestra el estado que resulta.') },
    { n: '3', text: T('{φ}, {θ}, {χ} se reduplican como {π}, {τ}, {κ}.') },
  ],
  notes: [
    { label: T('Aumento o reduplicación'), text: T('El verbo cuya raíz empieza por dos consonantes tiene muchas veces solo {ε-} en el perfecto: {ἔγνωκα} «conozco, he conocido», de {γινώσκω}. La {κ} es la pista. Pero {ἔδωκα} y {ἔθηκα} también tienen {κ} y son aoristos; los perfectos son {δέδωκα} y {τέθεικα}.') },
  ],
  examples: [
    { text: 'ἐγὼ πεπίστευκα ὅτι σὺ εἶ ὁ Χριστός', translit: 'egō pepisteuka hoti sy ei ho Christos', gloss: T('Yo he creído que tú eres el Cristo.') },
    { text: 'εἶπεν· τετέλεσται', translit: 'eipen: tetelestai', gloss: T('Dijo: «Está cumplido».') },
    { text: 'τὸν δρόμον τετέλεκα, τὴν πίστιν τετήρηκα', translit: 'ton dromon teteleka, tēn pistin tetērēka', gloss: T('He terminado la carrera, he guardado la fe.') },
    { text: 'ἑώρακα τὸν κύριον', translit: 'heōraka ton kyrion', gloss: T('He visto al Señor.') },
  ],
  tables: [
    { caption: T('El perfecto activo'), head: [T('Persona'), 'λύω', 'πιστεύω'], rows: [[T('yo'), 'λέλυκα', 'πεπίστευκα'], [T('tú'), 'λέλυκας', 'πεπίστευκας'], [T('él, ella'), 'λέλυκε(ν)', 'πεπίστευκε(ν)'], [T('nosotros'), 'λελύκαμεν', 'πεπιστεύκαμεν'], [T('vosotros'), 'λελύκατε', 'πεπιστεύκατε'], [T('ellos, ellas'), 'λελύκασι(ν)', 'πεπιστεύκασι(ν)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿En qué pone la atención {γέγραπται}?'), options: [T('el acto de escribir en curso'), T('el estado presente: está escrito'), T('un texto que será escrito')], answer: 1, explanation: T('La reduplicación {γε-} marca el perfecto, que mira al resultado que permanece.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {λύω} en perfecto activo, «yo»: ___'), answer: 'λέλυκα', hint: T('Repite la {λ} con {ε} y añade el final con {κ}.'), explanation: T('{λε} + {λυ} + {κα}: «he soltado».') },
    { kind: 'choose', prompt: T('¿Cuál de estas formas es perfecto?'), options: [T('ἔδωκα'), T('δέδωκα'), T('δίδωμι')], answer: 1, explanation: T('{δέδωκα} tiene reduplicación con {ε}. {ἔδωκα} tiene aumento y es aoristo; {δίδωμι} es presente, con {ι}.') },
    { kind: 'match', prompt: T('Une el perfecto con el verbo del diccionario.'), pairs: [{ a: 'ἑώρακα', b: 'ὁράω' }, { a: 'ἀκήκοα', b: 'ἀκούω' }, { a: 'γέγονα', b: 'γίνομαι' }, { a: 'ἔγνωκα', b: 'γινώσκω' }], answer: [0, 1, 2, 3], explanation: T('Son perfectos frecuentes que no siguen el modelo de {λέλυκα}; apréndelos enteros.') },
  ],
};
