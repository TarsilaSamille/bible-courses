import { C, T, V } from '../shared.mts';

export default {
  id: 10,
  title: T('Passados irregulares'),
  subtitle: T('είπα, είδα, ήρθα, πήγα'),
  section: T('O verbo'),
  bibleRef: ['LUK.15.20'],
  body: C(`Os verbos mais usados têm um passado próprio, que se aprende de cor. Os finais são os mesmos: {-α}, {-ες}, {-ε}, {-αμε}, {-ατε}, {-αν}.

## Dizer, ver, vir, ir

{λέω}, {είπα} (ípa) «disse»; {βλέπω}, {είδα} (ídha) «vi»; {έρχομαι} (érkhome) «venho», {ήρθα} (írtha) «vim»; {πάω}, {πήγα} (pígha) «fui».

## Comer, tomar, encontrar, dar

{τρώω}, {έφαγα} (éfagha) «comi»; {παίρνω} (pérno) «pego, tomo», {πήρα} (píra) «peguei»; {βρίσκω}, {βρήκα} (vríka) «encontrei»; {δίνω}, {έδωσα} (édhosa) «dei».

## Fazer e ficar

{κάνω}, {έκανα} (ékana) «fiz»; {μένω}, {έμεινα} (émina) «fiquei».

## Era e tinha

{είμαι} tem um só passado: {ήμουν} (ímun), {ήσουν} (ísun), {ήταν} (ítan), {ήμασταν} (ímastan), {ήσασταν} (ísastan), {ήταν}. O de {έχω} é {είχα} (íkha) «tinha».

## Duas parecidas

Compare {είπα} «disse» e {είδα} «vi»: só uma letra separa as duas. Leia devagar.`),
  vocab: [
    V('έρχομαι', 'έρχομαι', 'vir (érkhome)'),
    V('παίρνω', 'παίρνω', 'pegar, tomar (pérno)'),
    V('είπα', 'λέω', 'disse (ípa)'),
    V('είδα', 'βλέπω', 'vi (ídha)'),
    V('ήρθα', 'έρχομαι', 'vim (írtha)'),
    V('πήγα', 'πάω', 'fui (pígha)'),
    V('έφαγα', 'τρώω', 'comi (éfagha)'),
    V('βρήκα', 'βρίσκω', 'encontrei (vríka)'),
    V('έδωσα', 'δίνω', 'dei (édhosa)'),
    V('ήταν', 'είμαι', 'era, estava, eram (ítan)'),
  ],
  rules: [
    { n: '1', text: T('Os finais são os do passado regular: {είπα}, {είπες}, {είπε}, {είπαμε}, {είπατε}, {είπαν}.') },
    { n: '2', text: T('{ήταν} é «era» e «eram», «estava» e «estavam».') },
    { n: '3', text: T('Em {έφαγα} e {έδωσα} o {ε-} some com «nós» e «vós»: {φάγαμε}, {δώσαμε}.') },
  ],
  notes: [
    { label: T('Parentes antigos'), text: T('Muitos destes passados vêm do grego do Novo Testamento: {εἶπεν} é hoje {είπε}, {εἶδεν} é {είδε} e {ἦλθεν} é {ήρθε}. Por isso o leitor de grego moderno reconhece várias formas da narrativa antiga.') },
  ],
  examples: [
    { text: 'ἦλθεν πρὸς τὸν πατέρα αὐτοῦ', translit: 'ílthen pros ton patéra aftú', gloss: T('Grego antigo: Foi ao seu pai.') },
    { text: 'Ο γιος ήρθε στο σπίτι και είδε τον πατέρα του.', translit: 'o yos írthe sto spíti ke ídhe ton patéra tu', gloss: T('O filho veio para casa e viu seu pai.') },
    { text: 'Ήμασταν στην εκκλησία.', translit: 'ímastan stin eklisía', gloss: T('Estávamos na igreja.') },
  ],
  tables: [
    { caption: T('Presente e passado'), head: [T('Sentido'), T('Presente'), T('Passado')], rows: [[T('dizer'), 'λέω', 'είπα'], [T('ver'), 'βλέπω', 'είδα'], [T('vir'), 'έρχομαι', 'ήρθα'], [T('ir'), 'πάω', 'πήγα'], [T('comer'), 'τρώω', 'έφαγα'], [T('tomar'), 'παίρνω', 'πήρα'], [T('encontrar'), 'βρίσκω', 'βρήκα'], [T('dar'), 'δίνω', 'έδωσα'], [T('fazer'), 'κάνω', 'έκανα']] },
  ],
  exercise: { kind: 'choose', prompt: T('{Είδαμε τον δάσκαλο} quer dizer:'), options: [T('Dissemos ao professor'), T('Vimos o professor'), T('Viram o professor')], answer: 1, explanation: T('{είδα} é o passado de {βλέπω}, e {-αμε} é «nós».') },
  exercises: [
    { kind: 'fill', prompt: T('Passado de {έρχομαι}: «Ο άγγελος ___ στη Μαρία» («o anjo veio a Maria»).'), answer: ['ήρθε', 'ήλθε'], hint: T('A forma de «eu» é {ήρθα}.'), explanation: T('«Ele» termina em {-ε} no passado.') },
    { kind: 'choose', prompt: T('Como se diz «eles estavam aqui»?'), options: [T('Είναι εδώ.'), T('Ήταν εδώ.'), T('Ήμασταν εδώ.')], answer: 1, explanation: T('{ήταν} vale para «ele» e «eles»; {ήμασταν} é «nós».') },
    { kind: 'match', prompt: T('Ligue o presente ao passado.'), pairs: [{ a: 'λέω', b: 'είπα' }, { a: 'παίρνω', b: 'πήρα' }, { a: 'πάω', b: 'πήγα' }, { a: 'τρώω', b: 'έφαγα' }], answer: [0, 1, 2, 3], explanation: T('São passados irregulares, com raiz diferente da do presente.') },
  ],
};
