import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('El prefijo ber-'),
  subtitle: T('berdoa, berjalan, berkata'),
  section: T('Prefijos y sufijos'),
  bibleRef: ['PSA.23.4', 'MAT.6.9'],
  body: C(`{ber-} forma verbos que no pasan la acción a un objeto. Muchas veces el sentido es «tener» o «hacer» lo que dice la raíz.

## Con nombres

{doa} «oración» da {berdoa} «orar». {kata} «palabra» da {berkata} «decir». {buah} «fruto» da {berbuah} «dar fruto». {dosa} «pecado» da {berdosa} «pecar» o «ser pecador».

## Con acciones

{jalan} da {berjalan} «andar», {diri} da {berdiri} «estar de pie», {henti} da {berhenti} «parar».

## Raíces especiales

La r desaparece cuando la raíz empieza con r o tiene «er» en la primera sílaba: {kerja} da {bekerja} «trabajar». Y {ajar} da {belajar} «estudiar, aprender».

## ber- y meN-

Compara {belajar} «aprender» con {mengajar} «enseñar», de la misma raíz. {ber-} se queda en el sujeto; {meN-} llega a otra persona o cosa.`),
  vocab: [
    V('berkata', 'kata', 'decir'),
    V('berjalan', 'jalan', 'andar'),
    V('berdiri', 'diri', 'estar de pie'),
    V('berhenti', 'henti', 'parar'),
    V('berbuah', 'buah', 'dar fruto'),
    V('berdosa', 'dosa', 'pecar'),
    V('bekerja', 'kerja', 'trabajar'),
    V('belajar', 'ajar', 'estudiar, aprender'),
    V('mengajar', 'ajar', 'enseñar'),
    V('lembah', 'lembah', 'valle'),
  ],
  rules: [
    { n: '1', text: T('{ber-} + raíz: verbo sin objeto directo.') },
    { n: '2', text: T('{ber-} pasa a {be-} ante r y en {bekerja}; con {ajar} es {bel-}.') },
    { n: '3', text: T('La persona alcanzada entra con preposición: {berkata kepada dia} «decirle a él».') },
  ],
  notes: [
    { label: T('ber- con ropa y edad'), text: T('{ber-} también dice lo que alguien lleva o tiene: {berbaju putih} «vestido de blanco», {berumur dua belas tahun} «tener doce años».') },
  ],
  examples: [
    { text: 'Sekalipun aku berjalan dalam lembah kekelaman', gloss: T('Aunque ande por el valle de sombra') },
    { text: 'Karena itu berdoalah demikian', gloss: T('Oren, pues, así.') },
    { text: 'Kami belajar bahasa Indonesia.', gloss: T('Estudiamos indonesio.') },
  ],
  tables: [
    { caption: T('Misma raíz, dos verbos'), head: [T('Raíz'), 'ber-', 'meN-'], rows: [['ajar', T('belajar (aprender)'), T('mengajar (enseñar)')], ['henti', T('berhenti (parar)'), T('menghentikan (hacer parar)')], ['buah', T('berbuah (dar fruto)'), T('membuahkan (producir)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué verbo pide «el maestro enseña»?'), options: [T('mengajar'), T('belajar'), T('berajar')], answer: 0, explanation: T('{mengajar} lleva la acción a otra persona. {belajar} es lo que hace el alumno.') },
  exercises: [
    { kind: 'fill', prompt: T('Forma «trabajar» a partir de {kerja}: ___'), answer: 'bekerja', hint: T('La r del prefijo desaparece.'), explanation: T('La primera sílaba de {kerja} ya tiene «er», así que {ber-} pierde la r.') },
    { kind: 'choose', prompt: T('{berbuah} significa:'), options: [T('dar fruto'), T('recoger fruto'), T('comer fruto')], answer: 0, explanation: T('{ber-} + nombre suele ser «tener» o «producir» eso.') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'berdiri', b: T('estar de pie') }, { a: 'berhenti', b: T('parar') }, { a: 'berkata', b: T('decir') }, { a: 'berdosa', b: T('pecar') }], answer: [0, 1, 2, 3], explanation: T('Ninguno pide objeto directo.') },
  ],
};
