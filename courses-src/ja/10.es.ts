import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('El orden de la frase'),
  subtitle: T('神はその光を見た (Kami wa sono hikari o mita)'),
  section: T('La frase'),
  bibleRef: ['GEN.1.1', 'JHN.10.11'],
  body: C(`En español el orden común es sujeto, verbo, objeto. En japonés el verbo va al final: sujeto, objeto, verbo.

## Un ejemplo

{イエスは弟子を見た} (Iesu wa deshi o mita) es, pieza por pieza, «Jesús / al discípulo / vio».

## Las partículas sostienen la frase

Cada nombre lleva detrás una partícula que dice su papel. {は} (wa) muestra de quién se habla, {を} (o) muestra lo que recibe la acción, {に} (ni) muestra a quién o adónde. Por eso los nombres pueden cambiar de lugar sin cambiar de papel. El verbo sigue al final.

## A quién y qué

En general, quien recibe va antes de la cosa: {イエスは弟子にパンを与えた} (Iesu wa deshi ni pan o ataeta) «Jesús dio pan al discípulo».

## Cuándo y dónde

El tiempo suele ir pronto en la frase: {今日、イエスは町に来た} (kyō, Iesu wa machi ni kita) «hoy Jesús vino a la ciudad».

## El detalle va antes

Todo lo que describe un nombre va delante de él: {神の子} (Kami no ko) «hijo de Dios», {この人} (kono hito) «esta persona».

## Cómo leer

Busca el verbo al final, después vuelve y mira la partícula de cada nombre.`),
  vocab: [
    V('与える', '与える', 'ataeru, dar'),
    V('創造する', '創造する', 'sōzō suru, crear'),
    V('天', '天', 'ten, cielo'),
    V('地', '地', 'chi, tierra'),
    V('羊', '羊', 'hitsuji, oveja'),
    V('家', '家', 'ie, casa'),
    V('父', '父', 'chichi, padre'),
    V('捨てる', '捨てる', 'suteru, tirar, abandonar; dar (la vida)'),
  ],
  rules: [
    { n: '1', text: T('El verbo cierra la frase.') },
    { n: '2', text: T('La partícula va después del nombre y dice su papel.') },
    { n: '3', text: T('Lo que describe va antes de lo descrito.') },
  ],
  notes: [
    { label: T('Honra en el verbo'), text: T('En Génesis 1:1 el verbo es {創造された} (sōzō sareta) «creó», y no solo {創造した} (sōzō shita). La forma con {された} (sareta) muestra respeto por Dios.') },
  ],
  examples: [
    { text: 'はじめに神は天と地とを創造された', translit: 'Hajime ni Kami wa ten to chi to o sōzō sareta.', gloss: T('En el principio Dios creó el cielo y la tierra.') },
    { text: 'よい羊飼は、羊のために命を捨てる', translit: 'Yoi hitsujikai wa, hitsuji no tame ni inochi o suteru.', gloss: T('El buen pastor da la vida por las ovejas.') },
    { text: '父は子供に本を与えた。', translit: 'Chichi wa kodomo ni hon o ataeta.', gloss: T('El padre dio un libro al niño.') },
  ],
  tables: [
    { caption: T('Pieza por pieza'), head: [T('Pieza'), T('Lectura'), T('Papel')], rows: [['イエスは', 'Iesu wa', T('de quién se habla')], ['弟子に', 'deshi ni', T('a quién')], ['パンを', 'pan o', T('lo que se da')], ['与えた', 'ataeta', T('verbo: dio')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «Jesús vio al discípulo»?'), options: [T('弟子はイエスを見た (deshi wa Iesu o mita)'), T('イエスは弟子を見た (Iesu wa deshi o mita)'), T('イエスは見た弟子を (Iesu wa mita deshi o)')], answer: 1, explanation: T('Quien es visto lleva {を} (o), y el verbo va al final. La opción con {弟子は} (deshi wa) dice que el discípulo vio a Jesús.') },
  exercises: [
    { kind: 'fill', prompt: T('«Comer pan»: {パン} (pan) ___ {食べる} (taberu). Una letra de hiragana.'), answer: 'を', hint: T('Marca lo que recibe la acción.'), explanation: T('El pan recibe la acción de comer, por eso lleva {を} (o).') },
    { kind: 'choose', prompt: T('En {父は弟子に水を与えた} (chichi wa deshi ni mizu o ataeta), ¿quién recibe el agua?'), options: [T('el padre'), T('el discípulo'), T('nadie')], answer: 1, explanation: T('{に} (ni) marca a la persona a quien se da algo.') },
    { kind: 'match', prompt: T('Une la partícula con su papel.'), pairs: [{ a: 'は (wa)', b: T('de quién se habla') }, { a: 'を (o)', b: T('lo que recibe la acción') }, { a: 'に (ni)', b: T('a quién se da') }, { a: 'の (no)', b: T('el dueño') }], answer: [0, 1, 2, 3], explanation: T('La partícula va justo después del nombre al que se refiere.') },
  ],
};
