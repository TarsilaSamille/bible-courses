import { C, T, V } from '../shared.mts';

export default {
  id: 20,
  title: T('Líquidos y aoristo pasivo'),
  subtitle: T('ἤγγειλα, ἔμεινα — y el -θη- que vuelve pasivo todo verbo'),
  section: T('El verbo'),
  body: C(`## Líquidos: futuro sin sigma y aoristo

Los verbos de raíz líquida ({λ, μ, ν, ρ}) rechazan el futuro/aoristo {σ}: en lugar de eso, alargan la vocal de la raíz.{ἀγγέλλω} → futuro {ἀγγελῶ}, aoristo {ἤγγειλα};{μένω} → {μενῶ}, {ἔμεινα};{σπείρω} → {σπερῶ}, {ἔσπειρα};{κρίνω} → {κρινῶ}, {ἔκρινα};{ἀποστέλλω} → {ἀποστελῶ}, {ἀπέστειλα}.

El alargamiento sigue la receta: {ε} se convierte en {ει} ({στέλλω} → {ἔστειλα}), {α} se convierte en {η} ({φαίνω} → {ἔφηνα}).El futuro, sin σ que lo sostenga, se contrae como en el cap.17 ({μενῶ}).En lectura, futuro circunflejo + aoristo de vocal larga sin σ = verbo líquido.

## El aoristo pasivo -θη-

La voz pasiva aoristo usa el sufijo {-θη-} + terminaciones secundarias activas: {ἐλύθην, ἐλύθης, ἐλύθη, ἐλύθημεν, ἐλύθητε,ἐλύθησαν} "Me soltaron...".Sin sigma, sin kappa: {θ} es la firma.

El aoristo pasivo lleva los eventos teológicos centrales: {ἐγεννήθη} "nació" (toda la genealogía de Mateo 1), {ἐγράφη} "fue escrito" (Juan 20:31), {ἠγέρθη} "resucitó" (Mateo 28:6),{ἐσώθη} "fue salvo", {ἐβαπτίσθη} "fue bautizado" (Marcos 1:9).

El agente de la pasiva viene con {ὑπό} + genitivo: {ἐβαπτίσθη ὑπὸ Ἰωάννου} "fue bautizado por Juan".Sin agente expresado, el griego prefiere la pasiva donde el inglés usa "-self" o intransitivo: {ἠγέρθη} = "él se levantó / fue resucitado".

## El segundo aoristo pasivo (en -η-)

Algunos verbos hacen el aoristo pasivo sin {θ}, con {-η-} solo: {γράφω} → {ἐγράφην} "Fui escrito", {στέλλω} → {ἐστάλην} "Fui enviado", {χαίρω} →{ἐχάρην} "Me alegré", {σπείρω} → {ἐσπάρην} "Fui sembrado".Las terminaciones coinciden con el conjunto -θη-.

En la práctica, memorice las formas tal como vienen: {ἐγράφη} (Juan 20:31), {ἀπεστάλην} "fui enviado" (Juan 5:36), {ἐφάνη} "apareció" (de {φαίνω}, Marcos 16:12).Pocos formularios cubren casi todos los sucesos.`),
  vocab: [
    V('ἐλύθην', 'λύω', 'fui desatado'),
    V('ἐλύθη', 'λύω', 'fue desatado'),
    V('ἐλύθησαν', 'λύω', 'fueron desatados'),
    V('ἤγγειλα', 'ἀγγέλλω', 'anuncié'),
    V('ἔμεινα', 'μένω', 'permanecí'),
    V('ἔσπειρα', 'σπείρω', 'sembré'),
    V('ἔκρινα', 'κρίνω', 'juzgué'),
    V('ἐγεννήθη', 'γεννάω', 'nació'),
    V('ἐγράφη', 'γράφω', 'fue escrito'),
    V('ἠγέρθη', 'ἐγείρω', 'resucitó'),
    V('ἐσώθη', 'σῴζω', 'fue salvo'),
    V('ἐβαπτίσθη', 'βαπτίζω', 'fue bautizado'),
    V('ἀπεκρίθη', 'ἀποκρίνομαι', 'respondió'),
    V('ἐφάνη', 'φαίνω', 'apareció'),
    V('ὑπό', 'ὑπό', 'por (agente)'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('"ἐλύθησαν" es…'),
    options: [
      T('Aoristo pasivo, 3.ª pl.'),
      T('Aoristo activo, 3.ª pl.'),
      T('Imperfecto medio'),
      T('Perfecto activo'),
    ],
    answer: 0,
    hint: T('θ + terminaciones activas = pasiva — regla §2.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Completa el 3er singular: ἐλύ___ ("fue desatado").'),
      answer: 'θη',
      hint: T('Sufijo aoristo pasivo: -θη-.'),
    },
    {
      kind: 'choose',
      prompt: T('"ἤγγειλα" carece de σ porque…'),
      options: [
        T('Es un verbo líquido: alarga la vocal en lugar de tomar sigma'),
        T('Es 2.º aoristo'),
        T('Es presente histórico'),
        T('Perdió la σ por error'),
      ],
      answer: 0,
      hint: T('Vástago λ: los líquidos se alargan — regla §1.'),
    },
    {
      kind: 'match',
      prompt: T('Relaciona cada forma con su voz/tiempo.'),
      pairs: [
        { a: 'ἔλυσα', b: 'aoristo ativo' },
        { a: 'ἐλύθην', b: 'aoristo passivo' },
        { a: 'ἐγράφη', b: 'passivo 2º' },
        { a: 'ἤγγειλα', b: 'aoristo líquido' },
      ],
      answer: [
        { 0: '0', 1: '-', 2: '0' },
        { 0: '1', 1: '-', 2: '1' },
        { 0: '2', 1: '-', 2: '2' },
        { 0: '3', 1: '-', 2: '3' },
      ],
    },
  ],
  rules: [
    {
      n: '1',
      text: T(
        'Líquidos (λ, μ, ν, ρ): sin σ;alargan la vocal (ε→ει, α→η);Futuro circunflejo contratado.',
      ),
    },
    {
      n: '2',
      text: T('Aoristo pasivo = raíz + θη + terminaciones secundarias activas.θ traiciona la voz.'),
    },
    {
      n: '3',
      text: T(
        'Agente pasivo: ὑπό + genitivo ({ὑπὸ Ἰωάννου}).Sin agente, traducido por contexto (a menudo reflexivo en inglés).',
      ),
    },
    {
      n: '4',
      text: T(
        '2do aoristo pasivo: desnudo -η-, no θ ({ἐγράφην}, {ἐστάλην}).Pocas formas, memorizar en bloque.',
      ),
    },
    {
      n: '5',
      text: T(
        '{ἠγέρθη} abarca «resucitó» y «fue resucitado»: la ambigüedad es teológica, no gramatical — conserva ambas.',
      ),
    },
  ],
  notes: [
    {
      label: T('Deponencia:'),
      text: T(
        'Los verbos declarantes usan formas pasivas con sentido activo: {ἀπεκρίθη} "respondió", {ἐφοβήθη} "temió", {ἠρνήσατο} "negó".El aoristo pasivo es la puerta de entrada a la deponencia — cap.20 lo profundiza.',
      ),
    },
    {
      label: T('θ vs σ:'),
      text: T(
        '{ἐλύθην} (pasivo, con θ) vs {ἔλυσα} (activo, con σ): las dos consonantes dividen las voces del aoristo.Frente a θ + terminaciones activas, lee pasiva sin dudarlo.',
      ),
    },
  ],
  examples: [
    { text: '{ἠγέρθη ἀπὸ τῶν νεκρῶν}', gloss: T('resucitó de entre los muertos (Mt 28:6)') },
    { text: '{ἐγεννήθη ἐν Βηθλεέμ}', gloss: T('nació en Belén (Mt 2:1)') },
    { text: '{ἐγράφη εἰς μαρτυρίαν}', gloss: T('fue escrito para testimonio (Jn 20:31)') },
    { text: '{ἐβαπτίσθη ὑπὸ Ἰωάννου}', gloss: T('fue bautizado por Juan (Mc 1:9; agente ὑπό)') },
    { text: '{ἐσώθη ἀπὸ τῶν ἐχθρῶν}', gloss: T('fue salvado de los enemigos') },
    { text: '{ἤγγειλαν αὐτοῖς}', gloss: T('les anunciaron (aoristo líquido)') },
    { text: '{ἔμεινεν μετ᾽ αὐτῶν}', gloss: T('permaneció con ellos (Jn 1:39)') },
    { text: '{ἀπεστάλην}', gloss: T('fui enviado (2.ª pasiva; Jn 5:36)') },
    { text: '{ἐφάνη αὐτοῖς}', gloss: T('se les apareció (Mc 16:12)') },
    { text: '{ἐσπάρη εἰς τὰς ἀκάνθας}', gloss: T('fue sembrado entre espinos (Mt 13:7)') },
  ],
  tables: [
    {
      caption: T('Tabla 1 — Aoristo pasivo de λύω'),
      head: [T('Persona'), T('Forma'), T('Traducción')],
      rows: [
        ['1ª sg.', '{ἐλύθην}', 'fui libertado'],
        ['2ª sg.', '{ἐλύθης}', 'foste libertado'],
        ['3ª sg.', '{ἐλύθη}', 'foi libertado'],
        ['1ª pl.', '{ἐλύθημεν}', 'fomos libertados'],
        ['2ª pl.', '{ἐλύθητε}', 'fostes libertados'],
        ['3ª pl.', '{ἐλύθησαν}', 'foram libertados'],
      ],
    },
    {
      caption: T('Tabla 2 — Líquidos: alargamiento en futuro y aoristo'),
      head: [T('Presente'), T('Futuro'), T('Aoristo')],
      rows: [
        ['{ἀγγέλλω}', '{ἀγγελῶ}', '{ἤγγειλα}'],
        ['{μένω}', '{μενῶ}', '{ἔμεινα}'],
        ['{σπείρω}', '{σπερῶ}', '{ἔσπειρα}'],
        ['{κρίνω}', '{κρινῶ}', '{ἔκρινα}'],
        ['{ἀποστέλλω}', '{ἀποστελῶ}', '{ἀπέστειλα}'],
      ],
    },
    {
      caption: T('Tabla 3 — Segundo aoristo pasivo (sin θ)'),
      head: [T('Verbo'), T('Forma'), T('Sentido')],
      rows: [
        ['{γράφω}', '{ἐγράφην}', 'fui escrito'],
        ['{στέλλω}', '{ἐστάλην}', 'fui enviado'],
        ['{φαίνω}', '{ἐφάνη}', 'apareci'],
        ['{σπείρω}', '{ἐσπάρην}', 'fui semeado'],
        ['{χαίρω}', '{ἐχάρην}', 'alegrei-me'],
      ],
    },
  ],
};
