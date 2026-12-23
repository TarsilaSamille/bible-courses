import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('El pasado: el pretérito'),
  subtitle: T('creó, dijo, vino, fue'),
  section: T('Los verbos'),
  bibleRef: ['GEN.1.1', 'GEN.1.3', 'JHN.11.35'],
  body: C(`El pretérito cuenta un hecho terminado: {Jesús lloró}. Es el tiempo principal de los relatos. Su nombre completo es pretérito perfecto simple.

## Los regulares

{-ar}: {hablé}, {hablaste}, {habló}. {-er} e {-ir} son iguales entre sí: {comí}, {comiste}, {comió}. La tilde importa: {hablo} es de ahora y de «yo»; {habló} es pasado y de «él».

## Los fuertes

Un grupo cambia la raíz y no lleva tilde: {tuve}, {estuve}, {pude}, {hice}, {vine}, {quise}, {dije}. Todos usan los mismos finales: {-e}, {-iste}, {-o}, {-imos}, {-isteis}, {-ieron}. La tercera persona de hacer se escribe {hizo}. {decir} y {traer} hacen {dijeron} y {trajeron}, sin {i}.

## ser e ir

Son idénticos: {fui}, {fuiste}, {fue}, {fuimos}, {fuisteis}, {fueron}. {fue rey} viene de ser; {fue al templo} viene de ir.

## La vocal cambia otra vez

En los verbos en {-ir} que cambian en presente, aquí solo cambian «él» y «ellos»: {pedí}, pero {pidió}, {pidieron}; {dormí}, pero {durmió}, {durmieron}.`),
  vocab: [
    V('crear', 'crear', 'hacer de la nada'),
    V('principio', 'principio', 'comienzo'),
    V('tierra', 'tierra', 'suelo; mundo donde vivimos'),
    V('ver', 'ver', 'percibir con los ojos'),
    V('salir', 'salir', 'pasar de dentro afuera'),
    V('traer', 'traer', 'llevar algo hacia aquí'),
    V('poner', 'poner', 'colocar'),
    V('llegar', 'llegar', 'alcanzar el lugar de destino'),
    V('oír', 'oír', 'percibir sonidos'),
    V('entonces', 'entonces', 'en ese momento'),
  ],
  rules: [
    { n: '1', text: T('{-ar}: {-é}, {-aste}, {-ó}, {-amos}, {-asteis}, {-aron}.') },
    { n: '2', text: T('{-er}, {-ir}: {-í}, {-iste}, {-ió}, {-imos}, {-isteis}, {-ieron}.') },
    { n: '3', text: T('Los fuertes no llevan tilde: {dije}, {dijo}; {hice}, {hizo}.') },
  ],
  notes: [
    { label: T('La letra se ajusta al sonido'), text: T('Para mantener el sonido, «yo» cambia la escritura: {llegar}, {llegué}; {buscar}, {busqué}. Entre vocales, la {i} pasa a {y}: {creer}, {creyó}; {oír}, {oyó}.') },
  ],
  examples: [
    { text: 'En el principio creó Dios los cielos y la tierra.', gloss: T('Todo lo que existe comenzó porque Dios lo hizo.') },
    { text: 'Jesús lloró.', gloss: T('A Jesús se le saltaron las lágrimas.') },
    { text: 'Y dijo Dios: Sea la luz; y fue la luz.', gloss: T('Dios lo ordenó y hubo claridad.') },
  ],
  tables: [
    { caption: T('El pretérito'), head: [T('Persona'), 'hablar', 'comer', 'decir', 'ser, ir'], rows: [['yo', 'hablé', 'comí', 'dije', 'fui'], ['tú', 'hablaste', 'comiste', 'dijiste', 'fuiste'], ['él, ella, usted', 'habló', 'comió', 'dijo', 'fue'], ['nosotros', 'hablamos', 'comimos', 'dijimos', 'fuimos'], ['vosotros', 'hablasteis', 'comisteis', 'dijisteis', 'fuisteis'], ['ellos, ustedes', 'hablaron', 'comieron', 'dijeron', 'fueron']] },
  ],
  exercise: { kind: 'choose', prompt: T('El pretérito de {ellos} de {decir} es:'), options: [T('dijieron'), T('deciron'), T('dijeron')], answer: 2, explanation: T('{decir} tiene la raíz {dij-} y el final {-eron}, sin {i}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «María ___ con el ángel» ({hablar}, pretérito).'), answer: 'habló', hint: T('Tercera persona: la fuerza pasa al final.'), explanation: T('En los verbos en {-ar}, «él, ella» termina en {-ó} con tilde.') },
    { kind: 'choose', prompt: T('¿En qué frase viene {fue} de {ir}?'), options: [T('Fue un buen rey'), T('Fue pescador'), T('Fue al templo')], answer: 2, explanation: T('{al templo} indica dirección. En las otras dos, {fue} dice qué era alguien.') },
    { kind: 'match', prompt: T('Une el presente con el pretérito.'), pairs: [{ a: 'hago', b: 'hice' }, { a: 'vengo', b: 'vine' }, { a: 'tengo', b: 'tuve' }, { a: 'pido', b: 'pedí' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros cambian la raíz. {pedir} es regular en «yo».') },
  ],
};
