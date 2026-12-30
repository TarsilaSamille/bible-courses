import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('La voz pasiva'),
  subtitle: T('wird geliebt, wurde gebaut'),
  section: T('Los verbos'),
  bibleRef: ['MAT.7.7', 'JHN.1.3', 'LUK.15.24'],
  body: C(`En la pasiva, el sujeto recibe la acción. El alemán usa {werden} y el participio al final: {Das Haus wird gebaut} «la casa está siendo construida».

## Los tiempos

Basta cambiar {werden}: {wird gebaut} «es construida», {wurde gebaut} «fue construida», {wird gebaut werden} «será construida». En el {Perfekt}, el participio de {werden} pierde {ge-} y pasa a {worden}: {ist gebaut worden}.

## Quién lo hizo

El agente va con {von} y dativo: {Er wird von Gott geliebt} «él es amado por Dios». El medio va con {durch} y acusativo: {durch das Wort} «por medio de la palabra».

## Acción o estado

{Die Tür wird geschlossen} «la puerta es cerrada»: alguien la cierra. {Die Tür ist geschlossen} «la puerta está cerrada»: es el resultado. Es la diferencia entre «ser» y «estar».

## man

Muchas veces se prefiere {man} «uno, se»: {Man baut ein Haus} «se construye una casa». El verbo va en singular.

## En la Biblia de 1912

A veces falta {worden}: {Alle Dinge sind durch dasselbe gemacht}. Hoy se diría {sind … gemacht worden}.`),
  vocab: [
    V('bauen', 'bauen', 'construir'),
    V('schließen', 'schließen', 'cerrar'),
    V('man', 'man', 'uno, se'),
    V('bitten', 'bitten', 'pedir'),
    V('auftun', 'auftun', 'abrir (antiguo)'),
    V('verloren', 'verlieren', 'perdido'),
    V('gefunden', 'finden', 'hallado'),
    V('trösten', 'trösten', 'consolar'),
    V('dasselbe', 'dasselbe', 'lo mismo; él (el Verbo)'),
  ],
  rules: [
    { n: '1', text: T('Pasiva: {werden} + participio al final.') },
    { n: '2', text: T('Agente: {von} + dativo. Medio: {durch} + acusativo.') },
    { n: '3', text: T('{wird geschlossen} es acción; {ist geschlossen} es estado.') },
  ],
  notes: [
    { label: T('worden y geworden'), text: T('En la pasiva se dice {worden}: {Er ist gefunden worden} «él ha sido hallado». Cuando {werden} es «volverse», el participio es {geworden}: {Er ist alt geworden} «se ha hecho viejo».') },
  ],
  examples: [
    { text: 'Bittet, so wird euch gegeben', gloss: T('Pedid, y se os dará.') },
    { text: 'Alle Dinge sind durch dasselbe gemacht', gloss: T('Todas las cosas fueron hechas por medio de él (el Verbo).') },
    { text: 'er war verloren und ist gefunden worden', gloss: T('Estaba perdido y ha sido hallado.') },
    { text: 'Die Kinder werden von der Mutter gerufen.', gloss: T('Los niños son llamados por la madre.') },
  ],
  tables: [
    { caption: T('La pasiva en los tiempos'), head: [T('Tiempo'), T('Alemán'), T('Sentido')], rows: [[T('presente'), 'Es wird gebaut.', T('es construido')], ['Präteritum', 'Es wurde gebaut.', T('fue construido')], ['Perfekt', 'Es ist gebaut worden.', T('ha sido construido')], [T('futuro'), 'Es wird gebaut werden.', T('será construido')]] },
  ],
  exercise: { kind: 'choose', prompt: T('«La casa fue construida» es:'), options: [T('Das Haus wurde gebaut.'), T('Das Haus wurde bauen.'), T('Das Haus hat gebaut.')], answer: 0, explanation: T('Pasado de {werden} más el participio {gebaut}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Er wird ___ Gott geliebt» («Él es amado por Dios»).'), answer: 'von', hint: T('Preposición del agente, con dativo.'), explanation: T('Quien actúa en la pasiva va con {von}; {durch} indica el medio.') },
    { kind: 'choose', prompt: T('«Die Tür ist geschlossen» expresa:'), options: [T('un estado'), T('una acción en curso'), T('una acción futura')], answer: 0, explanation: T('{sein} con participio muestra el resultado; la acción en curso usa {werden}.') },
    { kind: 'match', prompt: T('Une el alemán con su sentido.'), pairs: [{ a: 'wird gerufen', b: T('es llamado') }, { a: 'wurde gerufen', b: T('fue llamado') }, { a: 'wird gerufen werden', b: T('será llamado') }, { a: 'hat gerufen', b: T('ha llamado') }], answer: [0, 1, 2, 3], explanation: T('Solo {hat gerufen} es voz activa: ahí el sujeto es quien llama.') },
  ],
};
