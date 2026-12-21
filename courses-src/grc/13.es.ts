import { C, T, V } from '../shared.mts';

export default {
  id: 13,
  title: T('-μι verbos'),
  subtitle: T('δίδωμι, τίθημι, ἵστημι: la clase arcaica'),
  section: T('El verbo'),
  body: C(`## La capa más antigua del verbo griego.

Los verbos {-μι} son la capa más arcaica del verbo griego e incluyen algunos de los más frecuentes del Nuevo Testamento: {δίδωμι} "dar", {τίθημι} "poner", {ἵστημι} "preparar/ponerse de pie", {ἵημι} "enviar, tirar".Son atemáticos (como {εἰμί} y {φημί} en el capítulo 11): la raíz se une directamente a la terminación, sin vocal temática.

Dos marcas los delatan: la reduplicación del presente (la sílaba inicial se repite con {ι}: {δι-δω-μι}, {τι-θη-μι}, {ἱ-στη-μι}) y sus propias terminaciones {-μι, -ς, -σι, -μεν, -τε, -ασι}.El tercer sargento.{-σι} con iota (δίδωσι) contra el 3er sg temático.{-ει} (λύει) es la prueba más rápida.

## δίδωμι y τίθημι

Presente de {δίδωμι}: {δίδωμι, δίδως, δίδωσι(ν), δίδομεν, δίδοτε, διδόασι(ν)}.Tenga en cuenta la gradación de las vocales: vocal larga en singular ({διδω-}), corta en plural ({διδο-}): una herencia indoeuropea conservada.El imperfecto {ἐδίδουν} contrae {ε + ο} en {ου}.

El aoristo elimina la reduplicación y usa la raíz desnuda + {κα}: {ἔδωκα, ἔδωκας, ἔδωκε(ν), ἐδώκαμεν, ἐδώκατε, ἔδωκαν}.Este aoristo sin sigma {-κα} es la tercera firma de la clase.{τίθημι} sigue la misma escritura: {τίθημι, τίθης, τίθησι(ν)} → imperfecto {ἐτίθην} (plural {ἐτίθεμεν}) → aoristo {ἔθηκα}.

## ἵστημι: un verbo, dos sentidos

{ἵστημι} es el caso más instructivo.El presente y el primer aoristo son transitivos ("preparar"): {ἵστημι}, {ἔστησα} ({ἔστησεν αὐτόν} "él lo preparó").Pero el segundo aoristo {ἔστην} y el perfecto {ἕστηκα} son intransitivos ("estar de pie"): {ἔστη} "él estuvo de pie", {ἕστηκα} "yo estoy de pie".

La misma raíz cambia la voz entre tiempos, lo que los gramáticos llaman transitividad variable.En Juan 8:3 ({ἔστησαν αὐτὴν} "la levantaron") versus Hechos 7:55 ({ἑστῶτα} "de pie"), el contraste decide la traducción.

## Los verbos -νυμι

Un subgrupo más pequeño usa el sufijo {-νυ-} en presente: {δείκνυμι} "mostrar" ({δείκνυς, δείκνυσι}), {ἀπόλλυμι} "destruir, perder",{ζεύγνυμι} "unir".Fuera del presente se comportan como verbos regulares: aoristo {ἔδειξα}, futuro {δείξω}.Reconoce el {-νυ-} y trata el resto como una raíz ordinaria.`),
  vocab: [
    V('δίδωμι', 'δίδωμι', 'doy'),
    V('δίδως', 'δίδωμι', 'das'),
    V('δίδωσι', 'δίδωμι', 'da'),
    V('ἔδωκα', 'δίδωμι', 'di'),
    V('ἔδωκεν', 'δίδωμι', 'dio'),
    V('τίθημι', 'τίθημι', 'pongo'),
    V('τίθησι', 'τίθημι', 'pone'),
    V('ἔθηκα', 'τίθημι', 'puse (aor.)'),
    V('ἵστημι', 'ἵστημι', 'coloco, pongo en pie'),
    V('ἔστησα', 'ἵστημι', 'coloqué, puse en pie (aor.)'),
    V('ἔστη', 'ἵστημι', 'se puso en pie (aor.)'),
    V('ἕστηκα', 'ἵστημι', 'estoy en pie (perf.)'),
    V('δείκνυμι', 'δείκνυμι', 'muestro'),
    V('ἔδειξα', 'δείκνυμι', 'mostré'),
    V('ἀπόλλυμι', 'ἀπόλλυμι', 'destruyo, pierdo'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('¿"ἔδωκαν" es el aoristo de qué verbo?'),
    options: [T('δίδωμι (aoristo en -κα)'), T('λύω (aoristo sigmático)'), T('τίθημι'), T('ἵστημι')],
    answer: 0,
    hint: T('δο- raíz sigmaless + κα: -μι firma.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Completa el 3er presente singular: διδώ___ ("él da").'),
      answer: 'σι',
      hint: T('-Finación propia de μι: -σι.'),
    },
    {
      kind: 'choose',
      prompt: T('"ἔστη" (Lc 1:11) ¿es transitivo o intransitivo?'),
      options: [
        T('Intransitivo: "se puso en pie" (2.º aoristo)'),
        T('Transitivo: "lo colocó"'),
        T('Pasivo: "fue colocado"'),
        T('Imperativo: "¡ponte en pie!"'),
      ],
      answer: 0,
      hint: T('Segundo aoristo de ἵστημι = intransitivo — regla §4.'),
    },
    {
      kind: 'match',
      prompt: T('Relaciona cada forma con su clase.'),
      pairs: [
        { a: 'διδόασι', b: 'presente -μι' },
        { a: 'ἔθηκα', b: 'aoristo -κα' },
        { a: 'ἔδειξα', b: 'aoristo regular' },
        { a: 'λύουσι', b: 'presente temático' },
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
        'Tres firmas -μι: ι-reduplicación en presente, sus propias terminaciones (-μι, -ς, -σι), aoristo -κα sin sigma.',
      ),
    },
    {
      n: '2',
      text: T(
        'Graduación vocal: vocal larga en singular ({δίδω-}), corta en plural ({δίδο-}).El 3er pl.{-ασι} traiciona a la clase.',
      ),
    },
    {
      n: '3',
      text: T(
        'El aoristo elimina la reduplicación: raíz desnuda + κα ({ἔδωκα}, {ἔθηκα}).Sin reduplicación más κα significa -μι.',
      ),
    },
    {
      n: '4',
      text: T(
        '{ἵστημι}: presente/1er aoristo transitivo;2do aoristo/perfecto intransitivo.El tiempo decide la voz.',
      ),
    },
    {
      n: '5',
      text: T(
        'Los verbos -νυμι ({δείκνυμι}) son -μι sólo en presente;en otros lugares se conjugan regularmente ({ἔδειξα}, {δείξω}).',
      ),
    },
  ],
  notes: [
    {
      label: T('Depuración:'),
      text: T(
        '{ἀπόλλυμι} "destruir" aparece en el presente medio {ἀπόλλυται} "perece" (Juan 3:16: {ἵνα μὴ ἀπόληται}) y el aoristo regular {ἀπώλεσα}.Es el verbo -νυμι más frecuente en el Nuevo Testamento.',
      ),
    },
    {
      label: T('Frecuencia:'),
      text: T(
        '{δίδωμι} y {τίθημι} se encuentran entre los 20 verbos más frecuentes del Nuevo Testamento.El esfuerzo de este capítulo da sus frutos en cada página.',
      ),
    },
  ],
  examples: [
    { text: '{δίδωσιν αὐτοῖς}', gloss: T('les da (3.ª sg.; Mc 6:41)') },
    { text: '{ἔδωκεν αὐτοῖς ἐξουσίαν}', gloss: T('les dio autoridad (aoristo; Mc 6:7)') },
    {
      text: '{τίθησιν τὴν ψυχήν}',
      gloss: T('da su vida (Jn 10:11; lit. "pone el alma")'),
    },
    { text: '{ἔθηκεν αὐτὸν}', gloss: T('lo puso (aoristo; Mc 15:46)') },
    { text: '{ἔστησεν αὐτὸν}', gloss: T('lo colocó (transitivo)') },
    { text: '{ἔστη ἐνώπιον}', gloss: T('se presentó delante (intransitivo; Lc 1:11)') },
    { text: '{ἕστηκα ἐνώπιον}', gloss: T('estoy ante (perfecto; Hch 26:16)') },
    { text: '{δεῖξον ἡμῖν}', gloss: T('muéstranos (aoristo de δείκνυμι; Jn 14:8)') },
    { text: '{διδόασιν δόματα}', gloss: T('dan dones (3.ª pl.; Mt 7:11)') },
  ],
  tables: [
    {
      caption: T('Tabla 1 — Presente activo de δίδωμι'),
      head: [T('Persona'), T('Forma'), T('Traducción')],
      rows: [
        ['1ª sg.', '{δίδωμι}', 'eu dou'],
        ['2ª sg.', '{δίδως}', 'tu dás'],
        ['3ª sg.', '{δίδωσι(ν)}', 'ele dá'],
        ['1ª pl.', '{δίδομεν}', 'nós damos'],
        ['2ª pl.', '{δίδοτε}', 'vós dais'],
        ['3ª pl.', '{διδόασι(ν)}', 'eles dão'],
      ],
    },
    {
      caption: T('Tabla 2 — Aoristo activo de δίδωμι y τίθημι'),
      head: [
        T('Persona'),
        { 0: 'δ', 1: 'ί', 2: 'δ', 3: 'ω', 4: 'μ', 5: 'ι' },
        { 0: 'τ', 1: 'ί', 2: 'θ', 3: 'η', 4: 'μ', 5: 'ι' },
      ],
      rows: [
        ['1ª sg.', '{ἔδωκα}', '{ἔθηκα}'],
        ['2ª sg.', '{ἔδωκας}', '{ἔθηκας}'],
        ['3ª sg.', '{ἔδωκε(ν)}', '{ἔθηκε(ν)}'],
        ['1ª pl.', '{ἐδώκαμεν}', '{ἐθήκαμεν}'],
        ['2ª pl.', '{ἐδώκατε}', '{ἐθήκατε}'],
        ['3ª pl.', '{ἔδωκαν}', '{ἔθηκαν}'],
      ],
    },
    {
      caption: T('Tabla 3 — ἵστημι: transitivo frente a intransitivo'),
      head: [T('Tiempo'), T('Forma'), T('Sentido')],
      rows: [
        ['Presente', '{ἵστημι}', 'ponho de pé (trans.)'],
        ['Aoristo 1º', '{ἔστησα}', 'pus de pé (trans.)'],
        ['Aoristo 2º', '{ἔστην}', 'pus-me / fiquei (intrans.)'],
        ['Perfeito', '{ἕστηκα}', 'estou de pé (intrans.)'],
      ],
    },
  ],
};
