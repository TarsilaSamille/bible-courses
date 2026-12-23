import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('La coordinación'),
  subtitle: T('e, mas, ou, portanto, pois'),
  section: T('El período'),
  bibleRef: ['MAT.26.41', '1CO.13.7', 'ROM.8.31'],
  body: C(`En un período compuesto, las oraciones pueden quedar una al lado de otra, sin que una sea término de la otra. Son las oraciones coordinadas.

## Sin conjunción

La coordinada que no lleva conjunción se llama {assindética}, asindética: {tudo crê, tudo espera} «todo lo cree, todo lo espera». La que lleva conjunción se llama {sindética}.

## Cinco relaciones

La aditiva suma: {vigiai e orai} «velad y orad». La adversativa opone: {o espírito está pronto, mas a carne é fraca} «el espíritu está pronto, pero la carne es débil». La alternativa pone elección o turno: {ou fala, ou cala} «o habla, o calla». La conclusiva saca una consecuencia: {creio, portanto falo} «creo, por tanto hablo». La explicativa justifica lo dicho: {alegrai-vos, porque o Senhor está perto} «alegraos, porque el Señor está cerca».

## Las dos caras de {pois}

Antes del verbo, al comienzo de la oración, {pois} explica: {não temas, pois Deus está contigo} «no temas, pues Dios está contigo». Después del verbo, aislado por coma, concluye: {Deus está contigo; não temas, pois} «Dios está contigo; no temas, pues». En el segundo caso equivale a {portanto} «por tanto».`),
  vocab: [
    V('coordenada', 'coordenada', 'coordinada'),
    V('mas', 'mas', 'pero'),
    V('ou', 'ou', 'o'),
    V('portanto', 'portanto', 'por tanto'),
    V('pois', 'pois', 'pues'),
    V('espírito', 'espírito', 'espíritu'),
    V('carne', 'carne', 'carne'),
    V('fraca', 'fraco', 'débil'),
    V('suporta', 'suportar', 'soporta'),
  ],
  rules: [
    { n: '1', text: T('Coordinada: ninguna oración es término de la otra.') },
    { n: '2', text: T('{e} suma, {mas} opone, {ou} alterna, {portanto} concluye, {porque} explica.') },
    { n: '3', text: T('{pois} antes del verbo explica; después del verbo concluye.') },
  ],
  notes: [
    { label: T('Decide el sentido'), text: T('A veces {e} vale por {mas}: {chamei, e ninguém respondeu} «llamé, y nadie respondió». La forma es la de la aditiva, pero la relación es de oposición.') },
  ],
  examples: [
    { text: 'o espírito está pronto, mas a carne é fraca', gloss: T('El espíritu está pronto, pero la carne es débil. La segunda oración es coordinada sindética adversativa.') },
    { text: 'tudo sofre, tudo crê, tudo espera, tudo suporta', gloss: T('Todo lo sufre, todo lo cree, todo lo espera, todo lo soporta. Cuatro oraciones asindéticas; en cada una «tudo» es objeto directo.') },
    { text: 'Que diremos, pois, a estas coisas?', gloss: T('¿Qué diremos, pues, a estas cosas? «Pois» va después del verbo y concluye.') },
  ],
  tables: [
    { caption: T('Las coordinadas sindéticas'), head: [T('Tipo'), T('Relación'), T('Conjunciones')], rows: [[T('aditiva'), T('suma'), 'e, nem'], [T('adversativa'), T('oposición'), 'mas, porém, contudo'], [T('alternativa'), T('elección'), 'ou, ora… ora'], [T('conclusiva'), T('consecuencia'), 'logo, portanto'], [T('explicativa'), T('justificación'), 'porque, que, pois']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Que diremos, pois, a estas coisas?}, {pois} indica:'), options: [T('conclusión'), T('oposición'), T('explicación')], answer: 0, explanation: T('Va después del verbo, entre comas, y equivale a {portanto}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con la conjunción que ofrece una elección: «Ele vem hoje ___ amanhã?» («¿Viene hoy o mañana?»).'), answer: 'ou', hint: T('Tiene dos letras.'), explanation: T('La alternativa une dos posibilidades con {ou}.') },
    { kind: 'choose', prompt: T('{tudo crê, tudo espera}: ¿qué oraciones son?'), options: [T('coordinadas sin conjunción'), T('coordinadas alternativas'), T('una sola oración')], answer: 0, explanation: T('Hay dos verbos y ninguna conjunción: son coordinadas sin palabra de enlace.') },
    { kind: 'match', prompt: T('Une la conjunción con la relación.'), pairs: [{ a: 'nem', b: T('suma, en negativo') }, { a: 'porém', b: T('oposición') }, { a: 'ou', b: T('elección') }, { a: 'portanto', b: T('conclusión') }], answer: [0, 1, 2, 3], explanation: T('{nem} equivale a {e não} «y no»; {porém} equivale a {mas}.') },
  ],
};
