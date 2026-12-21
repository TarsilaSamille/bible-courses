import { C, T, V } from '../shared.mts';

export default {
  id: 14,
  title: T('3ra declinación'),
  subtitle: T('σάρξ, πνεῦμα, πατήρ: el genitivo revela la raíz'),
  section: T('El sustantivo'),
  body: C(`## La regla de oro

La tercera declinación reúne todas las raíces consonantes, trayendo algunas de las palabras más importantes del Nuevo Testamento: {σάρξ} "carne", {πνεῦμα} "espíritu", {πατήρ} "padre", {μήτηρ} "madre", {ἀνήρ} "hombre, marido", {γυνή} "mujer",{χείρ} "mano", {σῶμα} "cuerpo", {ὄνομα} "nombre", {αἷμα} "sangre".

La regla de oro (Machen): suelta {-ος} del GENITIVO para encontrar la raíz.{σαρκός} menos {-ος} = {σαρκ-} — y de esa raíz provienen todas las formas: {σαρκί} (dat.), {σάρκα} (acc.), {σάρκες} (nom. pl.), {σαρκῶν} (gen. pl.).El nominativo por sí solo engaña ({σάρξ} oculta el {κ}; {πνεῦμα} oculta el {τ});el genitivo nunca miente.Por lo tanto, el diccionario siempre enumera el par: {σάρξ, σαρκός}.

## Stop-stems: σάρξ como modelo

En raíces oclusivas ({κ}, {γ}, {χ}, {π}, {β}, {φ}, {τ}, {δ}, {θ}), el nominativo singular termina en {-ς} y el grupo consonante + {ς} produce la forma visible: {σαρκ-ς} → {σάρξ} (κ+ς=ξ),{ἐλπιδ-ς} → {ἐλπίς} (δ+ς=ς, δ cayendo).En dativo plural, la terminación universal de la tercera declinación es {-σι(ν)}: {σαρκ-σί} → {σαρξί(ν)}, {ἐλπίσι(ν)}, {πᾶσι(ν)} (de {πᾶς}).

El acusativo singular cambia {-ς} por {-α}: {σάρκα}, {ἐλπίδα}, {χάριτα} ({χάρις, -ιτος}).El acusativo plural termina en {-ας}: {σάρκας}.Y el genitivo plural {-ῶν} con circunflejo, un viejo amigo de los caps.2-3, cierra el paradigma.

## Neutros en -μα

Los neutros en {-μα} ({πνεῦμα}, {σῶμα}, {ὄνομα}, {αἷμα}, {ῥῆμα} "palabra hablada") forman el grupo de tercera declinación más dócil: raíz {-ματ-} ({πνεύματος} →{πνευματ-}), nominativo y acusativo idénticos, plural en {-α}: la regla de oro del neutro una vez más.Paradigma: {πνεῦμα, πνεύματος, πνεύματι, πνεῦμα / πνεύματα, πνευμάτων, πνεύμασι(ν),πνεύματα}.

En la lectura, {ἐν πνεύματι} "en espíritu" (dativo de esfera) y {τὸ πνεῦμά μου} "mi espíritu" (Lucas 1:47) aparecen docenas de veces.Reconocer {-ματι} de memoria acelera a través de los Evangelios y de Pablo.

## El parentesco y los famosos irregulares

{πατήρ, πατρός} "padre", {μήτηρ, μητρός} "madre", {θυγάτηρ, θυγατρός} "hija", {ἀνήρ, ἀνδρός}"hombre" y {γυνή, γυναικός} "mujer" tienen raíces graduadas ({πατερ-/πατρ-}, {ἀνερ-/ἀνδρ-}, {γυναικ-}): vocal completa en el nominativo, raíz reducida en otros lugares.El acusativo lo revela: {πατέρα}, {μητέρα}, {ἄνδρα}, {γυναῖκα}.

Dos vocativos merecen su propio altar: {Πάτερ} "¡Padre!"(Mateo 6:9, {Πάτερ ἡμῶν}) y {ἄνδρες} "¡señores!"(plural de {ἀνήρ}, fórmula del habla en Hechos: {ἄνδρες ἀδελφοί} "¡hermanos!").`),
  vocab: [
    V('σάρξ', 'σάρξ', 'carne'),
    V('σαρκός', 'σάρξ', 'de carne'),
    V('σαρκί', 'σάρξ', 'en carne'),
    V('σάρκες', 'σάρξ', 'carnes (pl.)'),
    V('πνεῦμα', 'πνεῦμα', 'espíritu'),
    V('πνεύματος', 'πνεῦμα', 'del espíritu'),
    V('πνεύματι', 'πνεῦμα', 'en espíritu'),
    V('σῶμα', 'σῶμα', 'body'),
    V('ὄνομα', 'ὄνομα', 'name'),
    V('αἷμα', 'αἷμα', 'sangre'),
    V('πατήρ', 'πατήρ', 'padre'),
    V('πατρός', 'πατήρ', 'del padre'),
    V('Πάτερ', 'πατήρ', '¡Padre! (voc.)'),
    V('μήτηρ', 'μήτηρ', 'madre'),
    V('γυνή', 'γυνή', 'mujer'),
    V('ἀνήρ', 'ἀνήρ', 'hombre, esposo'),
  ],
  exercise: {
    kind: 'choose',
    prompt: T('¿Cuál es la raíz de "σάρξ" y cómo se encuentra?'),
    options: [
      T('σαρκ-, quitando -ος del genitivo σαρκός'),
      T('σαρ-, quitando -ξ del nominativo'),
      T('σαρκς-, sumando nominativo y genitivo'),
      T('σα-, primera sílaba'),
    ],
    answer: 0,
    hint: T('Regla de oro: la raíz proviene del genitivo - regla §1.'),
  },
  exercises: [
    {
      kind: 'fill',
      prompt: T('Completa el dativo plural: σαρξ___ ("en carnes").'),
      answer: 'ίν',
      hint: T('Dativo plural universal de tercera declinación: -σι(ν).'),
    },
    {
      kind: 'choose',
      prompt: T('"πνεύματα" sólo puede ser…'),
      options: [
        T('Nominativo o acusativo plural (neutro en -α)'),
        T('Genitivo singular'),
        T('Dativo plural'),
        T('Vocativo singular'),
      ],
      answer: 0,
      hint: T('El plural neutro termina en -α: la regla de oro de los neutros.'),
    },
    {
      kind: 'match',
      prompt: T('Relaciona cada forma con su caso.'),
      pairs: [
        { a: 'πατρί', b: 'dativo' },
        { a: 'πατέρα', b: 'acusativo' },
        { a: 'Πάτερ', b: 'vocativo' },
        { a: 'πνεύμασι', b: 'dativo plural' },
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
        'Regla de oro: la raíz proviene del genitivo (caída -ος).Memorizar pares ({νύξ, νυκτός}; {χάρις, χάριτος}).',
      ),
    },
    {
      n: '2',
      text: T(
        'Dativo universal plural: -σι(ν) ({σάρξ} → {σαρξίν}, {πατήρ} → {πατράσιν}, {πᾶς} → {πᾶσιν}).',
      ),
    },
    {
      n: '3',
      text: T('Acusativo singular en -α ({σάρκα}, {ἐλπίδα});Acusativo plural en -ας ({σάρκας}).'),
    },
    {
      n: '4',
      text: T(
        'Neutros en -μα: raíz -ματ-, nom.= acc., plural en -α.El grupo de tercera declinación más regular.',
      ),
    },
    {
      n: '5',
      text: T(
        'El parentesco grada la raíz (πατερ-/πατρ-);acusativo ({πατέρα}, {ἄνδρα}) y vocativo ({Πάτερ}) delatan la forma.',
      ),
    },
  ],
  notes: [
    {
      label: T('Cómo analizar:'),
      text: T(
        'Frente a una forma desconocida, elimine la terminación candidata (-ος, -ι, -α, -ες, -ῶν, -σι) y pruebe el resto como raíz: {νυκτ-} + {-ός} = {νυκτός} → {νύξ} "noche".Tres segundos de prueba ahorran tres minutos de diccionario.',
      ),
    },
    {
      label: T('γυνή vs γύναι:'),
      text: T(
        'El vocativo de {γυνή} es {γύναι} — Jesús lo usa con María (Juan 2:4; 19:26).No es mala educación: el vocativo normal de la palabra, nuestra "señora".',
      ),
    },
  ],
  examples: [
    { text: '{ἐν σαρκὶ ἐληλυθότα}', gloss: T('venido en carne (dativo; 1 Jn 4:2)') },
    { text: '{τὸ πνεῦμά μου}', gloss: T('mi espíritu (Lc 1:47)') },
    { text: '{Πάτερ ἡμῶν}', gloss: T('Padre nuestro (vocativo; Mt 6:9)') },
    { text: '{ἐν πνεύματι}', gloss: T('en espíritu (dativo de esfera)') },
    { text: '{τὰ ῥήματα}', gloss: T('las palabras dichas (neutro plural)') },
    { text: '{διὰ τοῦ αἵματος}', gloss: T('por medio de la sangre (genitivo; Heb 9:12)') },
    { text: '{ἄνδρες ἀδελφοί}', gloss: T('¡hermanos! (vocativo plural; Hch 2:29)') },
    { text: '{τῇ γυναικί}', gloss: T('a la mujer (dativo; Jn 4:27)') },
    { text: '{ἐπὶ χεῖρας}', gloss: T('sobre las manos (acusativo plural de χείρ)') },
    { text: '{πᾶσιν ἀνθρώποις}', gloss: T('a todos los hombres (dativo plural; 1 Tim 2:4)') },
  ],
  tables: [
    {
      caption: T('Tabla 1 — Vástago de parada: ἡ σάρξ'),
      head: [T('Caso'), T('Singular'), T('Plural')],
      rows: [
        [T('Nominativo'), '{σάρξ}', '{σάρκες}'],
        [T('Genitivo'), '{σαρκός}', '{σαρκῶν}'],
        [T('Dativo'), '{σαρκί}', '{σαρξί(ν)}'],
        [T('Acusativo'), '{σάρκα}', 'σάρκας'],
      ],
    },
    {
      caption: T('Tabla 2 — Neutro en -μα: τὸ πνεῦμα'),
      head: [T('Caso'), T('Singular'), T('Plural')],
      rows: [
        [T('Nominativo'), '{πνεῦμα}', '{πνεύματα}'],
        [T('Genitivo'), '{πνεύματος}', 'πνευμάτων'],
        [T('Dativo'), '{πνεύματι}', 'πνεύμασι(ν)'],
        [T('Acusativo'), '{πνεῦμα}', '{πνεύματα}'],
      ],
    },
    {
      caption: T('Tabla 3 — Parentesco: ὁ πατήρ y ἡ γυνή'),
      head: [
        T('Caso'),
        { 0: 'π', 1: 'α', 2: 'τ', 3: 'ή', 4: 'ρ' },
        { 0: 'γ', 1: 'υ', 2: 'ν', 3: 'ή' },
      ],
      rows: [
        [T('Nominativo'), '{πατήρ}', '{γυνή}'],
        [T('Genitivo'), '{πατρός}', 'γυναικός'],
        [T('Dativo'), '{πατρί}', 'γυναικί'],
        [T('Acusativo'), '{πατέρα}', 'γυναῖκα'],
        [T('Vocativo'), '{Πάτερ}', 'γύναι'],
      ],
    },
  ],
};
