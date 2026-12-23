import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Para qué sirve el subjuntivo'),
  subtitle: T('ut videat, ne videat, cum esset, eamus'),
  section: T('Participios, gerundio y condición'),
  bibleRef: ['JHN.10.10', 'MAT.7.1', 'GEN.1.26', '1CO.13.11'],
  body: C(`Ya viste el subjuntivo en deseos y en condiciones irreales. Aparece también en frases que dependen de otra.

## Finalidad

{ut} con subjuntivo es «para que»: {venio ut te videam} «vengo para verte». Para negar se usa {ne}: {ne videat} «para que no vea». La Vulgata también dice {ut non}.

## Resultado

Después de {ita}, {tam} o {sic}, {ut} muestra la consecuencia: {ita clamavit ut omnes audirent} «gritó tanto que todos oyeron». Aquí la negación es {ut non}.

## Cum

{cum} con subjuntivo es «cuando» o «como, ya que»: {cum esset servus} «cuando era siervo». No lo confundas con la preposición, que va con ablativo.

## Invitación

En la primera persona del plural, el subjuntivo invita: {eamus} «vamos», {oremus} «oremos».

## Presente o imperfecto

Si el verbo principal está en presente o en futuro, se usa en general el presente: {venio ut videam}. Si está en pasado, el imperfecto: {veni ut viderem} «vine para ver». Cuando {veni} quiere decir «he venido y estoy aquí», el presente también es posible: {veni ut habeant}.`),
  vocab: [
    V('ut', 'ut', 'para que; de modo que; como'),
    V('ne', 'ne', 'para que no'),
    V('ita', 'ita', 'así, de tal modo'),
    V('tam', 'tam', 'tan'),
    V('oro', 'oro', 'orar (inf. orare)'),
    V('clamo', 'clamo', 'gritar, clamar (inf. clamare)'),
    V('imago', 'imago', 'imagen (f., gen. imaginis)'),
    V('similitudo', 'similitudo', 'semejanza (f., gen. similitudinis)'),
    V('parvulus', 'parvulus', 'niño pequeño (m.)'),
  ],
  rules: [
    { n: '1', text: T('{ut} + subjuntivo: finalidad o resultado.') },
    { n: '2', text: T('{cum} + subjuntivo: cuando, ya que. {cum} + ablativo: con.') },
    { n: '3', text: T('En general, principal en presente: subjuntivo presente; en pasado: imperfecto.') },
  ],
  notes: [
    { label: T('Ut con indicativo'), text: T('Con indicativo, o sin verbo, {ut} es «como» o «en cuanto»: {ut parvulus} «como niño», {ut audivit} «en cuanto oyó». El modo del verbo resuelve la duda.') },
  ],
  examples: [
    { text: 'Ego veni ut vitam habeant', gloss: T('Yo vine para que tengan vida.') },
    { text: 'Nolite judicare, ut non judicemini.', gloss: T('No juzguéis, para que no seáis juzgados.') },
    { text: 'Faciamus hominem ad imaginem et similitudinem nostram', gloss: T('Hagamos al hombre a nuestra imagen y semejanza.') },
    { text: 'Cum essem parvulus, loquebar ut parvulus', gloss: T('Cuando yo era niño, hablaba como niño.') },
  ],
  tables: [
    { caption: T('Usos del subjuntivo'), head: [T('Uso'), T('Latín'), T('Sentido')], rows: [[T('finalidad'), 'ut veniat', T('para que venga')], [T('finalidad negativa'), 'ne veniat', T('para que no venga')], [T('resultado'), 'ita ut veniat', T('de modo que viene')], [T('tiempo o causa'), 'cum veniret', T('cuando venía')], [T('invitación'), 'veniamus', T('vengamos')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {loquebar ut parvulus}, {ut} quiere decir:'), options: [T('como'), T('para que'), T('cuando')], answer: 0, explanation: T('Sin subjuntivo detrás, {ut} compara: «como un niño».') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Venio ut te ___» («vengo para verte»; usa {video}).'), answer: 'videam', hint: T('Subjuntivo presente, primera persona del singular.'), explanation: T('La finalidad pide {ut} con subjuntivo. Como {venio} es presente, se usa el presente.') },
    { kind: 'choose', prompt: T('{Cum esset in terra} es:'), options: [T('cuando estaba en la tierra'), T('con él en la tierra'), T('para que estuviera en la tierra')], answer: 0, explanation: T('{cum} seguido de verbo en subjuntivo es «cuando». Como preposición, iría con un ablativo.') },
    { kind: 'match', prompt: T('Une el latín con su sentido.'), pairs: [{ a: 'ut videat', b: T('para que vea') }, { a: 'ne videat', b: T('para que no vea') }, { a: 'videamus', b: T('veamos') }, { a: 'cum videret', b: T('cuando veía') }], answer: [0, 1, 2, 3], explanation: T('{ut} afirma la finalidad, {ne} la niega, {-mus} en subjuntivo invita, y {cum} marca el tiempo.') },
  ],
};
