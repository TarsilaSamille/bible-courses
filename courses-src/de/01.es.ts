import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Letras y sonidos'),
  subtitle: T('das Licht, die Liebe, schön'),
  section: T('Primeros pasos'),
  bibleRef: ['JHN.8.12', 'JHN.1.1'],
  body: C(`El alemán usa nuestro alfabeto y cuatro letras más: {ä}, {ö}, {ü} y {ß}. La escritura es bastante regular: aprendidos los sonidos, se puede leer casi todo.

## Consonantes que engañan

La {w} suena como la «v» del inglés o del francés, con los dientes sobre el labio: {Wort} «palabra». La {v} suele sonar «f»: {Vater} «padre». La {z} suena «ts»: {Zeit} «tiempo». La {j} suena como la «i» de «hielo»: {ja} «sí». Ante vocal, la {s} suena como un zumbido, la «z» del inglés: {Sohn} «hijo».

## Vocales en pareja

{ei} suena «ai»: {mein} «mi». {ie} es una «i» larga: {Liebe} «amor». {eu} y {äu} suenan «oi»: {neu} «nuevo».

## Vocales con diéresis

{ä} es una «e» abierta. Para la {ö} de {schön} «bonito», di «e» con los labios redondeados. Para la {ü} de {Tür} «puerta», di «i» con los labios redondeados.

## ch, sch, st, sp

Tras {a}, {o}, {u}, la {ch} raspa en el fondo de la garganta, como nuestra «j»: {Nacht} «noche». Tras {e} e {i} es suave, en la parte delantera de la boca: {ich} «yo», {Licht} «luz». {sch} suena como la «sh» del inglés. Al comienzo de palabra, {st} y {sp} suenan «sht» y «shp»: {Stern} «estrella».`),
  vocab: [
    V('das Wort', 'Wort', 'palabra'),
    V('der Vater', 'Vater', 'padre'),
    V('die Zeit', 'Zeit', 'tiempo'),
    V('der Sohn', 'Sohn', 'hijo'),
    V('die Liebe', 'Liebe', 'amor'),
    V('das Licht', 'Licht', 'luz'),
    V('die Nacht', 'Nacht', 'noche'),
    V('die Tür', 'Tür', 'puerta'),
    V('der Stern', 'Stern', 'estrella'),
    V('schön', 'schön', 'bonito'),
    V('neu', 'neu', 'nuevo'),
  ],
  rules: [
    { n: '1', text: T('{w} suena como la «v» inglesa, {v} suele sonar «f», {z} suena «ts».') },
    { n: '2', text: T('{ei} suena «ai» y {ie} suena «i» larga.') },
    { n: '3', text: T('Al final de palabra, {b}, {d}, {g} suenan «p», «t», «k»: {und} «y», {Tag} «día». Excepciones: en {-ng} no se oye «k», e {-ig} suele sonar como en {ich}.') },
  ],
  notes: [
    { label: T('Dónde cae la fuerza'), text: T('En las palabras alemanas simples, la fuerza suele caer en la primera sílaba: VAter, HIMmel «cielo». Las palabras tomadas de otras lenguas pueden variar: MuSIK «música».') },
  ],
  examples: [
    { text: 'Ich bin das Licht der Welt', gloss: T('Yo soy la luz del mundo.') },
    { text: 'Im Anfang war das Wort', gloss: T('En el principio era la Palabra.') },
    { text: 'Die Nacht ist schön.', gloss: T('La noche es bonita.') },
  ],
  tables: [
    { caption: T('Letras y sonidos'), head: [T('Escritura'), T('Sonido aproximado'), T('Ejemplo')], rows: [['w', T('v inglesa'), 'Wort'], ['v', 'f', 'Vater'], ['z', 'ts', 'Zeit'], ['ei', T('ai'), 'mein'], ['ie', T('i larga'), 'Liebe'], ['eu, äu', T('oi'), 'neu'], ['sch', T('sh inglesa'), 'schön'], ['ß', T('s de «sol»'), 'groß']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué sonido tiene la {w} de {Wort}?'), options: [T('u de «hueso»'), T('v del inglés «very»'), T('f de «fe»')], answer: 1, explanation: T('La {w} alemana suena como la «v» inglesa. La que suele sonar «f» es la {v}, como en {Vater}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Ich bin das ___ der Welt» («Yo soy la luz del mundo»).'), answer: 'Licht', hint: T('Tiene la {ch} suave, como en {ich}.'), explanation: T('{Licht} es «luz». La {ch} va tras {i}, por eso es suave.') },
    { kind: 'choose', prompt: T('¿En qué palabra la {ch} raspa en el fondo de la garganta?'), options: [T('Licht'), T('Nacht'), T('ich')], answer: 1, explanation: T('Tras {a}, {o}, {u} la {ch} es de garganta; tras {i} es suave.') },
    { kind: 'match', prompt: T('Une la escritura con el sonido.'), pairs: [{ a: 'ei', b: T('«ay» de «hay»') }, { a: 'ie', b: T('«i» larga') }, { a: 'eu', b: T('«oy» de «hoy»') }, { a: 'z', b: T('«ts»') }], answer: [0, 1, 2, 3], explanation: T('En {ei} y {ie} ayuda mirar el final: {ei} acaba en sonido «i», {ie} es solo una «i» larga.') },
  ],
};
