import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('El participio presente'),
  subtitle: T('λύων, λύουσα, λῦον'),
  section: T('El verbo'),
  bibleRef: ['JHN.3.16', 'MRK.1.16', 'MRK.1.3', 'JHN.9.25', 'JHN.1.12'],
  body: C(`El participio es verbo y adjetivo a la vez. Tiene tiempo y voz, y también género, número y caso.

## Las formas

{λύων} es masculino, {λύουσα} femenino, {λῦον} neutro. El masculino y el neutro siguen la tercera declinación, con {-οντ-}: {λύοντος}, {λύοντι}, {λύοντα}. El femenino sigue la primera: {λυούσης}, {λυούσῃ}, {λύουσαν}. El medio-pasivo es en {-μενος}: {λυόμενος}, {λυομένη}, {λυόμενον}. De {εἰμί}: {ὤν}, {οὖσα}, {ὄν}.

## Con artículo

Designa a quien hace la acción: {πᾶς ὁ πιστεύων} «todo el que cree».

## Sin artículo

Por lo general dice las circunstancias: {παράγων εἶδεν} «pasando, vio». El participio concuerda con quien hace la acción: {παράγων}, con el sujeto de {εἶδεν}.

## El tiempo

El participio presente suele acompañar al verbo principal en el mismo momento, sea cual sea el tiempo de ese verbo. El sentido puede ser «mientras», «porque», «aunque»: en {τυφλὸς ὢν ἄρτι βλέπω}, «ciego como era, ahora veo», es el contexto el que muestra el contraste.`),
  vocab: [
    V('πᾶς', 'πᾶς', 'todo'),
    V('παράγω', 'παράγω', 'pasar'),
    V('βοάω', 'βοάω', 'clamar'),
    V('θάλασσα', 'θάλασσα', 'mar'),
    V('ὤν', 'εἰμί', 'siendo, estando'),
    V('ζῶν', 'ζάω', 'que vive, vivo'),
    V('ἐρχόμενος', 'ἔρχομαι', 'que viene'),
    V('παρά', 'παρά', 'junto a (con acusativo)'),
    V('εἰς', 'εἰς', 'a, hacia (con acusativo)'),
  ],
  rules: [
    { n: '1', text: T('Masculino y neutro con {-οντ-}; femenino con {-ουσ-}.') },
    { n: '2', text: T('Medio-pasivo: {-μενος}, {-μένη}, {-μενον}, como {ἀγαθός}.') },
    { n: '3', text: T('Con artículo, el participio designa a alguien; sin artículo, por lo general describe la circunstancia.') },
  ],
  notes: [
    { label: T('Una forma igual al verbo'), text: T('{λύουσιν} puede ser «ellos sueltan» o el dativo plural del participio, «a los que sueltan». En Juan 1:12, {τοῖς πιστεύουσιν} tiene artículo: es el participio, «a los que creen».') },
  ],
  examples: [
    { text: 'ἵνα πᾶς ὁ πιστεύων εἰς αὐτὸν … ἔχῃ ζωὴν αἰώνιον', translit: 'hina pas ho pisteuōn eis auton … echē zōēn aiōnion', gloss: T('para que todo el que cree en él tenga vida eterna') },
    { text: 'παράγων παρὰ τὴν θάλασσαν τῆς Γαλιλαίας εἶδεν Σίμωνα', translit: 'paragōn para tēn thalassan tēs Galilaias eiden Simōna', gloss: T('Pasando junto al mar de Galilea, vio a Simón.') },
    { text: 'φωνὴ βοῶντος ἐν τῇ ἐρήμῳ', translit: 'phōnē boōntos en tē erēmō', gloss: T('Voz de uno que clama en el desierto.') },
  ],
  tables: [
    { caption: T('El participio presente activo'), head: [T('Caso'), T('Masculino'), T('Femenino'), T('Neutro')], rows: [[T('nominativo singular'), 'λύων', 'λύουσα', 'λῦον'], [T('genitivo singular'), 'λύοντος', 'λυούσης', 'λύοντος'], [T('dativo singular'), 'λύοντι', 'λυούσῃ', 'λύοντι'], [T('acusativo singular'), 'λύοντα', 'λύουσαν', 'λῦον'], [T('nominativo plural'), 'λύοντες', 'λύουσαι', 'λύοντα'], [T('genitivo plural'), 'λυόντων', 'λυουσῶν', 'λυόντων'], [T('dativo plural'), 'λύουσι(ν)', 'λυούσαις', 'λύουσι(ν)'], [T('acusativo plural'), 'λύοντας', 'λυούσας', 'λύοντα']] },
  ],
  exercise: { kind: 'choose', prompt: T('En {φωνὴ βοῶντος}, ¿por qué el participio está en genitivo?'), options: [T('Concuerda con {φωνή}.'), T('Es «de uno que clama».'), T('Es el objeto del verbo.')], answer: 1, explanation: T('{φωνή} es nominativo femenino; {βοῶντος} es genitivo masculino y dice de quién es la voz.') },
  exercises: [
    { kind: 'fill', prompt: T('Pon {πιστεύω} en participio presente, masculino plural: «οἱ ___» («los que creen»).'), answer: 'πιστεύοντες', hint: T('Compara con {λύοντες}.'), explanation: T('Nominativo plural de la tercera declinación: {-οντ-} + {-ες}.') },
    { kind: 'choose', prompt: T('En {παράγων … εἶδεν Σίμωνα}, ¿quién pasaba?'), options: [T('Simón'), T('el sujeto de {εἶδεν}'), T('el texto no lo muestra')], answer: 1, explanation: T('{παράγων} es nominativo, como el sujeto. {Σίμωνα} es acusativo.') },
    { kind: 'match', prompt: T('Une el artículo con el participio que concuerda.'), pairs: [{ a: 'ὁ', b: 'λύων' }, { a: 'ἡ', b: 'λύουσα' }, { a: 'τοῦ', b: 'λύοντος' }, { a: 'τούς', b: 'λύοντας' }], answer: [0, 1, 2, 3], explanation: T('Artículo y participio tienen el mismo género, número y caso.') },
  ],
};
