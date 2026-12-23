import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('El perfecto, el participio y el gerundio'),
  subtitle: T('he venido, has dicho, está orando'),
  section: T('Los verbos'),
  bibleRef: ['LUK.15.18', 'JHN.10.10', 'JHN.13.34'],
  body: C(`Hay otro pasado, formado con el presente de {haber} y el participio: {he venido}. Se llama pretérito perfecto compuesto.

## El participio

{-ar} hace {-ado}: {hablado}. {-er} e {-ir} hacen {-ido}: {comido}, {venido}. Algunos son irregulares: {hecho}, {dicho}, {visto}, {escrito}, {puesto}, {muerto}, {abierto}, {vuelto}.

## Con haber

{he}, {has}, {ha}, {hemos}, {habéis}, {han} + participio. El participio no concuerda: {ella ha venido}. Nada entra entre los dos verbos: {no he visto}. El auxiliar es {haber}, no {tener}.

## Qué dice

Une un hecho pasado con el presente: {he pecado}, y eso pesa ahora. En gran parte de España se usa para lo ocurrido hoy; en América se prefiere muchas veces el pretérito simple.

## El gerundio

{-ar} hace {-ando}; {-er} e {-ir} hacen {-iendo}: {orando}, {comiendo}. Con {estar} muestra la acción en marcha: {está orando}. Algunos cambian: {diciendo}, {durmiendo}, {leyendo}.`),
  vocab: [
    V('haber', 'haber', 'verbo que forma los tiempos compuestos'),
    V('hecho', 'hacer', 'realizado, terminado'),
    V('dicho', 'decir', 'expresado con palabras'),
    V('visto', 'ver', 'percibido con los ojos'),
    V('escrito', 'escribir', 'puesto en papel'),
    V('pecar', 'pecar', 'faltar a la ley de Dios'),
    V('contra', 'contra', 'en oposición a'),
    V('aprender', 'aprender', 'adquirir un conocimiento'),
    V('abundancia', 'abundancia', 'gran cantidad'),
    V('como', 'como', 'del mismo modo que'),
  ],
  rules: [
    { n: '1', text: T('Presente de {haber} + participio sin concordancia.') },
    { n: '2', text: T('Participio: {-ado}, {-ido}; irregulares {hecho}, {dicho}, {visto}, {escrito}, {puesto}.') },
    { n: '3', text: T('{estar} + {-ando} o {-iendo}: acción en marcha.') },
  ],
  notes: [
    { label: T('Antes de otro pasado'), text: T('Con el imperfecto de {haber}, el hecho queda antes de otro: {había venido}. La Reina-Valera usa también {hubo tomado}, de sentido parecido y hoy raro.') },
  ],
  examples: [
    { text: 'he pecado contra el cielo y contra ti', gloss: T('Le falté a Dios y también a ti.') },
    { text: 'yo he venido para que tengan vida', gloss: T('Estoy aquí para que puedan vivir.') },
    { text: 'como yo os he amado', gloss: T('igual que los quise yo') },
  ],
  tables: [
    { caption: T('haber y el participio'), head: [T('Persona'), 'haber', 'hablar', 'venir', 'decir'], rows: [['yo', 'he', 'hablado', 'venido', 'dicho'], ['tú', 'has', 'hablado', 'venido', 'dicho'], ['él, ella, usted', 'ha', 'hablado', 'venido', 'dicho'], ['nosotros', 'hemos', 'hablado', 'venido', 'dicho'], ['vosotros', 'habéis', 'hablado', 'venido', 'dicho'], ['ellos, ustedes', 'han', 'hablado', 'venido', 'dicho']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase es correcta?'), options: [T('Ella ha venida'), T('Ella ha venido'), T('Ella tiene venido')], answer: 1, explanation: T('Con {haber} el participio no cambia, y el auxiliar no es {tener}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con el participio de {ver}: «No he ___ al rey».'), answer: 'visto', hint: T('Es irregular: no termina en {-ido}.'), explanation: T('{ver} hace {visto}: {no he visto}.') },
    { kind: 'choose', prompt: T('{Está orando} quiere decir que él:'), options: [T('ya terminó de orar'), T('ora en este momento'), T('va a orar mañana')], answer: 1, explanation: T('{estar} + gerundio muestra la acción en marcha.') },
    { kind: 'match', prompt: T('Une el infinitivo con el participio.'), pairs: [{ a: 'hacer', b: 'hecho' }, { a: 'poner', b: 'puesto' }, { a: 'morir', b: 'muerto' }, { a: 'volver', b: 'vuelto' }], answer: [0, 1, 2, 3], explanation: T('Los cuatro son irregulares y muy frecuentes en la Biblia.') },
  ],
};
