import { C, T, V } from '../shared.mts';

export default {
  id: 15,
  title: T('O passado: passé composé'),
  subtitle: T('j’ai parlé, elle est venue'),
  section: T('Os verbos'),
  bibleRef: ['JHN.20.29', 'JHN.1.11', 'LUK.15.18', 'JHN.3.16'],
  body: C(`Este é o passado da conversa. Tem duas partes: {avoir} ou {être} no presente, mais o particípio. {j’ai parlé} é «falei».

## O particípio

{-er} dá {-é}: {parlé}. {-ir} dá muitas vezes {-i}: {fini}. {-re} dá muitas vezes {-u}: {rendu}. Vários são irregulares: {fait} «feito», {dit} «dito», {vu} «visto», {eu} «tido», {été} «sido», {pris} «tomado», {mis} «posto», {écrit} «escrito».

## avoir ou être

A maioria usa {avoir}. Usam {être} alguns verbos de movimento e mudança, como {aller}, {venir}, {arriver}, {partir}, {entrer}, {sortir}, {monter}, {descendre}, {tomber}, {rester}, {naître}, {mourir} e {devenir}. Também os reflexivos.

## A concordância

Com {être}, o particípio concorda com o sujeito: {elle est venue}, {ils sont venus}. Com {avoir}, só concorda com um objeto direto que venha antes: {la lettre que j’ai écrite} «a carta que escrevi».

## A negação

Ela cerca o auxiliar: {je n’ai pas vu} «não vi».`),
  vocab: [
    V('arriver', 'arriver', 'chegar; acontecer'),
    V('partir', 'partir', 'partir, ir embora'),
    V('entrer', 'entrer', 'entrar'),
    V('sortir', 'sortir', 'sair'),
    V('naître', 'naître', 'nascer'),
    V('mourir', 'mourir', 'morrer'),
    V('rester', 'rester', 'ficar'),
    V('devenir', 'devenir', 'tornar-se'),
    V('voir', 'voir', 'ver'),
    V('écrire', 'écrire', 'escrever'),
    V('pécher', 'pécher', 'pecar'),
    V('lettre', 'lettre', 'carta; letra'),
  ],
  rules: [
    { n: '1', text: T('{avoir} ou {être} no presente + particípio.') },
    { n: '2', text: T('Com {être}: concorda com o sujeito.') },
    { n: '3', text: T('Com {avoir}: concorda só com o objeto direto posto antes.') },
  ],
  notes: [
    { label: T('Dois auxiliares para o mesmo verbo'), text: T('{monter}, {descendre}, {sortir} e alguns outros usam {avoir} quando têm objeto direto: {elle est montée} «ela subiu», mas {elle a monté la table} «ela levou a mesa para cima».') },
  ],
  examples: [
    { text: 'Parce que tu m’as vu, tu as cru', gloss: T('Porque me viste, creste.') },
    { text: 'Elle est venue chez les siens', gloss: T('Ela veio para os seus.') },
    { text: 'j’ai péché contre le ciel et contre toi', gloss: T('Pequei contra o céu e contra ti.') },
    { text: 'il a donné son Fils unique', gloss: T('Ele deu o seu Filho único.') },
  ],
  tables: [
    { caption: T('Particípios'), head: [T('Infinitivo'), T('Particípio'), T('Com «eu»')], rows: [['parler', 'parlé', 'j’ai parlé'], ['finir', 'fini', 'j’ai fini'], ['voir', 'vu', 'j’ai vu'], ['faire', 'fait', 'j’ai fait'], ['venir', 'venu', 'je suis venu'], ['naître', 'né', 'je suis né'], ['mourir', 'mort', '(il est mort)']] },
  ],
  exercise: { kind: 'choose', prompt: T('Complete: «Marie ___ arrivée» («Maria chegou»).'), options: [T('est'), T('a'), T('sont')], answer: 0, explanation: T('{arriver} usa {être}, e o {-e} de {arrivée} concorda com {Marie}.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete: «Elles sont ___» (venir, particípio).'), answer: 'venues', hint: T('Feminino e plural.'), explanation: T('Com {être}, o particípio concorda com {elles}: {-e} e {-s}.') },
    { kind: 'choose', prompt: T('«Não vi» é:'), options: [T('Je n’ai pas vu'), T('Je n’ai vu pas'), T('Je ne suis pas vu')], answer: 0, explanation: T('A negação cerca o auxiliar, e {voir} usa {avoir}.') },
    { kind: 'match', prompt: T('Ligue o verbo ao particípio.'), pairs: [{ a: 'faire', b: 'fait' }, { a: 'voir', b: 'vu' }, { a: 'écrire', b: 'écrit' }, { a: 'mettre', b: 'mis' }], answer: [0, 1, 2, 3], explanation: T('São particípios irregulares e muito usados.') },
  ],
};
