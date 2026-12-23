import { C, T, V } from '../shared.mts';

export default {
  id: 25,
  title: T('Os pronomes pessoais'),
  subtitle: T('je le vois, je lui parle, avec moi'),
  section: T('Os pronomes'),
  bibleRef: ['JHN.10.27-28', 'JHN.15.4', 'JHN.10.14'],
  body: C(`O pronome muda conforme o papel na frase: quem age, quem recebe, a quem se dirige.

## Objeto direto

{me}, {te}, {le}, {la}, {nous}, {vous}, {les}. Vem antes do verbo: {je le vois} «eu o vejo», {je la connais} «eu a conheço», {je les aime} «eu os amo». Antes de vogal: {m’}, {t’}, {l’}.

## Objeto indireto

Com verbos que pedem {à} + pessoa, usa-se {lui} «a ele, a ela» e {leur} «a eles, a elas»: {je parle à Marie}, {je lui parle}. {me}, {te}, {nous} e {vous} não mudam.

## Formas fortes

Depois de preposição, e para dar destaque: {moi}, {toi}, {lui}, {elle}, {nous}, {vous}, {eux}, {elles}. {avec moi} «comigo», {pour eux} «para eles», {moi, je crois} «eu, eu creio».

## O lugar

O pronome fica antes do auxiliar: {je l’ai vu} «eu o vi». Com infinitivo, fica antes do infinitivo: {je veux le voir} «quero vê-lo». A negação cerca tudo: {je ne le vois pas}.`),
  vocab: [
    V('le', 'le', 'o, ele (objeto)'),
    V('lui', 'lui', 'a ele, a ela; ele'),
    V('leur', 'leur', 'a eles, a elas; deles'),
    V('moi', 'moi', 'mim, eu'),
    V('toi', 'toi', 'ti, tu'),
    V('eux', 'eux', 'eles'),
    V('suivre', 'suivre', 'seguir'),
    V('demeurer', 'demeurer', 'permanecer'),
    V('connaître', 'connaître', 'conhecer'),
    V('même', 'même', 'mesmo, até'),
  ],
  rules: [
    { n: '1', text: T('Direto: {le}, {la}, {les}. Indireto: {lui}, {leur}.') },
    { n: '2', text: T('Antes do verbo; com infinitivo, antes do infinitivo.') },
    { n: '3', text: T('Depois de preposição: {moi}, {toi}, {lui}, {elle}, {nous}, {vous}, {eux}, {elles}.') },
  ],
  notes: [
    { label: T('lui, dois usos'), text: T('Antes do verbo, {lui} é «a ele» ou «a ela». Depois de preposição, {lui} é só «ele»; «ela» é {elle}: {je lui parle}, mas {avec elle}.') },
  ],
  examples: [
    { text: 'je les connais, et elles me suivent', gloss: T('Eu as conheço, e elas me seguem.') },
    { text: 'Je leur donne la vie éternelle', gloss: T('Eu lhes dou a vida eterna.') },
    { text: 'Demeurez en moi, et je demeurerai en vous', gloss: T('Permanecei em mim, e eu permanecerei em vós.') },
  ],
  tables: [
    { caption: T('Os pronomes'), head: [T('Sujeito'), T('Direto'), T('Indireto'), T('Forte')], rows: [['je', 'me', 'me', 'moi'], ['tu', 'te', 'te', 'toi'], ['il', 'le', 'lui', 'lui'], ['elle', 'la', 'lui', 'elle'], ['nous', 'nous', 'nous', 'nous'], ['vous', 'vous', 'vous', 'vous'], ['ils', 'les', 'leur', 'eux'], ['elles', 'les', 'leur', 'elles']] },
  ],
  exercise: { kind: 'choose', prompt: T('«Falo com ele» é:'), options: [T('Je le parle'), T('Je lui parle'), T('Je parle il')], answer: 1, explanation: T('Diz-se {parler à quelqu’un}, então o pronome é o indireto.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Voici mes brebis. Je ___ connais.» («Eis minhas ovelhas. Eu as conheço.»)'), answer: 'les', hint: T('Objeto direto, plural.'), explanation: T('{connaître} leva objeto direto, e o plural é igual para os dois gêneros.') },
    { kind: 'choose', prompt: T('«Com eles» é:'), options: [T('avec ils'), T('avec eux'), T('avec leur')], answer: 1, explanation: T('Depois de preposição se usa a forma forte.') },
    { kind: 'match', prompt: T('Ligue o sujeito à forma forte.'), pairs: [{ a: 'je', b: 'moi' }, { a: 'tu', b: 'toi' }, { a: 'il', b: 'lui' }, { a: 'ils', b: 'eux' }], answer: [0, 1, 2, 3], explanation: T('Em {elle}, {nous}, {vous} e {elles}, a forma forte é igual ao sujeito.') },
  ],
};
