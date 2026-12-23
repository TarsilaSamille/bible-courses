import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Verbos que se separan'),
  subtitle: T('aufstehen: ich stehe auf'),
  section: T('Los verbos'),
  bibleRef: ['REV.3.20', 'PSA.121.1', 'JHN.1.11'],
  body: C(`Muchos verbos llevan delante una pequeña palabra, como {auf}, {an}, {aus}, {ein}, {mit}, {vor}, {zu}, {zurück}. Ella cambia el sentido: {stehen} es «estar de pie»; {aufstehen}, «levantarse».

## En presente va al final

{Ich stehe um sechs Uhr auf} «me levanto a las seis». El verbo conjugado queda en segundo lugar y la partícula cierra la frase. Por eso, lee hasta el punto antes de traducir: {Er macht die Tür auf} es «él abre la puerta»; {Er macht die Tür zu}, «él cierra la puerta».

## Cuándo queda unida

En el infinitivo, la palabra va entera: {Ich will aufstehen} «quiero levantarme». Si hay {zu}, entra en medio: {aufzustehen}. En una oración con el verbo al final también va entera: {dass er aufsteht} «que él se levanta».

## Cómo reconocerla

La fuerza de la voz cae en la partícula: AUFstehen, ANkommen «llegar». Así se distingue de los prefijos que no se separan, tema de la próxima lección.`),
  vocab: [
    V('aufstehen', 'aufstehen', 'levantarse'),
    V('ankommen', 'ankommen', 'llegar'),
    V('anklopfen', 'anklopfen', 'llamar a la puerta'),
    V('aufnehmen', 'aufnehmen', 'acoger, recibir'),
    V('aufheben', 'aufheben', 'levantar, alzar'),
    V('einschlafen', 'einschlafen', 'dormirse'),
    V('zurückkommen', 'zurückkommen', 'volver'),
    V('aufmachen', 'aufmachen', 'abrir'),
    V('zumachen', 'zumachen', 'cerrar'),
    V('stehen', 'stehen', 'estar de pie'),
  ],
  rules: [
    { n: '1', text: T('En presente, la partícula va al final de la oración.') },
    { n: '2', text: T('En el infinitivo y con el verbo al final, todo va junto.') },
    { n: '3', text: T('La fuerza cae en la partícula: AUFstehen.') },
  ],
  notes: [
    { label: T('Busca la palabra correcta'), text: T('Antes de buscar el verbo, mira si hay una partícula suelta al final. En {Er kommt morgen an}, el verbo que hay que buscar es {ankommen}, y no {kommen}.') },
  ],
  examples: [
    { text: 'ich stehe vor der Tür und klopfe an', gloss: T('Estoy a la puerta y llamo.') },
    { text: 'Ich hebe meine Augen auf zu den Bergen', gloss: T('Alzo mis ojos a los montes.') },
    { text: 'und die Seinen nahmen ihn nicht auf', gloss: T('Y los suyos no lo recibieron.') },
    { text: 'Das Kind schläft bald ein.', gloss: T('El niño se duerme pronto.') },
  ],
  tables: [
    { caption: T('La misma base, otra partícula'), head: [T('Infinitivo'), T('Presente'), T('Sentido')], rows: [['aufmachen', 'er macht auf', T('él abre')], ['zumachen', 'er macht zu', T('él cierra')], ['ankommen', 'er kommt an', T('él llega')], ['zurückkommen', 'er kommt zurück', T('él vuelve')], ['mitkommen', 'er kommt mit', T('él viene también')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«Me levanto a las seis» es:'), options: [T('Ich aufstehe um sechs.'), T('Ich auf stehe um sechs.'), T('Ich stehe um sechs auf.')], answer: 2, explanation: T('El verbo queda en segundo lugar y {auf} va al final.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {aufmachen}: «Er macht die Tür ___» («Él abre la puerta»).'), answer: 'auf', hint: T('Falta la partícula del verbo.'), explanation: T('La partícula se suelta y cierra la frase.') },
    { kind: 'choose', prompt: T('¿Qué verbo se busca en el diccionario para «Er kommt heute zurück»?'), options: [T('kommen'), T('ankommen'), T('zurückkommen')], answer: 2, explanation: T('{zurück} al final pertenece al verbo: «él vuelve hoy».') },
    { kind: 'match', prompt: T('Une el verbo con su sentido.'), pairs: [{ a: 'aufstehen', b: T('levantarse') }, { a: 'ankommen', b: T('llegar') }, { a: 'einschlafen', b: T('dormirse') }, { a: 'zumachen', b: T('cerrar') }], answer: [0, 1, 2, 3], explanation: T('{ein} en {einschlafen} marca la entrada en el sueño; {zu} en {zumachen} marca el cierre.') },
  ],
};
