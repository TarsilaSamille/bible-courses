import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Tiempo y negación'),
  subtitle: T('sudah, sedang, akan, belum; tidak, bukan'),
  section: T('El verbo'),
  bibleRef: ['JHN.1.14', 'MAT.5.8', 'JHN.19.30'],
  body: C(`Cuatro palabras antes del verbo muestran en qué punto está la acción.

{sudah} dice que ya ocurrió: {dia sudah datang} «él ya llegó». {telah} es lo mismo en estilo escrito y bíblico. {sedang} dice que está ocurriendo: {dia sedang berdoa} «él está orando». {akan} apunta al futuro: {dia akan datang} «él vendrá».

## Decir no

{tidak} niega verbos y adjetivos: {dia tidak datang} «él no vino», {tidak baik} «no es bueno». {bukan} niega nombres: {dia bukan nabi} «él no es profeta». Confundirlos es el error más común de quien empieza.

## Todavía no

Lo contrario de {sudah} es {belum} «todavía no»: {dia belum datang} «él todavía no llegó». {belum} ya contiene la negación, por eso no se junta {tidak} con {sudah}. A la pregunta «¿ya comiste?» se responde {sudah} o {belum}.`),
  vocab: [
    V('sudah', 'sudah', 'ya'),
    V('telah', 'telah', 'ya (escrito, bíblico)'),
    V('sedang', 'sedang', 'estar haciendo'),
    V('akan', 'akan', 'va a (futuro)'),
    V('belum', 'belum', 'todavía no'),
    V('tidak', 'tidak', 'no (verbo, adjetivo)'),
    V('bukan', 'bukan', 'no (nombre)'),
    V('berdoa', 'doa', 'orar'),
    V('nabi', 'nabi', 'profeta'),
    V('selesai', 'selesai', 'terminado'),
  ],
  rules: [
    { n: '1', text: T('Verbo o adjetivo: {tidak}. Nombre o pronombre: {bukan}.') },
    { n: '2', text: T('«Todavía no» es {belum}, solo.') },
    { n: '3', text: T('Las marcas de tiempo van justo antes del verbo.') },
  ],
  notes: [
    { label: T('Solo cuando hace falta'), text: T('Si el contexto ya da el tiempo, la marca sobra: {kemarin dia datang} «ayer vino».') },
  ],
  examples: [
    { text: 'Firman itu telah menjadi manusia', gloss: T('La Palabra se hizo hombre.') },
    { text: 'mereka akan melihat Allah', gloss: T('Ellos verán a Dios.') },
    { text: 'Sudah selesai.', gloss: T('Consumado es.') },
    { text: 'Dia belum percaya.', gloss: T('Él todavía no cree.') },
  ],
  tables: [
    { caption: T('Antes del verbo'), head: [T('Palabra'), T('Sentido'), T('Ejemplo')], rows: [['sudah', T('ya'), 'dia sudah datang'], ['sedang', T('en curso'), 'dia sedang datang'], ['akan', T('futuro'), 'dia akan datang'], ['belum', T('todavía no'), 'dia belum datang']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «él no es profeta»?'), options: [T('Dia tidak nabi'), T('Dia bukan nabi'), T('Dia belum tidak nabi')], answer: 1, explanation: T('{nabi} es un nombre, y los nombres se niegan con {bukan}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Dia ___ berdoa» («él está orando»).'), answer: 'sedang', hint: T('Marca la acción en curso.'), explanation: T('{sedang} muestra que la acción ocurre en ese momento.') },
    { kind: 'choose', prompt: T('¿Cuál es la forma correcta de «él todavía no llegó»?'), options: [T('Dia tidak sudah datang'), T('Dia belum datang'), T('Dia bukan datang')], answer: 1, explanation: T('{belum} ya significa «todavía no». La combinación de {tidak} con {sudah} no se usa.') },
    { kind: 'match', prompt: T('Une la marca con su sentido.'), pairs: [{ a: 'sudah', b: T('ya') }, { a: 'akan', b: T('futuro') }, { a: 'belum', b: T('todavía no') }, { a: 'sedang', b: T('en curso') }], answer: [0, 1, 2, 3], explanation: T('Todas van antes del verbo, que no cambia.') },
  ],
};
