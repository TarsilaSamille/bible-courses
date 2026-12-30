import { C, T, V } from '../shared.mts';

export default {
  id: 5,
  title: T('Lectura: Juan 1:1'),
  subtitle: T('Pada mulanya adalah Firman'),
  section: T('Lecturas'),
  bibleRef: ['JHN.1.1', 'JHN.1.4', 'JHN.1.14'],
  body: C(`El versículo tiene tres frases cortas, y las tres giran en torno a {Firman}, la «Palabra».

## Palabra por palabra

{Pada mulanya}: {pada} es «en», {mula} es «comienzo» y {-nya} lo hace definido: «en el comienzo». {adalah} hace el papel de «era», porque el verbo no muestra tiempo. La primera frase dice «en el principio era la Palabra».

En la segunda, {itu} retoma lo ya dicho: {Firman itu}, «esa Palabra», que en español pasa a «la Palabra». {bersama-sama dengan} es «junto con».

En la tercera, {adalah} une dos nombres: {Firman itu adalah Allah}, «la Palabra era Dios».

## Por qué Firman

{firman} es el habla de Dios. El habla de las personas es {kata} o {perkataan}. La misma raíz da el verbo {berfirman}, que se usa cuando quien habla es Dios. Con mayúscula, {Firman} es Cristo, y Juan 1:14 lo confirma: la Palabra «se hizo hombre», {menjadi manusia}.`),
  vocab: [
    V('pada', 'pada', 'en (tiempo)'),
    V('mula', 'mula', 'comienzo'),
    V('Firman', 'firman', 'Palabra (de Dios)'),
    V('bersama-sama', 'sama', 'junto'),
    V('kata', 'kata', 'palabra'),
    V('menjadi', 'jadi', 'llegar a ser'),
    V('manusia', 'manusia', 'ser humano'),
    V('hidup', 'hidup', 'vida; vivir'),
    V('berfirman', 'firman', 'hablar (Dios)'),
  ],
  rules: [
    { n: '1', text: T('Nombre + {itu} retoma a alguien o algo ya mencionado.') },
    { n: '2', text: T('{firman} es habla de Dios; {kata} es habla humana.') },
    { n: '3', text: T('{pada} sirve para el tiempo: {pada mulanya}, {pada hari ini}.') },
  ],
  notes: [
    { label: T('La traducción usada'), text: T('Los ejemplos bíblicos del curso vienen de la Terjemahan Baru (TB), la versión más leída en las iglesias de Indonesia.') },
  ],
  examples: [
    { text: 'Pada mulanya adalah Firman', gloss: T('En el principio era la Palabra.') },
    { text: 'Firman itu adalah Allah', gloss: T('La Palabra era Dios.') },
    { text: 'hidup itu adalah terang manusia', gloss: T('La vida era la luz de los hombres.') },
  ],
  tables: [
    { caption: T('Las tres frases de Juan 1:1'), head: [T('Indonesio'), T('Sentido')], rows: [['Pada mulanya adalah Firman', T('en el principio era la Palabra')], ['Firman itu bersama-sama dengan Allah', T('la Palabra estaba con Dios')], ['Firman itu adalah Allah', T('la Palabra era Dios')]] },
  ],
  exercise: { kind: 'choose', prompt: T('¿Qué hace {itu} en {Firman itu}?'), options: [T('niega la frase'), T('marca el plural'), T('retoma la Palabra ya citada')], answer: 2, explanation: T('{itu} después del nombre señala lo ya conocido, como nuestro artículo definido.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Pada mulanya adalah ___».'), answer: 'Firman', hint: T('«Palabra», cuando es de Dios.'), explanation: T('Es la primera frase de Juan 1:1.') },
    { kind: 'choose', prompt: T('¿Quién es el sujeto de {berfirman}?'), options: [T('cualquier persona'), T('solo los profetas'), T('Dios')], answer: 2, explanation: T('{berfirman} se reserva a Dios. Las personas usan {berkata}.') },
    { kind: 'match', prompt: T('Une la expresión con su sentido.'), pairs: [{ a: 'pada mulanya', b: T('en el principio') }, { a: 'dengan Allah', b: T('con Dios') }, { a: 'menjadi manusia', b: T('hacerse hombre') }], answer: [0, 1, 2], explanation: T('Las tres están en Juan 1.') },
  ],
};
