import { C, T, V } from '../shared.mts';

export default {
  id: 29,
  title: T('Lectura: 1 Juan 1:1-4'),
  subtitle: T('Ὃ ἦν ἀπ’ ἀρχῆς'),
  section: T('Lecturas'),
  bibleRef: ['1JN.1.1-4'],
  body: C(`La carta empieza con una frase larga, que solo encuentra su verbo principal en el versículo 3.

## Versículo 1

{ὅ} «lo que» aparece cuatro veces. Es neutro, aunque el tema sea {ὁ λόγος τῆς ζωῆς}. El primero es sujeto de {ἦν}; los otros son objeto. {ἀκηκόαμεν} y {ἑωράκαμεν} son perfectos, «hemos oído, hemos visto». {ἐθεασάμεθα} «contemplamos» y {ἐψηλάφησαν} «palparon» son aoristos. El sujeto de {ἐψηλάφησαν} es {αἱ χεῖρες ἡμῶν} «nuestras manos».

## Versículo 2

Es un paréntesis. {ἐφανερώθη} «fue manifestada» es aoristo pasivo y aparece al comienzo y al final. Entre los dos hay tres verbos en «nosotros»: un perfecto, {ἑωράκαμεν}, y dos presentes, {μαρτυροῦμεν} y {ἀπαγγέλλομεν}.

## Versículo 3

Aquí llega el verbo principal, {ἀπαγγέλλομεν} «anunciamos», con la finalidad: {ἵνα… κοινωνίαν ἔχητε} «para que tengáis comunión», subjuntivo presente.

## Versículo 4

{ᾖ πεπληρωμένη} une el subjuntivo de {εἰμί} y el participio perfecto pasivo: «esté completa».`),
  vocab: [
    V('θεάομαι', 'θεάομαι', 'contemplar'),
    V('ψηλαφάω', 'ψηλαφάω', 'palpar'),
    V('χείρ', 'χείρ', 'mano'),
    V('ὀφθαλμός', 'ὀφθαλμός', 'ojo'),
    V('μαρτυρέω', 'μαρτυρέω', 'dar testimonio'),
    V('ἀπαγγέλλω', 'ἀπαγγέλλω', 'anunciar'),
    V('κοινωνία', 'κοινωνία', 'comunión'),
    V('χαρά', 'χαρά', 'alegría'),
    V('ὅστις', 'ὅστις', 'que, el cual'),
    V('περί', 'περί', 'sobre, acerca de (con genitivo)'),
  ],
  rules: [
    { n: '1', text: T('Busca primero el verbo principal; las frases con {ὅ} dependen de él.') },
    { n: '2', text: T('{ἵνα} + subjuntivo da la finalidad del anuncio y de la escritura.') },
    { n: '3', text: T('{εἰμί} + participio perfecto forma un perfecto en dos palabras.') },
  ],
  notes: [
    { label: T('¿Por qué el neutro?'), text: T('El texto no explica por qué {ὅ} es neutro. Muchos entienden que abarca todo lo que se anuncia: la persona, las palabras y los hechos. Es interpretación; la gramática muestra solo la forma neutra.') },
  ],
  examples: [
    { text: 'Ὃ ἦν ἀπ’ ἀρχῆς, ὃ ἀκηκόαμεν, ὃ ἑωράκαμεν τοῖς ὀφθαλμοῖς ἡμῶν', translit: 'ho ēn ap’ archēs, ho akēkoamen, ho heōrakamen tois ophthalmois hēmōn', gloss: T('Lo que era desde el principio, lo que hemos oído, lo que hemos visto con nuestros ojos') },
    { text: 'καὶ ἡ ζωὴ ἐφανερώθη', translit: 'kai hē zōē ephanerōthē', gloss: T('Y la vida fue manifestada.') },
    { text: 'ἵνα καὶ ὑμεῖς κοινωνίαν ἔχητε μεθ’ ἡμῶν', translit: 'hina kai hymeis koinōnian echēte meth’ hēmōn', gloss: T('para que también vosotros tengáis comunión con nosotros') },
    { text: 'ἵνα ἡ χαρὰ ἡμῶν ᾖ πεπληρωμένη', translit: 'hina hē chara hēmōn ē peplērōmenē', gloss: T('para que nuestra alegría esté completa') },
  ],
  tables: [
    { caption: T('Los verbos del texto'), head: [T('Forma'), T('Verbo'), T('Análisis'), T('Sentido')], rows: [['ἀκηκόαμεν', 'ἀκούω', T('perfecto, «nosotros»'), T('hemos oído')], ['ἑωράκαμεν', 'ὁράω', T('perfecto, «nosotros»'), T('hemos visto')], ['ἐθεασάμεθα', 'θεάομαι', T('aoristo medio, «nosotros»'), T('contemplamos')], ['ἐψηλάφησαν', 'ψηλαφάω', T('aoristo activo, «ellos, ellas»'), T('palparon')], ['ἐφανερώθη', 'φανερόω', T('aoristo pasivo, «él, ella»'), T('fue manifestada')], ['ἀπαγγέλλομεν', 'ἀπαγγέλλω', T('presente activo, «nosotros»'), T('anunciamos')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Cuál es el sujeto de {ἐψηλάφησαν}?'), options: [T('τοῖς ὀφθαλμοῖς ἡμῶν'), T('τοῦ λόγου τῆς ζωῆς'), T('αἱ χεῖρες ἡμῶν')], answer: 2, explanation: T('{αἱ χεῖρες} es nominativo plural, y el verbo está en «ellos, ellas». Los otros son dativo y genitivo.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa el versículo 3 con {ἔχω} en subjuntivo presente, «vosotros»: «ἵνα καὶ ὑμεῖς κοινωνίαν ___».'), answer: 'ἔχητε', hint: T('El indicativo es {ἔχετε}; alarga la vocal.'), explanation: T('Después de {ἵνα} viene el subjuntivo, con {η}.') },
    { kind: 'choose', prompt: T('{ἐφανερώθη} es:'), options: [T('perfecto activo'), T('futuro pasivo'), T('aoristo pasivo')], answer: 2, explanation: T('Aumento {ἐ-} y {-θη} al final: «fue manifestada». El perfecto activo es {πεφανέρωκα}.') },
    { kind: 'match', prompt: T('Une la forma con su tiempo y modo.'), pairs: [{ a: 'ἀκηκόαμεν', b: T('perfecto') }, { a: 'ἐψηλάφησαν', b: T('aoristo') }, { a: 'μαρτυροῦμεν', b: T('presente') }, { a: 'ἦν', b: T('imperfecto') }], answer: [0, 1, 2, 3], explanation: T('La reduplicación muestra el perfecto, el aumento con {σ} el aoristo, y la contracción {ου} el presente.') },
  ],
};
