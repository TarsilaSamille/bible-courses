import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('Simple, cortés y respetuoso'),
  subtitle: T('言う (iu), 言います (iimasu), おっしゃる (ossharu)'),
  section: T('El verbo'),
  bibleRef: ['JHN.14.5-6', 'JHN.20.15', 'MAT.8.25'],
  body: C(`El japonés muestra en el verbo la relación entre las personas. Hay tres caminos principales.

## Simple

Es la forma de diccionario, con {だ} (da) o el escrito {である} (de aru): {言う} (iu) «decir». Sirve entre amigos, en la narración y en textos.

## Cortés

Es la forma en {です} (desu) y {ます} (masu): {言います} (iimasu). Muestra cortesía con quien escucha.

## Respetuoso

Honra a la persona de quien se habla. Algunos verbos tienen una palabra propia: {おっしゃる} (ossharu) «decir», {いらっしゃる} (irassharu) «ir, venir, estar», {くださる} (kudasaru) «darme, darnos».

Otro camino es una terminación: {言われる} (iwareru), {来られる} (korareru).

## En la Biblia

Muchas traducciones honran a Dios y a Jesús con el verbo. En Juan 14, Jesús {言われた} (iwareta) y Tomás {言った} (itta): los dos «dijeron», pero solo el primero recibe honra.

## Prefijos de respeto

{お} (o) y {ご} (go) se unen a palabras: {お名前} (onamae) «su nombre». Para lo que es de Dios las Biblias usan {み} (mi): {み名} (mina) «el Nombre».`),
  vocab: [
    V('おっしゃる', 'おっしゃる', 'ossharu, decir (respetuoso)'),
    V('いらっしゃる', 'いらっしゃる', 'irassharu, ir, venir, estar (respetuoso)'),
    V('くださる', 'くださる', 'kudasaru, darme, darnos (respetuoso)'),
    V('言われた', '言う', 'iwareta, dijo (con honra)'),
    V('名前', '名前', 'namae, nombre'),
    V('名', '名', 'na, nombre (literario)'),
    V('主', '主', 'shu, Señor'),
    V('助ける', '助ける', 'tasukeru, ayudar, salvar'),
    V('どうぞ', 'どうぞ', 'dōzo, por favor'),
  ],
  rules: [
    { n: '1', text: T('{ます} (masu) es cortesía con quien escucha.') },
    { n: '2', text: T('La forma respetuosa honra a quien hace la acción.') },
    { n: '3', text: T('No se usa la forma respetuosa para hablar de uno mismo.') },
  ],
  notes: [
    { label: T('Bajarse para honrar'), text: T('Existe también la forma humilde, para las propias acciones: {申す} (mōsu) «decir», {いただく} (itadaku) «recibir». Quien habla se pone más abajo y así honra al otro.') },
  ],
  examples: [
    { text: 'トマスはイエスに言った', translit: 'Tomasu wa Iesu ni itta.', gloss: T('Tomás dijo a Jesús.') },
    { text: 'イエスは彼に言われた', translit: 'Iesu wa kare ni iwareta.', gloss: T('Jesús le dijo.') },
    { text: 'どうぞ、おっしゃって下さい', translit: 'Dōzo, osshatte kudasai.', gloss: T('Por favor, dígame.') },
    { text: '主よ、お助けください', translit: 'Shu yo, otasuke kudasai.', gloss: T('¡Señor, sálvanos!') },
  ],
  tables: [
    { caption: T('Tres caminos'), head: [T('Sentido'), T('Simple'), T('Cortés'), T('Respetuoso')], rows: [[T('decir'), '言う (iu)', '言います (iimasu)', 'おっしゃる (ossharu)'], [T('ir, estar'), '行く (iku), いる (iru)', '行きます (ikimasu), います (imasu)', 'いらっしゃる (irassharu)'], [T('comer'), '食べる (taberu)', '食べます (tabemasu)', '召し上がる (meshiagaru)'], [T('darme'), 'くれる (kureru)', 'くれます (kuremasu)', 'くださる (kudasaru)']] },
  ],
  exercise: { kind: 'choose', prompt: T('En Juan 14:6, ¿por qué se lee {イエスは彼に言われた} (Iesu wa kare ni iwareta), y no {言った} (itta)?'), options: [T('para honrar a Jesús'), T('porque es futuro'), T('porque es negativo')], answer: 0, explanation: T('{言われた} (iwareta) es pasado, con la terminación que muestra respeto por quien habla.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {食べる} (taberu) «comer» en la forma cortés, afirmativa, en hiragana: ___'), answer: ['たべます', '食べます'], hint: T('Es la forma de cortesía con quien escucha.'), explanation: T('{食べる} (taberu) es del grupo 2: cae {る} (ru) y entra {ます} (masu).') },
    { kind: 'choose', prompt: T('¿Cuál es el verbo respetuoso para «decir»?'), options: [T('おっしゃる (ossharu)'), T('申す (mōsu)'), T('言う (iu)')], answer: 0, explanation: T('{申す} (mōsu) es humilde, para la propia acción; {言う} (iu) es simple.') },
    { kind: 'match', prompt: T('Une el verbo simple con el respetuoso.'), pairs: [{ a: '言う (iu)', b: 'おっしゃる (ossharu)' }, { a: '行く (iku)', b: 'いらっしゃる (irassharu)' }, { a: '食べる (taberu)', b: '召し上がる (meshiagaru)' }, { a: 'くれる (kureru)', b: 'くださる (kudasaru)' }], answer: [0, 1, 2, 3], explanation: T('El sentido es el mismo; cambia la honra dada a quien actúa.') },
  ],
};
