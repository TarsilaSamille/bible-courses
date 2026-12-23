import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Las partes de la palabra'),
  subtitle: T('in-feliz-mente, am-á-va-mos'),
  section: T('Las palabras y sus clases'),
  bibleRef: ['PSA.23.6', 'MAT.11.28'],
  body: C(`Una palabra suele estar hecha de partes menores, y cada parte aporta una información. Esas partes se llaman morfemas.

## La raíz

La raíz guarda el sentido básico. {terra} «tierra», {terreno} «terreno», {terrestre} «terrestre» y {enterrar} «enterrar» tienen en común {terr-}. Las palabras con la misma raíz forman una familia.

## Prefijo y sufijo

El prefijo va antes de la raíz: {in-} en {infeliz} «infeliz». El sufijo va después: {-mente} en {felizmente} «felizmente». Los dos crean una palabra nueva.

## La desinencia

La desinencia no crea una palabra nueva: solo muestra la flexión. En {meninas} «niñas», {-a} marca el femenino y {-s} marca el plural.

## Dentro del verbo

{amávamos} «amábamos» tiene cuatro partes. {am-} es la raíz. {-á-} es la vocal temática, que muestra la conjugación: {-a-} en {amar} «amar», {-e-} en {crer} «creer», {-i-} en {ouvir} «oír». {-va-} marca el tiempo, el imperfecto. {-mos} marca la persona, «nosotros».`),
  vocab: [
    V('palavra', 'palavra', 'palabra'),
    V('radical', 'radical', 'raíz'),
    V('prefixo', 'prefixo', 'prefijo'),
    V('sufixo', 'sufixo', 'sufijo'),
    V('desinência', 'desinência', 'desinencia'),
    V('terra', 'terra', 'tierra'),
    V('feliz', 'feliz', 'feliz'),
    V('certamente', 'certamente', 'ciertamente'),
    V('aliviar', 'aliviar', 'aliviar'),
  ],
  rules: [
    { n: '1', text: T('La raíz guarda el sentido; los afijos crean palabras nuevas.') },
    { n: '2', text: T('La desinencia muestra género y número en el nombre, tiempo y persona en el verbo.') },
    { n: '3', text: T('La vocal temática muestra la conjugación: {-a-}, {-e-} o {-i-}.') },
  ],
  notes: [
    { label: T('¿Sufijo o desinencia?'), text: T('Pregunta si ha surgido otra palabra. {salvação} «salvación» es otra palabra respecto de {salvar} «salvar»: {-ção} es un sufijo. {salvações} es la misma palabra en plural.') },
  ],
  examples: [
    { text: 'Certamente que a bondade e a misericórdia me seguirão', gloss: T('Ciertamente la bondad y la misericordia me seguirán. «Certamente» es «certa» con el sufijo «-mente».') },
    { text: 'eu vos aliviarei', gloss: T('Yo os aliviaré. En «aliviarei», el final muestra el futuro y la persona «yo».') },
    { text: 'As meninas cantavam.', gloss: T('Las niñas cantaban. «-s» marca el plural; «-va-» marca el imperfecto.') },
  ],
  tables: [
    { caption: T('Palabras divididas'), head: [T('Palabra'), T('División'), T('Partes')], rows: [['infelizmente', 'in-feliz-mente', T('prefijo, raíz, sufijo')], ['terrestre', 'terr-estre', T('raíz, sufijo')], ['meninas', 'menin-a-s', T('raíz, género, número')], ['amávamos', 'am-á-va-mos', T('raíz, vocal temática, tiempo, persona')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué raíz comparten {terreno}, {terrestre} y {enterrar}?'), options: [T('en-'), T('terr-'), T('-ar')], answer: 1, explanation: T('{terr-} aparece en las tres y aporta la idea de tierra.') },
  exercises: [
    { kind: 'fill', prompt: T('Con el prefijo que niega, lo contrario de {feliz} es ___.'), answer: 'infeliz', hint: T('El mismo prefijo de {injusto} «injusto».'), explanation: T('El prefijo {in-} niega lo que dice la raíz.') },
    { kind: 'choose', prompt: T('En {amávamos}, ¿qué muestra {-mos}?'), options: [T('el tiempo pasado'), T('la persona «nosotros»'), T('la conjugación')], answer: 1, explanation: T('{-mos} es la desinencia de número y persona. El tiempo está en {-va-}.') },
    { kind: 'match', prompt: T('Une la parte de la palabra con su nombre.'), pairs: [{ a: 'in- (infeliz)', b: T('prefijo') }, { a: '-mente (felizmente)', b: T('sufijo') }, { a: '-s (meninas)', b: T('desinencia de número') }, { a: '-mos (amávamos)', b: T('desinencia de número y persona') }], answer: [0, 1, 2, 3], explanation: T('Prefijo y sufijo crean palabras; las desinencias solo las flexionan.') },
  ],
};
