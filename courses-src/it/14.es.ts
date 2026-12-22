import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('La voz pasiva'),
  subtitle: T('è scritto, fu fatto, si vende'),
  section: T('Los pronombres y la pasiva'),
  bibleRef: ['JHN.1.3', 'JHN.1.10', 'MAT.5.4'],
  body: C(`En la pasiva, el sujeto recibe la acción. Se hace con {essere} + participio: {il libro è scritto da Luca} «el libro es escrito por Lucas».

## El tiempo está en essere

{è scritto} «es escrito», {fu scritto} «fue escrito», {sarà scritto} «será escrito», {è stato scritto} «ha sido escrito». El auxiliar nunca es {avere}, ni siquiera en el pasado compuesto.

## El participio concuerda

{la lettera è scritta}, {i libri sono scritti}, {le parole furono scritte}.

## da, el autor

«Por» es {da}, que se une al artículo: {dal padre} «por el padre». Para la persona por medio de quien se hace, se usa {per mezzo di}.

## venire y si

{venire} en lugar de {essere} muestra la acción ocurriendo: {la porta viene aperta} «la puerta es abierta en ese momento». Y {si} hace una pasiva sin autor: {si vende una casa} «se vende una casa», {si vendono case} «se venden casas». El verbo concuerda con la cosa.`),
  vocab: [
    V('scrivere', 'scrivere', 'escribir'),
    V('lettera', 'lettera', 'carta, letra'),
    V('vendere', 'vendere', 'vender'),
    V('aperto', 'aprire', 'abierto'),
    V('porta', 'porta', 'puerta'),
    V('da', 'da', 'por, de (origen)'),
    V('consolare', 'consolare', 'consolar'),
    V('chiamare', 'chiamare', 'llamar'),
    V('afflitto', 'afflitto', 'afligido'),
  ],
  rules: [
    { n: '1', text: T('Pasiva = {essere} en el tiempo correcto + participio que concuerda.') },
    { n: '2', text: T('El autor va con {da}.') },
    { n: '3', text: T('{si} + verbo: singular con una cosa, plural con varias.') },
  ],
  notes: [
    { label: T('Dos sentidos de è aperta'), text: T('{la porta è aperta} puede ser «está abierta» o «es abierta». Con {viene aperta} solo queda la acción.') },
  ],
  examples: [
    { text: 'e il mondo fu fatto per mezzo di lui', gloss: T('Y el mundo fue hecho por medio de él.') },
    { text: 'perché saranno consolati', gloss: T('Porque serán consolados.') },
    { text: 'Qui si vendono libri.', gloss: T('Aquí se venden libros.') },
  ],
  tables: [
    { caption: T('La pasiva en cada tiempo'), head: [T('Tiempo'), T('«La carta… escrita»')], rows: [[T('presente'), 'è scritta'], ['imperfetto', 'era scritta'], ['passato prossimo', 'è stata scritta'], ['passato remoto', 'fu scritta'], [T('futuro'), 'sarà scritta']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Las palabras fueron escritas» es:'), options: [T('Le parole furono scritto'), T('Le parole fu scritte'), T('Le parole furono scritte')], answer: 2, explanation: T('{parole} es femenino plural: verbo en plural y participio en {-e}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Il libro è scritto ___ Luca».'), answer: 'da', hint: T('Quien hizo la acción.'), explanation: T('El autor de la pasiva va con {da}.') },
    { kind: 'choose', prompt: T('El auxiliar en {è stato scritto} es:'), options: [T('avere'), T('venire'), T('essere')], answer: 2, explanation: T('{è} y {stato} vienen los dos de {essere}.') },
    { kind: 'match', prompt: T('Une la activa con la pasiva.'), pairs: [{ a: 'scrive', b: 'è scritto' }, { a: 'scriverà', b: 'sarà scritto' }, { a: 'scriveva', b: 'era scritto' }, { a: 'ha scritto', b: 'è stato scritto' }], answer: [0, 1, 2, 3], explanation: T('El tiempo del verbo activo pasa a {essere}.') },
  ],
};
