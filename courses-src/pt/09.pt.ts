import { C, T, V } from '../shared.mts';

export default {
  id: 9,
  title: T('O futuro, o condicional e a mesóclise'),
  subtitle: T('falarei, falaria, dir-lhe-ei'),
  section: T('Os pronomes'),
  bibleRef: ['PSA.23.1', 'PSA.23.4', 'LUK.15.18', 'MAT.7.7', 'MAT.16.25'],
  body: C(`Estes dois tempos nascem do infinitivo inteiro mais um final.

## O futuro

{falar} + {-ei}, {-ás}, {-á}, {-emos}, {-eis}, {-ão}: {falarei}, {falarás}, {falará}. Serve às três famílias. Só três verbos comuns encurtam: {farei} de {fazer}, {direi} de {dizer}, {trarei} de {trazer}. Na conversa do Brasil, diz-se mais {vou falar}.

## O condicional

{falar} + {-ia}, {-ias}, {-ia}, {-íamos}, {-íeis}, {-iam}: {falaria}. A gramática o chama de futuro do pretérito. Diz o que aconteceria: {não temeria mal algum} «eu não teria medo».

## A mesóclise

Nesses dois tempos, a língua formal não prende o pronome no fim do verbo. Ele vai para antes com palavra que o atrai e, no Brasil, também com o sujeito, {eu lhe direi}; ou entra no meio, entre o infinitivo e o final: {dir-lhe-ei} «direi a ele». Isso se chama mesóclise. Para ler, tire o pronome do meio: {dar-vos-ei} é {darei} + {vos}, «darei a vocês».

## Onde aparece

É comum na Almeida, sobretudo no começo da frase. Se uma palavra como {não} vem antes, o pronome fica antes do verbo: {não lhe direi}. Hoje a mesóclise vive em textos muito formais.`),
  vocab: [
    V('faltará', 'faltar', 'deixará de haver'),
    V('trazer', 'trazer', 'levar para cá'),
    V('levantar-me', 'levantar', 'pôr-me de pé'),
    V('pai', 'pai', 'quem gera um filho'),
    V('porta', 'porta', 'entrada'),
    V('abrir', 'abrir', 'descerrar'),
    V('algum', 'algum', 'um qualquer; depois do nome, nenhum'),
    V('lhe', 'lhe', 'a ele, a ela'),
    V('vos', 'vos', 'a vós, a vocês'),
    V('amanhã', 'amanhã', 'no dia seguinte'),
  ],
  rules: [
    { n: '1', text: T('Futuro e condicional: infinitivo + {-ei} … ou {-ia} …') },
    { n: '2', text: T('Radicais curtos: {far-}, {dir-}, {trar-}.') },
    { n: '3', text: T('Mesóclise: infinitivo + pronome + final, só no futuro e no condicional.') },
  ],
  notes: [
    { label: T('Quando o r cai'), text: T('Com {o}, {a}, {os}, {as}, o {r} do infinitivo cai e o pronome ganha {l}: {perdê-la-á} é «vai perdê-la» em Mateus 16.25.') },
  ],
  examples: [
    { text: 'nada me faltará', gloss: T('Terei tudo de que preciso.') },
    { text: 'Levantar-me-ei, e irei ter com meu pai, e dir-lhe-ei', gloss: T('Vou me levantar, vou procurar meu pai e vou dizer a ele.') },
    { text: 'Pedi, e dar-se-vos-á', gloss: T('Peçam, e será dado a vocês.') },
    { text: 'não temeria mal algum', gloss: T('Eu não teria medo de nenhum mal.') },
  ],
  tables: [
    { caption: T('Desmontar a mesóclise'), head: [T('Forma'), T('Partes'), T('Hoje')], rows: [['dir-lhe-ei', 'direi + lhe', 'vou dizer a ele'], ['dar-vos-ei', 'darei + vos', 'vou dar a vocês'], ['levantar-me-ei', 'levantarei + me', 'vou me levantar'], ['abrir-se-á', 'abrirá + se', 'vai se abrir']] },
  ],
  exercise: { kind: 'choose', prompt: T('{dar-te-ei} diz o mesmo que:'), options: [T('eu te darei'), T('ele te dará'), T('eu te dava')], answer: 0, explanation: T('O final {-ei} é de «eu» no futuro, e {te} está no meio.') },
  exercises: [
    { kind: 'fill', prompt: T('Complete com o futuro: «Eu ___ a verdade» (dizer, uma palavra).'), answer: 'direi', hint: T('O radical é curto.'), explanation: T('{dizer} encurta no futuro: {dir-} + {-ei}.') },
    { kind: 'choose', prompt: T('Em que tempo está {temeria}?'), options: [T('condicional'), T('imperfeito'), T('futuro')], answer: 0, explanation: T('É o infinitivo {temer} + {-ia}. O imperfeito seria {temia}.') },
    { kind: 'match', prompt: T('Ligue a mesóclise à forma com o pronome antes.'), pairs: [{ a: 'dir-lhe-ei', b: 'lhe direi' }, { a: 'dar-me-ás', b: 'me darás' }, { a: 'dar-nos-ia', b: 'nos daria' }, { a: 'levantar-se-ão', b: 'se levantarão' }], answer: [0, 1, 2, 3], explanation: T('O sentido é o mesmo; muda o lugar do pronome.') },
  ],
};
