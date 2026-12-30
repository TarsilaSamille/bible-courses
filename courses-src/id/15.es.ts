import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Los sufijos -kan e -i'),
  subtitle: T('membersihkan, memberikan, mengasihi'),
  section: T('Prefijos y sufijos'),
  bibleRef: ['MAT.22.39', 'JHN.3.16', 'MAT.5.6'],
  body: C(`Los dos sufijos trabajan junto con {meN-} o {di-} y cambian quién o qué recibe la acción.

## -kan: hacer que sea así

{bersih} «limpio» da {membersihkan} «limpiar». {hidup} «vivir» da {menghidupkan} «dar vida». {selamat} «a salvo» da {menyelamatkan} «salvar».

## -kan: para alguien

{membeli} «comprar» da {membelikan} «comprar para»: {ibu membelikan anaknya buku} «la madre compra un libro para su hijo».

## -i: la meta es una persona o un lugar

{kasih} «amor» da {mengasihi} «amar a alguien». {datang} da {mendatangi} «ir hasta alguien». {naik} «subir» da {menaiki} «subirse a».

## La pareja

Con «dar»: {memberikan buku kepada dia} pone primero el libro; {memberi dia buku} pone a la persona (aquí la i es de la raíz {beri}, no el sufijo). Con «enviar»: {mengirimkan surat} tiene la carta como objeto; {mengirimi dia surat} tiene a la persona.`),
  vocab: [
    V('membersihkan', 'bersih', 'limpiar'),
    V('menghidupkan', 'hidup', 'dar vida'),
    V('menyelamatkan', 'selamat', 'salvar'),
    V('membelikan', 'beli', 'comprar para alguien'),
    V('memberikan', 'beri', 'dar (algo)'),
    V('mengasihi', 'kasih', 'amar'),
    V('menaiki', 'naik', 'subirse a'),
    V('mengirimi', 'kirim', 'enviar a (alguien)'),
    V('kasihilah', 'kasih', '¡ama!'),
    V('dipuaskan', 'puas', 'ser saciado'),
  ],
  rules: [
    { n: '1', text: T('{-kan} con adjetivo o estado = causar ese estado.') },
    { n: '2', text: T('{-kan} con un verbo que ya tiene objeto puede ser «hacerlo para alguien»: {membelikan}.') },
    { n: '3', text: T('{-i} hace de la persona o del lugar el objeto directo.') },
  ],
  notes: [
    { label: T('No toda raíz los acepta'), text: T('Usa {-kan} e {-i} con los verbos que ya viste. {mendengarkan} «escuchar con atención» tiene {-kan}, sin idea de causa.') },
  ],
  examples: [
    { text: 'Kasihilah sesamamu manusia seperti dirimu sendiri.', gloss: T('Ama a tu prójimo como a ti mismo.') },
    { text: 'melainkan untuk menyelamatkannya', gloss: T('sino para salvarlo') },
    { text: 'karena mereka akan dipuaskan', gloss: T('Porque serán saciados.') },
  ],
  tables: [
    { caption: T('-kan e -i con la misma raíz'), head: [T('Raíz'), '-kan', '-i'], rows: [['kirim', T('mengirimkan surat (enviar la carta)'), T('mengirimi dia (enviarle a él)')], ['datang', T('mendatangkan (traer)'), T('mendatangi (ir hasta)')], ['naik', T('menaikkan (levantar)'), T('menaiki (subirse a)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{bersih} es «limpio». «Limpiar» es:'), options: [T('membersihkan'), T('kebersihan'), T('terbersih')], answer: 0, explanation: T('{-kan} lleva la cosa al estado que dice el adjetivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma «amar» con {meN-} + {kasih} + {-i}: ___'), answer: 'mengasihi', hint: T('La k cae.'), explanation: T('{meN-} borra la k, y {-i} pone a la persona amada como objeto.') },
    { kind: 'choose', prompt: T('«Ibu membelikan anaknya buku»: ¿para quién es el libro?'), options: [T('para el hijo'), T('para la madre'), T('para el vendedor')], answer: 0, explanation: T('Aquí {-kan} quiere decir «para alguien», y quien va tras el verbo es el beneficiado.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'menyelamatkan', b: T('salvar') }, { a: 'menghidupkan', b: T('dar vida') }, { a: 'menaiki', b: T('subirse a') }, { a: 'mengasihi', b: T('amar') }], answer: [0, 1, 2, 3], explanation: T('Los dos primeros causan un estado; los dos últimos tienen una meta.') },
  ],
};
