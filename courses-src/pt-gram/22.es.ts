import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('La puntuación'),
  subtitle: T('Pai, pequei. Disse: Cala-te.'),
  section: T('El período'),
  bibleRef: ['LUK.15.21', 'JHN.14.6', 'MRK.4.39'],
  body: C(`La puntuación muestra cómo está armada la frase. La coma no marca simplemente la pausa de la respiración: separa términos.

## Dónde no entra la coma

No se separa el sujeto del verbo, ni el verbo de su objeto. {Os discípulos seguiram Jesus} «Los discípulos siguieron a Jesús» va sin coma.

## Dónde entra

Aísla el vocativo, {Pai, pequei} «Padre, pequé»; aísla la aposición, {Davi, o rei, cantou} «David, el rey, cantó»; separa elementos de una lista, {fé, esperança e amor} «fe, esperanza y amor»; marca el adjunto adverbial largo puesto al comienzo, {naquele dia de festa, ele voltou} «aquel día de fiesta, volvió»; y va antes de {mas} «pero».

## Los otros signos

El punto y coma separa partes mayores: {Eu sou a porta; quem entra vive} «Yo soy la puerta; quien entra vive». Los dos puntos anuncian el discurso directo, una lista o una explicación. Las comillas o la raya marcan el discurso directo. En la Almeida, este va solo tras dos puntos, con mayúscula: {Disse-lhe Jesus: Vem} «Le dijo Jesús: Ven». El portugués no usa los signos de apertura «¿» y «¡».`),
  vocab: [
    V('pontuação', 'pontuação', 'puntuación'),
    V('ponto', 'ponto', 'punto'),
    V('aspas', 'aspas', 'comillas'),
    V('travessão', 'travessão', 'raya'),
    V('pausa', 'pausa', 'pausa'),
    V('céu', 'céu', 'cielo'),
    V('cala-te', 'calar', 'cállate'),
    V('aquieta-te', 'aquietar', 'aquiétate'),
  ],
  rules: [
    { n: '1', text: T('No pongas coma entre sujeto y verbo ni entre verbo y objeto.') },
    { n: '2', text: T('El vocativo y la aposición explicativa van aislados por comas.') },
    { n: '3', text: T('Los dos puntos anuncian lo que viene: discurso directo, lista o explicación.') },
  ],
  notes: [
    { label: T('La coma cambia el sentido'), text: T('En {Pedro, chama João} «Pedro, llama a Juan», hablo con Pedro y doy una orden: {Pedro} es vocativo. En {Pedro chama João} «Pedro llama a Juan», hablo de Pedro: es el sujeto.') },
  ],
  examples: [
    { text: 'Pai, pequei contra o céu e perante ti', gloss: T('Padre, pequé contra el cielo y ante ti. La coma aísla el vocativo «Pai».') },
    { text: 'Eu sou o caminho, e a verdade, e a vida', gloss: T('Yo soy el camino, y la verdad, y la vida. La coma antes de cada «e» acompaña la repetición y da peso a cada nombre.') },
    { text: 'disse ao mar: Cala-te, aquieta-te', gloss: T('Dijo al mar: Calla, aquiétate. Los dos puntos anuncian el discurso directo; la coma separa dos órdenes.') },
  ],
  tables: [
    { caption: T('Usos de la coma'), head: [T('Uso'), T('Ejemplo')], rows: [[T('vocativo'), 'Maria, não temas.'], [T('aposición'), 'João, o profeta, veio.'], [T('lista'), 'Viu a luz, o céu e a terra.'], [T('adjunto antepuesto'), 'No fim da longa noite, veio a luz.'], [T('oposición'), 'Chamou, mas ninguém ouviu.']] },
  ],
  exercise: { kind: 'choose', prompt: T('Alguien habla con María y le pide que no tema. ¿Cuál es la puntuación correcta?'), options: [T('Maria não temas.'), T('Maria, não temas.'), T('Maria não, temas.')], answer: 1, explanation: T('{Maria} es vocativo y va aislado por coma.') },
  exercises: [
    { kind: 'fill', prompt: T('El signo que aísla {Pai} en {Pai, pequei} se llama, en portugués, ___.'), answer: 'vírgula', hint: T('Palabra femenina y esdrújula, con acento.'), explanation: T('Es el signo que separa el vocativo del resto de la frase.') },
    { kind: 'choose', prompt: T('¿En qué frase está mal la coma?'), options: [T('Pedro, o pescador, seguiu Jesus.'), T('Os discípulos, seguiram Jesus.'), T('Ele chamou, mas ninguém veio.')], answer: 1, explanation: T('Separa el sujeto del verbo. En las otras, aísla una aposición y marca una oposición.') },
    { kind: 'match', prompt: T('¿Por qué hay coma?'), pairs: [{ a: 'Pedro, vem!', b: T('vocativo') }, { a: 'Paulo, o apóstolo, escreveu.', b: T('aposición') }, { a: 'Trouxe pão, água e sal.', b: T('lista') }, { a: 'No fim daquele longo dia, ele voltou.', b: T('adjunto adverbial al comienzo') }], answer: [0, 1, 2, 3], explanation: T('Pregunta si el término llama, explica, suma o da la circunstancia.') },
  ],
};
