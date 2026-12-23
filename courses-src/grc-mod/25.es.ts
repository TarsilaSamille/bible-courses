import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Adverbios'),
  subtitle: T('καλά, γρήγορα, εδώ, σήμερα'),
  section: T('Adverbios y negación'),
  bibleRef: ['LUK.2.11'],
  body: C(`El adverbio dice cómo, dónde o cuándo ocurre algo. No cambia de forma.

## Del adjetivo al adverbio

El camino común es cambiar el final por {-α}: {καλός}, {καλά} «bien»; {γρήγορος} «rápido», {γρήγορα} «deprisa»; {ήσυχος} «tranquilo», {ήσυχα} «tranquilamente». {Μιλάει καλά} «habla bien».

## Los que terminan en -ως

Un grupo guarda el final antiguo {-ως}: {ευτυχώς} «por suerte», {ακριβώς} «exactamente», {αμέσως} «inmediatamente», {συνήθως} «generalmente».

## Lugar

{εδώ} «aquí», {εκεί} «allí», {πάνω} «arriba», {κάτω} «abajo», {μέσα} «dentro», {έξω} «fuera», {κοντά} «cerca», {μακριά} «lejos».

## Tiempo

{τώρα} «ahora», {σήμερα} «hoy», {χθες} «ayer», {αύριο} «mañana», {πάντα} «siempre», {συχνά} «a menudo», {νωρίς} «temprano», {αργά} «tarde» y también «despacio».

## Más deprisa, mejor

{πιο} sirve aquí también: {πιο γρήγορα}. {καλά} tiene forma propia: {καλύτερα} «mejor».

## El lugar en la frase

Suele ir después del verbo: {Ο Πέτρος τρέχει γρήγορα} «Pedro corre deprisa».`),
  vocab: [
    V('καλά', 'καλά', 'bien'),
    V('γρήγορα', 'γρήγορα', 'deprisa'),
    V('αργά', 'αργά', 'tarde; despacio'),
    V('νωρίς', 'νωρίς', 'temprano'),
    V('αμέσως', 'αμέσως', 'inmediatamente'),
    V('ακριβώς', 'ακριβώς', 'exactamente'),
    V('μέσα', 'μέσα', 'dentro'),
    V('έξω', 'έξω', 'fuera'),
    V('κοντά', 'κοντά', 'cerca'),
    V('μακριά', 'μακριά', 'lejos'),
    V('τρέχω', 'τρέχω', 'correr'),
  ],
  rules: [
    { n: '1', text: T('Adverbio de modo: por lo general {-α}, {καλά}, {γρήγορα}.') },
    { n: '2', text: T('Un grupo menor termina en {-ως}: {αμέσως}, {ακριβώς}.') },
    { n: '3', text: T('El adverbio no concuerda con el nombre: {Η Μαρία μιλάει καλά}.') },
  ],
  notes: [
    { label: T('Una forma, dos papeles'), text: T('{καλά} es también el neutro plural del adjetivo: {τα καλά παιδιά} «los buenos niños». Junto a un nombre es adjetivo; junto al verbo es adverbio.') },
  ],
  examples: [
    { text: 'ἐτέχθη ὑμῖν σήμερον σωτήρ', translit: 'etékhthi imín símeron sotír', gloss: T('Griego antiguo: Os ha nacido hoy un Salvador.') },
    { text: 'Σήμερα γεννήθηκε ο Σωτήρας.', translit: 'símera yeníthike o sotíras', gloss: T('Griego de hoy: Hoy nació el Salvador.') },
    { text: 'Οι γυναίκες έφυγαν γρήγορα και είναι ήδη μακριά.', translit: 'i yinékes éfighan ghríghora ke íne ídhi makriá', gloss: T('Las mujeres se fueron deprisa y ya están lejos.') },
  ],
  tables: [
    { caption: T('Adjetivo y adverbio'), head: [T('Adjetivo'), T('Adverbio'), T('Sentido')], rows: [['καλός', 'καλά', T('bien')], ['κακός', 'κακά', T('mal')], ['γρήγορος', 'γρήγορα', T('deprisa')], ['ήσυχος', 'ήσυχα', T('en silencio')], ['ακριβής', 'ακριβώς', T('exactamente')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Escribe bien» es:'), options: [T('Γράφει καλός.'), T('Γράφει καλά.'), T('Γράφει καλή.')], answer: 1, explanation: T('Junto al verbo va el adverbio, en {-α}.') },
  exercises: [
    { kind: 'fill', prompt: T('Haz el adverbio de {γρήγορος}: «Τρέχει ___» («corre deprisa»).'), answer: 'γρήγορα', hint: T('Cambia el final {-ος}.'), explanation: T('El final común del adverbio es {-α}.') },
    { kind: 'choose', prompt: T('En {τα καλά βιβλία}, {καλά} es:'), options: [T('adverbio'), T('adjetivo'), T('verbo')], answer: 1, explanation: T('Está junto a un nombre y concuerda con él: neutro plural.') },
    { kind: 'match', prompt: T('Une los contrarios.'), pairs: [{ a: 'μέσα', b: 'έξω' }, { a: 'πάνω', b: 'κάτω' }, { a: 'κοντά', b: 'μακριά' }, { a: 'νωρίς', b: 'αργά' }], answer: [0, 1, 2, 3], explanation: T('Son pares de lugar y de tiempo.') },
  ],
};
