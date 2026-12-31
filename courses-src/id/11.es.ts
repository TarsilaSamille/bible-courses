import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('El prefijo meN-'),
  subtitle: T('tulis → menulis, pukul → memukul'),
  section: T('Prefijos y sufijos'),
  bibleRef: ['GEN.1.1', 'JHN.21.15'],
  body: C(`{meN-} forma el verbo activo, aquel cuyo sujeto hace la acción: {tulis} «escritura, escribir» da {menulis} «escribir». La N mayúscula no es una letra. Avisa que el sonido nasal cambia según el comienzo de la raíz.

## Cuando la raíz pierde la primera letra

Con {p}, {t}, {k} y {s}, la nasal ocupa el lugar de la letra: {pukul} pasa a {memukul} «golpear», {tulis} a {menulis}, {kirim} a {mengirim} «enviar», {sapu} a {menyapu} «barrer».

## Cuando la raíz queda entera

Con {b} se usa {mem-}: {baca}, {membaca}. Con {d}, {c} y {j}, {men-}: {dengar}, {mendengar} «oír»; {cari}, {mencari} «buscar». Con vocal, {g} y {h}, {meng-}: {ambil}, {mengambil} «tomar». Con {l}, {m}, {n}, {r}, {w} e {y}, solo {me-}: {lihat}, {melihat} «ver»; {rasa}, {merasa} «sentir».

## En el diccionario

Busca la raíz. Ante {menulis}, piensa: la nasal n puede esconder una t. La raíz es {tulis}.`),
  vocab: [
    V('menulis', 'tulis', 'escribir'),
    V('mengirim', 'kirim', 'enviar'),
    V('memukul', 'pukul', 'golpear'),
    V('menyapu', 'sapu', 'barrer'),
    V('mendengar', 'dengar', 'oír'),
    V('mencari', 'cari', 'buscar'),
    V('mengambil', 'ambil', 'tomar'),
    V('melihat', 'lihat', 'ver'),
    V('merasa', 'rasa', 'sentir'),
    V('surat', 'surat', 'carta'),
  ],
  rules: [
    { n: '1', text: T('p, t, k, s caen y la nasal las sustituye: {mem-}, {men-}, {meng-}, {meny-}.') },
    { n: '2', text: T('Ante l, m, n, r, w, y el prefijo es solo {me-}.') },
    { n: '3', text: T('El verbo con {meN-} tiene un sujeto que actúa.') },
  ],
  notes: [
    { label: T('Raíces de una sílaba y excepciones'), text: T('Las raíces muy cortas toman {menge-}: {cek} «revisar» da {mengecek}. Y hay excepciones a la caída de la letra: {mempunyai}, de {punya}, conserva la p.') },
  ],
  examples: [
    { text: 'Allah melihat bahwa terang itu baik', gloss: T('Vio Dios que la luz era buena.') },
    { text: 'Lalu aku mendengar suara yang nyaring', gloss: T('Entonces oí una voz fuerte.') },
    { text: 'Paulus menulis surat.', gloss: T('Pablo escribe una carta.') },
  ],
  tables: [
    { caption: T('meN- y el comienzo de la raíz'), head: [T('Comienzo'), T('Prefijo'), T('Ejemplo')], rows: [[T('p (cae)'), 'mem-', 'pukul → memukul'], [T('t (cae)'), 'men-', 'tulis → menulis'], [T('k (cae)'), 'meng-', 'kirim → mengirim'], [T('s (cae)'), 'meny-', 'sapu → menyapu'], ['b', 'mem-', 'baca → membaca'], ['d, c, j', 'men-', 'dengar → mendengar'], [T('vocal, g, h'), 'meng-', 'ambil → mengambil'], ['l, m, n, r, w, y', 'me-', 'lihat → melihat']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es la raíz de {mengirim}?'), options: [T('girim'), T('irim'), T('kirim')], answer: 2, explanation: T('La k cae ante {meng-}. Por eso el diccionario trae {kirim}.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma el verbo activo de {tulis}: ___'), answer: 'menulis', hint: T('La t desaparece.'), explanation: T('Con t, la nasal n ocupa el lugar de la consonante.') },
    { kind: 'choose', prompt: T('¿En qué raíz NO cae la primera letra?'), options: [T('pukul'), T('sapu'), T('baca')], answer: 2, explanation: T('Solo caen p, t, k y s. La b de {baca} queda: {membaca}.') },
    { kind: 'match', prompt: T('Une la raíz con su verbo activo.'), pairs: [{ a: 'lihat', b: 'melihat' }, { a: 'ambil', b: 'mengambil' }, { a: 'cari', b: 'mencari' }, { a: 'sapu', b: 'menyapu' }], answer: [0, 1, 2, 3], explanation: T('Cada comienzo de raíz pide su forma del prefijo.') },
  ],
};
