import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Unir frases: conjunciones'),
  subtitle: T('dan, tetapi, karena, kalau, supaya, walaupun'),
  section: T('La frase'),
  bibleRef: ['JHN.3.16', 'JHN.11.25', 'MAT.5.3'],
  body: C(`Las de uso diario son {dan} «y», {atau} «o», {tetapi} «pero», {karena} y {sebab} «porque».

## Dos clases de «pero»

{tetapi} es el «pero» común: {tidak kaya, tetapi baik} «no es rico, pero es bueno». {melainkan} va tras {bukan} o {tidak} cuando la segunda parte corrige a la primera: {tidak binasa, melainkan beroleh hidup} «no se pierda, sino que tenga vida». Es nuestro «sino».

## Condición y finalidad

{kalau} y {jika} son «si»; {jika} es más formal. {supaya} y {agar} son «para que»: {supaya setiap orang percaya}.

## Aunque

{walaupun}, {meskipun} y {sekalipun} quieren decir «aunque». En la norma actual la segunda parte va sin {tetapi}, que todavía se oye en el habla y aparece en la Biblia.

## Tiempo

{ketika} «cuando», {sebelum} «antes de», {sesudah} y {setelah} «después de», {sampai} «hasta».`),
  vocab: [
    V('dan', 'dan', 'y'),
    V('atau', 'atau', 'o'),
    V('tetapi', 'tetapi', 'pero'),
    V('melainkan', 'melainkan', 'sino'),
    V('karena', 'karena', 'porque'),
    V('sebab', 'sebab', 'pues, porque'),
    V('jika', 'jika', 'si'),
    V('supaya', 'supaya', 'para que'),
    V('walaupun', 'walaupun', 'aunque'),
    V('ketika', 'ketika', 'cuando'),
    V('sesudah', 'sesudah', 'después de'),
    V('sampai', 'sampai', 'hasta'),
  ],
  rules: [
    { n: '1', text: T('{tetapi} opone; {melainkan} corrige lo negado.') },
    { n: '2', text: T('{supaya} y {agar} llevan a la finalidad.') },
    { n: '3', text: T('El orden de las palabras no cambia tras la conjunción.') },
  ],
  notes: [
    { label: T('Maka'), text: T('{maka} abre la consecuencia: «entonces». Es muy frecuente en las narraciones de la Biblia y a menudo no se traduce.') },
  ],
  examples: [
    { text: 'tidak binasa, melainkan beroleh hidup yang kekal', gloss: T('no se pierda, sino que tenga vida eterna') },
    { text: 'ia akan hidup walaupun ia sudah mati', gloss: T('Vivirá, aunque haya muerto.') },
    { text: 'karena mereka akan melihat Allah', gloss: T('Porque verán a Dios.') },
  ],
  tables: [
    { caption: T('Conjunciones por función'), head: [T('Función'), T('Palabras'), T('Sentido')], rows: [[T('causa'), 'karena, sebab', T('porque')], [T('finalidad'), 'supaya, agar', T('para que')], [T('condición'), 'jika, kalau', T('si')], [T('concesión'), 'walaupun, meskipun', T('aunque')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«No el cuerpo, sino el espíritu»: «Bukan tubuh, ___ roh».'), options: [T('karena'), T('supaya'), T('melainkan')], answer: 2, explanation: T('La segunda parte corrige la negación de la primera, y eso es {melainkan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dia menangis ___ sahabatnya meninggal» («lloró porque su amigo murió»).'), answer: 'karena', hint: T('Causa; empieza con k (no es sebab).'), explanation: T('{karena} da el motivo.') },
    { kind: 'choose', prompt: T('{sebelum makan} significa:'), options: [T('después de comer'), T('hasta comer'), T('antes de comer')], answer: 2, explanation: T('{sebelum} lleva dentro {belum} «todavía no»: cuando aún no ocurrió.') },
    { kind: 'match', prompt: T('Une la palabra con su sentido.'), pairs: [{ a: 'walaupun', b: T('aunque') }, { a: 'jika', b: T('si') }, { a: 'ketika', b: T('cuando') }, { a: 'atau', b: T('o') }], answer: [0, 1, 2, 3], explanation: T('{jika} habla de condición; {ketika}, de tiempo.') },
  ],
};
