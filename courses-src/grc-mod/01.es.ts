import { C, T, V } from '../shared.mts';

export default {
  id: 1,
  title: T('Las letras y los sonidos'),
  subtitle: T('λόγος, φως, Θεός'),
  section: T('El nombre y el artículo'),
  bibleRef: ['REV.1.8'],
  body: C(`El griego de hoy usa las mismas 24 letras del Nuevo Testamento, pero con la pronunciación moderna. Junto a cada palabra nueva verás la lectura en letras latinas, con el acento en la sílaba fuerte: {λόγος} (lóghos) «palabra».

## Consonantes nuevas

{θ} es «th», como la z de España en «zapato»: {Θεός} (theós) «Dios». {δ} es «dh», como la d suave de «cada»: {δρόμος} (dhrómos) «camino». {χ} es «kh», como la j: {χέρι} (khéri) «mano». {β} suena v, con los dientes en el labio: {βιβλίο} (vivlío) «libro».

{γ} es «gh», como la g suave de «agua». Ante sonido de e o i pasa a «y», como en «yema»: {γη} (yi) «tierra».

## Un sonido, varias grafías

{ι}, {η}, {υ}, {ει} y {οι} suenan todos i. {ε} y {αι} suenan e. {ο} y {ω} suenan o. {ου} suena u: {ουρανός} (uranós) «cielo».

## av, ev

{αυ} y {ευ} suenan «av, ev», o «af, ef» ante sonido sordo, como k, p, t, s, th, kh: {αυτός} (aftós) «él».

## El acento

El signo {´} marca la sílaba fuerte. La palabra de una sílaba por lo general no lo lleva: {φως} (fos) «luz».`),
  vocab: [
    V('λόγος', 'λόγος', 'palabra (lóghos)'),
    V('φως', 'φως', 'luz (fos)'),
    V('Θεός', 'θεός', 'Dios (theós)'),
    V('δρόμος', 'δρόμος', 'camino, calle (dhrómos)'),
    V('χέρι', 'χέρι', 'mano (khéri)'),
    V('βιβλίο', 'βιβλίο', 'libro (vivlío)'),
    V('γη', 'γη', 'tierra (yi)'),
    V('ουρανός', 'ουρανός', 'cielo (uranós)'),
    V('και', 'και', 'y (ke)'),
    V('ευχαριστώ', 'ευχαριστώ', 'gracias; agradezco (efkharistó)'),
  ],
  rules: [
    { n: '1', text: T('{ι}, {η}, {υ}, {ει}, {οι} tienen el mismo sonido: i.') },
    { n: '2', text: T('La s se escribe {σ} al principio y en medio, {ς} al final de palabra: {σοφός} (sofós) «sabio».') },
    { n: '3', text: T('La palabra de dos o más sílabas lleva un acento escrito en la sílaba fuerte.') },
  ],
  notes: [
    { label: T('Letras que se unen'), text: T('Al principio de palabra, {μπ} suena b y {ντ} suena d fuerte: {μπορώ} (boró) «puedo», {ντύνω} (díno) «visto». En medio de palabra suelen sonar mb y nd: {πέντε} (pénde) «cinco». {γγ} y {γκ} suenan g fuerte, muchas veces con una n delante: {άγγελος} (ángelos) «ángel». Ante {μ}, la {σ} suena como la z del inglés: {κόσμος} (kózmos) «mundo».') },
  ],
  examples: [
    { text: 'ἐγώ εἰμι τὸ ἄλφα', translit: 'eghó imi to álfa', gloss: T('Griego antiguo: Yo soy el Alfa.') },
    { text: 'ο ουρανός και η γη', translit: 'o uranós ke i yi', gloss: T('el cielo y la tierra') },
    { text: 'το φως και ο δρόμος', translit: 'to fos ke o dhrómos', gloss: T('la luz y el camino') },
  ],
  tables: [
    { caption: T('Las 24 letras'), head: [T('Letra'), T('Nombre'), T('Lectura'), T('Ejemplo')], rows: [['Α α', 'álfa', 'a', 'αγάπη (aghápi)'], ['Β β', 'víta', 'v', 'βιβλίο (vivlío)'], ['Γ γ', 'gháma', 'gh, y', 'γη (yi)'], ['Δ δ', 'dhélta', 'dh', 'δρόμος (dhrómos)'], ['Ε ε', 'épsilon', 'e', 'εγώ (eghó)'], ['Ζ ζ', 'zíta', 'z', 'ζωή (zoí)'], ['Η η', 'íta', 'i', 'ημέρα (iméra)'], ['Θ θ', 'thíta', 'th', 'Θεός (theós)'], ['Ι ι', 'yóta', 'i', 'Ιησούς (iisús)'], ['Κ κ', 'kápa', 'k', 'και (ke)'], ['Λ λ', 'lámdha', 'l', 'λόγος (lóghos)'], ['Μ μ', 'mi', 'm', 'μητέρα (mitéra)'], ['Ν ν', 'ni', 'n', 'νερό (neró)'], ['Ξ ξ', 'ksi', 'ks', 'ξένος (ksénos)'], ['Ο ο', 'ómikron', 'o', 'όνομα (ónoma)'], ['Π π', 'pi', 'p', 'πατέρας (patéras)'], ['Ρ ρ', 'ro', 'r', 'ρήμα (ríma)'], ['Σ σ, ς', 'síghma', 's', 'σοφός (sofós)'], ['Τ τ', 'taf', 't', 'τόπος (tópos)'], ['Υ υ', 'ípsilon', 'i', 'ύπνος (ípnos)'], ['Φ φ', 'fi', 'f', 'φως (fos)'], ['Χ χ', 'khi', 'kh', 'χέρι (khéri)'], ['Ψ ψ', 'psi', 'ps', 'ψωμί (psomí)'], ['Ω ω', 'omégha', 'o', 'ώρα (óra)']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué sonido tienen {η}, {υ} y {ει}?'), options: [T('e'), T('i'), T('u')], answer: 1, explanation: T('En el griego de hoy las tres grafías suenan i, como la {ι}.') },
  exercises: [
    { kind: 'fill', prompt: T('Escribe en letras griegas la palabra «palabra», leída lóghos: ___'), answer: 'λόγος', hint: T('Dos o iguales y la s de final de palabra.'), explanation: T('«gh» es {γ}, la s final es {ς} y el acento va en la primera sílaba.') },
    { kind: 'choose', prompt: T('¿Cómo se lee {ουρανός}?'), options: [T('ouranós'), T('uranós'), T('iranós')], answer: 1, explanation: T('{ου} es un solo sonido, u.') },
    { kind: 'match', prompt: T('Une la palabra con su lectura.'), pairs: [{ a: 'φως', b: 'fos' }, { a: 'γη', b: 'yi' }, { a: 'και', b: 'ke' }, { a: 'χέρι', b: 'khéri' }], answer: [0, 1, 2, 3], explanation: T('{αι} suena e, {η} suena i, y {γ} ante sonido de i pasa a y.') },
  ],
};
