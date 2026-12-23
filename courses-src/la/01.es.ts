import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('El alfabeto y la pronunciación'),
  subtitle: T('lux, pax, cælum, agnus'),
  section: T('El alfabeto y la pronunciación'),
  bibleRef: ['GEN.1.3', 'LUK.2.14'],
  body: C(`El latín se escribe con nuestro alfabeto. Esta edición de la Vulgata, la Biblia latina, une {ae} en {æ} y {oe} en {œ}, y escribe {j} donde otros libros ponen {i}: {Jesus} o {Iesus}.

## Dos modos de leer

Existe la pronunciación de la Iglesia, cercana al italiano, y la clásica, reconstruida por los estudiosos. Aquí seguimos la de la Iglesia.

## Las vocales

{a}, {e}, {i}, {o}, {u} suenan como en español. {æ} y {œ} suenan como «e»: {cælum} «cielo».

## Las consonantes

Ante {e}, {i}, {æ} y {œ}, la {c} suena «ch», como en {pacem} «paz», y la {g} suena como la «j» inglesa de «John», como en {regina} «reina». En los demás casos son duras: {corpus} «cuerpo». {gn} suena «ñ»: {agnus} «cordero». {ti} ante vocal suena en general «tsi»: {gratia} «gracia». La {j} suena como la «i» de «hierro», y la {h} suele ser muda.

## La sílaba fuerte

La palabra de dos sílabas lleva la fuerza en la primera: TÉR-ra. En las más largas cae en la penúltima, si esta es larga, como en pec-CÁ-tum, o en la anterior, como en Á-ni-ma.`),
  vocab: [
    V('lux', 'lux', 'luz (f., gen. lucis)'),
    V('pax', 'pax', 'paz (f., gen. pacis)'),
    V('cælum', 'cælum', 'cielo (n.)'),
    V('terra', 'terra', 'tierra (f.)'),
    V('agnus', 'agnus', 'cordero (m.)'),
    V('gratia', 'gratia', 'gracia (f.)'),
    V('regina', 'regina', 'reina (f.)'),
    V('corpus', 'corpus', 'cuerpo (n., gen. corporis)'),
    V('anima', 'anima', 'alma (f.)'),
    V('peccatum', 'peccatum', 'pecado (n.)'),
  ],
  rules: [
    { n: '1', text: T('{æ} y {œ} suenan «e».') },
    { n: '2', text: T('{c} y {g} cambian de sonido ante {e}, {i}, {æ} y {œ}.') },
    { n: '3', text: T('Con dos sílabas, la fuerza cae en la primera.') },
  ],
  notes: [
    { label: T('La pronunciación clásica'), text: T('En ella {c} y {g} son duras en toda posición, {v} suena como la «u» de «hueso», y {æ} suena «ai». Así {cælum} es «cáilum».') },
  ],
  examples: [
    { text: 'Fiat lux.', gloss: T('Haya luz.') },
    { text: 'in terra pax hominibus', gloss: T('En la tierra paz a los hombres.') },
    { text: 'Ecce agnus Dei', gloss: T('He aquí el cordero de Dios.') },
  ],
  tables: [
    { caption: T('Sonidos de la pronunciación de la Iglesia'), head: [T('Letra'), T('Sonido'), T('Ejemplo')], rows: [['æ, œ', T('e'), 'cælum'], ['c + e, i, æ, œ', T('ch'), 'pacem'], ['g + e, i, æ, œ', T('j inglesa de John'), 'regina'], ['gn', T('ñ'), 'agnus'], [T('ti + vocal'), T('tsi'), 'gratia'], ['sc + e, i', T('sh inglesa de ship'), 'scio'], ['ch', T('k'), 'Christus']] },
  ],
  exercise: { kind: 'choose', prompt: T('En la pronunciación de la Iglesia, la {c} de {pacem} suena:'), options: [T('k'), T('ch'), T('s')], answer: 1, explanation: T('Tras la {c} viene {e}, y ahí pasa a «ch».') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en latín «luz»: «Fiat ___».'), answer: 'lux', hint: T('Tiene tres letras y termina en sonido «ks».'), explanation: T('{lux} es «luz». La {x} latina suena «ks».') },
    { kind: 'choose', prompt: T('¿Dónde cae la fuerza en {terra}?'), options: [T('en la última sílaba'), T('en la primera sílaba'), T('en las dos por igual')], answer: 1, explanation: T('Las palabras de dos sílabas llevan la fuerza en la primera.') },
    { kind: 'match', prompt: T('Une la palabra con su sonido en la pronunciación de la Iglesia.'), pairs: [{ a: 'cælum', b: T('chélum') }, { a: 'agnus', b: T('áñus') }, { a: 'gratia', b: T('grátsia') }, { a: 'corpus', b: T('córpus') }], answer: [0, 1, 2, 3], explanation: T('{c} es «ch» ante {æ}, pero dura ante {o}; {gn} y {ti} + vocal tienen sonido propio.') },
  ],
};
