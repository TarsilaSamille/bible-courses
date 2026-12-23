import { C, T, V } from '../shared.mts';

export default {
  id: 22,
  title: T('Os verbos modais'),
  subtitle: T('können, müssen, sollen, wollen, dürfen, mögen'),
  section: T('Os verbos'),
  bibleRef: ['JHN.15.5', 'MAT.22.39', 'LUK.10.25'],
  body: C(`Seis verbos dizem se algo é possível, obrigatório ou desejado. O verbo principal vai para o fim, no infinitivo, sem {zu}: {Ich kann das Buch lesen} «posso ler o livro».

## O sentido de cada um

{können} «poder, saber fazer»; {müssen} «ter de»; {sollen} «dever», por ordem ou pedido de alguém; {wollen} «querer»; {dürfen} «ter permissão»; {mögen} «gostar de».

## As formas

No singular a vogal costuma mudar, e {ich} e {er} são iguais, sem terminação: {ich kann}, {er kann}; {ich muss}, {er muss}; {ich darf}, {er darf}; {ich will}, {er will}; {ich mag}, {er mag}. {sollen} não muda a vogal: {ich soll}. No plural tudo é regular: {wir können}.

## möchte

{ich möchte} «eu gostaria» é a forma gentil de pedir: {Ich möchte Wasser}.

## Dois nãos diferentes

{Du darfst nicht gehen} «não tens permissão de ir». {Du musst nicht gehen} «não precisas ir». O segundo apenas tira a obrigação.`),
  vocab: [
    V('können', 'können', 'poder, saber fazer'),
    V('müssen', 'müssen', 'ter de'),
    V('sollen', 'sollen', 'dever'),
    V('wollen', 'wollen', 'querer'),
    V('dürfen', 'dürfen', 'ter permissão'),
    V('mögen', 'mögen', 'gostar de'),
    V('das Buch', 'Buch', 'livro'),
    V('der Nächste', 'Nächste', 'próximo'),
    V('nichts', 'nichts', 'nada'),
    V('selbst', 'selbst', 'mesmo, próprio'),
  ],
  rules: [
    { n: '1', text: T('Modal em segundo lugar, infinitivo no fim, sem {zu}.') },
    { n: '2', text: T('{ich} e {er} têm a mesma forma: {ich kann}, {er kann}.') },
    { n: '3', text: T('{nicht dürfen} proíbe; {nicht müssen} dispensa.') },
  ],
  notes: [
    { label: T('Du sollst'), text: T('Os mandamentos usam {sollen}, porque a ordem vem de outro: {Du sollst} «tu deves», no sentido de «Deus te manda». {müssen} fala de uma necessidade.') },
  ],
  examples: [
    { text: 'denn ohne mich könnt ihr nichts tun', gloss: T('Porque sem mim nada podeis fazer.') },
    { text: 'Du sollst deinen Nächsten lieben wie dich selbst.', gloss: T('Amarás o teu próximo como a ti mesmo.') },
    { text: 'Meister, was muß ich tun', gloss: T('Mestre, que devo fazer?') },
    { text: 'Ich will dich verstehen.', gloss: T('Quero te entender.') },
  ],
  tables: [
    { caption: T('Os modais no presente'), head: [T('Pessoa'), 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen'], rows: [['ich', 'kann', 'muss', 'soll', 'will', 'darf', 'mag'], ['du', 'kannst', 'musst', 'sollst', 'willst', 'darfst', 'magst'], ['er, sie, es', 'kann', 'muss', 'soll', 'will', 'darf', 'mag'], ['wir', 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen'], ['ihr', 'könnt', 'müsst', 'sollt', 'wollt', 'dürft', 'mögt'], ['sie, Sie', 'können', 'müssen', 'sollen', 'wollen', 'dürfen', 'mögen']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Ele pode ler» é:'), options: [T('Er kannt lesen.'), T('Er kann lesen.'), T('Er kann zu lesen.')], answer: 1, explanation: T('{er kann} não leva {-t}, e o infinitivo vem sem {zu}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {wollen}: «Ich ___ dich verstehen» («Quero te entender»).'), answer: 'will', hint: T('Presente; a vogal muda no singular.'), explanation: T('{wollen} tem {will} com {ich} e {er}, sem terminação.') },
    { kind: 'choose', prompt: T('«Du musst nicht gehen» quer dizer:'), options: [T('Não tens permissão de ir'), T('Não precisas ir'), T('Não queres ir')], answer: 1, explanation: T('{nicht müssen} tira a obrigação; proibir é {nicht dürfen}.') },
    { kind: 'match', prompt: T('Ligue o verbo ao sentido.'), pairs: [{ a: 'müssen', b: T('ter de') }, { a: 'wollen', b: T('querer') }, { a: 'dürfen', b: T('ter permissão') }, { a: 'mögen', b: T('gostar de') }], answer: [0, 1, 2, 3], explanation: T('{dürfen} é o poder de quem recebeu licença; {können}, o de quem é capaz.') },
  ],
};
