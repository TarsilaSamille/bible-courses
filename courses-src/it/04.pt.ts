import { C, T, V } from '../shared.mts';

export default {
  id: 4,
  title: T('Oito verbos essenciais'),
  subtitle: T('andare, venire, fare, dire, dovere, potere, volere, sapere'),
  section: T('O nome e o verbo'),
  bibleRef: ['JHN.14.4-5', 'JHN.14.6', 'JHN.21.15'],
  body: C(`Estes verbos são irregulares e aparecem em toda página. Vale decorar o presente.

## Ir, vir, fazer, dizer

{vado} «vou», {vengo} «venho», {faccio} «faço», {dico} «digo». A terceira pessoa é {va}, {viene}, {fa}, {dice}.

## Dever, poder, querer

{devo} «devo», {posso} «posso», {voglio} «quero». Depois deles vem direto o infinitivo: {voglio leggere} «quero ler», {devi venire} «deves vir».

## sapere e conoscere

{so} «sei» vem de {sapere}: saber um fato ou saber fazer. {conosco} vem de {conoscere}: conhecer alguém ou um lugar. {so la via} é saber qual é o caminho; {conosco Maria} é conhecer Maria.

## andare a, venire a

Com outro verbo, põe-se {a}: {vado a pregare} «vou orar», {vengo a vedere} «venho ver». Aqui o movimento é real; não é um futuro, como em português.`),
  vocab: [
    V('andare', 'andare', 'ir'),
    V('venire', 'venire', 'vir'),
    V('fare', 'fare', 'fazer'),
    V('dire', 'dire', 'dizer'),
    V('dovere', 'dovere', 'dever'),
    V('potere', 'potere', 'poder'),
    V('volere', 'volere', 'querer'),
    V('sapere', 'sapere', 'saber'),
    V('conoscere', 'conoscere', 'conhecer'),
    V('pregare', 'pregare', 'orar'),
  ],
  rules: [
    { n: '1', text: T('{devo}, {posso}, {voglio} + infinitivo, sem preposição.') },
    { n: '2', text: T('{andare} e {venire} + {a} + infinitivo.') },
    { n: '3', text: T('{sapere} para fatos; {conoscere} para pessoas e lugares.') },
  ],
  notes: [
    { label: T('Voler bene'), text: T('{voler bene a} é «querer bem, amar» família e amigos. Pedro responde a Jesus {ti voglio bene}.') },
  ],
  examples: [
    { text: 'non sappiamo dove vai', gloss: T('Não sabemos para onde vais.') },
    { text: 'nessuno viene al Padre se non per mezzo di me', gloss: T('Ninguém vem ao Pai a não ser por mim.') },
    { text: 'tu sai che ti voglio bene', gloss: T('Tu sabes que te quero bem.') },
  ],
  tables: [
    { caption: T('Presente dos irregulares'), head: [T('Verbo'), 'io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'], rows: [['andare', 'vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], ['venire', 'vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], ['fare', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], ['dire', 'dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], ['dovere', 'devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], ['potere', 'posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], ['volere', 'voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], ['sapere', 'so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Eu conheço Pedro» é:'), options: [T('So Pietro'), T('Conosco Pietro'), T('Dico Pietro')], answer: 1, explanation: T('Para pessoas usa-se {conoscere}. {so} é para fatos.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Voi ___ venire» (potere, presente).'), answer: 'potete', hint: T('A forma de «vós» é regular.'), explanation: T('Em {potere}, «nós» e «vós» são {possiamo} e {potete}.') },
    { kind: 'choose', prompt: T('{so} vem de qual verbo?'), options: [T('dire'), T('sapere'), T('essere')], answer: 1, explanation: T('{so} é «eu sei». De {dire} é {dico}, de {essere} é {sono}.') },
    { kind: 'match', prompt: T('Ligue a forma ao infinitivo.'), pairs: [{ a: 'faccio', b: 'fare' }, { a: 'vado', b: 'andare' }, { a: 'vengo', b: 'venire' }, { a: 'voglio', b: 'volere' }], answer: [0, 1, 2, 3], explanation: T('São formas de «eu», e é no «eu» que o irregular mais se afasta.') },
  ],
};
