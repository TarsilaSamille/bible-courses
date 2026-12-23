import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Verbos en λ, μ, ν, ρ y el aoristo pasivo'),
  subtitle: T('ἔμεινεν, ἀπέστειλεν; ἐβαπτίσθη, ἠγέρθη'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.17', 'MRK.1.9', 'MRK.16.6', 'LUK.15.24'],
  body: C(`Son dos formaciones sin la {σ} de {ἔλυσα}.

## Raíz en {λ}, {μ}, {ν}, {ρ}

Estos verbos pierden por lo general la {σ} del aoristo y alargan la vocal: {μένω}, {ἔμεινα} «permanecí»; {ἀγγέλλω}, {ἤγγειλα} «anuncié»; {ἀποστέλλω}, {ἀπέστειλα} «envié»; {κρίνω}, {ἔκρινα} «juzgué». Los finales son los de siempre: {-α}, {-ας}, {-ε(ν)}. En un verbo compuesto, el aumento va después de la preposición: {ἀπ-έ-στειλα}.

## El aoristo pasivo

En la voz pasiva el sujeto recibe la acción. La señal en el aoristo es {-θη-}: {ἐλύθην}, {ἐλύθης}, {ἐλύθη}, {ἐλύθημεν}, {ἐλύθητε}, {ἐλύθησαν}. Así {ἐβαπτίσθη} «fue bautizado», {ἐσώθη} «fue salvado».

## Por quién

Quien actúa va con {ὑπό} + genitivo: {ἐβαπτίσθη ὑπὸ Ἰωάννου} «fue bautizado por Juan».

## {-θη-} no siempre es pasivo

Algunos verbos tienen {-θη-} con sentido activo: {ἀπεκρίθη} «respondió», {ἐφοβήθησαν} «tuvieron miedo», {ἐπορεύθη} «fue, partió».`),
  vocab: [
    V('μένω', 'μένω', 'permanecer'),
    V('ἀποστέλλω', 'ἀποστέλλω', 'enviar'),
    V('ἀγγέλλω', 'ἀγγέλλω', 'anunciar'),
    V('ἐγείρω', 'ἐγείρω', 'levantar, despertar'),
    V('ἀποκρίνομαι', 'ἀποκρίνομαι', 'responder'),
    V('ὑπό', 'ὑπό', 'por (con genitivo)'),
    V('νεκρός', 'νεκρός', 'muerto'),
    V('ὧδε', 'ὧδε', 'aquí'),
    V('εὑρέθη', 'εὑρίσκω', 'fue hallado'),
  ],
  rules: [
    { n: '1', text: T('Raíz en {λ}, {μ}, {ν}, {ρ}: aoristo en {-α} sin {σ}, con vocal alargada.') },
    { n: '2', text: T('Aoristo pasivo: aumento + raíz + {-θη-} + {-ν}, {-ς}, nada, {-μεν}, {-τε}, {-σαν}.') },
    { n: '3', text: T('Agente de la pasiva: {ὑπό} + genitivo.') },
  ],
  notes: [
    { label: T('Pasivo sin {θ}'), text: T('Algunos verbos tienen solo {-η-}: {ἐγράφη} «fue escrito», de {γράφω}. Los finales son los mismos. {ἐχάρησαν} «se alegraron», de {χαίρω}, tiene esa forma y sentido activo.') },
  ],
  examples: [
    { text: 'ἀπέστειλεν ὁ θεὸς τὸν υἱὸν εἰς τὸν κόσμον', translit: 'apesteilen ho theos ton hyion eis ton kosmon', gloss: T('Dios envió al Hijo al mundo.') },
    { text: 'καὶ ἐβαπτίσθη εἰς τὸν Ἰορδάνην ὑπὸ Ἰωάννου', translit: 'kai ebaptisthē eis ton Iordanēn hypo Iōannou', gloss: T('Y fue bautizado en el Jordán por Juan.') },
    { text: 'ἠγέρθη, οὐκ ἔστιν ὧδε', translit: 'ēgerthē, ouk estin hōde', gloss: T('Ha resucitado, no está aquí.') },
    { text: 'ἦν ἀπολωλὼς καὶ εὑρέθη', translit: 'ēn apolōlōs kai heurethē', gloss: T('Estaba perdido y fue hallado.') },
  ],
  tables: [
    { caption: T('El aoristo sin σ y el pasivo'), head: [T('Persona'), T('μένω, aoristo'), T('λύω, aoristo pasivo')], rows: [[T('yo'), 'ἔμεινα', 'ἐλύθην'], [T('tú'), 'ἔμεινας', 'ἐλύθης'], [T('él, ella'), 'ἔμεινε(ν)', 'ἐλύθη'], [T('nosotros'), 'ἐμείναμεν', 'ἐλύθημεν'], [T('vosotros'), 'ἐμείνατε', 'ἐλύθητε'], [T('ellos, ellas'), 'ἔμειναν', 'ἐλύθησαν']] },
  ],
  exercise: { kind: 'choose', prompt: T('{ἐβαπτίσθησαν} quiere decir:'), options: [T('bautizaron'), T('fue bautizado'), T('fueron bautizados')], answer: 2, explanation: T('{-θη-} es pasivo aquí, y {-σαν} es «ellos».') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {μένω} en aoristo, «yo»: ___'), answer: 'ἔμεινα', hint: T('No hay {σ}; la {ε} de la raíz pasa a {ει}.'), explanation: T('La raíz termina en {ν}: la {σ} cae y la vocal se alarga. «Permanecí».') },
    { kind: 'choose', prompt: T('En Marcos 1:9, ¿qué indica {ὑπὸ Ἰωάννου}?'), options: [T('quién fue bautizado'), T('dónde fue el bautismo'), T('quién bautizó')], answer: 2, explanation: T('{ὑπό} con genitivo muestra el agente de la voz pasiva: «por Juan».') },
    { kind: 'match', prompt: T('Une el presente con el aoristo.'), pairs: [{ a: 'ἀποστέλλω', b: 'ἀπέστειλα' }, { a: 'ἀγγέλλω', b: 'ἤγγειλα' }, { a: 'κρίνω', b: 'ἔκρινα' }, { a: 'ἀποκρίνομαι', b: 'ἀπεκρίθην' }], answer: [0, 1, 2, 3], explanation: T('Los tres primeros son activos sin {σ}; {ἀπεκρίθην} tiene {-θη-} y quiere decir «respondí».') },
  ],
};
