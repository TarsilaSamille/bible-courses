import { C, T, V } from '../shared.mts';

export default {
  id: 6,
  title: T('Verbos em -άω e -ώ e verbos curtos'),
  subtitle: T('αγαπάω, μπορώ, λέω'),
  section: T('O verbo'),
  bibleRef: ['JHN.21.15'],
  body: C(`Nem todos os verbos seguem {γράφω}. Quando a força cai no final, os finais mudam um pouco.

## Tipo αγαπάω

{αγαπάω} (aghapáo) «amo», {αγαπάς} (aghapás), {αγαπάει} (aghapái), {αγαπάμε} (aghapáme), {αγαπάτε} (aghapáte), {αγαπούν} (aghapún). Há formas mais curtas, comuns também: {αγαπώ} (aghapó) para «eu» e {αγαπά} (aghapá) para «ele». Assim vai {μιλάω} (miláo) «falo».

## Tipo μπορώ

{μπορώ} (boró) «posso», {μπορείς} (borís), {μπορεί} (borí), {μπορούμε} (borúme), {μπορείτε} (boríte), {μπορούν} (borún). Assim vai {ζω} (zo) «vivo»: {ζεις}, {ζει}, {ζούμε}, {ζείτε}, {ζουν}.

## Verbos curtos

Quatro verbos muito usados encurtam vários finais: {λέω} (léo) «digo», {πάω} (páo) «vou», {τρώω} (tróo) «como», {ακούω} (akúo) «ouço». «Tu dizes» é {λες} (les), «nós dizemos» é {λέμε} (léme), «eles dizem» é {λένε} (léne). «Vamos» é {πάμε} (páme), que também serve de convite.`),
  vocab: [
    V('αγαπάω', 'αγαπάω', 'amar (aghapáo)'),
    V('μιλάω', 'μιλάω', 'falar (miláo)'),
    V('ρωτάω', 'ρωτάω', 'perguntar (rotáo)'),
    V('μπορώ', 'μπορώ', 'poder (boró)'),
    V('ζω', 'ζω', 'viver (zo)'),
    V('λέω', 'λέω', 'dizer (léo)'),
    V('πάω', 'πάω', 'ir (páo)'),
    V('τρώω', 'τρώω', 'comer (tróo)'),
    V('ακούω', 'ακούω', 'ouvir (akúo)'),
    V('ναι', 'ναι', 'sim (ne)'),
  ],
  rules: [
    { n: '1', text: T('Tipo {αγαπάω}: {-άω}, {-άς}, {-άει}, {-άμε}, {-άτε}, {-ούν}.') },
    { n: '2', text: T('Tipo {μπορώ}: {-ώ}, {-είς}, {-εί}, {-ούμε}, {-είτε}, {-ούν}.') },
    { n: '3', text: T('Verbos curtos: {λέω}, {λες}, {λέει}, {λέμε}, {λέτε}, {λένε}.') },
  ],
  notes: [
    { label: T('Sim que parece não'), text: T('{ναι} (ne) é «sim», embora o som lembre uma negação em outras línguas. «Não», como resposta, é {όχι} (ókhi).') },
  ],
  examples: [
    { text: 'Ο Θεός αγαπάει τα παιδιά.', translit: 'o theós aghapái ta pedhyá', gloss: T('Deus ama as crianças.') },
    { text: 'Τι λέει το βιβλίο;', translit: 'ti léi to vivlío', gloss: T('O que diz o livro?') },
    { text: 'Σίμων Ἰωάννου, ἀγαπᾷς με', translit: 'símon ioánu, aghapás me', gloss: T('Grego antigo: Simão, filho de João, amas-me? Hoje o «me» vem antes: με αγαπάς;') },
  ],
  tables: [
    { caption: T('Quatro modelos'), head: [T('Pessoa'), 'αγαπάω', 'μπορώ', 'πάω', 'τρώω'], rows: [['εγώ', 'αγαπάω', 'μπορώ', 'πάω', 'τρώω'], ['εσύ', 'αγαπάς', 'μπορείς', 'πας', 'τρως'], [T('ele, ela'), 'αγαπάει', 'μπορεί', 'πάει', 'τρώει'], ['εμείς', 'αγαπάμε', 'μπορούμε', 'πάμε', 'τρώμε'], ['εσείς', 'αγαπάτε', 'μπορείτε', 'πάτε', 'τρώτε'], [T('eles, elas'), 'αγαπούν', 'μπορούν', 'πάνε', 'τρώνε']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Tu podes» é:'), options: [T('μπορείς'), T('μπορεί'), T('μπορείτε')], answer: 0, explanation: T('{-είς} é o final de «tu» nos verbos como {μπορώ}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com {μιλάω}: «Εμείς ___ τώρα» («nós falamos agora»).'), answer: ['μιλάμε', 'μιλούμε'], hint: T('Segue {αγαπάω}.'), explanation: T('Nos verbos em {-άω}, «nós» termina em {-άμε}.') },
    { kind: 'choose', prompt: T('{Τι λένε;} quer dizer:'), options: [T('O que dizem?'), T('O que dizes?'), T('O que dizemos?')], answer: 0, explanation: T('{λένε} é «eles dizem»; «tu dizes» é {λες} e «nós dizemos» é {λέμε}.') },
    { kind: 'match', prompt: T('Ligue a forma à pessoa.'), pairs: [{ a: 'τρώω', b: 'εγώ' }, { a: 'πας', b: 'εσύ' }, { a: 'ζούμε', b: 'εμείς' }, { a: 'μπορείτε', b: 'εσείς' }], answer: [0, 1, 2, 3], explanation: T('Mesmo nos verbos curtos a consoante final ajuda: s para «tu», m para «nós», t para «vós».') },
  ],
};
