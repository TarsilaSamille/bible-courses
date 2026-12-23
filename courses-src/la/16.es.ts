import { C, T, V } from '../shared.mts';

export default {
  id: 16,
  title: T('La voz pasiva'),
  subtitle: T('amatur, amabitur, amatus est'),
  section: T('Los tiempos del verbo y los modos'),
  bibleRef: ['JHN.1.6', 'JHN.3.18', 'JHN.14.21'],
  body: C(`En la voz pasiva el sujeto recibe la acción: {servus vocatur} «el siervo es llamado».

## Una sola palabra

En el presente, el imperfecto y el futuro, la pasiva se hace con los finales {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}, los mismos de los deponentes: {amor} «soy amado», {amabatur} «era amado», {amabitur} «será amado». En la tercera y la cuarta conjugación el futuro es {mittetur}, {audietur}.

## Dos palabras

El perfecto usa el participio pasivo con {sum}: {amatus est} «fue amado». El participio viene de la cuarta parte del verbo y concuerda con el sujeto: {Maria vocata est}, {verba audita sunt}.

## Un error común

{vocatus est} no es «es llamado», aunque {est} sea «es». El sentido es de pasado: «fue llamado».

## Por quién

La persona que actúa va en ablativo con {a} o {ab}: {a Deo missus}. {ab} aparece ante vocal y ante {h}; {a} aparece ante muchas consonantes. La cosa usada va en ablativo sin preposición: {verbo vocatus est} «fue llamado con una palabra».`),
  vocab: [
    V('amatus', 'amo', 'amado'),
    V('missus', 'mitto', 'enviado'),
    V('vocatus', 'voco', 'llamado'),
    V('judico', 'judico', 'juzgar (inf. judicare)'),
    V('salvo', 'salvo', 'salvar (inf. salvare)'),
    V('aperio', 'aperio', 'abrir (inf. aperire)'),
    V('a', 'a', 'por, de (+ ablativo)'),
    V('jam', 'jam', 'ya'),
    V('altissimus', 'altus', 'altísimo'),
  ],
  rules: [
    { n: '1', text: T('Finales pasivos: {-r}, {-ris}, {-tur}, {-mur}, {-mini}, {-ntur}.') },
    { n: '2', text: T('Perfecto pasivo: participio + {sum}, con sentido de pasado.') },
    { n: '3', text: T('Persona que actúa: {a} o {ab} + ablativo. Cosa usada: solo ablativo.') },
  ],
  notes: [
    { label: T('La vocal del futuro'), text: T('En {amabitur} hay {i}, pero «tú» es {amaberis}, con {e}. En {mittitur} «es enviado» y {mittetur} «será enviado», una sola vocal separa presente y futuro.') },
  ],
  examples: [
    { text: 'Fuit homo missus a Deo', gloss: T('Hubo un hombre enviado por Dios.') },
    { text: 'Qui autem diligit me, diligetur a Patre meo', gloss: T('Y el que me ama será amado por mi Padre.') },
    { text: 'qui autem non credit, jam judicatus est', gloss: T('Pero el que no cree ya ha sido juzgado.') },
  ],
  tables: [
    { caption: T('La pasiva de amo'), head: [T('Persona'), T('Presente'), T('Imperfecto'), T('Futuro'), T('Perfecto')], rows: [[T('yo'), 'amor', 'amabar', 'amabor', 'amatus sum'], [T('tú'), 'amaris', 'amabaris', 'amaberis', 'amatus es'], [T('él'), 'amatur', 'amabatur', 'amabitur', 'amatus est'], [T('nosotros'), 'amamur', 'amabamur', 'amabimur', 'amati sumus'], [T('vosotros'), 'amamini', 'amabamini', 'amabimini', 'amati estis'], [T('ellos'), 'amantur', 'amabantur', 'amabuntur', 'amati sunt']] },
  ],
  exercise: { kind: 'choose', prompt: T('{amatus est} es:'), options: [T('será amado'), T('fue amado'), T('amó')], answer: 1, explanation: T('Participio pasivo con {est} forma el perfecto pasivo. «Amó» es {amavit}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Servus a domino ___» («el siervo es llamado por el señor»; usa {voco}).'), answer: 'vocatur', hint: T('Presente pasivo, una sola palabra.'), explanation: T('En el presente la pasiva cambia {-t} por {-tur}.') },
    { kind: 'choose', prompt: T('«Por el rey», con verbo pasivo, es:'), options: [T('a regem'), T('a rege'), T('a regis')], answer: 1, explanation: T('{a} pide ablativo, y el ablativo de {rex} es {rege}.') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'mittit', b: T('envía') }, { a: 'mittitur', b: T('es enviado') }, { a: 'mittetur', b: T('será enviado') }, { a: 'missus est', b: T('fue enviado') }], answer: [0, 1, 2, 3], explanation: T('{-t} es activo, {-tur} es pasivo, y el perfecto pasivo tiene dos palabras.') },
  ],
};
