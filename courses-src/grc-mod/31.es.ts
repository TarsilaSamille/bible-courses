import { C, T, V } from '../shared.mts';

export default {
  id: 31,
  title: T('Lectura final: Marcos 4:35-41'),
  subtitle: T('Γιατί φοβάστε; Δεν έχετε πίστη;'),
  section: T('Lecturas'),
  bibleRef: ['MRK.4.35-41'],
  body: C(`La tempestad calmada reúne casi todo lo que hemos visto. Lee el texto antiguo junto a las frases modernas, escritas para esta lección.

## La invitación

{διέλθωμεν εἰς τὸ πέραν} «pasemos al otro lado» es una invitación con «nosotros». Hoy: {Ας περάσουμε απέναντι}.

## La tempestad

El texto antiguo narra en presente, {γίνεται λαῖλαψ μεγάλη ἀνέμου} «se levanta una gran tempestad de viento». Hoy se diría en pasado: {Έγινε μια μεγάλη καταιγίδα}. Jesús dormía: {κοιμόταν}, imperfecto de {κοιμάμαι}, la escena de fondo.

## La orden

{σιώπα, πεφίμωσο} «calla, enmudece» son dos órdenes a uno solo: el mar. En griego de hoy: {Σώπα, ησύχασε!}. El resultado viene en aoristo: {ἐκόπασεν ὁ ἄνεμος} «el viento cesó», hoy {Ο άνεμος σταμάτησε}.

## Las preguntas

{τί δειλοί ἐστε οὕτως;} «¿por qué sois tan miedosos?». Aquí {τί} es «por qué»; hoy se dice {γιατί}: {Γιατί φοβάστε;}

## Quién es este

{τίς ἄρα οὗτός ἐστιν} «¿quién es, pues, este?»: {τίς} es {ποιος}, y {οὗτος} es {αυτός}. {Ποιος είναι λοιπόν αυτός;}`),
  vocab: [
    V('άνεμος', 'άνεμος', 'viento'),
    V('κύμα', 'κύμα', 'ola'),
    V('καταιγίδα', 'καταιγίδα', 'tempestad'),
    V('πλοίο', 'πλοίο', 'barco'),
    V('απέναντι', 'απέναντι', 'enfrente, al otro lado'),
    V('περνάω', 'περνάω', 'pasar, cruzar'),
    V('σταματάω', 'σταματάω', 'parar'),
    V('γαλήνη', 'γαλήνη', 'calma'),
    V('ησυχάζω', 'ησυχάζω', 'calmarse'),
    V('υπακούω', 'υπακούω', 'obedecer'),
    V('ξυπνάω', 'ξυπνάω', 'despertar'),
  ],
  rules: [
    { n: '1', text: T('Escena de fondo: imperfecto, {κοιμόταν}. Hecho: aoristo, {σταμάτησε}.') },
    { n: '2', text: T('Invitación con «nosotros»: {ας} + verbo en la forma de «nosotros», por lo general {-ουμε}.') },
    { n: '3', text: T('Antiguo {τίς} «quién» es hoy {ποιος}; antiguo {τί} «por qué» es hoy {γιατί}.') },
  ],
  notes: [
    { label: T('El imperfecto de los verbos en -μαι'), text: T('Los finales son {-όμουν}, {-όσουν}, {-όταν}, {-όμασταν}, {-όσασταν}, {-ονταν} (en los verbos como {φοβάμαι}, {-όνταν}): {κοιμόμουν} «yo dormía», {φοβόταν} «él tenía miedo», {έρχονταν} «ellos venían».') },
  ],
  examples: [
    { text: 'ἐγένετο γαλήνη μεγάλη', translit: 'eyéneto ghalíni megháli', gloss: T('Griego antiguo: Hubo gran calma.') },
    { text: 'Ο άνεμος σταμάτησε και έγινε μεγάλη γαλήνη.', translit: 'o ánemos stamátise ke éyine megháli ghalíni', gloss: T('Griego de hoy: El viento paró, y hubo gran calma.') },
    { text: 'πῶς οὐκ ἔχετε πίστιν', translit: 'pos uk ékhete pístin', gloss: T('Griego antiguo: ¿Cómo no tenéis fe?') },
    { text: 'Και ο άνεμος και η θάλασσα τον υπακούουν.', translit: 'ke o ánemos ke i thálasa ton ipakúun', gloss: T('Griego de hoy: Tanto el viento como el mar le obedecen.') },
  ],
  tables: [
    { caption: T('Marcos 4 y el griego de hoy'), head: [T('Antiguo'), T('Hoy'), T('Sentido')], rows: [['ἄνεμος', 'άνεμος', T('viento')], ['τὰ κύματα', 'τα κύματα', T('las olas')], ['τῇ θαλάσσῃ', 'στη θάλασσα', T('al mar')], ['εἶπεν', 'είπε', T('dijo')], ['τίς', 'ποιος', T('quién')], ['πίστιν', 'πίστη', T('fe')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿A quién se dirige {σιώπα}?'), options: [T('a los discípulos'), T('al mar'), T('a la multitud')], answer: 1, explanation: T('El texto dice {εἶπεν τῇ θαλάσσῃ} «dijo al mar», y la orden está en singular.') },
  exercises: [
    { kind: 'fill', prompt: T('Pregunta por el motivo en griego de hoy: «___ φοβάστε;» («¿por qué tenéis miedo?»).'), answer: 'γιατί', hint: T('Sirve también para «porque».'), explanation: T('El antiguo {τί} «por qué» cedió su lugar a {γιατί}.') },
    { kind: 'choose', prompt: T('¿Por qué se dice {κοιμόταν} y no {κοιμήθηκε}?'), options: [T('porque la acción es futura'), T('porque la acción estaba en curso'), T('porque es una orden')], answer: 1, explanation: T('El imperfecto pinta la escena: él dormía mientras soplaba el viento.') },
    { kind: 'match', prompt: T('Une lo antiguo con lo moderno.'), pairs: [{ a: 'τίς', b: 'ποιος' }, { a: 'οὗτος', b: 'αυτός' }, { a: 'εἶπεν', b: 'είπε' }, { a: 'τῇ θαλάσσῃ', b: 'στη θάλασσα' }], answer: [0, 1, 2, 3], explanation: T('El dativo {τῇ θαλάσσῃ} se hace hoy con {σε} y acusativo.') },
  ],
};
