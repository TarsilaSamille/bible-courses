import { C, T, V } from '../shared.mts';

export default {
  id: 2,
  title: T('Siete verbos esenciales'),
  subtitle: T('sou, estou, tenho, vou, venho, faço, digo'),
  section: T('El verbo: forma y tiempo'),
  bibleRef: ['JHN.14.5-6', 'PSA.23.4', 'MRK.4.40'],
  body: C(`{ser}, {estar}, {ter} «tener», {ir}, {vir} «venir», {fazer} «hacer» y {dizer} «decir» son irregulares y aparecen en casi todas las páginas.

## Las personas

El verbo cambia según quién actúa: {eu} «yo», {tu} «tú», {ele} «él», {nós} «nosotros», {vós} «vosotros», {eles} «ellos». La Biblia Almeida usa {tu} para uno y {vós} para varios. En el Brasil de hoy lo más común es {você} y {vocês}, con el verbo en la forma de {ele} y {eles}, como «usted» y «ustedes»: {vós sois} dice lo mismo que {vocês são}.

## ser y estar

Se reparten el trabajo casi como en español. {ser} dice lo que alguien es: {Deus é amor} «Dios es amor». {estar} dice dónde o en qué estado: {tu estás comigo} «tú estás conmigo», {ele está triste} «él está triste».

## ter, ir, vir

{tenho fé} «tengo fe». {vou} es ir hacia allá, {venho} es venir hacia acá: {ninguém vem ao Pai} «nadie viene al Padre».

## El acento que muestra el plural

{ele tem}, {eles têm}; {ele vem}, {eles vêm}. En Brasil suenan, en general, igual, y solo la escritura marca el plural con acento circunflejo.

## El pronombre puede faltar

El final ya muestra la persona: {sou} «soy», {tens} «tienes», {fazemos} «hacemos». Por eso {eu} y {tu} pueden faltar.`),
  vocab: [
    V('ser', 'ser', 'ser'),
    V('estar', 'estar', 'estar'),
    V('ter', 'ter', 'tener'),
    V('ir', 'ir', 'ir'),
    V('vir', 'vir', 'venir'),
    V('fazer', 'fazer', 'hacer'),
    V('dizer', 'dizer', 'decir'),
    V('caminho', 'caminho', 'camino'),
    V('verdade', 'verdade', 'verdad'),
    V('fé', 'fé', 'fe'),
  ],
  rules: [
    { n: '1', text: T('{ser} para lo que se es; {estar} para el estado y para el lugar en que alguien se halla en ese momento.') },
    { n: '2', text: T('{você} pide la forma de {ele}; {vocês}, la de {eles}.') },
    { n: '3', text: T('{tem}, {vem} en singular; {têm}, {vêm} en plural.') },
  ],
  notes: [
    { label: T('Dos veces vimos'), text: T('{vimos} es la forma de «nosotros» de {vir} en presente. La misma forma es el pasado de {ver}: en Juan 1.14, {vimos a sua glória} es «vimos su gloria».') },
  ],
  examples: [
    { text: 'Eu sou o caminho, e a verdade, e a vida.', gloss: T('Yo soy el camino, y la verdad, y la vida.') },
    { text: 'porque tu estás comigo', gloss: T('Porque tú estás conmigo.') },
    { text: 'Ainda não tendes fé?', gloss: T('¿Todavía no tenéis fe?') },
    { text: 'nós não sabemos para onde vais', gloss: T('No sabemos adónde vas.') },
  ],
  tables: [
    { caption: T('El presente de los siete verbos'), head: [T('Verbo'), 'eu', 'tu', 'ele, você', 'nós', 'vós', 'eles, vocês'], rows: [['ser', 'sou', 'és', 'é', 'somos', 'sois', 'são'], ['estar', 'estou', 'estás', 'está', 'estamos', 'estais', 'estão'], ['ter', 'tenho', 'tens', 'tem', 'temos', 'tendes', 'têm'], ['ir', 'vou', 'vais', 'vai', 'vamos', 'ides', 'vão'], ['vir', 'venho', 'vens', 'vem', 'vimos', 'vindes', 'vêm'], ['fazer', 'faço', 'fazes', 'faz', 'fazemos', 'fazeis', 'fazem'], ['dizer', 'digo', 'dizes', 'diz', 'dizemos', 'dizeis', 'dizem']] },
  ],
  exercise: { kind: 'choose', prompt: T('{vós tendes} dice lo mismo que:'), options: [T('você tem'), T('nós temos'), T('vocês têm')], answer: 2, explanation: T('{vós} habla a varios, y hoy eso se dice con {vocês}.') },
  exercises: [
    { kind: 'fill', prompt: T('Completa: «Nós ___ filhos de Deus» (ser, presente).'), answer: 'somos', hint: T('La persona es «nosotros».'), explanation: T('{somos} es la forma de {nós} del verbo {ser}.') },
    { kind: 'choose', prompt: T('¿Qué frase dice dónde se halla alguien ahora?'), options: [T('Ele é pastor.'), T('Ele é bom.'), T('Ele está no barco.')], answer: 2, explanation: T('El lugar de una persona pide {estar}; las otras frases dicen lo que él es.') },
    { kind: 'match', prompt: T('Une el verbo con la persona.'), pairs: [{ a: 'venho', b: 'eu' }, { a: 'dizes', b: 'tu' }, { a: 'vêm', b: 'eles' }, { a: 'ides', b: 'vós' }], answer: [0, 1, 2, 3], explanation: T('El final del verbo muestra quién actúa, aun sin pronombre.') },
  ],
};
