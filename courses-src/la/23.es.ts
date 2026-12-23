import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Lectura: Ave María y Magníficat'),
  subtitle: T('Ave gratia plena; Magnificat anima mea'),
  section: T('Lecturas de la Vulgata'),
  bibleRef: ['LUK.1.28', 'LUK.1.42', 'LUK.1.46-49'],
  body: C(`Los dos pasajes están en Lucas 1. La primera parte de la oración Ave María une el saludo del ángel (1:28) y el de Isabel (1:42).

## El saludo del ángel

{Ave} es «salve». {gratia plena}: {plena} «llena» es femenino, porque se habla con María, y {gratia} es ablativo, «de gracia». En {Dominus tecum} falta el verbo: «el Señor está contigo». {benedicta tu} «bendita tú» también prescinde del verbo.

## El saludo de Isabel

{fructus ventris tui}: {fructus} es nominativo de la cuarta declinación, y {ventris} es genitivo de {venter} «vientre».

## El canto de María

{Magnificat} «engrandece» es presente, y el sujeto es {anima mea}. {Dominum} es el objeto directo. Luego vienen perfectos: {exsultavit} «se alegró», {respexit} «miró», {fecit} «hizo». {ancillæ suæ} es genitivo, «de su sierva».

## El futuro

{beatam me dicent omnes generationes}: {dicent} es futuro, «dirán». {beatam} concuerda con {me}, y los dos son acusativos: «me llamarán feliz».`),
  vocab: [
    V('ave', 'ave', 'salve'),
    V('plenus', 'plenus', 'lleno (con ablativo o genitivo)'),
    V('benedictus', 'benedictus', 'bendito'),
    V('mulier', 'mulier', 'mujer (f., gen. mulieris)'),
    V('venter', 'venter', 'vientre (m., gen. ventris)'),
    V('magnifico', 'magnifico', 'engrandecer'),
    V('exsulto', 'exsulto', 'exultar, alegrarse'),
    V('respicio', 'respicio', 'mirar (perf. respexi)'),
    V('humilitas', 'humilitas', 'humildad, condición humilde (f., gen. humilitatis)'),
    V('ancilla', 'ancilla', 'sierva (f.)'),
    V('generatio', 'generatio', 'generación (f., gen. generationis)'),
  ],
  rules: [
    { n: '1', text: T('El verbo {sum} puede faltar: {Dominus tecum}, {benedicta tu}.') },
    { n: '2', text: T('El predicado de un acusativo va en acusativo: {beatam me dicent}.') },
    { n: '3', text: T('{magnificat} es presente; el perfecto sería {magnificavit}.') },
  ],
  notes: [
    { label: T('El resto del Ave María'), text: T('La segunda parte no está en Lucas; es oración de la Iglesia: {Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostræ}. {ora} es imperativo, y {pro} pide ablativo.') },
  ],
  examples: [
    { text: 'Ave gratia plena: Dominus tecum: benedicta tu in mulieribus.', gloss: T('Salve, llena de gracia; el Señor está contigo; bendita tú entre las mujeres.') },
    { text: 'et benedictus fructus ventris tui', gloss: T('Y bendito el fruto de tu vientre.') },
    { text: 'Magnificat anima mea Dominum', gloss: T('Mi alma engrandece al Señor.') },
    { text: 'ecce enim ex hoc beatam me dicent omnes generationes', gloss: T('Pues he aquí que desde ahora todas las generaciones me llamarán feliz.') },
  ],
  tables: [
    { caption: T('Verbos del Magníficat'), head: [T('Verbo'), T('Tiempo'), T('Sentido')], rows: [['magnificat', T('presente'), T('engrandece')], ['exsultavit', T('perfecto'), T('se alegró')], ['respexit', T('perfecto'), T('miró')], ['dicent', T('futuro'), T('dirán')], ['fecit', T('perfecto'), T('hizo')]] },
  ],
  exercise: { kind: 'choose', prompt: T('En {Magnificat anima mea Dominum}, ¿quién engrandece?'), options: [T('el Señor'), T('el ángel'), T('el alma de María')], answer: 2, explanation: T('{anima mea} es nominativo, el sujeto. {Dominum} es acusativo, el objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el saludo a María: «Ave gratia ___» (usa {plenus}).'), answer: 'plena', hint: T('El adjetivo concuerda con la persona saludada.'), explanation: T('Se habla con una mujer, por eso el adjetivo es femenino. {gratia} es el ablativo que lo completa.') },
    { kind: 'choose', prompt: T('{dicent} es:'), options: [T('dicen'), T('dijeron'), T('dirán')], answer: 2, explanation: T('{dico} es de la tercera conjugación, con futuro en {-ent}. El presente es {dicunt}.') },
    { kind: 'match', prompt: T('Une el texto con su sentido.'), pairs: [{ a: 'gratia plena', b: T('llena de gracia') }, { a: 'Dominus tecum', b: T('el Señor está contigo') }, { a: 'anima mea', b: T('mi alma') }, { a: 'ventris tui', b: T('de tu vientre') }], answer: [0, 1, 2, 3], explanation: T('{gratia} y {tecum} tienen ablativo, {anima mea} es nominativo y {ventris tui} es genitivo.') },
  ],
};
