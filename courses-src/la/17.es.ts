import { C, T, V } from '../shared.mts';

export default {
  id: 17,
  title: T('Infinitivos y la frase con acusativo'),
  subtitle: T('Dico Petrum venire; scio quia venit'),
  section: T('Pronombres y frases unidas'),
  bibleRef: ['MAT.16.13', 'JHN.4.19', 'JHN.3.7'],
  body: C(`El latín tiene más infinitivos que nosotros: hay formas para las dos voces y para tres tiempos.

## Las formas

Presente: {amare} «amar», {amari} «ser amado». Perfecto: {amavisse} «haber amado», {amatus esse} «haber sido amado». Futuro: {amaturus esse} «haber de amar». En la tercera conjugación, el pasivo presente es corto: {mittere} «enviar», {mitti} «ser enviado».

## Decir que

Después de «decir», «saber» y «creer», el latín clásico no usa «que». El sujeto va al acusativo y el verbo al infinitivo: {Dico Petrum venire} «digo que Pedro viene».

## El tiempo

El infinitivo se mide por el verbo principal. {venire} es al mismo tiempo, {venisse} es antes, {venturum esse} es después. El participio concuerda con el acusativo: {Mariam venturam esse}.

## El modo de la Vulgata

Usa esa construcción, pero prefiere muchas veces {quia}, {quod} o {quoniam} «que» con verbo conjugado: {scio quia venit} «sé que viene».

## Oportet

{oportet} «es preciso» también lleva acusativo e infinitivo: {oportet me ire} «es preciso que yo vaya».`),
  vocab: [
    V('esse', 'sum', 'ser, estar'),
    V('venisse', 'venio', 'haber venido'),
    V('oportet', 'oportet', 'es preciso'),
    V('quia', 'quia', 'que, porque'),
    V('quod', 'quod', 'que, porque'),
    V('quoniam', 'quoniam', 'que, porque, pues'),
    V('puto', 'puto', 'pensar, juzgar (inf. putare)'),
    V('denuo', 'denuo', 'de nuevo'),
    V('renascor', 'renascor', 'renacer (inf. renasci)'),
  ],
  rules: [
    { n: '1', text: T('Decir, saber, creer + acusativo + infinitivo.') },
    { n: '2', text: T('Presente: al mismo tiempo. Perfecto: antes. Futuro: después.') },
    { n: '3', text: T('En la Vulgata, {quia}, {quod} y {quoniam} también introducen «que».') },
  ],
  notes: [
    { label: T('Porque o que'), text: T('{quia} es «porque» en muchos lugares y «que» después de verbos de decir y saber. Mira el verbo que va antes: {scimus quia} es «sabemos que».') },
  ],
  examples: [
    { text: 'Quem dicunt homines esse Filium hominis?', gloss: T('¿Quién dicen los hombres que es el Hijo del hombre?') },
    { text: 'Domine, video quia propheta es tu.', gloss: T('Señor, veo que eres profeta.') },
    { text: 'oportet vos nasci denuo', gloss: T('Es preciso que nazcáis de nuevo.') },
  ],
  tables: [
    { caption: T('Los infinitivos'), head: [T('Tiempo'), T('Activo'), T('Pasivo'), T('Activo'), T('Pasivo')], rows: [[T('Presente'), 'amare', 'amari', 'mittere', 'mitti'], [T('Perfecto'), 'amavisse', 'amatus esse', 'misisse', 'missus esse'], [T('Futuro'), 'amaturus esse', T('(raro)'), 'missurus esse', T('(raro)')]] },
  ],
  exercise: { kind: 'choose', prompt: T('{Dicit Mariam venisse} es:'), options: [T('dice que María vendrá'), T('María dice que vino'), T('dice que María vino')], answer: 2, explanation: T('{Mariam} es acusativo, sujeto del infinitivo. {venisse} es perfecto: sucedió antes.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Scio Deum bonum ___» («sé que Dios es bueno»; usa {sum}).'), answer: 'esse', hint: T('Infinitivo presente.'), explanation: T('Después de {scio}, con {Deum} en acusativo, el verbo va al infinitivo.') },
    { kind: 'choose', prompt: T('«Digo que Pedro viene», al modo clásico, es:'), options: [T('Dico Petrus venire'), T('Dico Petrum venit'), T('Dico Petrum venire')], answer: 2, explanation: T('En esta construcción el sujeto va al acusativo y el verbo al infinitivo.') },
    { kind: 'match', prompt: T('Une el infinitivo con su sentido.'), pairs: [{ a: 'mittere', b: T('enviar') }, { a: 'mitti', b: T('ser enviado') }, { a: 'misisse', b: T('haber enviado') }, { a: 'missus esse', b: T('haber sido enviado') }], answer: [0, 1, 2, 3], explanation: T('El pasivo presente de la tercera conjugación termina solo en {-i}. El perfecto activo termina en {-isse}.') },
  ],
};
