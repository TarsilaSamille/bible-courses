import { C, T, V } from '../shared.mts';

export default {
  id: 23,
  title: T('Leitura: Ave Maria e Magnificat'),
  subtitle: T('Ave gratia plena; Magnificat anima mea'),
  section: T('Leituras da Vulgata'),
  bibleRef: ['LUK.1.28', 'LUK.1.42', 'LUK.1.46-49'],
  body: C(`As duas passagens estão em Lucas 1. A primeira parte da oração Ave Maria une a saudação do anjo (1:28) e a de Isabel (1:42).

## A saudação do anjo

{Ave} é «salve». {gratia plena}: {plena} «cheia» é feminino, porque se fala com Maria, e {gratia} é ablativo, «de graça». Em {Dominus tecum} falta o verbo: «o Senhor é contigo». {benedicta tu} «bendita és tu» também dispensa o verbo.

## A saudação de Isabel

{fructus ventris tui}: {fructus} é nominativo da quarta declinação, e {ventris} é genitivo de {venter} «ventre».

## O canto de Maria

{Magnificat} «engrandece» é presente, e o sujeito é {anima mea}. {Dominum} é o objeto direto. Depois vêm perfeitos: {exsultavit} «exultou», {respexit} «olhou para», {fecit} «fez». {ancillæ suæ} é genitivo, «da sua serva».

## O futuro

{beatam me dicent omnes generationes}: {dicent} é futuro, «dirão». {beatam} concorda com {me}, e os dois são acusativos: «me chamarão feliz».`),
  vocab: [
    V('ave', 'ave', 'salve'),
    V('plenus', 'plenus', 'cheio (com ablativo ou genitivo)'),
    V('benedictus', 'benedictus', 'bendito'),
    V('mulier', 'mulier', 'mulher (f., gen. mulieris)'),
    V('venter', 'venter', 'ventre (m., gen. ventris)'),
    V('magnifico', 'magnifico', 'engrandecer'),
    V('exsulto', 'exsulto', 'exultar, alegrar-se'),
    V('respicio', 'respicio', 'olhar para (perf. respexi)'),
    V('humilitas', 'humilitas', 'humildade, condição humilde (f., gen. humilitatis)'),
    V('ancilla', 'ancilla', 'serva (f.)'),
    V('generatio', 'generatio', 'geração (f., gen. generationis)'),
  ],
  rules: [
    { n: '1', text: T('O verbo {sum} pode faltar: {Dominus tecum}, {benedicta tu}.') },
    { n: '2', text: T('O predicado de um acusativo vai no acusativo: {beatam me dicent}.') },
    { n: '3', text: T('{magnificat} é presente; o perfeito seria {magnificavit}.') },
  ],
  notes: [
    { label: T('O resto da Ave Maria'), text: T('A segunda parte não está em Lucas; é oração da Igreja: {Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostræ}. {ora} é imperativo, e {pro} pede ablativo.') },
  ],
  examples: [
    { text: 'Ave gratia plena: Dominus tecum: benedicta tu in mulieribus.', gloss: T('Salve, cheia de graça; o Senhor é contigo; bendita és tu entre as mulheres.') },
    { text: 'et benedictus fructus ventris tui', gloss: T('E bendito é o fruto do teu ventre.') },
    { text: 'Magnificat anima mea Dominum', gloss: T('A minha alma engrandece o Senhor.') },
    { text: 'ecce enim ex hoc beatam me dicent omnes generationes', gloss: T('Pois eis que desde agora todas as gerações me chamarão feliz.') },
  ],
  tables: [
    { caption: T('Verbos do Magnificat'), head: [T('Verbo'), T('Tempo'), T('Sentido')], rows: [['magnificat', T('presente'), T('engrandece')], ['exsultavit', T('perfeito'), T('exultou')], ['respexit', T('perfeito'), T('olhou para')], ['dicent', T('futuro'), T('dirão')], ['fecit', T('perfeito'), T('fez')]] },
  ],
  exercise: { kind: 'choose', prompt: T('Em {Magnificat anima mea Dominum}, quem engrandece?'), options: [T('o Senhor'), T('o anjo'), T('a alma de Maria')], answer: 2, explanation: T('{anima mea} é nominativo, o sujeito. {Dominum} é acusativo, o objeto.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete a saudação a Maria: «Ave gratia ___» (use {plenus}).'), answer: 'plena', hint: T('O adjetivo concorda com a pessoa saudada.'), explanation: T('Fala-se com uma mulher, por isso o adjetivo é feminino. {gratia} é o ablativo que o completa.') },
    { kind: 'choose', prompt: T('{dicent} é:'), options: [T('dizem'), T('disseram'), T('dirão')], answer: 2, explanation: T('{dico} é da terceira conjugação, com futuro em {-ent}. O presente é {dicunt}.') },
    { kind: 'match', prompt: T('Ligue o texto ao sentido.'), pairs: [{ a: 'gratia plena', b: T('cheia de graça') }, { a: 'Dominus tecum', b: T('o Senhor é contigo') }, { a: 'anima mea', b: T('a minha alma') }, { a: 'ventris tui', b: T('do teu ventre') }], answer: [0, 1, 2, 3], explanation: T('{gratia} e {tecum} têm ablativo, {anima mea} é nominativo e {ventris tui} é genitivo.') },
  ],
};
