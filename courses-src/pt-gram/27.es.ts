import { C, T, V } from '../shared.mts';

export default {
  id: 27,
  title: T('Objetos, complemento nominal y agente de la pasiva'),
  subtitle: T('eles verão a Deus, feito por ele'),
  section: T('La oración y sus términos'),
  bibleRef: ['MAT.5.8', 'JHN.1.10', 'LUK.15.12'],
  body: C(`Estos términos completan un sentido. Para distinguirlos, mira qué palabra completan.

## Los objetos

Completan un verbo. El directo va sin preposición pedida: {viu o filho} «vio a su hijo». El indirecto va con la preposición que pide el verbo: {obedeceu ao pai} «obedeció a su padre». Un verbo puede tener los dos: {deu a parte ao filho} «dio la parte al hijo». En {eles verão a Deus} «ellos verán a Dios», el verbo {ver} no pide el {a}: es objeto directo con preposición, normal en español con personas, pero poco común en portugués.

## El complemento nominal

Completa un sustantivo o adjetivo que pide preposición: {obediência à lei} «obediencia a la ley», {cheio de graça} «lleno de gracia». No lo confundas con el adjunto adnominal. Si el término indica quién actúa, es adjunto: {o amor da mãe pelo filho} «el amor de la madre por el hijo», la madre ama. Si indica quién recibe, es complemento: {o amor ao filho} «el amor al hijo».

## El agente de la pasiva

En la voz activa, el sujeto actúa: {ele fez o mundo} «él hizo el mundo». En la pasiva, el sujeto recibe la acción, y quien actúa va con {por} «por»: {o mundo foi feito por ele} «el mundo fue hecho por él».`),
  vocab: [
    V('voz', 'voz', 'voz'),
    V('ativa', 'ativo', 'activa'),
    V('passiva', 'passivo', 'pasiva'),
    V('agente', 'agente', 'agente'),
    V('obediência', 'obediência', 'obediencia'),
    V('feito', 'fazer', 'hecho'),
    V('limpos', 'limpo', 'limpios'),
    V('conheceu', 'conhecer', 'conoció'),
    V('pertence', 'pertencer', 'pertenece'),
  ],
  rules: [
    { n: '1', text: T('Completa verbo: objeto. Completa nombre: complemento nominal.') },
    { n: '2', text: T('El objeto directo de la activa pasa a sujeto de la pasiva.') },
    { n: '3', text: T('Quien actúa en la pasiva va, en general, con {por}.') },
  ],
  notes: [
    { label: T('{o amor de Deus}'), text: T('Fuera de contexto, {o amor de Deus} «el amor de Dios» admite dos lecturas. Si Dios ama, {de Deus} es adjunto adnominal. Si Dios es amado, es complemento nominal. {o amor a Deus} «el amor a Dios» solo admite la segunda.') },
  ],
  examples: [
    { text: 'eles verão a Deus', gloss: T('Ellos verán a Dios. «A Deus» es objeto directo con preposición: «ver» no la pide.') },
    { text: 'o mundo foi feito por ele e o mundo não o conheceu', gloss: T('El mundo fue hecho por él y el mundo no lo conoció. «Por ele» es agente de la pasiva; «o», antes de «conheceu», es objeto directo.') },
    { text: 'E ele repartiu por eles a fazenda', gloss: T('Y él repartió entre ellos la hacienda. La voz es activa: «ele» actúa, y «por eles» quiere decir «entre ellos». No es agente de la pasiva.') },
  ],
  tables: [
    { caption: T('De la activa a la pasiva'), head: [T('Voz activa'), T('Voz pasiva')], rows: [['Deus criou a luz.', 'A luz foi criada por Deus.'], ['O pai viu o filho.', 'O filho foi visto pelo pai.'], ['Os pastores guardam a ovelha.', 'A ovelha é guardada pelos pastores.'], ['Ele fará a paz.', 'A paz será feita por ele.']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {eles verão a Deus}, {a Deus} es:'), options: [T('objeto directo con preposición'), T('objeto indirecto'), T('complemento nominal')], answer: 0, explanation: T('{ver} es transitivo directo. La preposición aparece por énfasis o reverencia.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa a la pasiva: {Ele criou a luz} «Él creó la luz», «A luz foi ___ por ele».'), answer: 'criada', hint: T('El participio concuerda con el sujeto de la pasiva.'), explanation: T('{a luz} es femenino singular, y el participio de {criar} toma esa forma.') },
    { kind: 'choose', prompt: T('En {a obediência à lei}, {à lei} es:'), options: [T('complemento nominal'), T('objeto indirecto'), T('agente de la pasiva')], answer: 0, explanation: T('Completa el nombre {obediência}. Si completara {obedecer}, sería objeto indirecto.') },
    { kind: 'match', prompt: T('¿Qué término está entre paréntesis?'), pairs: [{ a: 'Ela partiu (o pão).', b: T('objeto directo') }, { a: 'Ela obedece (ao pai).', b: T('objeto indirecto') }, { a: 'A luz foi feita (por Deus).', b: T('agente de la pasiva') }, { a: 'Ele é fiel (à promessa).', b: T('complemento nominal') }], answer: [0, 1, 2, 3], explanation: T('{partiu} y {obedece} son verbos; {fiel} es adjetivo; {foi feita} es voz pasiva.') },
  ],
};
