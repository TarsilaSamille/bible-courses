import { C, T, V } from '../shared.mts';

export default {
  id: 37,
  title: T('Lectura: el hijo perdido'),
  subtitle: T('Lc 15.11-24'),
  section: T('Lecturas'),
  bibleRef: ['LUK.15.11-24'],
  body: C(`Esta historia junta casi todo lo que se ha visto sobre los verbos. El narrador usa un pasado, y los personajes usan otro.

## El escenario y los hechos (v. 11-16)

{Un homme avait deux fils}: imperfecto, el escenario. Después vienen los hechos en {passé simple}: {partit}, {dissipa}, {survint}, {commença}, {alla}. {personne ne lui en donnait} vuelve al imperfecto: día tras día, nadie le daba. {en} son las {carouges}, la comida de los cerdos.

## Lo que piensa (v. 17-19)

{je meurs de faim!} es presente. Los planes van en futuro: {Je me lèverai, j’irai}, {je lui dirai}. La confesión usa el pasado del habla: {j’ai péché contre le ciel et contre toi}. {traite-moi} es imperativo.

## El padre (v. 20-24)

{Comme il était encore loin} da el escenario; {son père le vit}, {il courut} son los hechos. Las órdenes son de {vous}, a los siervos: {Apportez}, {mettez-lui}, {Amenez}, {tuez-le}. En {mettez-lui un anneau au doigt}, {lui} es «a él».

{mon fils que voici était mort, et il est revenu à la vie}: el imperfecto dice cómo estaba, y el {passé composé}, lo que pasó.`),
  vocab: [
    V('dissiper', 'dissiper', 'malgastar'),
    V('famine', 'famine', 'hambruna'),
    V('survenir', 'survenir', 'sobrevenir'),
    V('digne', 'digne', 'digno'),
    V('robe', 'robe', 'túnica, vestido'),
    V('anneau', 'anneau', 'anillo'),
    V('doigt', 'doigt', 'dedo'),
    V('soulier', 'soulier', 'zapato, calzado'),
    V('veau', 'veau', 'becerro'),
    V('gras', 'gras', 'gordo'),
    V('perdu', 'perdre', 'perdido'),
    V('retrouver', 'retrouver', 'reencontrar'),
  ],
  rules: [
    { n: '1', text: T('Narrador: {passé simple} para los hechos, imperfecto para el escenario.') },
    { n: '2', text: T('Personajes que hablan: {passé composé}, presente, futuro, imperativo.') },
    { n: '3', text: T('{le} es objeto directo, {lui} es «a él»: {tuez-le}, {mettez-lui}.') },
  ],
  notes: [
    { label: T('que voici'), text: T('{voici} muestra algo cercano: «he aquí, aquí está». {mon fils que voici} es «este hijo mío, que está aquí». Es más frecuente oír {voici mon fils} «aquí está mi hijo».') },
  ],
  examples: [
    { text: 'une grande famine survint dans ce pays', gloss: T('Una gran hambruna sobrevino en aquel país.') },
    { text: 'je ne suis plus digne d’être appelé ton fils', gloss: T('Ya no soy digno de ser llamado hijo tuyo.') },
    { text: 'mettez-lui un anneau au doigt, et des souliers aux pieds', gloss: T('Ponedle un anillo en el dedo y calzado en los pies.') },
    { text: 'il était perdu, et il est retrouvé', gloss: T('Estaba perdido, y ha sido hallado.') },
  ],
  tables: [
    { caption: T('Los verbos de la historia'), head: [T('Forma'), T('Infinitivo'), T('Tiempo')], rows: [['avait', 'avoir', T('imperfecto')], ['partit', 'partir', 'passé simple'], ['irai', 'aller', T('futuro')], ['ai péché', 'pécher', 'passé composé'], ['courut', 'courir', 'passé simple'], ['apportez', 'apporter', T('imperativo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Un homme avait deux fils}, el imperfecto sirve para:'), options: [T('dar una orden'), T('presentar el escenario'), T('anunciar el futuro')], answer: 1, explanation: T('La situación ya existía cuando empiezan los hechos en {passé simple}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Je me lèverai, j’___ vers mon père» (aller, futuro).'), answer: 'irai', hint: T('La raíz no se parece al infinitivo.'), explanation: T('{aller} hace el futuro con la raíz {ir-}.') },
    { kind: 'choose', prompt: T('¿Quién recibe las órdenes {Apportez} y {Amenez}?'), options: [T('el hijo menor'), T('los siervos'), T('el hijo mayor')], answer: 1, explanation: T('El versículo 22 dice {le père dit à ses serviteurs}, y el verbo está en {vous} porque son varios.') },
    { kind: 'match', prompt: T('Une la forma con el infinitivo.'), pairs: [{ a: 'vit', b: 'voir' }, { a: 'meurs', b: 'mourir' }, { a: 'mettez', b: 'mettre' }, { a: 'dirai', b: 'dire' }], answer: [0, 1, 2, 3], explanation: T('{vit} es {passé simple}, {meurs} es presente, {mettez} es imperativo y {dirai} es futuro.') },
  ],
};
