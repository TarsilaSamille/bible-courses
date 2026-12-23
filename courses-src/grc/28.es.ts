import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Números y tiempo'),
  subtitle: T('εἷς, δύο, τρεῖς; νυκτός; ὥρα τρίτη'),
  section: T('La frase'),
  bibleRef: ['MRK.12.29', 'JHN.2.1', 'JHN.3.2', 'MAT.4.2', 'MRK.15.25'],
  body: C(`Los primeros números cambian de forma; los demás, hasta cien, son casi todos fijos.

## Uno, dos, tres

«Uno» tiene tres géneros: {εἷς}, {μία}, {ἕν}. Atención a los signos: {εἷς} «uno», {εἰς} «hacia»; {ἕν} «uno», {ἐν} «en». {δύο} «dos» solo cambia en el dativo, {δυσίν}. {τρεῖς} «tres» tiene el neutro {τρία}. De {οὐδέ} «ni» y {εἷς} se forma {οὐδείς}, {οὐδεμία}, {οὐδέν} «nadie, ninguno, nada».

## El caso marca el tiempo

El genitivo dice el período dentro del cual pasa algo: {νυκτός} «de noche». El dativo dice cuándo: {τῇ ἡμέρᾳ τῇ τρίτῃ} «al tercer día». El acusativo dice cuánto dura: {ἡμέρας τεσσεράκοντα} «durante cuarenta días».

## Las horas

Las doce horas del día se contaban desde la salida del sol. La tercera hora cae cerca de las nueve de la mañana; la sexta, del mediodía; la novena, de las tres de la tarde. Son medidas aproximadas, porque la luz del día varía con la estación.`),
  vocab: [
    V('εἷς', 'εἷς', 'uno'),
    V('δύο', 'δύο', 'dos'),
    V('τρεῖς', 'τρεῖς', 'tres'),
    V('πέντε', 'πέντε', 'cinco'),
    V('ἑπτά', 'ἑπτά', 'siete'),
    V('δέκα', 'δέκα', 'diez'),
    V('δώδεκα', 'δώδεκα', 'doce'),
    V('πρῶτος', 'πρῶτος', 'primero'),
    V('δεύτερος', 'δεύτερος', 'segundo'),
    V('γάμος', 'γάμος', 'boda'),
    V('νηστεύω', 'νηστεύω', 'ayunar'),
  ],
  rules: [
    { n: '1', text: T('Tiempo en genitivo: dentro de. En dativo: cuándo. En acusativo: por cuánto tiempo.') },
    { n: '2', text: T('{εἷς}, {μία}, {ἕν} concuerda con el nombre.') },
    { n: '3', text: T('Los ordinales se declinan como {ἀγαθός} o {ἅγιος}: {τρίτος}, {τρίτη}, {τρίτον}.') },
  ],
  notes: [
    { label: T('Contar incluyendo el comienzo'), text: T('En la cuenta antigua era común incluir el día inicial. Por eso {τῇ ἡμέρᾳ τῇ τρίτῃ} puede corresponder a lo que llamamos «dos días después».') },
  ],
  examples: [
    { text: 'κύριος ὁ θεὸς ἡμῶν κύριος εἷς ἐστιν', translit: 'kyrios ho theos hēmōn kyrios heis estin', gloss: T('El Señor nuestro Dios es un solo Señor.') },
    { text: 'τῇ ἡμέρᾳ τῇ τρίτῃ γάμος ἐγένετο', translit: 'tē hēmera tē tritē gamos egeneto', gloss: T('Al tercer día hubo una boda.') },
    { text: 'οὗτος ἦλθεν πρὸς αὐτὸν νυκτός', translit: 'houtos ēlthen pros auton nyktos', gloss: T('Este vino a él de noche.') },
    { text: 'νηστεύσας ἡμέρας τεσσεράκοντα', translit: 'nēsteusas hēmeras tesserakonta', gloss: T('habiendo ayunado cuarenta días') },
  ],
  tables: [
    { caption: T('Uno, dos, tres'), head: [T('Caso'), T('uno'), T('una'), T('uno (neutro)'), T('dos'), T('tres'), T('tres (neutro)')], rows: [[T('nominativo'), 'εἷς', 'μία', 'ἕν', 'δύο', 'τρεῖς', 'τρία'], [T('genitivo'), 'ἑνός', 'μιᾶς', 'ἑνός', 'δύο', 'τριῶν', 'τριῶν'], [T('dativo'), 'ἑνί', 'μιᾷ', 'ἑνί', 'δυσί(ν)', 'τρισί(ν)', 'τρισί(ν)'], [T('acusativo'), 'ἕνα', 'μίαν', 'ἕν', 'δύο', 'τρεῖς', 'τρία']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἡμέρας τεσσεράκοντα} en Mateo 4:2 es acusativo. ¿Qué indica?'), options: [T('qué día empezó'), T('cuánto duró'), T('en qué parte del día fue')], answer: 1, explanation: T('El acusativo de tiempo dice la duración: cuarenta días de ayuno.') },
  exercises: [
    { kind: 'fill', prompt: T('Di «de noche», con {νύξ} en genitivo: «ἦλθεν ___».'), answer: 'νυκτός', hint: T('La raíz es {νυκτ-}.'), explanation: T('Tercera declinación, genitivo en {-ός}: «vino de noche».') },
    { kind: 'choose', prompt: T('{ὥρα τρίτη} en Marcos 15:25, contando desde la salida del sol, es cerca de:'), options: [T('las tres de la mañana'), T('las nueve de la mañana'), T('las tres de la tarde')], answer: 1, explanation: T('El día empezaba hacia las seis; la tercera hora termina cerca de las nueve.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'εἷς', b: T('uno (masculino)') }, { a: 'εἰς', b: T('hacia') }, { a: 'ἕν', b: T('uno (neutro)') }, { a: 'ἐν', b: T('en') }], answer: [0, 1, 2, 3], explanation: T('El espíritu áspero marca el número; el suave marca la preposición.') },
  ],
};
