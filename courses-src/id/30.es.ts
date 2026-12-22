import { C, T, V } from '../shared.mts';

export default {
  id: 30,
  title: T('Lectura: Filipenses 2'),
  subtitle: T('mengosongkan diri, merendahkan diri'),
  section: T('Lecturas'),
  bibleRef: ['PHP.2.5-11'],
  body: C(`El himno de Cristo baja y luego sube, y los verbos muestran el movimiento.

## Bajar

{mengosongkan diri-Nya} «se vació»: de {kosong} «vacío», con {meN-} y {-kan}. La k de {kosong} cayó. {merendahkan diri-Nya} «se humilló»: de {rendah} «bajo». {taat sampai mati} es «obediente hasta la muerte».

El objeto de los dos es {diri-Nya} «a sí mismo». No lo vació otro: la voz es activa.

## Subir

En el versículo 9 cambia el sujeto: ahora es {Allah}. {sangat meninggikan Dia} «lo exaltó mucho», de {tinggi} «alto». {mengaruniakan} «conceder de gracia» viene de {karunia} «don».

## El final

{supaya} «para que» abre la finalidad: que toda rodilla se doble y {segala lidah mengaku} «toda lengua confiese». Lo que confiesa viene con {adalah}: {Yesus Kristus adalah Tuhan}.`),
  vocab: [
    V('mengosongkan', 'kosong', 'vaciar'),
    V('merendahkan', 'rendah', 'humillar, rebajar'),
    V('taat', 'taat', 'obediente'),
    V('mati', 'mati', 'morir, muerto'),
    V('meninggikan', 'tinggi', 'exaltar'),
    V('mengaruniakan', 'karunia', 'conceder de gracia'),
    V('lidah', 'lidah', 'lengua'),
    V('mengaku', 'aku', 'confesar'),
    V('hamba', 'hamba', 'siervo'),
  ],
  rules: [
    { n: '1', text: T('Adjetivo + {meN-…-kan} = llevar a ese estado.') },
    { n: '2', text: T('{diri} + {-Nya} = «a sí mismo», referido a Cristo.') },
    { n: '3', text: T('{supaya} introduce la finalidad de todo lo anterior.') },
  ],
  notes: [
    { label: T('Mengaku'), text: T('{mengaku} viene de {aku} «yo»: es decir «soy yo», reconocer, confesar.') },
  ],
  examples: [
    { text: 'dan taat sampai mati', gloss: T('obediente hasta la muerte') },
    { text: 'Allah sangat meninggikan Dia', gloss: T('Dios lo exaltó hasta lo sumo.') },
    { text: 'Yesus Kristus adalah Tuhan', gloss: T('Jesucristo es el Señor.') },
  ],
  tables: [
    { caption: T('Los verbos del himno'), head: [T('Verbo'), T('Raíz'), T('Dirección')], rows: [['mengosongkan', T('kosong (vacío)'), T('baja')], ['merendahkan', T('rendah (bajo)'), T('baja')], ['meninggikan', T('tinggi (alto)'), T('sube')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Quién es el sujeto de {meninggikan}?'), options: [T('Allah'), T('Yesus'), T('segala lidah')], answer: 0, explanation: T('Cristo baja por sí mismo, pero quien lo exalta es Dios.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma «exaltar» con {meN-…-kan} y {tinggi}: ___'), answer: 'meninggikan', hint: T('La t cae.'), explanation: T('{tinggi} es «alto»; con {-kan}, «hacer alto». La t desaparece ante {men-}.') },
    { kind: 'choose', prompt: T('{diri-Nya} en {mengosongkan diri-Nya} es:'), options: [T('a sí mismo'), T('su trono'), T('por ellos')], answer: 0, explanation: T('{diri} hace el reflexivo, y {-Nya} dice de quién se habla.') },
    { kind: 'match', prompt: T('Une el verbo con su raíz.'), pairs: [{ a: 'mengosongkan', b: 'kosong' }, { a: 'merendahkan', b: 'rendah' }, { a: 'mengaku', b: 'aku' }, { a: 'mengaruniakan', b: 'karunia' }], answer: [0, 1, 2, 3], explanation: T('La k cayó en {kosong} y en {karunia}; {aku} y {rendah} quedaron enteros.') },
  ],
};
