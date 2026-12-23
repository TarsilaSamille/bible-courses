import { C, T, V } from '../shared.mts';

export default {
  id: 12,
  title: T('La crasis'),
  subtitle: T('à luz, às três horas, a Deus'),
  section: T('El régimen, la crasis y los pronombres'),
  bibleRef: ['GEN.1.5', 'PSA.23.2', 'MAT.6.13'],
  body: C(`La crasis es la fusión de dos sonidos {a} en uno solo. En la escritura aparece con el acento grave: {à}. El español no la marca: escribe «a la».

## De dónde viene

Casi siempre, de la preposición {a} «a» con el artículo {a} «la»: {obedecer a} + {a lei} da {obedecer à lei} «obedecer a la ley». También de la preposición con {aquele}, {aquela}, {aquilo} «aquel, aquella, aquello»: {àquele homem} «a aquel hombre».

## La prueba

Cambia el nombre femenino por uno masculino. Si aparece {ao}, usa {à}: {fui ao templo} «fui al templo», {fui à cidade} «fui a la ciudad». Si aparece solo {o}, no hay crasis: {vi o templo} «vi el templo», {vi a cidade} «vi la ciudad».

## Casos comunes con acento

En las horas, {às três horas} «a las tres», y en locuciones femeninas: {à noite} «por la noche», {às vezes} «a veces», {à direita} «a la derecha».

## Sin acento

No hay artículo femenino, y por eso no hay crasis, ante verbo, {começou a orar} «empezó a orar»; ante nombre masculino, {a Pedro} «a Pedro»; ante pronombre personal, {a mim} «a mí»; ni cuando {a} está en singular y el nombre en plural: {a águas tranquilas} «a aguas tranquilas».`),
  vocab: [
    V('crase', 'crase', 'crasis'),
    V('acento', 'acento', 'acento, tilde'),
    V('lei', 'lei', 'ley'),
    V('cidade', 'cidade', 'ciudad'),
    V('noite', 'noite', 'noche'),
    V('hora', 'hora', 'hora'),
    V('águas', 'água', 'aguas'),
    V('chamou', 'chamar', 'llamó'),
  ],
  rules: [
    { n: '1', text: T('{a} preposición + {a} artículo da {à}.') },
    { n: '2', text: T('Si el masculino pide {ao}, el femenino pide {à}.') },
    { n: '3', text: T('Ante verbo, nombre masculino y pronombre personal, {a} va sin acento.') },
  ],
  notes: [
    { label: T('Cuándo es opcional'), text: T('Ante posesivo femenino en singular, el artículo es libre, y la crasis también: {a minha alma} o {à minha alma}, con el sentido de «a mi alma». Lo mismo ocurre después de {até} «hasta»: {até a porta} o {até à porta} «hasta la puerta».') },
  ],
  examples: [
    { text: 'E Deus chamou à luz Dia', gloss: T('Y Dios llamó a la luz Día. En masculino sería «chamou ao céu»: por eso «à luz».') },
    { text: 'guia-me mansamente a águas tranquilas', gloss: T('Me guía mansamente a aguas tranquilas. «A» en singular ante nombre plural: solo preposición, sin acento.') },
    { text: 'não nos induzas à tentação', gloss: T('No nos induzcas a la tentación. «Induzir a» más «a tentação».') },
  ],
  tables: [
    { caption: T('Con o sin acento'), head: [T('Ejemplo'), T('Acento'), T('Razón')], rows: [['fui à cidade', T('sí'), 'fui ao templo'], ['às três horas', T('sí'), T('hora')], ['à noite', T('sí'), T('locución femenina')], ['começou a orar', T('no'), T('verbo')], ['disse a Pedro', T('no'), T('nombre masculino')], ['falou a mim', T('no'), T('pronombre personal')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿En qué frase {a} está bien sin acento?'), options: [T('Ele começou a orar.'), T('Ele obedece a lei.'), T('Ele chegou as três horas.')], answer: 0, explanation: T('Ante verbo no hay artículo. Las otras piden {obedece à lei} y {às três horas}.') },
  exercises: [
    { kind: 'fill', prompt: T('Junta la preposición {a} con {aquela}: «Respondeu ___ mulher» («Respondió a aquella mujer»).'), answer: 'àquela', hint: T('Los dos sonidos iguales se vuelven uno, con acento grave.'), explanation: T('{responder a} pide la preposición, que se funde con el comienzo del demostrativo.') },
    { kind: 'choose', prompt: T('{fui ao templo} muestra que se escribe:'), options: [T('fui à cidade'), T('fui a cidade'), T('fui há cidade')], answer: 0, explanation: T('Si el masculino pide {ao}, el femenino pide {à}. {há} es forma del verbo {haver}.') },
    { kind: 'match', prompt: T('Une el ejemplo con la explicación.'), pairs: [{ a: 'às três horas', b: T('crasis: indicación de hora') }, { a: 'à noite', b: T('crasis: locución femenina') }, { a: 'a orar', b: T('sin crasis: verbo') }, { a: 'a Paulo', b: T('sin crasis: nombre masculino') }], answer: [0, 1, 2, 3], explanation: T('Donde no puede haber artículo femenino, no hay crasis.') },
  ],
};
