import { C, T, V } from '../shared.mts';

export default {
  id: 11,
  title: T('Ser y estar'),
  subtitle: T('yo soy, yo estoy; ¿dónde estás?'),
  section: T('Los verbos'),
  bibleRef: ['JHN.8.12', 'PHP.4.5', 'GEN.3.9', 'JHN.1.1', 'LUK.1.28'],
  body: C(`El español reparte entre {ser} y {estar} lo que otras lenguas dicen con un solo verbo.

## ser

{ser} dice qué es alguien o algo: identidad, origen, materia, cualidad propia. {Yo soy la luz}, {es de Galilea}, {Dios es bueno}. Sirve también para la hora y el día: {son las tres}, {hoy es lunes}.

## estar

{estar} dice dónde y en qué estado se encuentra alguien o algo: {¿dónde estás?}, {está enfermo}, {la puerta está abierta}.

## ¿El lugar va siempre con estar?

Con cosas y personas, sí, aunque no se muevan: {la iglesia está en la plaza}. Con los sucesos se usa {ser}, que ahí equivale a «ocurrir»: {la boda es en Caná}.

## El mismo adjetivo

{Es alegre} describe el carácter; {está alegre} describe el ánimo de ahora. {Es listo} quiere decir que es inteligente; {está listo}, que está preparado.

## La muerte

La muerte se dice con {estar}, aunque sea definitiva: {está muerto}. Se ve como el estado que resulta de morir.`),
  vocab: [
    V('ser', 'ser', 'tener una identidad o cualidad'),
    V('estar', 'estar', 'hallarse en un lugar o estado'),
    V('dónde', 'dónde', 'en qué lugar'),
    V('enfermo', 'enfermo', 'que no tiene salud'),
    V('puerta', 'puerta', 'abertura para entrar y salir'),
    V('abierto', 'abierto', 'que no está cerrado'),
    V('listo', 'listo', 'inteligente; preparado'),
    V('alegre', 'alegre', 'que siente o muestra gozo'),
    V('cerca', 'cerca', 'a poca distancia'),
    V('iglesia', 'iglesia', 'comunidad de creyentes; su edificio'),
  ],
  rules: [
    { n: '1', text: T('Identidad, origen, cualidad, hora: {ser}.') },
    { n: '2', text: T('Lugar y estado: {estar}.') },
    { n: '3', text: T('Suceso en un lugar: {ser}.') },
  ],
  notes: [
    { label: T('Ser en el estilo bíblico'), text: T('La Reina-Valera 1960 guarda un uso antiguo de {ser} para la presencia: {el Verbo era con Dios}, {El Señor es contigo}. Hoy se diría {estaba} y {está}.') },
  ],
  examples: [
    { text: 'Yo soy la luz del mundo', gloss: T('Conmigo el mundo ve claro.') },
    { text: 'El Señor está cerca.', gloss: T('El Señor no se halla lejos.') },
    { text: '¿Dónde estás tú?', gloss: T('¿En qué lugar te encuentras?') },
  ],
  tables: [
    { caption: T('Presente de ser y estar'), head: [T('Persona'), 'ser', 'estar'], rows: [['yo', 'soy', 'estoy'], ['tú', 'eres', 'estás'], ['él, ella, usted', 'es', 'está'], ['nosotros', 'somos', 'estamos'], ['vosotros', 'sois', 'estáis'], ['ellos, ustedes', 'son', 'están']] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué frase dice bien dónde se halla la casa?'), options: [T('La casa es en la ciudad'), T('La casa son en la ciudad'), T('La casa está en la ciudad')], answer: 2, explanation: T('El lugar de una cosa se dice con {estar}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa con {ser} o {estar}: «Nosotros ___ hijos de Dios» (presente).'), answer: 'somos', hint: T('Es identidad, no lugar ni estado.'), explanation: T('Ser hijo es identidad, por eso {ser}: {nosotros somos}.') },
    { kind: 'choose', prompt: T('{María está lista} quiere decir que ella:'), options: [T('es inteligente'), T('está enferma'), T('está preparada')], answer: 2, explanation: T('Con {estar}, {listo} es «preparado»; con {ser}, es «inteligente».') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'eres', b: 'tú' }, { a: 'somos', b: 'nosotros' }, { a: 'estáis', b: 'vosotros' }, { a: 'están', b: 'ellos' }], answer: [0, 1, 2, 3], explanation: T('{eres} y {somos} son de {ser}; {estáis} y {están} son de {estar}.') },
  ],
};
