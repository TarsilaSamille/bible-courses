import { C, T, V } from '../shared.mts';

export default {
  id: 28,
  title: T('Seis partículas de cada día'),
  subtitle: T('で (de), と (to), も (mo), から (kara), まで (made), より (yori)'),
  section: T('Partículas'),
  bibleRef: ['MAT.4.4', 'MAT.28.20', 'MRK.4.41'],
  body: C(`Estas partículas dicen dónde se actúa, con quién, desde dónde y hasta dónde.

## {で} (de): escenario y medio

{で} marca el lugar en que ocurre la acción: {家で食べる} (ie de taberu) «comer en casa». Marca también el medio: {舟で行く} (fune de iku) «ir en barca». Compara: {家にいる} (ie ni iru) «estar en casa» solo dice dónde está la persona.

## {と} (to): con, y

{弟子と行く} (deshi to iku) es «ir con el discípulo». Entre nombres es «y», en una lista completa: {パンと水} (pan to mizu) «pan y agua».

## {も} (mo): también

{も} toma el lugar de {は} (wa), {が} (ga) o {を} (o): {わたしも行く} (watashi mo iku) «yo también voy». Repetido, es «tanto uno como otro».

## {から} (kara) y {まで} (made)

{から} es «desde, de»; {まで} es «hasta»: {朝から夜まで} (asa kara yoru made) «desde la mañana hasta la noche».

Después de un verbo, {から} da el motivo: {来るから} (kuru kara) «porque viene».

## {より} (yori)

{より} es «que» en las comparaciones. En cartas y textos formales también quiere decir «de, de parte de».`),
  vocab: [
    V('で', 'で', 'de, en (acción), por medio de'),
    V('と', 'と', 'to, con, y'),
    V('も', 'も', 'mo, también'),
    V('から', 'から', 'kara, desde, porque'),
    V('まで', 'まで', 'made, hasta'),
    V('だけ', 'だけ', 'dake, solo'),
    V('風', '風', 'kaze, viento'),
    V('舟', '舟', 'fune, barca'),
    V('終り', '終り', 'owari, fin'),
    V('生きる', '生きる', 'ikiru, vivir'),
  ],
  rules: [
    { n: '1', text: T('Lugar de la acción: {で} (de). Lugar donde se está: {に} (ni).') },
    { n: '2', text: T('Desde… hasta: {から} (kara)… {まで} (made).') },
    { n: '3', text: T('{も} (mo) sustituye a {は} (wa), {が} (ga) y {を} (o).') },
  ],
  notes: [
    { label: T('{から} (kara) después de un nombre'), text: T('Pegado al nombre es origen: {神から} (Kami kara) «de Dios». Para decir «porque es Dios» entra {だ} (da): {神だから} (Kami da kara).') },
  ],
  examples: [
    { text: '人はパンだけで生きるものではなく', translit: 'Hito wa pan dake de ikiru mono de wa naku.', gloss: T('El ser humano no vive solo de pan.') },
    { text: 'わたしは世の終りまで、いつもあなたがたと共にいるのである', translit: 'Watashi wa yo no owari made, itsumo anatagata to tomo ni iru no de aru.', gloss: T('Yo estoy siempre con vosotros, hasta el fin del mundo.') },
    { text: '風も海も従わせるとは', translit: 'Kaze mo umi mo shitagawaseru to wa.', gloss: T('¡Que haga obedecer tanto al viento como al mar!') },
  ],
  tables: [
    { caption: T('Las seis partículas'), head: [T('Partícula'), T('Sentido'), T('Ejemplo')], rows: [['で', T('en (acción), por medio de'), '家で (ie de)'], ['と', T('con, y'), '弟子と (deshi to)'], ['も', T('también'), 'わたしも (watashi mo)'], ['から', T('desde, de'), '朝から (asa kara)'], ['まで', T('hasta'), '夜まで (yoru made)'], ['より', T('que (comparación)'), '山より (yama yori)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cómo se dice «comer en casa»?'), options: [T('家に食べる (ie ni taberu)'), T('家で食べる (ie de taberu)'), T('家へ食べる (ie e taberu)')], answer: 1, explanation: T('Comer es una acción, y el lugar de la acción lleva {で} (de).') },
  exercises: [
    { kind: 'fill', prompt: T('«Hasta la noche»: {夜} (yoru) ___. Dos letras de hiragana.'), answer: 'まで', hint: T('Es la pareja de {から} (kara), «desde».'), explanation: T('{まで} (made) marca el punto final; {から} (kara) marca el comienzo.') },
    { kind: 'choose', prompt: T('{父が来るから} (chichi ga kuru kara) quiere decir:'), options: [T('hasta que venga el padre'), T('porque el padre viene'), T('con el padre')], answer: 1, explanation: T('Después de un verbo en no pasado, {から} (kara) da el motivo.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: '舟で (fune de)', b: T('en barca') }, { a: '弟子と (deshi to)', b: T('con el discípulo') }, { a: '朝から (asa kara)', b: T('desde la mañana') }, { a: 'わたしも (watashi mo)', b: T('yo también') }], answer: [0, 1, 2, 3], explanation: T('La partícula sola cambia el papel del nombre.') },
  ],
};
