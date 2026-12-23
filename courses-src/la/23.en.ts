import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Reading: Ave Maria and Magnificat'),
  subtitle: T('Ave gratia plena; Magnificat anima mea'),
  section: T('Readings from the Vulgate'),
  bibleRef: ['LUK.1.28', 'LUK.1.42', 'LUK.1.46-49'],
  body: C(`Both passages are in Luke 1. The first part of the prayer Ave Maria joins the greeting of the angel (1:28) and that of Elizabeth (1:42).

## The greeting of the angel

{Ave} is "hail". {gratia plena}: {plena} "full" is feminine, because Mary is addressed, and {gratia} is ablative, "of grace". In {Dominus tecum} the verb is missing: "the Lord is with you". {benedicta tu} "blessed are you" does without the verb too.

## The greeting of Elizabeth

{fructus ventris tui}: {fructus} is a fourth-declension nominative, and {ventris} is the genitive of {venter} "womb".

## The song of Mary

{Magnificat} "magnifies" is present, and the subject is {anima mea}. {Dominum} is the direct object. Then come perfects: {exsultavit} "rejoiced", {respexit} "looked upon", {fecit} "did". {ancillæ suæ} is genitive, "of his servant".

## The future

{beatam me dicent omnes generationes}: {dicent} is future, "will say". {beatam} agrees with {me}, and both are accusative: "will call me blessed".`),
  vocab: [
    V('ave', 'ave', 'hail'),
    V('plenus', 'plenus', 'full (with ablative or genitive)'),
    V('benedictus', 'benedictus', 'blessed'),
    V('mulier', 'mulier', 'woman (f., gen. mulieris)'),
    V('venter', 'venter', 'womb, belly (m., gen. ventris)'),
    V('magnifico', 'magnifico', 'to magnify, to praise'),
    V('exsulto', 'exsulto', 'to rejoice, to leap for joy'),
    V('respicio', 'respicio', 'to look at (perf. respexi)'),
    V('humilitas', 'humilitas', 'lowliness (f., gen. humilitatis)'),
    V('ancilla', 'ancilla', 'maidservant (f.)'),
    V('generatio', 'generatio', 'generation (f., gen. generationis)'),
  ],
  rules: [
    { n: '1', text: T('The verb {sum} can be missing: {Dominus tecum}, {benedicta tu}.') },
    { n: '2', text: T('The predicate of an accusative is accusative: {beatam me dicent}.') },
    { n: '3', text: T('{magnificat} is present; the perfect would be {magnificavit}.') },
  ],
  notes: [
    { label: T('The rest of the Ave Maria'), text: T('The second part is not in Luke; it is a prayer of the Church: {Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostræ}. {ora} is imperative, and {pro} takes the ablative.') },
  ],
  examples: [
    { text: 'Ave gratia plena: Dominus tecum: benedicta tu in mulieribus.', gloss: T('Hail, full of grace; the Lord is with you; blessed are you among women.') },
    { text: 'et benedictus fructus ventris tui', gloss: T('And blessed is the fruit of your womb.') },
    { text: 'Magnificat anima mea Dominum', gloss: T('My soul magnifies the Lord.') },
    { text: 'ecce enim ex hoc beatam me dicent omnes generationes', gloss: T('For behold, from now on all generations will call me blessed.') },
  ],
  tables: [
    { caption: T('Verbs of the Magnificat'), head: [T('Verb'), T('Tense'), T('Meaning')], rows: [['magnificat', T('present'), T('magnifies')], ['exsultavit', T('perfect'), T('rejoiced')], ['respexit', T('perfect'), T('looked upon')], ['dicent', T('future'), T('will say')], ['fecit', T('perfect'), T('did')]] },
  ],
  exercise: { kind: 'choose', prompt: T('In {Magnificat anima mea Dominum}, who magnifies?'), options: [T('the Lord'), T('the angel'), T('the soul of Mary')], answer: 2, explanation: T('{anima mea} is nominative, the subject. {Dominum} is accusative, the object.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete the greeting to Mary: "Ave gratia ___" (use {plenus}).'), answer: 'plena', hint: T('The adjective agrees with the person greeted.'), explanation: T('A woman is addressed, so the adjective is feminine. {gratia} is the ablative that completes it.') },
    { kind: 'choose', prompt: T('{dicent} is:'), options: [T('they say'), T('they said'), T('they will say')], answer: 2, explanation: T('{dico} is of the third conjugation, with future in {-ent}. The present is {dicunt}.') },
    { kind: 'match', prompt: T('Match the text with its meaning.'), pairs: [{ a: 'gratia plena', b: T('full of grace') }, { a: 'Dominus tecum', b: T('the Lord is with you') }, { a: 'anima mea', b: T('my soul') }, { a: 'ventris tui', b: T('of your womb') }], answer: [0, 1, 2, 3], explanation: T('{gratia} and {tecum} have the ablative, {anima mea} is nominative and {ventris tui} is genitive.') },
  ],
};
