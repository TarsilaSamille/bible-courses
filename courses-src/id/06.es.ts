import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('El plural y la repetición'),
  subtitle: T('anak-anak, para murid, tiga anak'),
  section: T('El nombre'),
  bibleRef: ['MAT.5.9', 'MAT.28.19'],
  body: C(`El nombre no tiene plural obligatorio. {murid} puede ser «discípulo» o «discípulos».

## Repetir el nombre

Para dejar claro que son varios se repite la palabra entera, con guion: {murid-murid} «discípulos», {anak-anak} «niños, hijos», {buku-buku} «libros». Eso se llama reduplicación.

## Con número, sin repetición

Si un número ya dice cuántos son, el nombre queda simple: {tiga anak} «tres hijos», {banyak orang} «mucha gente». Repetirlo ahí es un error, y repetirlo después de {semua} «todos» suena pesado.

## Grupos de personas

{para} antes del nombre forma un grupo de personas: {para murid} «los discípulos», {para nabi} «los profetas». Solo vale para gente y sustituye a la repetición.

## Otras repeticiones

Con verbos, la repetición muestra una acción sin prisa o sin meta: {jalan-jalan} «pasear», de {jalan}. Y hay palabras que ya nacen dobles, como {kupu-kupu} «mariposa».`),
  vocab: [
    V('murid', 'murid', 'discípulo, alumno'),
    V('anak', 'anak', 'hijo, niño'),
    V('anak-anak', 'anak', 'niños, hijos'),
    V('orang', 'orang', 'persona'),
    V('para', 'para', 'los (grupo de personas)'),
    V('semua', 'semua', 'todos'),
    V('banyak', 'banyak', 'mucho, muchos'),
    V('tiga', 'tiga', 'tres'),
    V('bangsa', 'bangsa', 'pueblo, nación'),
    V('jalan-jalan', 'jalan', 'pasear'),
  ],
  rules: [
    { n: '1', text: T('Plural claro: repite el nombre entero con guion.') },
    { n: '2', text: T('Con número o {banyak}, no repitas.') },
    { n: '3', text: T('{para} vale solo para personas y no se junta con la repetición.') },
  ],
  notes: [
    { label: T('Pronombres'), text: T('{mereka} «ellos» ya es plural, por eso no se repite.') },
  ],
  examples: [
    { text: 'mereka akan disebut anak-anak Allah', gloss: T('Serán llamados hijos de Dios.') },
    { text: 'jadikanlah semua bangsa murid-Ku', gloss: T('Haced discípulos de todas las naciones.') },
    { text: 'Saya punya tiga anak.', gloss: T('Tengo tres hijos.') },
  ],
  tables: [
    { caption: T('Cómo mostrar el plural'), head: [T('Forma'), T('Ejemplo'), T('Sentido')], rows: [[T('repetición'), 'buku-buku', T('libros')], [T('número'), 'tiga buku', T('tres libros')], ['para', 'para nabi', T('los profetas')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «tres hijos»?'), options: [T('tiga anak'), T('tiga anak-anak'), T('para tiga anak')], answer: 0, explanation: T('El número ya muestra el plural, así que {anak} no se repite.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe «discípulos» repitiendo {murid}: ___'), answer: 'murid-murid', hint: T('Usa guion.'), explanation: T('La palabra entera se repite, con un guion en medio.') },
    { kind: 'choose', prompt: T('¿Dónde está bien {para}?'), options: [T('para nabi'), T('para buku'), T('para rumah')], answer: 0, explanation: T('{para} solo forma grupos de personas, y los libros y las casas no lo son.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'banyak orang', b: T('mucha gente') }, { a: 'semua bangsa', b: T('todas las naciones') }, { a: 'para murid', b: T('los discípulos') }], answer: [0, 1, 2], explanation: T('En las tres el nombre queda sin repetición.') },
  ],
};
