import { C, T, V } from '../shared.mts';

export default {
  id: 21,
  title: T('Perfecto medio y futuro pasivo.'),
  subtitle: T('λέλυμαι, λυθήσομαι: el sistema pasivo completo'),
  section: T('El verbo'),
  body: C(`## El perfecto medio-pasivo

El perfecto medio usa reduplicación + terminaciones medias directamente, sin conectivo: {λέλυμαι, λέλυσαι, λέλυται, λελύμεθα, λέλυσθε, λέλυνται}.El sentido oscila entre el medio ("Me he desatado") y el pasivo ("Estoy desatado"), y en el Nuevo Testamento domina el pasivo: {γέγραπται} "está escrito", {πεπλήρωται} "está cumplido", {ἡτοίμασται} "está preparado" (Mateo 22:8).

Observe la fonética: antes de {μ} y {τ}, las paradas se asimilan - {γραφ-} + {μαι} produce {γέγραμμαι} (φ+μ=μμ).Estas asimilaciones sorprenden a primera vista pero siguen un cuadro fijo.

## El futuro pasivo

El futuro pasivo une {θησ} a la raíz + desinencias medias: {λυθήσομαι, λυθήσῃ, λυθήσεται, λυθησόμεθα, λυθήσεσθε,λυθήσονται} "Seré liberado...".Combina perfectamente con el aoristo pasivo: {ἐλύθην} (ayer) vs {λυθήσομαι} (mañana).

En el texto: {σωθήσῃ} "seréis salvos" (Rom 10:9), {δοθήσεται} "será dado" (Mateo 7:7, {αἰτεῖτε καὶ δοθήσεταιὑμῖν}), {κηρυχθήσεται} "será predicado" (Mateo 24:14).Las profecías y promesas hablan de futuro pasivo: el agente (Dios) queda implícito en el llamado pasivo divino.

## Los divinos pasivos y declarantes

Muchos pasivos del Nuevo Testamento carecen de un agente humano porque el agente es Dios: el passivum divinum: {ἐφοβήθησαν} "temieron" (Dios actuando), {ἐδικαιώθησαν} "fueron justificados" (Romanos 5:1), {ἠγαπημένοι}"amado" (participio, Romanos 1:7).Suplir "por Dios" donde el griego permanece en silencio es una exégesis legítima, siempre que sea consciente.

Los declarantes cierran el sistema: verbos con forma pasiva/media y sentido activo en cada tiempo: {ἀποκρίνομαι} ({ἀπεκρίθη} "respondió"), {φοβέομαι} ({ἐφοβήθην} "temió"),{γίνομαι} ({ἐγενόμην} "me convertí"), {πορεύομαι} ({ἐπορεύθην} "fue"), {δέχομαι} ({ἐδεξάμην} "recibió"),{ἀρνέομαι} ({ἠρνησάμην} "él negó").Con los declarantes, nunca traduzcas en voz pasiva: la forma engaña, el léxico decide.`),
  vocab: [
    V('λέλυμαι', 'λύω', 'estoy desatado'),
    V('λέλυται', 'λύω', 'está desatado'),
    V('λέλυνται', 'λύω', 'están desatados'),
    V('λυθήσομαι', 'λύω', 'seré desatado'),
    V('λυθήσεται', 'λύω', 'será desatado'),
    V('σωθήσῃ', 'σῴζω', 'serás salvo'),
    V('δοθήσεται', 'δίδωμι', 'será dado'),
    V('ἀπεκρίθη', 'ἀποκρίνομαι', 'respondió'),
    V('ἐφοβήθη', 'φοβέομαι', 'temió'),
    V('ἐγενόμην', 'γίνομαι', 'llegué a ser'),
    V('ἐπορεύθη', 'πορεύομαι', 'fue, marchó'),
    V('ἐδεξάμην', 'δέχομαι', 'recibí'),
    V('ἠρνησάμην', 'ἀρνέομαι', 'negué'),
    V('γέγραμμαι', 'γράφω', 'he escrito (asim.)'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('"ἀπεκρίθη" se traduce "él respondió" (no "él fue respondido") porque…'),
    options: [
      T('ἀποκρίνομαι es deponente: forma pasiva, sentido activo'),
      T('Falta el agente ὑπό'),
      T('Es 2.º aoristo, no pasivo'),
      T('El contexto es futuro'),
    ],
    answer: 0,
    hint: T('Los deponentes nunca se traducen en pasiva — regla §4.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Completa el 3er sg.futuro pasivo: λυθήσε___ ("será desatado").'),
      answer: 'ται',
      hint: T('3er grado.terminación media: -ται.'),
    },
    {
      kind: 'choose',
      prompt: T('"ἐδικαιώθησαν" (Rom 5:1) ilustra el…'),
      options: [
        T('Pasivo divino (agente: Dios, implícito)'),
        T('2.º aoristo activo'),
        T('Perfecto medio'),
        T('Futuro contracto'),
      ],
      answer: 0,
      hint: T('¿Quién justifica?Dios — divino pasivo, gobierno §3.'),
    },
    {
      kind: 'match',
      prompt: T('Relaciona cada formulario con su análisis.'),
      pairs: [
        { a: 'λυθήσομαι', b: 'fut. pass. 1ª sg.' },
        { a: 'λέλυνται', b: 'perf. méd. 3ª pl.' },
        { a: 'ἐπορεύθη', b: 'depoente (foi)' },
        { a: 'σωθήσῃ', b: 'fut. pass. 2ª sg.' },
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
        'Perfecto medio: reduplicación + desinencias medias, sin conectivo.En el Nuevo Testamento, casi siempre en sentido pasivo.',
      ),
    },
    {
      n: '2',
      text: T(
        'Futuro pasivo = raíz + θησ + medios ({λυθήσομαι}).El par del mañana del aoristo pasivo.',
      ),
    },
    {
      n: '3',
      text: T(
        'Pasivo sin agente humano = agente divino implícito ({ἐδικαιώθησαν}).Traduce "por Dios" conscientemente.',
      ),
    },
    {
      n: '4',
      text: T(
        'Deponente: forma pasiva/media, sentido siempre activo.Nunca traduzcas pasivo ({ἀπεκρίθη} = "él respondió").',
      ),
    },
    {
      n: '5',
      text: T('Asimilación antes de μ/τ: labial + μ = μμ ({γέγραμμαι});dental + τ gotas.'),
    },
  ],
  notes: [
    {
      label: T('Sistema completo:'),
      text: T(
        'Con este capítulo, el indicativo regular está completo: presente, imperfecto, futuro, aoristo (1.º, 2.º, pasivo), perfecto y pluscuamperfecto, en las tres voces.Lo que queda (caps. 21-27) es la sintaxis: usar lo que sabes.',
      ),
    },
    {
      label: T('Cadena de θ:'),
      text: T(
        '{λυ-θ-ή-σο-μαι}: raíz + θ (pasivo) + η (aoristo) + σ (futuro) + terminación media.Cada consonante cuenta una historia; lea los verbos como arqueología.',
      ),
    },
  ],
  examples: [
    { text: '{σωθήσῃ}', gloss: T('serás salvo (futuro pasivo; Rom 10:9)') },
    { text: '{δοθήσεται ὑμῖν}', gloss: T('se os dará (Mt 7:7)') },
    { text: '{κηρυχθήσεται}', gloss: T('será predicado (Mt 24:14)') },
    { text: '{ἀπεκρίθη Ἰησοῦς}', gloss: T('Jesús respondió (deponente; Jn 18:20)') },
    { text: '{ἐφοβήθησαν φόβον}', gloss: T('temieron con gran temor (Mc 4:41)') },
    { text: '{ἐγενόμην}', gloss: T('me hice (deponente; 1 Cor 9:20)') },
    { text: '{ἐπορεύθη}', gloss: T('fue (Lc 1:39)') },
    { text: '{ἠρνήσατο}', gloss: T('negó (deponente; Mt 26:70)') },
    { text: '{γέγραμμαι}', gloss: T('he escrito (asimilación φ+μ=μμ)') },
    { text: '{ἠγαπημένοι}', gloss: T('amados (participio perfecto; Rom 1:7)') },
  ],
  tables: [
    {
      caption: T('Tabla 1 — Perfecto medio pasivo de λύω'),
      head: [T('Persona'), T('Forma'), T('Traducción')],
      rows: [
        ['1ª sg.', '{λέλυμαι}', 'estou liberto'],
        ['2ª sg.', '{λέλυσαι}', 'estás liberto'],
        ['3ª sg.', '{λέλυται}', 'está liberto'],
        ['1ª pl.', '{λελύμεθα}', 'estamos libertos'],
        ['2ª pl.', '{λέλυσθε}', 'estais libertos'],
        ['3ª pl.', '{λέλυνται}', 'estão libertos'],
      ],
    },
    {
      caption: T('Tabla 2 — Pasiva futura de λύω'),
      head: [T('Persona'), T('Forma'), T('Traducción')],
      rows: [
        ['1ª sg.', '{λυθήσομαι}', 'serei libertado'],
        ['2ª sg.', '{λυθήσῃ}', 'serás libertado'],
        ['3ª sg.', '{λυθήσεται}', 'será libertado'],
        ['1ª pl.', '{λυθησόμεθα}', 'seremos libertados'],
        ['2ª pl.', '{λυθήσεσθε}', 'sereis libertados'],
        ['3ª pl.', '{λυθήσονται}', 'serão libertados'],
      ],
    },
    {
      caption: T('Tabla 3 — Deponentes esenciales'),
      head: [T('Verbo'), T('Aoristo'), T('Sentido activo')],
      rows: [
        ['{ἀποκρίνομαι}', '{ἀπεκρίθη}', 'respondeu'],
        ['{φοβέομαι}', '{ἐφοβήθη}', 'temeu'],
        ['{γίνομαι}', '{ἐγενόμην}', 'tornou-se'],
        ['{πορεύομαι}', '{ἐπορεύθη}', 'foi'],
        ['{δέχομαι}', '{ἐδέξατο}', 'recebeu'],
        ['{ἀρνέομαι}', '{ἠρνήσατο}', 'negou'],
      ],
    },
  ],
};
