import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Las letras nuevas'),
  subtitle: T('Б Ж З И Й Ц Ч Ш Щ Ъ Ы Ь Э Ю Я Ё'),
  section: T('La escritura y los sonidos'),
  bibleRef: ['JHN.8.12', '1JN.1.5'],
  body: C(`Faltan 16 letras. Dos de ellas no tienen sonido propio.

## Consonantes

{Б} es b y {З} es una s con zumbido, como la z del inglés «zoo»: {Бог} (Bog) «Dios», {знак} (znak) «señal». {Ж} es la j francesa de «jour»: {жена} (zhena) «esposa». {Ц} suena ts, como en «pizza»: {царь} (tsar’) «rey». {Ч} es la ch de «chico»: {час} (chas) «hora». {Ш} es la sh del inglés, pero dura, con la lengua hacia atrás: {душа} (dusha) «alma». {Щ} es una sh más suave y más larga: {ещё} (yeshchyo) «todavía».

## Vocales

{И} es i: {мир} (mir) «mundo» o «paz». {Й} es la i breve de «hoy»: {мой} (moy) «mi». {Э} es una e abierta: {это} (eto) «esto». {Ы} no existe en español: di i con la lengua hacia atrás, {сын} (sɨn) «hijo».

{Я}, {Ю}, {Ё} suenan «ia», «iu», «io» al comienzo de la palabra o después de vocal: {я} (ya) «yo», {моя} (moya) «mi» con nombre femenino.

## Los dos signos

{Ь}, el signo blando, ablanda la consonante anterior: {жизнь} (zhizn’) «vida». {Ъ}, el signo duro, separa el prefijo de la vocal siguiente: {объять} (ob”yat’) «abrazar». En la transcripción son ’ y ”.`),
  vocab: [
    V('Бог', 'Бог', 'Dios'),
    V('мир', 'мир', 'mundo; paz'),
    V('сын', 'сын', 'hijo'),
    V('жена', 'жена', 'esposa'),
    V('царь', 'царь', 'rey'),
    V('душа', 'душа', 'alma'),
    V('жизнь', 'жизнь', 'vida'),
    V('я', 'я', 'yo'),
    V('это', 'это', 'esto'),
    V('свет', 'свет', 'luz'),
    V('юг', 'юг', 'sur'),
  ],
  rules: [
    { n: '1', text: T('{Ж} es zh, {Ц} es ts, {Ч} es ch, {Ш} es sh, {Щ} es shch en la transcripción.') },
    { n: '2', text: T('{Ы} se transcribe ɨ, para no confundirse con {и} (i) ni con {й} (y).') },
    { n: '3', text: T('{Ь} y {Ъ} no tienen sonido: uno ablanda, el otro separa.') },
  ],
  notes: [
    { label: T('{Ш} y {Щ}'), text: T('La única diferencia en el dibujo es la colita de {Щ}. Una colita igual distingue {Ц} de {И}.') },
  ],
  examples: [
    { text: 'Я свет миру', translit: 'Ya svet miru', gloss: T('Yo soy luz para el mundo.') },
    { text: 'Бог есть свет', translit: 'Bog yest’ svet', gloss: T('Dios es luz.') },
    { text: 'Это мой сын.', translit: 'Eto moy sɨn.', gloss: T('Este es mi hijo.') },
  ],
  tables: [
    { caption: T('Las letras nuevas'), head: [T('Letra'), T('Transcripción'), T('Ejemplo')], rows: [['Б б', 'b', 'Бог'], ['Ж ж', 'zh', 'жена'], ['З з', 'z', 'знак'], ['И и', 'i', 'мир'], ['Й й', 'y', 'мой'], ['Ц ц', 'ts', 'царь'], ['Ч ч', 'ch', 'час'], ['Ш ш', 'sh', 'душа'], ['Щ щ', 'shch', 'ещё'], ['Ы ы', 'ɨ', 'сын'], ['Э э', 'e', 'это'], ['Ю ю', 'yu', 'юг'], ['Я я', 'ya', 'я'], ['Ё ё', 'yo', 'моё'], ['Ь ь', '’', 'жизнь'], ['Ъ ъ', '”', 'объять']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué letra suena como la ts de «pizza»?'), options: [T('Ч'), T('Щ'), T('Ц')], answer: 2, explanation: T('{Ц} es ts, como en {царь}. {Ч} es el primer sonido de {час}.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa a letras latinas: {наша} «nuestra» → ___'), answer: 'nasha', hint: T('{Ш} pide dos letras latinas.'), explanation: T('{Н} es n y {ш} es sh.') },
    { kind: 'choose', prompt: T('¿Qué hace la {ь} en {жизнь}?'), options: [T('añade una vocal'), T('vuelve muda la {н}'), T('ablanda la {н}')], answer: 2, explanation: T('El signo blando no tiene sonido propio; cambia la consonante anterior.') },
    { kind: 'match', prompt: T('Une la palabra con su transcripción.'), pairs: [{ a: 'жена', b: 'zhena' }, { a: 'час', b: 'chas' }, { a: 'душа', b: 'dusha' }, { a: 'сын', b: 'sɨn' }], answer: [0, 1, 2, 3], explanation: T('{Ж} es zh, {ч} es ch, {ш} es sh y {ы} es ɨ.') },
  ],
};
