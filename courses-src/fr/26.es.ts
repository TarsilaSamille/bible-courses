import { C, T, V } from '../shared.mts';

export default {
  id: 26,
  title: T('tu y vous'),
  subtitle: T('tu es, vous êtes'),
  section: T('Los pronombres'),
  bibleRef: ['JHN.14.9', 'LUK.1.28', 'MAT.5.13', 'MAT.6.9'],
  body: C(`El francés tiene dos maneras de hablar con alguien, y la elección muestra la relación entre las personas.

## tu

Es para una sola persona: familia, amigos, niños, colegas cercanos. El verbo es el de {tu}: {tu viens?} «¿vienes?».

## vous

Tiene dos usos. En plural sirve para cualquier grupo. En singular es el trato de respeto, como «usted»: {vous venez, madame?} «¿viene usted, señora?». El verbo es siempre el de {vous}, incluso para una persona.

El adjetivo, en cambio, sigue la realidad: {vous êtes prêt} para un hombre, {vous êtes prête} para una mujer, {vous êtes prêts} para varios.

## Con un desconocido

Empieza con {vous}. Se pasa a {tu} cuando los dos están de acuerdo. Los verbos son {tutoyer} «tutear» y {vouvoyer} «tratar de usted».

## En la Biblia

En la Segond, {vous} es plural: Jesús dice {tu} a una persona y {vous} al grupo. A Dios también se le dice {tu}: {que ton nom soit sanctifié}. Así el texto francés muestra con cuántos se habla.`),
  vocab: [
    V('tu', 'tu', 'tú'),
    V('vous', 'vous', 'vosotros, ustedes, usted'),
    V('madame', 'madame', 'señora'),
    V('monsieur', 'monsieur', 'señor'),
    V('prêt', 'prêt', 'listo'),
    V('tutoyer', 'tutoyer', 'tutear'),
    V('vouvoyer', 'vouvoyer', 'tratar de usted'),
    V('grâce', 'grâce', 'gracia'),
    V('sel', 'sel', 'sal'),
    V('nom', 'nom', 'nombre'),
  ],
  rules: [
    { n: '1', text: T('{tu}: una persona cercana, y Dios en la oración.') },
    { n: '2', text: T('{vous}: varias personas, o una sola con respeto.') },
    { n: '3', text: T('Con {vous}, el verbo va en plural y el adjetivo sigue la realidad.') },
  ],
  notes: [
    { label: T('Oraciones antiguas'), text: T('Las oraciones más antiguas tratan a Dios de {vous}. El Padrenuestro se rezó así: {Notre Père qui êtes aux cieux}. La Segond dice {Notre Père qui es aux cieux}.') },
  ],
  examples: [
    { text: 'Il y a si longtemps que je suis avec vous, et tu ne m’as pas connu, Philippe!', gloss: T('¡Hace tanto tiempo que estoy con vosotros, y tú no me has conocido, Felipe!') },
    { text: 'le Seigneur est avec toi', gloss: T('El Señor está contigo.') },
    { text: 'Vous êtes le sel de la terre', gloss: T('Vosotros sois la sal de la tierra.') },
  ],
  tables: [
    { caption: T('Elegir el trato'), head: [T('Con quién'), T('Palabra'), T('Ejemplo')], rows: [[T('un amigo'), 'tu', 'tu es prêt'], [T('una señora desconocida'), 'vous', 'vous êtes prête'], [T('dos amigos'), 'vous', 'vous êtes prêts'], [T('Dios, en la Segond'), 'tu', 'tu es avec moi']] },
  ],
  exercise: { kind: 'choose', prompt: T('A un señor desconocido, con respeto, se dice:'), options: [T('Tu es prêt?'), T('Vous êtes prêts?'), T('Vous êtes prêt?')], answer: 2, explanation: T('El respeto pide {vous}, y el adjetivo queda en singular, porque es una sola persona.') },
  exercises: [
    { kind: 'fill', prompt: T('Pasa «tu parles» a la forma de respeto: «vous ___».'), answer: 'parlez', hint: T('El verbo va a la segunda persona del plural.'), explanation: T('{vous} lleva el final {-ez}, incluso cuando se habla con una sola persona.') },
    { kind: 'choose', prompt: T('En Juan 14.9, ¿a quién se refiere {vous} en {je suis avec vous}?'), options: [T('solo a Felipe, con respeto'), T('al Padre'), T('al grupo de los discípulos')], answer: 2, explanation: T('A Felipe, Jesús le dice {tu} en la misma frase. {vous} es todo el grupo.') },
    { kind: 'match', prompt: T('Une la forma de {tu} con la de {vous}.'), pairs: [{ a: 'tu as', b: 'vous avez' }, { a: 'tu es', b: 'vous êtes' }, { a: 'tu fais', b: 'vous faites' }, { a: 'tu dis', b: 'vous dites' }], answer: [0, 1, 2, 3], explanation: T('{êtes}, {faites} y {dites} son las formas de {vous} que no terminan en {-ez}.') },
  ],
};
