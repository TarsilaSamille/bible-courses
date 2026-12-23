import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('La lengua varía'),
  subtitle: T('vós sois, vocês são, tu és'),
  section: T('El sentido y las oraciones subordinadas'),
  bibleRef: ['MAT.5.13', 'MAT.11.28', 'MAT.6.15'],
  body: C(`Nadie habla del mismo modo en todo lugar y en toda situación. La variación es normal en cualquier lengua.

## Cuatro tipos

La histórica viene del tiempo: la Almeida usa {varão} «varón», hoy más raro que {homem}. La regional viene del lugar: en Brasil se dice {estou orando} «estoy orando»; en Portugal, sobre todo {estou a orar}. La social depende del grupo y de la escuela. La de situación va de lo formal a lo informal.

## {tu}, {vós}, {você}, {vocês}

La Almeida trata a una persona de {tu} y a varias de {vós}. En Brasil, para varias personas, lo común es {vocês}. Se refiere a quien escucha, pero lleva el verbo en tercera persona, como «ustedes»: {vós sois} «vosotros sois», {vocês são} «ustedes son».

## El imperativo

{vinde} «venid» es la forma de {vós}; {venham} «vengan» es la de {vocês}. En la negación, {vós} usa el subjuntivo: {orai} «orad», {não oreis} «no oréis».

## ¿Correcto o adecuado?

La norma escrita es una variedad entre otras, la que se espera en los textos formales.`),
  vocab: [
    V('variação', 'variação', 'variación'),
    V('norma', 'norma', 'norma'),
    V('vocês', 'você', 'ustedes'),
    V('vós', 'vós', 'vosotros'),
    V('sal', 'sal', 'sal'),
    V('cansados', 'cansado', 'cansados'),
    V('oprimidos', 'oprimido', 'oprimidos'),
    V('ide', 'ir', 'id'),
  ],
  rules: [
    { n: '1', text: T('{vós} lleva la segunda persona del plural; {vocês}, la tercera.') },
    { n: '2', text: T('Imperativo de {vós}: en general, el presente sin {-s}. {orais} da {orai}. Excepción: {sede}, de {ser}.') },
    { n: '3', text: T('Imperativo de {vocês}: usa el presente de subjuntivo, {orem}.') },
  ],
  notes: [
    { label: T('{fores} no es arcaísmo'), text: T('{quando fores} «cuando vayas» es el futuro de subjuntivo de {ir} o de {ser}, tiempo vivo en el portugués de hoy. Lo que cambió en buena parte de Brasil fue la persona: se dice más {quando você for}.') },
  ],
  examples: [
    { text: 'Vós sois o sal da terra', gloss: T('Vosotros sois la sal de la tierra. En el uso común de Brasil: «Vocês são o sal da terra».') },
    { text: 'Vinde a mim, todos os que estais cansados e oprimidos', gloss: T('Venid a mí, todos los que estáis cansados y oprimidos. Con «vocês»: «Venham a mim, todos os que estão cansados e oprimidos».') },
    { text: 'também vosso Pai vos não perdoará as vossas ofensas', gloss: T('Tampoco vuestro Padre os perdonará vuestras ofensas. Orden antiguo; hoy, «não vos perdoará» o «não lhes perdoará».') },
  ],
  tables: [
    { caption: T('De {vós} a {vocês}'), head: [T('Verbo'), T('vós, presente'), T('vocês, presente'), T('Orden a vós'), T('Orden a vocês')], rows: [['orar', 'orais', 'oram', 'orai', 'orem'], ['crer', 'credes', 'creem', 'crede', 'creiam'], ['pedir', 'pedis', 'pedem', 'pedi', 'peçam'], ['vir', 'vindes', 'vêm', 'vinde', 'venham'], ['ir', 'ides', 'vão', 'ide', 'vão']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Orai!} «¡Orad!», dicho a varias personas con {vocês}, queda:'), options: [T('Oram!'), T('Orem!'), T('Ores!')], answer: 1, explanation: T('El imperativo de {vocês} viene del presente de subjuntivo. {oram} es presente de indicativo.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa a {vocês}: {vós sois}, «vocês ___».'), answer: 'são', hint: T('Es la misma forma de {eles}.'), explanation: T('{vocês} lleva el verbo en tercera persona del plural.') },
    { kind: 'choose', prompt: T('En {quando fores}, {fores} es:'), options: [T('condicional'), T('futuro de subjuntivo'), T('imperfecto de subjuntivo')], answer: 1, explanation: T('Viene de {foram} sin {-am}, más el {-es} de {tu}. El condicional sería {irias} o {serias}.') },
    { kind: 'match', prompt: T('Une la orden con {vós} con la orden con {vocês}.'), pairs: [{ a: 'vinde', b: 'venham' }, { a: 'ide', b: 'vão' }, { a: 'crede', b: 'creiam' }, { a: 'pedi', b: 'peçam' }], answer: [0, 1, 2, 3], explanation: T('El sentido es el mismo; cambia el modo de tratar a quien escucha.') },
  ],
};
